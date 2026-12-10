"use client";

import { useActionState } from "react";

import { requestPasswordReset } from "@/actions/admin-session.action";
import { StudioFeedback } from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/shared/common/form-input";
import { FieldGroup } from "@/components/ui/field";

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, {});
  const error = state.fields?.email?.[0];
  if (state.success) return <StudioFeedback state={state} />;

  return (
    <form action={action}>
      <FieldGroup>
        <FormInput
          name="email"
          label="Email"
          type="email"
          autoComplete="username"
          error={error}
          required
          maxLength={254}
        />
        <StudioFeedback state={state} />
        <Button type="submit" disabled={pending}>
          {pending ? "Requesting…" : "Email me a reset link"}
        </Button>
      </FieldGroup>
    </form>
  );
}
