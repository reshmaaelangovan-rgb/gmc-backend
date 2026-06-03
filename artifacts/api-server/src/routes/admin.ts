import { Router } from "express";
import { z } from "zod";
import { db, usersTable, stakesTable, transactionsTable, platformSettingsTable } from "@workspace/db";
import { eq, sum, count, desc } from "drizzle-orm";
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

    res.json({
      totalUsers: Number(totalUsersRow.count),
      totalStaked: stakedRow.total ?? "0",
      totalEarned: earnedRow.total ?? "0",
      totalTransactions: Number(totalTxRow.count),
      pendingStakes: Number(pendingRow.count),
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
    const [updated] = await db
      .update(stakesTable)
      .set({ status: parsed.data.status })
      .where(eq(stakesTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Stake not found" });
      return;
    }

    res.json({ ok: true, id: updated.id, status: updated.status });
  } catch (err) {
    req.log.error({ err }, "admin update stake error");
    res.status(500).json({ error: "Internal server error" });
  }
});

const updateSettingsSchema = z.object({
  showCompoundingModule: z.boolean(),
});

router.get("/settings", async (req, res) => {
  try {
    const [settings] = await db.select().from(platformSettingsTable).limit(1);
    res.json({ showCompoundingModule: settings?.showCompoundingModule ?? true });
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
  try {
    const existing = await db.select().from(platformSettingsTable).limit(1);
    let updated;
    if (existing.length === 0) {
      [updated] = await db
        .insert(platformSettingsTable)
        .values(parsed.data)
        .returning();
    } else {
      [updated] = await db
        .update(platformSettingsTable)
        .set(parsed.data)
        .where(eq(platformSettingsTable.id, existing[0].id))
        .returning();
    }
    res.json({ showCompoundingModule: updated.showCompoundingModule });
  } catch (err) {
    req.log.error({ err }, "admin update settings error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
