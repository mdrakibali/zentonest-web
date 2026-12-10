"use client";

import { useActionState } from "react";

import { requestPasswordReset } from "@/actions/admin-session.action";
import { StudioFeedback } from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, {});
  const error = state.fields?.email?.[0];
  if (state.success) return <StudioFeedback state={state} />;

  return (
    <form action={action}>
      <FieldGroup>
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "email-error" : undefined}
            required
            maxLength={254}
          />
          {error ? <FieldError id="email-error">{error}</FieldError> : null}
        </Field>
        <StudioFeedback state={state} />
        <Button type="submit" disabled={pending}>
          {pending ? "Requesting…" : "Email me a reset link"}
        </Button>
      </FieldGroup>
    </form>
  );
}
