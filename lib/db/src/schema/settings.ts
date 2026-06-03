import { pgTable, serial, boolean } from "drizzle-orm/pg-core";

export const platformSettingsTable = pgTable("platform_settings", {
  id: serial("id").primaryKey(),
  showCompoundingModule: boolean("show_compounding_module").notNull().default(true),
});

export type PlatformSettings = typeof platformSettingsTable.$inferSelect;
