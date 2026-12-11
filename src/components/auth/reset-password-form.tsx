"use client";

import { Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";

import { changeForgottenPassword } from "@/actions/admin-session.action";
import { FormInput } from "@/components/shared/common/form-input";
import { StudioFeedback } from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import type {
  ResetPasswordInputs,
  StudioActionState,
} from "@/types/studio.type";

const RESET_INITIAL_STATE: StudioActionState<ResetPasswordInputs> = {
  success: false,
};

const passwordFields: {
  name: keyof ResetPasswordInputs;
  label: string;
  placeholder: string;
}[] = [
  {
    name: "password",
    label: "New password",
    placeholder: "Create a strong password",
  },
  {
    name: "confirmation",
    label: "Confirm new password",
    placeholder: "Re-enter your new password",
  },
];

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
        {passwordFields.map(({ name, label, placeholder }) => (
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
        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={pending}
          aria-busy={pending}
        >
          {pending ? (
            <>
              <Loader2
                aria-hidden="true"
                data-icon="inline-start"
                className="animate-spin"
              />
              <span>Updating…</span>
            </>
          ) : (
            <span>Update password</span>
          )}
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
