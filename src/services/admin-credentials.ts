import { createHash, randomBytes, randomUUID } from "node:crypto";
import { env } from "cloudflare:workers";
import { and, eq, gt } from "drizzle-orm";

import { ADMIN_RESET_TTL_MS } from "@/constants/admin.constant";
import { studioDb } from "@/db/client";
import { admins } from "@/db/schema";
import { buildPasswordResetEmail } from "@/lib/admin-reset-email";
import type { AdminPasswordHasher } from "@/workers/admin-password.worker";

export function newAdminToken() {
  return randomBytes(32).toString("hex");
}

export function hashAdminToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function passwordHasher(key: string) {
  return env.PASSWORD_HASHER.getByName(
    key,
  ) as DurableObjectStub<AdminPasswordHasher>;
}

export async function authenticateAdmin(email: string, password: string) {
  const [admin] = await studioDb()
    .select({
      id: admins.id,
      passwordHash: admins.passwordHash,
      credentialVersion: admins.credentialVersion,
    })
    .from(admins)
    .where(eq(admins.email, email))
    .limit(1);

  const valid = await passwordHasher(hashAdminToken(email)).verifyPassword(
    password,
    admin?.passwordHash,
  );
  return admin && valid
    ? { id: admin.id, credentialVersion: admin.credentialVersion }
    : null;
}

export async function sendAdminPasswordReset(email: string) {
  const origin = new URL(env.APP_ORIGIN);
  if (
    origin.protocol !== "https:" &&
    !(
      origin.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(origin.hostname)
    )
  ) {
    throw new Error("Password reset requires a trusted app origin.");
  }

  const token = newAdminToken();
  const resetTokenHash = hashAdminToken(token);
  const db = studioDb();
  const [admin] = await db
    .update(admins)
    .set({ resetTokenHash, resetExpiresAt: Date.now() + ADMIN_RESET_TTL_MS })
    .where(eq(admins.email, email))
    .returning({ email: admins.email });
  if (!admin) return;

  const link = new URL("/reset-password", origin);
  link.hash = token;
  const emailContent = buildPasswordResetEmail({
    resetUrl: link.href,
    recipientEmail: admin.email,
    expiresMinutes: ADMIN_RESET_TTL_MS / 60_000,
  });

  try {
    await env.RESET_EMAIL.send({
      from: { email: env.RESET_FROM, name: "ZentoNest Studio" },
      to: admin.email,
      ...emailContent,
    });
  } catch {
    await db
      .update(admins)
      .set({ resetTokenHash: null, resetExpiresAt: null })
      .where(eq(admins.resetTokenHash, resetTokenHash));
    throw new Error("Password reset email could not be sent.");
  }
}

export async function resetAdminPassword(token: string, password: string) {
  const tokenHash = hashAdminToken(token);
  const db = studioDb();
  const validReset = () =>
    and(
      eq(admins.resetTokenHash, tokenHash),
      gt(admins.resetExpiresAt, Date.now()),
    );
  const [candidate] = await db
    .select({ id: admins.id })
    .from(admins)
    .where(validReset())
    .limit(1);
  if (!candidate) return false;

  const passwordHash = await passwordHasher(candidate.id).hashPassword(
    password,
  );
  const [updated] = await db
    .update(admins)
    .set({
      passwordHash,
      credentialVersion: randomUUID(),
      resetTokenHash: null,
      resetExpiresAt: null,
    })
    .where(validReset())
    .returning({ id: admins.id });
  return Boolean(updated);
}
