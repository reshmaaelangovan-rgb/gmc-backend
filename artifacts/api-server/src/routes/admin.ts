import { Router } from "express";
import { z } from "zod";
import { db, usersTable, stakesTable, transactionsTable, platformSettingsTable } from "@workspace/db";
import { eq, sum, count, desc, and, asc } from "drizzle-orm";
import { requireAdmin } from "../middleware/auth";

const router = Router();

router.use(requireAdmin);

router.get("/stats", async (req, res) => {
  try {
    const [totalUsersRow] = await db.select({ count: count() }).from(usersTable);
    const [stakedRow] = await db.select({ total: sum(usersTable.staked) }).from(usersTable);
    const [earnedRow] = await db.select({ total: sum(usersTable.earned) }).from(usersTable);
    const [totalTxRow] = await db.select({ count: count() }).from(transactionsTable);
    const [pendingRow] = await db
      .select({ count: count() })
      .from(stakesTable)
      .where(eq(stakesTable.status, "pending"));
    const [pendingWithdrawalsRow] = await db
      .select({ count: count() })
      .from(transactionsTable)
      .where(and(eq(transactionsTable.type, "withdrawal"), eq(transactionsTable.status, "pending")));

    res.json({
      totalUsers: Number(totalUsersRow.count),
      totalStaked: stakedRow.total ?? "0",
      totalEarned: earnedRow.total ?? "0",
      totalTransactions: Number(totalTxRow.count),
      pendingStakes: Number(pendingRow.count),
      pendingWithdrawals: Number(pendingWithdrawalsRow.count),
    });
  } catch (err) {
    req.log.error({ err }, "admin stats error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/users", async (req, res) => {
  try {
    const users = await db
      .select()
      .from(usersTable)
      .orderBy(desc(usersTable.createdAt));

    res.json(
      users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        balance: Number(u.balance),
        staked: Number(u.staked),
        earned: Number(u.earned),
        referralCode: u.referralCode,
        isAdmin: u.isAdmin,
        walletAddress: u.walletAddress ?? null,
        joinDate: u.createdAt.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "admin users error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/stakes", async (req, res) => {
  try {
    const rows = await db
      .select({
        id: stakesTable.id,
        userId: stakesTable.userId,
        userName: usersTable.name,
        userEmail: usersTable.email,
        amount: stakesTable.amount,
        plan: stakesTable.plan,
        apy: stakesTable.apy,
        status: stakesTable.status,
        txHash: stakesTable.txHash,
        startDate: stakesTable.startDate,
        endDate: stakesTable.endDate,
        createdAt: stakesTable.createdAt,
      })
      .from(stakesTable)
      .leftJoin(usersTable, eq(stakesTable.userId, usersTable.id))
      .orderBy(desc(stakesTable.createdAt));

    res.json(
      rows.map((r) => ({
        ...r,
        amount: Number(r.amount),
        apy: Number(r.apy),
        createdAt: r.createdAt.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "admin stakes error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/transactions", async (req, res) => {
  try {
    const rows = await db
      .select({
        id: transactionsTable.id,
        userId: transactionsTable.userId,
        userName: usersTable.name,
        userEmail: usersTable.email,
        type: transactionsTable.type,
        amount: transactionsTable.amount,
        status: transactionsTable.status,
        description: transactionsTable.description,
        txHash: transactionsTable.txHash,
        withdrawalAddress: transactionsTable.withdrawalAddress,
        createdAt: transactionsTable.createdAt,
      })
      .from(transactionsTable)
      .leftJoin(usersTable, eq(transactionsTable.userId, usersTable.id))
      .orderBy(desc(transactionsTable.createdAt));

    res.json(
      rows.map((r) => ({
        ...r,
        amount: Number(r.amount),
        createdAt: r.createdAt.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "admin transactions error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/withdrawals", async (req, res) => {
  try {
    const rows = await db
      .select({
        id: transactionsTable.id,
        userId: transactionsTable.userId,
        userName: usersTable.name,
        userEmail: usersTable.email,
        amount: transactionsTable.amount,
        status: transactionsTable.status,
        withdrawalAddress: transactionsTable.withdrawalAddress,
        txHash: transactionsTable.txHash,
        createdAt: transactionsTable.createdAt,
      })
      .from(transactionsTable)
      .leftJoin(usersTable, eq(transactionsTable.userId, usersTable.id))
      .where(eq(transactionsTable.type, "withdrawal"))
      .orderBy(desc(transactionsTable.createdAt));

    res.json(
      rows.map((r) => ({
        ...r,
        amount: Number(r.amount),
        createdAt: r.createdAt.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "admin withdrawals error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/withdrawals/:id/approve", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  try {
    const [withdrawal] = await db
      .select()
      .from(transactionsTable)
      .where(and(eq(transactionsTable.id, id), eq(transactionsTable.type, "withdrawal")))
      .limit(1);

    if (!withdrawal) {
      res.status(404).json({ error: "Withdrawal not found" });
      return;
    }

    if (withdrawal.status !== "pending") {
      res.status(400).json({ error: "Withdrawal is not pending" });
      return;
    }

    const toAddress = withdrawal.withdrawalAddress;
    const amountUsdt = Number(withdrawal.amount);

    if (!toAddress) {
      res.status(400).json({ error: "No withdrawal address on record" });
      return;
    }

    const hotWalletKey = process.env.HOT_WALLET_PRIVATE_KEY;
    if (!hotWalletKey) {
      res.status(500).json({ error: "HOT_WALLET_PRIVATE_KEY secret not configured" });
      return;
    }

    let onChainTxHash: string | null = null;
    try {
      const { ethers } = await import("ethers");
      const provider = new ethers.JsonRpcProvider("https://bsc-dataseed1.binance.org/");
      const wallet = new ethers.Wallet(hotWalletKey, provider);

      const USDT_ABI = [
        "function transfer(address to, uint256 amount) returns (bool)",
        "function decimals() view returns (uint8)",
      ];
      const USDT_ADDRESS = "0x55d398326f99059ff775485246999027b3197955";
      const usdt = new ethers.Contract(USDT_ADDRESS, USDT_ABI, wallet);

      const decimals: number = await usdt.decimals();
      const amountRaw = ethers.parseUnits(amountUsdt.toFixed(6), decimals);

      const tx = await usdt.transfer(toAddress, amountRaw);
      await tx.wait(1);
      onChainTxHash = tx.hash;
    } catch (chainErr) {
      req.log.error({ chainErr }, "on-chain transfer failed");
      res.status(500).json({ error: "On-chain transfer failed. Check hot wallet balance and key." });
      return;
    }

    const [updated] = await db
      .update(transactionsTable)
      .set({ status: "completed", txHash: onChainTxHash })
      .where(eq(transactionsTable.id, id))
      .returning();

    await db
      .update(usersTable)
      .set({
        earned: db.$count(transactionsTable).toString(),
      })
      .where(eq(usersTable.id, withdrawal.userId));

    const [user] = await db
      .select({ earned: usersTable.earned })
      .from(usersTable)
      .where(eq(usersTable.id, withdrawal.userId))
      .limit(1);

    const newEarned = Math.max(0, Number(user?.earned ?? 0) - amountUsdt);
    await db
      .update(usersTable)
      .set({ earned: String(newEarned) })
      .where(eq(usersTable.id, withdrawal.userId));

    res.json({ ok: true, txHash: onChainTxHash, status: updated.status });
  } catch (err) {
    req.log.error({ err }, "admin approve withdrawal error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/withdrawals/:id/reject", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  try {
    const [updated] = await db
      .update(transactionsTable)
      .set({ status: "cancelled" })
      .where(and(eq(transactionsTable.id, id), eq(transactionsTable.type, "withdrawal")))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Withdrawal not found" });
      return;
    }

    res.json({ ok: true, status: updated.status });
  } catch (err) {
    req.log.error({ err }, "admin reject withdrawal error");
    res.status(500).json({ error: "Internal server error" });
  }
});

const updateStatusSchema = z.object({
  status: z.enum(["pending", "active", "completed", "cancelled"]),
});

router.patch("/stakes/:id/status", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const parsed = updateStatusSchema.safeParse(req.body);
  if (!parsed.success || isNaN(id)) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  try {
    const [existing] = await db
      .select()
      .from(stakesTable)
      .where(eq(stakesTable.id, id))
      .limit(1);

    if (!existing) {
      res.status(404).json({ error: "Stake not found" });
      return;
    }

    const [updated] = await db
      .update(stakesTable)
      .set({ status: parsed.data.status })
      .where(eq(stakesTable.id, id))
      .returning();

    if (parsed.data.status === "active" && existing.status !== "active") {
      const allStakes = await db
        .select({ amount: stakesTable.amount })
        .from(stakesTable)
        .where(and(eq(stakesTable.userId, existing.userId), eq(stakesTable.status, "active")));

      const totalStaked = allStakes.reduce((sum, s) => sum + Number(s.amount), 0);
      await db
        .update(usersTable)
        .set({ staked: String(totalStaked) })
        .where(eq(usersTable.id, existing.userId));
    }

    res.json({ ok: true, id: updated.id, status: updated.status });
  } catch (err) {
    req.log.error({ err }, "admin update stake status error");
    res.status(500).json({ error: "Internal server error" });
  }
});

const updatePlanSchema = z.object({
  plan: z.enum(["regular", "fixed"]),
  apy: z.number().min(1).max(200).optional(),
});

router.patch("/stakes/:id/plan", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const parsed = updatePlanSchema.safeParse(req.body);
  if (!parsed.success || isNaN(id)) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { plan, apy } = parsed.data;
  const resolvedApy = apy ?? (plan === "fixed" ? 80 : 60);

  try {
    const [updated] = await db
      .update(stakesTable)
      .set({ plan, apy: String(resolvedApy) })
      .where(eq(stakesTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Stake not found" });
      return;
    }

    res.json({ ok: true, id: updated.id, plan: updated.plan, apy: Number(updated.apy) });
  } catch (err) {
    req.log.error({ err }, "admin update stake plan error");
    res.status(500).json({ error: "Internal server error" });
  }
});

const updateSettingsSchema = z.object({
  showCompoundingModule: z.boolean().optional(),
  referralCommissionPct: z.number().min(0).max(100).optional(),
  minDepositAmount: z.number().min(1).optional(),
  welcomeBonusAmount: z.number().min(0).optional(),
});

router.get("/settings", async (req, res) => {
  try {
    const [settings] = await db.select().from(platformSettingsTable).limit(1);
    res.json({
      showCompoundingModule: settings?.showCompoundingModule ?? true,
      referralCommissionPct: Number(settings?.referralCommissionPct ?? 5),
      minDepositAmount: Number(settings?.minDepositAmount ?? 500),
      welcomeBonusAmount: Number(settings?.welcomeBonusAmount ?? 0),
    });
  } catch (err) {
    req.log.error({ err }, "admin get settings error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/settings", async (req, res) => {
  const parsed = updateSettingsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const updates: Record<string, unknown> = {};
  if (parsed.data.showCompoundingModule !== undefined) updates.showCompoundingModule = parsed.data.showCompoundingModule;
  if (parsed.data.referralCommissionPct !== undefined) updates.referralCommissionPct = String(parsed.data.referralCommissionPct);
  if (parsed.data.minDepositAmount !== undefined) updates.minDepositAmount = String(parsed.data.minDepositAmount);
  if (parsed.data.welcomeBonusAmount !== undefined) updates.welcomeBonusAmount = String(parsed.data.welcomeBonusAmount);

  try {
    const existing = await db.select().from(platformSettingsTable).limit(1);
    let updated;
    if (existing.length === 0) {
      [updated] = await db.insert(platformSettingsTable).values({
        showCompoundingModule: (updates.showCompoundingModule as boolean | undefined) ?? true,
        referralCommissionPct: (updates.referralCommissionPct as string | undefined) ?? "5",
        minDepositAmount: (updates.minDepositAmount as string | undefined) ?? "500",
        welcomeBonusAmount: (updates.welcomeBonusAmount as string | undefined) ?? "0",
      }).returning();
    } else {
      [updated] = await db
        .update(platformSettingsTable)
        .set(updates)
        .where(eq(platformSettingsTable.id, existing[0].id))
        .returning();
    }
    res.json({
      showCompoundingModule: updated.showCompoundingModule,
      referralCommissionPct: Number(updated.referralCommissionPct),
      minDepositAmount: Number(updated.minDepositAmount),
      welcomeBonusAmount: Number(updated.welcomeBonusAmount),
    });
  } catch (err) {
    req.log.error({ err }, "admin update settings error");
    res.status(500).json({ error: "Internal server error" });
  }
});

/* ─── CSV EXPORTS ─── */

router.get("/export/transactions", async (req, res) => {
  try {
    const rows = await db
      .select({
        id: transactionsTable.id,
        userName: usersTable.name,
        userEmail: usersTable.email,
        type: transactionsTable.type,
        amount: transactionsTable.amount,
        status: transactionsTable.status,
        description: transactionsTable.description,
        txHash: transactionsTable.txHash,
        createdAt: transactionsTable.createdAt,
      })
      .from(transactionsTable)
      .leftJoin(usersTable, eq(transactionsTable.userId, usersTable.id))
      .orderBy(asc(transactionsTable.createdAt));

    const header = ["ID","User Name","User Email","Type","Amount (USDT)","Status","Description","TX Hash","Date"].join(",");
    const escapeCell = (v: string | number | null | undefined) => {
      const s = v == null ? "" : String(v);
      return s.includes(",") || s.includes('"') || s.includes("\n") ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = rows.map(r => [
      r.id,
      escapeCell(r.userName),
      escapeCell(r.userEmail),
      r.type,
      Number(r.amount).toFixed(2),
      r.status,
      escapeCell(r.description),
      escapeCell(r.txHash),
      r.createdAt ? new Date(r.createdAt).toISOString() : "",
    ].join(","));

    const csv = [header, ...lines].join("\r\n");
    const filename = `gmc-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(csv);
  } catch (err) {
    req.log.error({ err }, "admin export transactions error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/export/users", async (req, res) => {
  try {
    const rows = await db
      .select({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
        balance: usersTable.balance,
        staked: usersTable.staked,
        earned: usersTable.earned,
        referralCode: usersTable.referralCode,
        referredBy: usersTable.referredBy,
        walletAddress: usersTable.walletAddress,
        isAdmin: usersTable.isAdmin,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable)
      .orderBy(asc(usersTable.createdAt));

    const header = ["ID","Name","Email","Balance (USDT)","Staked (USDT)","Earned (USDT)","Referral Code","Referred By","Wallet Address","Is Admin","Joined"].join(",");
    const escapeCell = (v: string | number | boolean | null | undefined) => {
      const s = v == null ? "" : String(v);
      return s.includes(",") || s.includes('"') || s.includes("\n") ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = rows.map(r => [
      r.id,
      escapeCell(r.name),
      escapeCell(r.email),
      Number(r.balance).toFixed(2),
      Number(r.staked).toFixed(2),
      Number(r.earned).toFixed(2),
      r.referralCode,
      escapeCell(r.referredBy),
      escapeCell(r.walletAddress),
      r.isAdmin ? "Yes" : "No",
      r.createdAt ? new Date(r.createdAt).toISOString() : "",
    ].join(","));

    const csv = [header, ...lines].join("\r\n");
    const filename = `gmc-users-${new Date().toISOString().slice(0, 10)}.csv`;
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(csv);
  } catch (err) {
    req.log.error({ err }, "admin export users error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/export/stakes", async (req, res) => {
  try {
    const rows = await db
      .select({
        id: stakesTable.id,
        userName: usersTable.name,
        userEmail: usersTable.email,
        amount: stakesTable.amount,
        plan: stakesTable.plan,
        apy: stakesTable.apy,
        status: stakesTable.status,
        txHash: stakesTable.txHash,
        createdAt: stakesTable.createdAt,
      })
      .from(stakesTable)
      .leftJoin(usersTable, eq(stakesTable.userId, usersTable.id))
      .orderBy(asc(stakesTable.createdAt));

    const header = ["ID","User Name","User Email","Amount (USDT)","Plan","APY (%)","Status","TX Hash","Date"].join(",");
    const escapeCell = (v: string | number | null | undefined) => {
      const s = v == null ? "" : String(v);
      return s.includes(",") || s.includes('"') || s.includes("\n") ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = rows.map(r => [
      r.id,
      escapeCell(r.userName),
      escapeCell(r.userEmail),
      Number(r.amount).toFixed(2),
      r.plan,
      Number(r.apy).toFixed(2),
      r.status,
      escapeCell(r.txHash),
      r.createdAt ? new Date(r.createdAt).toISOString() : "",
    ].join(","));

    const csv = [header, ...lines].join("\r\n");
    const filename = `gmc-stakes-${new Date().toISOString().slice(0, 10)}.csv`;
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(csv);
  } catch (err) {
    req.log.error({ err }, "admin export stakes error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
