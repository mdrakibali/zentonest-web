import {
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

import {
  INQUIRY_STATUSES,
  PROJECT_STATUSES,
} from "../constants/admin.constant";
import { CONTENT_KINDS, CONTENT_STATUSES } from "../constants/content.constant";
import type { ContentEntry } from "../types/content.type";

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

export const admins = sqliteTable("admins", {
  id: text().primaryKey().notNull(),
  email: text().notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  credentialVersion: text("credential_version").notNull(),
  resetTokenHash: text("reset_token_hash").unique(),
  resetExpiresAt: integer("reset_expires_at"),
});

export const sessions = sqliteTable(
  "admin_sessions",
  {
    tokenHash: text("token_hash").primaryKey().notNull(),
    adminId: text("admin_id").references(() => admins.id, {
      onDelete: "cascade",
    }),
    credentialVersion: text("credential_version"),
    expiresAt: integer("expires_at").notNull(),
  },
  (table) => [index("sessions_expiry_idx").on(table.expiresAt)],
);

export const siteContent = sqliteTable(
  "site_content",
  {
    kind: text({ enum: CONTENT_KINDS }).notNull(),
    slug: text().notNull(),
    title: text().notNull(),
    status: text({ enum: CONTENT_STATUSES }).notNull(),
    position: integer().notNull(),
    imageKey: text("image_key"),
    imageAlt: text("image_alt").notNull(),
    imagePath: text("image_path"),
    revision: text().notNull(),
    data: text({ mode: "json" }).$type<ContentEntry["data"]>().notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.kind, table.slug] }),
    uniqueIndex("site_content_image_idx").on(table.imageKey),
  ],
);
