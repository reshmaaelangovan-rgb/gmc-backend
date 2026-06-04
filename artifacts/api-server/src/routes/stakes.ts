import { Router } from "express";
import { z } from "zod";
import { db, stakesTable, transactionsTable, usersTable, platformSettingsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middleware/auth";

const router = Router();

const PLATFORM_WALLET = "0x9986254B8aDdcf23Dce4Ae840c36b4387bdeA58C".toLowerCase();
const USDT_CONTRACT_BSC = "0x55d398326f99059ff775485246999027b3197955";

const createStakeSchema = z.object({
  amount: z.number().positive().min(100, "Minimum investment is 100 USDT"),
  plan: z.enum(["regular", "fixed"]),
  txHash: z.string().optional(),
});

async function verifyTxOnChain(txHash: string, expectedAmountUsdt: number): Promise<boolean> {
  try {
    const url = `https://api.bscscan.com/api?module=proxy&action=eth_getTransactionByHash&txhash=${txHash}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return false;
    const data = await res.json() as { result?: { to?: string; input?: string; blockNumber?: string } };
    const tx = data.result;
    if (!tx || !tx.blockNumber) return false;

    const to = (tx.to ?? "").toLowerCase();
    if (to !== USDT_CONTRACT_BSC) return false;

    const input = tx.input ?? "";
    const recipientHex = input.slice(10, 74);
    const recipient = "0x" + recipientHex.slice(24).toLowerCase();
    if (recipient !== PLATFORM_WALLET) return false;

    const amountHex = input.slice(74, 138);
    const amountWei = BigInt("0x" + amountHex);
    const amountUsdt = Number(amountWei) / 1e18;
    if (amountUsdt < expectedAmountUsdt * 0.99) return false;

    return true;
  } catch {
    return false;
  }
}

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

  const [settings] = await db.select().from(platformSettingsTable).limit(1);
  const minDeposit = Number(settings?.minDepositAmount ?? 500);
  if (amount < minDeposit) {
    res.status(400).json({ error: `Minimum deposit is ${minDeposit} USDT` });
    return;
  }

  const apy = plan === "fixed" ? 80 : 60;

  const endDate = new Date();
  endDate.setFullYear(endDate.getFullYear() + 1);

  let stakeStatus = "pending";

  if (txHash) {
    const confirmed = await verifyTxOnChain(txHash, amount);
    if (confirmed) {
      stakeStatus = "active";
    }
  }

  try {
    const [stake] = await db
      .insert(stakesTable)
      .values({
        userId: req.session.userId!,
        amount: String(amount),
        plan,
        apy: String(apy),
        status: stakeStatus,
        txHash: txHash ?? null,
        endDate,
      })
      .returning();

    await db.insert(transactionsTable).values({
      userId: req.session.userId!,
      type: "deposit",
      amount: String(amount),
      status: stakeStatus === "active" ? "completed" : "pending",
      description: `${plan === "fixed" ? "Fixed" : "Regular"} plan deposit — ${apy}% APY`,
      txHash: txHash ?? null,
    });

    if (stakeStatus === "active") {
      const allStakes = await db
        .select({ amount: stakesTable.amount })
        .from(stakesTable)
        .where(eq(stakesTable.userId, req.session.userId!));

      const totalStaked = allStakes.reduce((sum, s) => sum + Number(s.amount), 0);

      await db
        .update(usersTable)
        .set({ staked: String(totalStaked) })
        .where(eq(usersTable.id, req.session.userId!));
    }

    res.status(201).json({
      id: stake.id,
      amount: Number(stake.amount),
      plan: stake.plan,
      apy: Number(stake.apy),
      status: stake.status,
      txHash: stake.txHash,
      startDate: stake.startDate,
      endDate: stake.endDate,
      autoApproved: stakeStatus === "active",
    });
  } catch (err) {
    req.log.error({ err }, "create stake error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
