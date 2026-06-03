import { Router } from "express";
import { z } from "zod";
import { db, stakesTable, transactionsTable, usersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middleware/auth";

const router = Router();

const createStakeSchema = z.object({
  amount: z.number().positive().min(500, "Minimum investment is 500 USDT"),
  plan: z.enum(["regular", "fixed"]),
  txHash: z.string().optional(),
});

router.get("/", requireAuth, async (req, res) => {
  try {
    const stakes = await db
      .select()
      .from(stakesTable)
      .where(eq(stakesTable.userId, req.session.userId!))
      .orderBy(desc(stakesTable.createdAt));

    res.json(
      stakes.map((s) => ({
        id: s.id,
        amount: Number(s.amount),
        plan: s.plan,
        apy: Number(s.apy),
        status: s.status,
        txHash: s.txHash,
        startDate: s.startDate,
        endDate: s.endDate,
        createdAt: s.createdAt,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "get stakes error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", requireAuth, async (req, res) => {
  const parsed = createStakeSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input", details: parsed.error.flatten() });
    return;
  }

  const { amount, plan, txHash } = parsed.data;
  const apy = plan === "fixed" ? 80 : 60;

  const endDate = new Date();
  endDate.setFullYear(endDate.getFullYear() + 1);

  try {
    const [stake] = await db
      .insert(stakesTable)
      .values({
        userId: req.session.userId!,
        amount: String(amount),
        plan,
        apy: String(apy),
        status: "active",
        txHash: txHash ?? null,
        endDate,
      })
      .returning();

    await db.insert(transactionsTable).values({
      userId: req.session.userId!,
      type: "deposit",
      amount: String(amount),
      status: "completed",
      description: `${plan === "fixed" ? "Fixed" : "Regular"} plan deposit — ${apy}% APY`,
      txHash: txHash ?? null,
    });

    await db
      .update(usersTable)
      .set({
        staked: db.$count(stakesTable, eq(stakesTable.userId, req.session.userId!)).toString(),
      })
      .where(eq(usersTable.id, req.session.userId!));

    const allStakes = await db
      .select({ amount: stakesTable.amount })
      .from(stakesTable)
      .where(eq(stakesTable.userId, req.session.userId!));

    const totalStaked = allStakes.reduce((sum, s) => sum + Number(s.amount), 0);

    await db
      .update(usersTable)
      .set({ staked: String(totalStaked) })
      .where(eq(usersTable.id, req.session.userId!));

    res.status(201).json({
      id: stake.id,
      amount: Number(stake.amount),
      plan: stake.plan,
      apy: Number(stake.apy),
      status: stake.status,
      txHash: stake.txHash,
      startDate: stake.startDate,
      endDate: stake.endDate,
    });
  } catch (err) {
    req.log.error({ err }, "create stake error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
