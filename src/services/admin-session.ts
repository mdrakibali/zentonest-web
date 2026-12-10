import { timingSafeEqual } from "node:crypto";
import { env } from "cloudflare:workers";
import { and, eq, gt, lte } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { studioDb } from "@/db/client";
import { sessions } from "@/db/schema";

const sessionCookieName = "zentonest-admin";
const sessionLifetime = 8 * 60 * 60;
const encoder = new TextEncoder();
const sessionTokenPattern = /^[a-f0-9]{64}$/;

async function hash(value: string) {
  return new Uint8Array(
    await crypto.subtle.digest("SHA-256", encoder.encode(value)),
  );
}

function hex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

export async function requestClientKey() {
  return (await headers()).get("cf-connecting-ip") ?? "local";
}

export async function verifyAdminKey(candidate: string) {
  const key = env.ADMIN_ACCESS_KEY;
  if (!key || key.length < 32 || candidate.length > 512) return false;

  const [actual, expected] = await Promise.all([hash(candidate), hash(key)]);
  return timingSafeEqual(actual, expected);
}

export async function startAdminSession() {
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  const db = studioDb();
  await db.batch([
    db.delete(sessions).where(lte(sessions.expiresAt, now)),
    db.insert(sessions).values({
      tokenHash: hex(await hash(token)),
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
    .where(
      and(
        eq(sessions.tokenHash, hex(await hash(token))),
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
      .where(eq(sessions.tokenHash, hex(await hash(token))));
  }
  cookieStore.delete(sessionCookieName);
}
