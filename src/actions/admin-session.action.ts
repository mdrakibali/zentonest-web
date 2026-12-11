"use server";

import { env } from "cloudflare:workers";
import { redirect } from "next/navigation";
import { after } from "next/server";

import { extractFormStrings } from "@/lib/form-data";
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
import type {
  AdminLoginInputs,
  ForgotPasswordInputs,
  ResetPasswordInputs,
  StudioActionState,
} from "@/types/studio.type";
import {
  adminEmailSchema,
  resetPasswordSchema,
  signInSchema,
} from "@/validators/admin.validator";

export async function signIn(
  _prevState: StudioActionState<AdminLoginInputs>,
  formData: FormData,
): Promise<StudioActionState<AdminLoginInputs>> {
  const values = extractFormStrings(formData);
  const safeInputs: Partial<AdminLoginInputs> = {
    email: values.email ?? "",
  };

  const parsed = signInSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "",
      errors: parsed.error.flatten().fieldErrors,
      inputs: safeInputs,
      timestamp: Date.now(),
    };
  }

  const email = parsed.data.email;
  const invalidLogin: StudioActionState<AdminLoginInputs> = {
    success: false,
    message: "The email or password is incorrect.",
    inputs: { email },
    timestamp: Date.now(),
  };

  try {
    const { success } = await env.LOGIN_LIMIT.limit({
      key: `ip:${await requestClientKey()}`,
    });
    if (!success) {
      return {
        success: false,
        message: "Too many attempts. Try again in a minute.",
        inputs: { email },
        timestamp: Date.now(),
      };
    }

    const accountLimit = await env.LOGIN_LIMIT.limit({
      key: `account:${hashAdminToken(email)}`,
    });
    if (!accountLimit.success) return invalidLogin;

    const admin = await authenticateAdmin(email, parsed.data.password);
    if (!admin) return invalidLogin;
    await startAdminSession(admin);
  } catch {
    console.error("Admin sign-in failed");
    return {
      success: false,
      message: "Sign-in is temporarily unavailable. Try again.",
      inputs: { email },
      timestamp: Date.now(),
    };
  }

  redirect("/dashboard");
}

export async function requestPasswordReset(
  _prevState: StudioActionState<ForgotPasswordInputs>,
  formData: FormData,
): Promise<StudioActionState<ForgotPasswordInputs>> {
  const values = extractFormStrings(formData);
  const safeInputs: Partial<ForgotPasswordInputs> = {
    email: values.email ?? "",
  };

  const parsed = adminEmailSchema.safeParse(values.email ?? "");
  if (!parsed.success) {
    return {
      success: false,
      message: "",
      errors: {
        email: parsed.error.issues.map((issue) => issue.message),
      },
      inputs: safeInputs,
      timestamp: Date.now(),
    };
  }

  const email = parsed.data;
  const genericResult: StudioActionState<ForgotPasswordInputs> = {
    success: true,
    message:
      "If this email belongs to a studio admin, you’ll receive a reset link shortly.",
    inputs: { email },
    timestamp: Date.now(),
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
  _prevState: StudioActionState<ResetPasswordInputs>,
  formData: FormData,
): Promise<StudioActionState<ResetPasswordInputs>> {
  const values = extractFormStrings(formData);
  const parsed = resetPasswordSchema.safeParse(values);

  const invalidLink: StudioActionState<ResetPasswordInputs> = {
    success: false,
    message: "This reset link is invalid or expired. Request a new reset link.",
    timestamp: Date.now(),
  };

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    if (fieldErrors.token) return invalidLink;
    return {
      success: false,
      message: "",
      errors: {
        password: fieldErrors.password,
        confirmation: fieldErrors.confirmation,
      },
      timestamp: Date.now(),
    };
  }

  try {
    const { success } = await env.RESET_LIMIT.limit({
      key: `change:${await requestClientKey()}`,
    });
    if (!success) {
      return {
        success: false,
        message: "Too many attempts. Try again in a minute.",
        timestamp: Date.now(),
      };
    }

    if (!(await resetAdminPassword(parsed.data.token, parsed.data.password))) {
      return invalidLink;
    }
  } catch {
    console.error("Admin password update failed");
    return {
      success: false,
      message: "Could not update your password. Try again.",
      timestamp: Date.now(),
    };
  }

  redirect("/login?reset=success");
}

export async function signOut() {
  await endAdminSession();
  redirect("/login");
}
