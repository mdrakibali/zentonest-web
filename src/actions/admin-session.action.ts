"use server";

import { env } from "cloudflare:workers";
import { redirect } from "next/navigation";
import { after } from "next/server";

import {
  authenticateAdmin,
  hashAdminToken,
  resetAdminPassword,
  sendAdminPasswordReset,
} from "@/services/admin-credentials";
import {
  endAdminSession,
  requestClientKey,
  startAdminSession,
} from "@/services/admin-session";
import type { StudioActionState } from "@/types/studio.type";
import {
  adminEmailSchema,
  resetPasswordSchema,
  signInSchema,
} from "@/validators/admin.validator";

export async function signIn(
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  const input = signInSchema.safeParse({
    email: form.get("email"),
    password: form.get("password"),
  });
  const email = input.success ? input.data.email : "";
  const invalidLogin = {
    error: "The email or password is incorrect.",
    values: { email },
  };

  try {
    const { success } = await env.LOGIN_LIMIT.limit({
      key: `ip:${await requestClientKey()}`,
    });
    if (!success)
      return {
        error: "Too many attempts. Try again in a minute.",
        values: { email },
      };
    if (!input.success) return invalidLogin;

    const accountLimit = await env.LOGIN_LIMIT.limit({
      key: `account:${hashAdminToken(email)}`,
    });
    if (!accountLimit.success) return invalidLogin;

    const admin = await authenticateAdmin(email, input.data.password);
    if (!admin) return invalidLogin;
    await startAdminSession(admin);
  } catch {
    console.error("Admin sign-in failed");
    return {
      error: "Sign-in is temporarily unavailable. Try again.",
      values: { email },
    };
  }

  redirect("/dashboard");
}

export async function requestPasswordReset(
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  const input = adminEmailSchema.safeParse(form.get("email"));
  if (!input.success)
    return { fields: { email: ["Enter a valid email address."] } };

  const email = input.data;
  const genericResult = {
    success:
      "If this email belongs to a studio admin, you’ll receive a reset link shortly.",
  };
  try {
    const { success } = await env.RESET_LIMIT.limit({
      key: `request-ip:${await requestClientKey()}`,
    });
    if (!success) return genericResult;
    const accountLimit = await env.RESET_LIMIT.limit({
      key: `request-account:${hashAdminToken(email)}`,
    });
    if (accountLimit.success) {
      after(async () => {
        try {
          await sendAdminPasswordReset(email);
        } catch {
          console.error("Admin password reset delivery failed");
        }
      });
    }
  } catch {
    console.error("Admin password reset scheduling failed");
  }
  return genericResult;
}

export async function changeForgottenPassword(
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  const input = resetPasswordSchema.safeParse({
    token: form.get("token"),
    password: form.get("password"),
    confirmation: form.get("confirmation"),
  });
  const invalidLink = {
    error: "This reset link is invalid or expired. Request a new reset link.",
  };
  if (!input.success) {
    const fields = input.error.flatten().fieldErrors;
    if (fields.token) return invalidLink;
    return { fields };
  }

  try {
    const { success } = await env.RESET_LIMIT.limit({
      key: `change:${await requestClientKey()}`,
    });
    if (!success) return { error: "Too many attempts. Try again in a minute." };
    if (!(await resetAdminPassword(input.data.token, input.data.password)))
      return invalidLink;
  } catch {
    console.error("Admin password update failed");
    return { error: "Could not update your password. Try again." };
  }
  redirect("/login?reset=success");
}

export async function signOut() {
  await endAdminSession();
  redirect("/login");
}
