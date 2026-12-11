"use client";

import { Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";

import { signIn } from "@/actions/admin-session.action";
import { FormAlert } from "@/components/shared/common/form-alert";
import { FormInput } from "@/components/shared/common/form-input";
import { SubmitButton } from "@/components/shared/common/submit-button";
import { FieldGroup } from "@/components/ui/field";
import type { AdminLoginInputs, StudioActionState } from "@/types/studio.type";

const LOGIN_INITIAL_STATE: StudioActionState<AdminLoginInputs> = {
  success: false,
};

export function AdminLoginForm({
  passwordChanged,
}: {
  passwordChanged: boolean;
}) {
  const [state, action, pending] = useActionState(signIn, LOGIN_INITIAL_STATE);

  const errorBanner = !state.success && state.message ? state.message : null;
  const successBanner = state.success
    ? state.message
    : !errorBanner && passwordChanged
      ? "Password updated. Sign in with your new password."
      : null;

  return (
    <form action={action} noValidate>
      <FieldGroup>
        <FormInput
          id="admin-login-email"
          name="email"
          label="Email"
          type="email"
          icon={Mail}
          placeholder="admin@zentonest.com"
          className="h-12 text-base"
          autoComplete="username"
          defaultValue={state.inputs?.email}
          error={state.errors?.email}
          disabled={pending}
          required
          maxLength={254}
        />
        <FormInput
          id="admin-login-password"
          name="password"
          label="Password"
          type="password"
          icon={Lock}
          placeholder="Enter your password"
          className="h-12 text-base"
          autoComplete="current-password"
          error={state.errors?.password}
          disabled={pending}
          required
          maxLength={128}
          rightSlot={
            <Link
              href="/forgot-password"
              className="text-sm font-semibold text-link hover:underline"
            >
              Forgot password?
            </Link>
          }
        />
        <FormAlert variant="error" message={errorBanner} />
        <FormAlert variant="success" message={successBanner} />
        <SubmitButton
          size="lg"
          className="w-full"
          pending={pending}
          label="Sign in"
          pendingLabel="Signing in…"
        />
      </FieldGroup>
    </form>
  );
}
