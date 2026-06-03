import { Router } from "express";
import { db, referralsTable, usersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/", requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId!;

    const [currentUser] = await db
      .select({ referralCode: usersTable.referralCode })
      .from(usersTable)
      .where(eq(usersTable.id, userId))
      .limit(1);

    const referrals = await db
      .select({
        id: referralsTable.id,
        referredId: referralsTable.referredId,
        bonusAmount: referralsTable.bonusAmount,
        status: referralsTable.status,
        createdAt: referralsTable.createdAt,
        referredName: usersTable.name,
        referredEmail: usersTable.email,
      })
      .from(referralsTable)
      .leftJoin(usersTable, eq(referralsTable.referredId, usersTable.id))
      .where(eq(referralsTable.referrerId, userId))
      .orderBy(desc(referralsTable.createdAt));

    const totalBonus = referrals.reduce((sum, r) => sum + Number(r.bonusAmount), 0);

    res.json({
      referralCode: currentUser?.referralCode ?? "",
      totalReferrals: referrals.length,
      totalBonus,
      referrals: referrals.map((r) => ({
        id: r.id,
        name: r.referredName ?? "Unknown",
        email: r.referredEmail ?? "",
        bonus: Number(r.bonusAmount),
        status: r.status,
        joinedAt: r.createdAt,
      })),
    });
  } catch (err) {
    req.log.error({ err }, "get referrals error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
