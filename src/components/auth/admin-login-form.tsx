"use client";

import Link from "next/link";
import { useActionState } from "react";

import { signIn } from "@/actions/admin-session.action";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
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
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            className="h-12 text-base"
            autoComplete="username"
            defaultValue={state.values?.email}
            required
            maxLength={254}
          />
        </Field>
        <Field>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Link
              href="/forgot-password"
              className="text-sm font-semibold text-link hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            className="h-12 text-base"
            autoComplete="current-password"
            required
            maxLength={128}
          />
        </Field>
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
