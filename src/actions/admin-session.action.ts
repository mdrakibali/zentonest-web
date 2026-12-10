"use server";

import { env } from "cloudflare:workers";
import { redirect } from "next/navigation";

import {
  endAdminSession,
  requestClientKey,
  startAdminSession,
  verifyAdminKey,
} from "@/services/admin-session";
import type { StudioActionState } from "@/types/studio.type";

export async function signIn(
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  const key = form.get("accessKey");
  try {
    const { success } = await env.LOGIN_LIMIT.limit({
      key: await requestClientKey(),
    });
    if (!success) return { error: "Too many attempts. Try again in a minute." };
    if (typeof key !== "string" || !(await verifyAdminKey(key))) {
      return { error: "Enter a valid admin access key." };
    }
    await startAdminSession();
  } catch (error) {
    console.error("Admin sign-in failed", error);
    return { error: "Sign-in is temporarily unavailable. Try again." };
  }

  redirect("/dashboard");
}

export async function signOut() {
  await endAdminSession();
  redirect("/login");
}
