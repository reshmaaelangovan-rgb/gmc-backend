import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db, usersTable, referralsTable, transactionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import crypto from "crypto";
import { requireAuth } from "../middleware/auth";

const router = Router();

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8),
  referralCode: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8),
});

const walletSchema = z.object({
  walletAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/, "Invalid EVM wallet address"),
});

function generateReferralCode(): string {
  return "GMC" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

function formatUser(user: typeof usersTable.$inferSelect) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    referralCode: user.referralCode,
    balance: Number(user.balance),
    staked: Number(user.staked),
    earned: Number(user.earned),
    isAdmin: user.isAdmin,
    walletAddress: user.walletAddress ?? null,
    joinDate: user.createdAt.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  };
}

router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input", details: parsed.error.flatten() });
    return;
  }

  const { name, email, password, referralCode } = parsed.data;

  try {
    const existing = await db
      .select({ id: usersTable.id })
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    if (existing.length > 0) {
      res.status(409).json({ error: "Email already registered" });
      return;
    }

    let referrerId: number | null = null;
    if (referralCode) {
      const referrer = await db
        .select({ id: usersTable.id })
        .from(usersTable)
        .where(eq(usersTable.referralCode, referralCode))
        .limit(1);
      if (referrer.length > 0) {
        referrerId = referrer[0].id;
      }
    }

    const passwordHash = await bcrypt.hash(password, 12);
    let newCode = generateReferralCode();
    let codeConflict = true;
    while (codeConflict) {
      const check = await db
        .select({ id: usersTable.id })
        .from(usersTable)
        .where(eq(usersTable.referralCode, newCode))
        .limit(1);
      if (check.length === 0) codeConflict = false;
      else newCode = generateReferralCode();
    }

    const [user] = await db
      .insert(usersTable)
      .values({
        name,
        email,
        passwordHash,
        referralCode: newCode,
        referredBy: referralCode ?? null,
        isAdmin: false,
      })
      .returning();

    if (referrerId) {
      await db.insert(referralsTable).values({
        referrerId,
        referredId: user.id,
        bonusAmount: "0",
        status: "active",
      });
    }

    req.session.userId = user.id;
    req.session.isAdmin = user.isAdmin;

    res.status(201).json(formatUser(user));
  } catch (err) {
    req.log.error({ err }, "register error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid input",
      message: "Please enter a valid email and password.",
    });
  }

  const { email, password } = parsed.data;

  try {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    if (!user) {
      return res.status(401).json({
        error: "Invalid credentials",
        message: "Invalid email or password.",
      });
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash);

    if (!validPassword) {
      return res.status(401).json({
        error: "Invalid credentials",
        message: "Invalid email or password.",
      });
    }

    req.session.userId = user.id;
    req.session.isAdmin = Boolean(user.isAdmin);

    return res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
      referralCode: user.referralCode,
      balance: Number(user.balance ?? 0),
      staked: Number(user.staked ?? 0),
      earned: Number(user.earned ?? 0),
      isAdmin: Boolean(user.isAdmin),
      walletAddress: user.walletAddress ?? null,
      joinDate: user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
        : "",
    });
  } catch (err: any) {
    return res.status(500).json({
      error: "Internal server error",
      message: err?.message || "Something went wrong while logging in.",
    });
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).json({ error: "Logout failed" });
      return;
    }
    res.clearCookie("connect.sid");
    res.json({ ok: true });
  });
});

router.get("/me", requireAuth, async (req, res) => {
  try {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, req.session.userId!))
      .limit(1);

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    res.json(formatUser(user));
  } catch (err) {
    req.log.error({ err }, "me error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/wallet", requireAuth, async (req, res) => {
  const parsed = walletSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid wallet address" });
    return;
  }

  try {
    const [user] = await db
      .update(usersTable)
      .set({ walletAddress: parsed.data.walletAddress })
      .where(eq(usersTable.id, req.session.userId!))
      .returning();

    res.json({ walletAddress: user.walletAddress });
  } catch (err) {
    req.log.error({ err }, "wallet update error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/forgot-password", async (req, res) => {
  const parsed = forgotPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid email" });
    return;
  }

  const { email } = parsed.data;

  try {
    const [user] = await db
      .select({ id: usersTable.id, email: usersTable.email })
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    if (!user) {
      res.status(404).json({ error: "No account found with that email address" });
      return;
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiry = new Date(Date.now() + 60 * 60 * 1000);

    await db
      .update(usersTable)
      .set({ resetToken: token, resetTokenExpiry: expiry })
      .where(eq(usersTable.id, user.id));

    const resetLink = `${req.headers.origin ?? ""}/reset-password?token=${token}`;

    res.json({
      message: "Password reset link generated",
      resetLink,
    });
  } catch (err) {
    req.log.error({ err }, "forgot password error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/reset-password", async (req, res) => {
  const parsed = resetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { token, password } = parsed.data;

  try {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.resetToken, token))
      .limit(1);

    if (!user || !user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
      res.status(400).json({ error: "Reset link is invalid or has expired" });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await db
      .update(usersTable)
      .set({ passwordHash, resetToken: null, resetTokenExpiry: null })
      .where(eq(usersTable.id, user.id));

    res.json({ message: "Password reset successfully" });
  } catch (err) {
    req.log.error({ err }, "reset password error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
