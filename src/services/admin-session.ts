import { and, eq, gt, lte } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import {
  ADMIN_SESSION_COOKIE_NAME,
  ADMIN_SESSION_TTL_SECONDS,
  ADMIN_TOKEN_PATTERN,
} from "@/constants/admin.constant";
import { studioDb } from "@/db/client";
import { admins, sessions } from "@/db/schema";
import { hashAdminToken, newAdminToken } from "@/services/admin-credentials";

export async function requestClientKey() {
  return (await headers()).get("cf-connecting-ip") ?? "local";
}

export async function startAdminSession(admin: {
  id: string;
  credentialVersion: string;
}) {
  const token = newAdminToken();
  const now = Date.now();
  const db = studioDb();
  await db.batch([
    db.delete(sessions).where(lte(sessions.expiresAt, now)),
    db.insert(sessions).values({
      tokenHash: hashAdminToken(token),
      adminId: admin.id,
      credentialVersion: admin.credentialVersion,
      expiresAt: now + ADMIN_SESSION_TTL_SECONDS * 1000,
    }),
  ]);

  (await cookies()).set(ADMIN_SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: ADMIN_SESSION_TTL_SECONDS,
    path: "/",
  });
}

export const hasAdminSession = cache(async () => {
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (!token || !ADMIN_TOKEN_PATTERN.test(token)) return false;

  const [session] = await studioDb()
    .select({ tokenHash: sessions.tokenHash })
    .from(sessions)
    .innerJoin(
      admins,
      and(
        eq(sessions.adminId, admins.id),
        eq(sessions.credentialVersion, admins.credentialVersion),
      ),
    )
    .where(
      and(
        eq(sessions.tokenHash, hashAdminToken(token)),
        gt(sessions.expiresAt, Date.now()),
      ),
    )
    .limit(1);

  return Boolean(session);
});

export async function requireAdmin() {
  if (!(await hasAdminSession())) redirect("/login");
}

export async function endAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (token && ADMIN_TOKEN_PATTERN.test(token)) {
    await studioDb()
      .delete(sessions)
      .where(eq(sessions.tokenHash, hashAdminToken(token)));
  }
  cookieStore.delete(ADMIN_SESSION_COOKIE_NAME);
}
