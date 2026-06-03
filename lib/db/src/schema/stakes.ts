import { pgTable, serial, integer, text, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const stakesTable = pgTable("stakes", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id),
  amount: numeric("amount", { precision: 18, scale: 6 }).notNull(),
  plan: text("plan").notNull(),
  apy: numeric("apy", { precision: 5, scale: 2 }).notNull(),
  status: text("status").notNull().default("active"),
  txHash: text("tx_hash"),
  startDate: timestamp("start_date").notNull().defaultNow(),
  endDate: timestamp("end_date"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertStakeSchema = createInsertSchema(stakesTable).omit({
  id: true,
  createdAt: true,
  startDate: true,
});

export type InsertStake = z.infer<typeof insertStakeSchema>;
export type Stake = typeof stakesTable.$inferSelect;
