import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { pool } from "@workspace/db";
import router from "./routes";
import { logger } from "./lib/logger";

async function ensureSessionTable() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS "session" (
        "sid" varchar NOT NULL COLLATE "default",
        "sess" json NOT NULL,
        "expire" timestamp(6) NOT NULL,
        CONSTRAINT "session_pkey" PRIMARY KEY ("sid") NOT DEFERRABLE INITIALLY IMMEDIATE
      ) WITH (OIDS=FALSE);
      CREATE INDEX IF NOT EXISTS "IDX_session_expire" ON "session" ("expire");
    `);
    logger.info("Session table ready");
  } catch (err: unknown) {
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code: string }).code !== "42P07" &&
      (err as { code: string }).code !== "42710"
    ) {
      logger.error({ err }, "failed to ensure session table");
    }
  } finally {
    client.release();
  }
}

// ✅ Catch unhandled rejection so it doesn't crash the process
ensureSessionTable().catch((err) => {
  logger.error({ err }, "ensureSessionTable threw, continuing anyway");
});

const corsOptions = {
  origin: [
    "http://gmchub.in",
    "https://gmchub.in",
    "http://www.gmchub.in",
    "https://www.gmchub.in",
    "https://xiadot.com",
    "https://www.xiadot.com",
    "http://localhost:3000",
    "http://localhost:5173",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

const app: Express = express();
const PgStore = connectPgSimple(session);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return { id: req.id, method: req.method, url: req.url?.split("?")[0] };
      },
      res(res) {
        return { statusCode: res.statusCode };
      },
    },
  }),
);


app.use(
  session({
    store: new PgStore({ pool }),
    secret: process.env.SESSION_SECRET ?? "gmc-hub-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    },
  }),
);

// ✅ Health check routes — cover both cases since we don't know
// what path Passenger passes through
app.get("/", (req, res) => res.send("GMC Hub API running"));
app.get("/api", (req, res) => res.send("GMC API working"));
app.get("/gmc-backend/api", (req, res) => res.send("GMC API working (subpath)"));

// ✅ Router mounted at both paths
app.use("/api", router);
app.use("/gmc-backend/api", router);

// ✅ Catch-all: tells you exactly what path+url the app is receiving
// Remove this after debugging is done
// ✅ Express v5 wildcard syntax
app.use("/{*path}", (req, res) => {
  res.status(404).json({
    error: "Route not found",
    receivedPath: req.path,
    originalUrl: req.originalUrl,
    method: req.method,
  });
});

export default app;