import { and, eq, gt, lte } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { studioDb } from "@/db/client";
import { admins, sessions } from "@/db/schema";
import { hashAdminToken, newAdminToken } from "@/services/admin-credentials";

const sessionCookieName = "zentonest-admin";
const sessionLifetime = 8 * 60 * 60;
const sessionTokenPattern = /^[a-f0-9]{64}$/;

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
      expiresAt: now + sessionLifetime * 1000,
    }),
  ]);

  (await cookies()).set(sessionCookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: sessionLifetime,
    path: "/",
  });
}

export const hasAdminSession = cache(async () => {
  const token = (await cookies()).get(sessionCookieName)?.value;
  if (!token || !sessionTokenPattern.test(token)) return false;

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
  const token = cookieStore.get(sessionCookieName)?.value;
  if (token && sessionTokenPattern.test(token)) {
    await studioDb()
      .delete(sessions)
      .where(eq(sessions.tokenHash, hashAdminToken(token)));
  }
  cookieStore.delete(sessionCookieName);
}
