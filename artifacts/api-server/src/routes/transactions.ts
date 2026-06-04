import { Router } from "express";
import { z } from "zod";
import { db, transactionsTable, usersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middleware/auth";

const router = Router();

const withdrawSchema = z.object({
  amount: z.number().positive().min(10, "Minimum withdrawal is 10 USDT"),
  walletAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/, "Invalid BSC wallet address"),
});

router.get("/", requireAuth, async (req, res) => {
  try {
    const transactions = await db
      .select()
      .from(transactionsTable)
      .where(eq(transactionsTable.userId, req.session.userId!))
      .orderBy(desc(transactionsTable.createdAt))
      .limit(100);

    res.json(
      transactions.map((t) => ({
        id: t.id,
        type: t.type,
        amount: Number(t.amount),
        status: t.status,
        description: t.description,
        txHash: t.txHash,
        withdrawalAddress: t.withdrawalAddress,
        createdAt: t.createdAt,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "get transactions error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/withdraw", requireAuth, async (req, res) => {
  const parsed = withdrawSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.errors[0]?.message ?? "Invalid input" });
    return;
  }

  const { amount, walletAddress } = parsed.data;

  try {
    const [user] = await db
      .select({ balance: usersTable.balance, earned: usersTable.earned })
      .from(usersTable)
      .where(eq(usersTable.id, req.session.userId!))
      .limit(1);

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    const availableBalance = Number(user.earned);
    if (amount > availableBalance) {
      res.status(400).json({ error: `Insufficient earned balance. Available: ${availableBalance.toFixed(2)} USDT` });
      return;
    }

    const [tx] = await db
      .insert(transactionsTable)
      .values({
        userId: req.session.userId!,
        type: "withdrawal",
        amount: String(amount),
        status: "pending",
        description: `Withdrawal to ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`,
        withdrawalAddress: walletAddress,
      })
      .returning();

    res.status(201).json({
      id: tx.id,
      amount: Number(tx.amount),
      status: tx.status,
      withdrawalAddress: tx.withdrawalAddress,
      createdAt: tx.createdAt,
    });
  } catch (err) {
    req.log.error({ err }, "withdrawal request error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
