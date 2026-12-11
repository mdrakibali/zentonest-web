"use client";

import { CheckCircle2, Mail } from "lucide-react";
import { useActionState } from "react";

import { requestPasswordReset } from "@/actions/admin-session.action";
import { FormInput } from "@/components/shared/common/form-input";
import { SubmitButton } from "@/components/shared/common/submit-button";
import { StudioFeedback } from "@/components/shared/studio-fields";
import { FieldGroup } from "@/components/ui/field";
import type {
  ForgotPasswordInputs,
  StudioActionState,
} from "@/types/studio.type";

const FORGOT_INITIAL_STATE: StudioActionState<ForgotPasswordInputs> = {
  success: false,
};

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(
    requestPasswordReset,
    FORGOT_INITIAL_STATE,
  );

  if (state.success) {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-xl border border-success/30 bg-success/8 p-4 text-success"
      >
        <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <p className="text-sm leading-relaxed font-medium">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate>
      <FieldGroup>
        <FormInput
          id="forgot-email"
          name="email"
          label="Email"
          type="email"
          icon={Mail}
          placeholder="admin@zentonest.com"
          autoComplete="username"
          defaultValue={state.inputs?.email}
          error={state.errors?.email}
          disabled={pending}
          required
          maxLength={254}
        />
        <StudioFeedback state={state} />
        <SubmitButton
          size="lg"
          className="w-full"
          pending={pending}
          label="Email me a reset link"
          pendingLabel="Requesting…"
        />
      </FieldGroup>
    </form>
  );
}
