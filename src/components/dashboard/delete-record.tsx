"use client";

import { Loader2 } from "lucide-react";
import { useState, useTransition } from "react";

import { FormAlert } from "@/components/shared/common/form-alert";
import { Button } from "@/components/ui/button";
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
      <Button
        type="button"
        variant="destructive"
        disabled={pending}
        aria-busy={pending}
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
      >
        {pending ? (
          <>
            <Loader2
              aria-hidden="true"
              data-icon="inline-start"
              className="animate-spin"
            />
            <span>Deleting…</span>
          </>
        ) : (
          <span>Delete {label}</span>
        )}
      </Button>
      <FormAlert message={error} />
    </div>
  );
}
