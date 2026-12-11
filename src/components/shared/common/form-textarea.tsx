import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { resolveFieldError } from "@/lib/form-data";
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
  const resolvedError = resolveFieldError(error);
  const inputId = id ?? name;
  const errorId = inputId ? `${inputId}-error` : undefined;
  const hintId = inputId ? `${inputId}-hint` : undefined;
  const describedBy = [
    callerDescribedBy,
    resolvedError ? errorId : null,
    hint && !resolvedError ? hintId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Field data-invalid={resolvedError ? "true" : undefined}>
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
        aria-invalid={resolvedError ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={cn(
          resolvedError &&
            "border-destructive focus-visible:border-destructive",
          className,
        )}
        {...props}
      />

      {hint && !resolvedError ? (
        <FieldDescription id={hintId}>{hint}</FieldDescription>
      ) : null}
      {resolvedError ? (
        <FieldError id={errorId}>{resolvedError}</FieldError>
      ) : null}
    </Field>
  );
}
