"use client";

import { useState, useTransition } from "react";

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
        onClick={() => {
          if (!window.confirm(`Permanently delete this ${label}?`)) return;
          setError(undefined);
          startTransition(async () => {
            const result = await action();
            setError(result?.error);
          });
        }}
      >
        {pending ? "Deleting…" : `Delete ${label}`}
      </Button>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
