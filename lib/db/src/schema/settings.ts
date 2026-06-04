import { pgTable, serial, boolean, numeric } from "drizzle-orm/pg-core";

export const platformSettingsTable = pgTable("platform_settings", {
  id: serial("id").primaryKey(),
  showCompoundingModule: boolean("show_compounding_module").notNull().default(true),
  referralCommissionPct: numeric("referral_commission_pct", { precision: 5, scale: 2 }).notNull().default("5"),
  minDepositAmount: numeric("min_deposit_amount", { precision: 18, scale: 6 }).notNull().default("500"),
  welcomeBonusAmount: numeric("welcome_bonus_amount", { precision: 18, scale: 6 }).notNull().default("0"),
});

export type PlatformSettings = typeof platformSettingsTable.$inferSelect;
