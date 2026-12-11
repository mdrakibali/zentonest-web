"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";

import { changeForgottenPassword } from "@/actions/admin-session.action";
import { FormInput } from "@/components/shared/common/form-input";
import { SubmitButton } from "@/components/shared/common/submit-button";
import { StudioFeedback } from "@/components/shared/studio-fields";
import { FieldGroup } from "@/components/ui/field";
import { RESET_PASSWORD_FIELDS } from "@/constants/admin.constant";
import type {
  ResetPasswordInputs,
  StudioActionState,
} from "@/types/studio.type";

const RESET_INITIAL_STATE: StudioActionState<ResetPasswordInputs> = {
  success: false,
};

export function ResetPasswordForm() {
  const [state, action, pending] = useActionState(
    changeForgottenPassword,
    RESET_INITIAL_STATE,
  );

  return (
    <form
      noValidate
      action={(form) => {
        form.set("token", window.location.hash.slice(1));
        action(form);
      }}
    >
      <FieldGroup>
        {RESET_PASSWORD_FIELDS.map(({ name, label, placeholder }) => (
          <FormInput
            key={name}
            id={`reset-${name}`}
            name={name}
            label={label}
            type="password"
            icon={Lock}
            placeholder={placeholder}
            autoComplete="new-password"
            error={state.errors?.[name]}
            hint={
              name === "password" ? "Use at least 15 characters." : undefined
            }
            disabled={pending}
            required
            minLength={15}
            maxLength={128}
          />
        ))}
        <StudioFeedback state={state} />
        <SubmitButton
          size="lg"
          className="w-full"
          pending={pending}
          label="Update password"
          pendingLabel="Updating…"
        />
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
