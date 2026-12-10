"use client";

import { useActionState } from "react";

import { signIn } from "@/actions/admin-session.action";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { StudioFeedback } from "@/components/shared/studio-fields";

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(signIn, {});
  return (
    <form action={action}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="accessKey">Admin access key</FieldLabel>
          <Input
            id="accessKey"
            name="accessKey"
            type="password"
            autoComplete="current-password"
            required
            maxLength={512}
          />
        </Field>
        <StudioFeedback state={state} />
        <Button type="submit" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </FieldGroup>
    </form>
  );
}
