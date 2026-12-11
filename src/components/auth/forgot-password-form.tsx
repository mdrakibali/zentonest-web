"use client";

import { Mail, MailCheck } from "lucide-react";
import { useActionState, useState } from "react";

import { requestPasswordReset } from "@/actions/admin-session.action";
import { FormAlert } from "@/components/shared/common/form-alert";
import { FormInput } from "@/components/shared/common/form-input";
import { SubmitButton } from "@/components/shared/common/submit-button";
import { Button } from "@/components/ui/button";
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
  const [dismissedSuccessAt, setDismissedSuccessAt] = useState<number | null>(
    null,
  );

  const showingSuccess =
    state.success &&
    state.timestamp !== undefined &&
    state.timestamp !== dismissedSuccessAt;

  if (showingSuccess) {
    return (
      <div
        role="status"
        className="space-y-4 rounded-xl border border-success/25 bg-success/6 p-5"
      >
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cta/25 text-success">
            <MailCheck className="size-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-bold text-foreground">
              Check your inbox
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {state.message}
            </p>
            {state.inputs?.email ? (
              <p className="text-xs font-semibold text-foreground">
                Requested for: {state.inputs.email}
              </p>
            ) : null}
          </div>
        </div>
        <ul className="space-y-1.5 border-t border-border/70 pt-3 text-xs leading-relaxed text-muted-foreground">
          <li>• The one-time reset link expires after 30 minutes.</li>
          <li>• Check your spam folder if it does not arrive shortly.</li>
        </ul>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full"
          onClick={() => setDismissedSuccessAt(state.timestamp ?? null)}
        >
          Try another email address
        </Button>
      </div>
    );
  }

  return (
    <form action={action} noValidate>
      <FieldGroup>
        <FormInput
          id="forgot-email"
          name="email"
          label="Studio email"
          type="email"
          icon={Mail}
          placeholder="admin@zentonest.com"
          className="h-12 text-base"
          autoComplete="username"
          defaultValue={state.inputs?.email}
          error={state.errors?.email}
          hint="We will send a one-time recovery link valid for 30 minutes."
          disabled={pending}
          required
          maxLength={254}
        />
        <FormAlert
          variant="error"
          message={!state.success ? state.message : undefined}
        />
        <SubmitButton
          size="lg"
          className="w-full"
          pending={pending}
          label="Send reset link"
          pendingLabel="Sending reset link…"
        />
      </FieldGroup>
    </form>
  );
}
