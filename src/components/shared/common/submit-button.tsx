import { Loader2 } from "lucide-react";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";

type SubmitButtonProps = Omit<ComponentProps<typeof Button>, "children"> & {
  pending?: boolean;
  label: string;
  pendingLabel: string;
};

export function SubmitButton({
  pending = false,
  label,
  pendingLabel,
  type = "submit",
  disabled,
  ...props
}: SubmitButtonProps) {
  return (
    <Button
      type={type}
      disabled={pending || disabled}
      aria-busy={pending}
      {...props}
    >
      {pending ? (
        <>
          <Loader2
            aria-hidden="true"
            data-icon="inline-start"
            className="animate-spin"
          />
          <span>{pendingLabel}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </Button>
  );
}
