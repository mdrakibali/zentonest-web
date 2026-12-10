import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import type { FormTextareaProps } from "@/types/form.type";

export function FormTextarea({
  id,
  name,
  label,
  error,
  hint,
  required,
  disabled,
  className,
  "aria-describedby": callerDescribedBy,
  ...props
}: FormTextareaProps) {
  const inputId = id ?? name;
  const errorId = inputId ? `${inputId}-error` : undefined;
  const hintId = inputId ? `${inputId}-hint` : undefined;
  const describedBy = [
    callerDescribedBy,
    error ? errorId : null,
    hint && !error ? hintId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Field data-invalid={error ? "true" : undefined}>
      {label ? (
        <FieldLabel htmlFor={inputId}>
          <span>{label}</span>
          {required ? (
            <span className="text-destructive" aria-hidden="true">
              *
            </span>
          ) : null}
        </FieldLabel>
      ) : null}

      <Textarea
        id={inputId}
        name={name}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={cn(
          error && "border-destructive focus-visible:border-destructive",
          className,
        )}
        {...props}
      />

      {hint && !error ? (
        <FieldDescription id={hintId}>{hint}</FieldDescription>
      ) : null}
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </Field>
  );
}
