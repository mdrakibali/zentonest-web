"use client";

import Link from "next/link";
import { useActionState } from "react";

import { changeForgottenPassword } from "@/actions/admin-session.action";
import { StudioFeedback } from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const passwordFields = [
  { name: "password", label: "New password" },
  { name: "confirmation", label: "Confirm new password" },
];

export function ResetPasswordForm() {
  const [state, action, pending] = useActionState(changeForgottenPassword, {});

  return (
    <form
      action={(form) => {
        form.set("token", window.location.hash.slice(1));
        action(form);
      }}
    >
      <FieldGroup>
        {passwordFields.map(({ name, label }) => {
          const error = state.fields?.[name]?.[0];
          const descriptionId = error
            ? `${name}-error`
            : name === "password"
              ? "password-length"
              : undefined;
          return (
            <Field key={name} data-invalid={Boolean(error)}>
              <FieldLabel htmlFor={name}>{label}</FieldLabel>
              <Input
                id={name}
                name={name}
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(error)}
                aria-describedby={descriptionId}
                required
                minLength={15}
                maxLength={128}
              />
              {error ? (
                <FieldError id={`${name}-error`}>{error}</FieldError>
              ) : null}
              {name === "password" ? (
                <FieldDescription id="password-length">
                  Use at least 15 characters.
                </FieldDescription>
              ) : null}
            </Field>
          );
        })}
        <StudioFeedback state={state} />
        <Button type="submit" disabled={pending}>
          {pending ? "Updating…" : "Update password"}
        </Button>
        <Link
          className="self-start text-sm font-semibold text-link hover:underline"
          href="/forgot-password"
        >
          Request a new link
        </Link>
      </FieldGroup>
    </form>
  );
}
