import app from "./app";
import { logger } from "./lib/logger";

const port = Number(process.env.PORT || 5000);

app.listen(port, "0.0.0.0", () => {
  logger.info({ port }, "Server listening");
}).on("error", (err) => {
  logger.error({ err }, "Failed to start server");
  process.exit(1);
});