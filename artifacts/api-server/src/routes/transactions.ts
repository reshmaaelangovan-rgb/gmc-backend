import { Router } from "express";
import { db, transactionsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middleware/auth";

const router = Router();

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
        createdAt: t.createdAt,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "get transactions error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
