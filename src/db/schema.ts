import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import {
  INQUIRY_STATUSES,
  PROJECT_STATUSES,
} from "../constants/admin.constant";

export const projects = sqliteTable(
  "projects",
  {
    id: text().primaryKey().notNull(),
    name: text().notNull(),
    client: text().notNull(),
    description: text().notNull(),
    status: text({ enum: PROJECT_STATUSES }).notNull().default("planned"),
    updatedAt: integer("updated_at").notNull(),
  },
  (table) => [index("projects_updated_idx").on(table.updatedAt, table.id)],
);

export const inquiries = sqliteTable(
  "inquiries",
  {
    id: text().primaryKey().notNull(),
    name: text().notNull(),
    email: text().notNull(),
    subject: text().notNull(),
    message: text().notNull(),
    status: text({ enum: INQUIRY_STATUSES }).notNull().default("new"),
    createdAt: integer("created_at").notNull(),
  },
  (table) => [
    index("inquiries_created_idx").on(table.createdAt, table.id),
    index("inquiries_status_idx").on(table.status),
  ],
);

export const sessions = sqliteTable(
  "admin_sessions",
  {
    tokenHash: text("token_hash").primaryKey().notNull(),
    expiresAt: integer("expires_at").notNull(),
  },
  (table) => [index("sessions_expiry_idx").on(table.expiresAt)],
);
