"use client";

import { CheckCircle2, Circle, Lock, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useActionState, useState, useSyncExternalStore } from "react";

import { changeForgottenPassword } from "@/actions/admin-session.action";
import { FormAlert } from "@/components/shared/common/form-alert";
import { FormInput } from "@/components/shared/common/form-input";
import { SubmitButton } from "@/components/shared/common/submit-button";
import { LinkButton } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import {
  ADMIN_PASSWORD_MAX_LENGTH,
  ADMIN_PASSWORD_MIN_LENGTH,
  ADMIN_TOKEN_PATTERN,
  RESET_PASSWORD_FIELDS,
} from "@/constants/admin.constant";
import { cn } from "@/lib/utils";
import type {
  ResetPasswordInputs,
  StudioActionState,
} from "@/types/studio.type";

const RESET_INITIAL_STATE: StudioActionState<ResetPasswordInputs> = {
  success: false,
};

function subscribeHashChange(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getHashToken() {
  return window.location.hash.slice(1);
}

function getServerHashToken() {
  return null;
}

export function ResetPasswordForm() {
  const [state, action, pending] = useActionState(
    changeForgottenPassword,
    RESET_INITIAL_STATE,
  );
  const hashToken = useSyncExternalStore(
    subscribeHashChange,
    getHashToken,
    getServerHashToken,
  );
  const [passwordValue, setPasswordValue] = useState("");
  const [confirmationValue, setConfirmationValue] = useState("");

  const hasValidTokenFormat =
    hashToken === null || ADMIN_TOKEN_PATTERN.test(hashToken);

  if (!hasValidTokenFormat) {
    return (
      <div className="space-y-4 rounded-xl border border-destructive/25 bg-destructive/6 p-5">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/15 text-destructive">
            <ShieldAlert className="size-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-bold text-foreground">
              Reset link missing or invalid
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Open the full reset link sent to your email, or request a fresh
              password recovery email below.
            </p>
          </div>
        </div>
        <LinkButton href="/forgot-password" size="lg" className="w-full">
          Request a new reset link
        </LinkButton>
      </div>
    );
  }

  const meetsLength = passwordValue.length >= ADMIN_PASSWORD_MIN_LENGTH;
  const passwordsMatch =
    confirmationValue.length > 0 && passwordValue === confirmationValue;

  const isInvalidResetMessage = Boolean(
    state.message && state.message.toLowerCase().includes("invalid"),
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
        {RESET_PASSWORD_FIELDS.map(({ name, label, placeholder }) => {
          const isPrimary = name === "password";
          return (
            <FormInput
              key={name}
              id={`reset-${name}`}
              name={name}
              label={label}
              type="password"
              icon={Lock}
              placeholder={placeholder}
              className="h-12 text-base"
              autoComplete="new-password"
              value={isPrimary ? passwordValue : confirmationValue}
              onChange={(event) => {
                if (isPrimary) {
                  setPasswordValue(event.target.value);
                } else {
                  setConfirmationValue(event.target.value);
                }
              }}
              error={state.errors?.[name]}
              disabled={pending}
              required
              minLength={ADMIN_PASSWORD_MIN_LENGTH}
              maxLength={ADMIN_PASSWORD_MAX_LENGTH}
            />
          );
        })}

        <div className="grid gap-1.5 rounded-xl border border-border/80 bg-muted/60 px-3.5 py-3 text-xs">
          <PasswordRequirementRow
            met={meetsLength}
            label={`At least ${ADMIN_PASSWORD_MIN_LENGTH} characters (${passwordValue.length}/${ADMIN_PASSWORD_MIN_LENGTH})`}
          />
          <PasswordRequirementRow
            met={passwordsMatch}
            label="Confirmation matches new password"
          />
        </div>

        <FormAlert
          variant="error"
          message={!state.success ? state.message : undefined}
          actionLabel={
            isInvalidResetMessage ? "Request a new reset link" : undefined
          }
          actionHref={isInvalidResetMessage ? "/forgot-password" : undefined}
        />

        <SubmitButton
          size="lg"
          className="w-full"
          pending={pending}
          label="Update password"
          pendingLabel="Updating password…"
        />

        <Link
          className="self-start text-sm font-semibold text-link hover:underline"
          href="/forgot-password"
        >
          Need a fresh link? Request one
        </Link>
      </FieldGroup>
    </form>
  );
}

function PasswordRequirementRow({
  met,
  label,
}: {
  met: boolean;
  label: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 transition-colors",
        met ? "font-semibold text-success" : "text-muted-foreground",
      )}
    >
      {met ? (
        <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Circle className="size-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{label}</span>
    </div>
  );
}
