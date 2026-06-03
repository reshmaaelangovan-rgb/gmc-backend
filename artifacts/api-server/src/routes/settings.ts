import { Router } from "express";
import { db } from "@workspace/db";
import { platformSettingsTable } from "@workspace/db";
import { logger } from "../lib/logger";

const router = Router();

async function ensureDefaultSettings() {
  try {
    const existing = await db.select().from(platformSettingsTable).limit(1);
    if (existing.length === 0) {
      await db.insert(platformSettingsTable).values({ showCompoundingModule: true });
    }
  } catch (err) {
    logger.error({ err }, "failed to ensure default platform settings");
  }
}

ensureDefaultSettings();

router.get("/settings", async (req, res) => {
  try {
    const [settings] = await db.select().from(platformSettingsTable).limit(1);
    res.json({ showCompoundingModule: settings?.showCompoundingModule ?? true });
  } catch (err) {
    req.log.error({ err }, "get settings error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
