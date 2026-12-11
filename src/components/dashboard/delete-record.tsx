"use client";

import { useState, useTransition } from "react";

import { FormAlert } from "@/components/shared/common/form-alert";
import { SubmitButton } from "@/components/shared/common/submit-button";
import type { StudioActionState } from "@/types/studio.type";

export function DeleteRecord({
  action,
  label,
}: {
  action: () => Promise<StudioActionState>;
  label: string;
}) {
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-col items-start gap-2">
      <SubmitButton
        type="button"
        variant="destructive"
        pending={pending}
        label={`Delete ${label}`}
        pendingLabel="Deleting…"
        onClick={() => {
          if (!window.confirm(`Permanently delete this ${label}?`)) return;
          setError(undefined);
          startTransition(async () => {
            const result = await action();
            if (!result?.success) {
              setError(result?.message);
            }
          });
        }}
      />
      <FormAlert message={error} />
    </div>
  );
}
