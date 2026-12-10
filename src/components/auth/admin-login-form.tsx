"use client";

import Link from "next/link";
import { useActionState } from "react";

import { signIn } from "@/actions/admin-session.action";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { FormInput } from "@/components/shared/common/form-input";
import { StudioFeedback } from "@/components/shared/studio-fields";

export function AdminLoginForm({
  passwordChanged,
}: {
  passwordChanged: boolean;
}) {
  const [state, action, pending] = useActionState(signIn, {});

  return (
    <form action={action}>
      <FieldGroup>
        <FormInput
          name="email"
          label="Email"
          type="email"
          className="h-12 text-base"
          autoComplete="username"
          defaultValue={state.values?.email}
          required
          maxLength={254}
        />
        <FormInput
          name="password"
          label="Password"
          type="password"
          className="h-12 text-base"
          autoComplete="current-password"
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
        <StudioFeedback
          state={
            state.error || !passwordChanged
              ? state
              : { success: "Password updated. Sign in with your new password." }
          }
        />
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </FieldGroup>
    </form>
  );
}
