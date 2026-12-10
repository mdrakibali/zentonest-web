"use client";

import Link from "next/link";
import { useActionState } from "react";

import { changeForgottenPassword } from "@/actions/admin-session.action";
import { StudioFeedback } from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/shared/common/form-input";
import { FieldGroup } from "@/components/ui/field";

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
        {passwordFields.map(({ name, label }) => (
          <FormInput
            key={name}
            name={name}
            label={label}
            type="password"
            autoComplete="new-password"
            error={state.fields?.[name]?.[0]}
            hint={
              name === "password" ? "Use at least 15 characters." : undefined
            }
            required
            minLength={15}
            maxLength={128}
          />
        ))}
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
