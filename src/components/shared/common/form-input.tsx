"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { resolveFieldError } from "@/lib/form-data";
import { cn } from "@/lib/utils";

import type { FormInputProps } from "@/types/form.type";

export function FormInput({
  id,
  name,
  type = "text",
  label,
  error,
  hint,
  icon: Icon,
  rightSlot,
  required,
  disabled,
  className,
  "aria-describedby": callerDescribedBy,
  ...props
}: FormInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const resolvedError = resolveFieldError(error);
  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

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
      {label || rightSlot ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {label ? (
            <FieldLabel htmlFor={inputId}>
              <span>{label}</span>
              {required ? (
                <span className="text-destructive" aria-hidden="true">
                  *
                </span>
              ) : null}
            </FieldLabel>
          ) : (
            <span />
          )}
          {rightSlot}
        </div>
      ) : null}

      <div className="relative">
        {Icon ? (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
        ) : null}

        <Input
          id={inputId}
          name={name}
          type={resolvedType}
          required={required}
          disabled={disabled}
          aria-invalid={resolvedError ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={cn(
            Icon && "pl-10",
            isPassword && "pr-11",
            resolvedError &&
              "border-destructive focus-visible:border-destructive",
            className,
          )}
          {...props}
        />

        {isPassword ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={disabled}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-1 my-auto size-9 text-muted-foreground"
          >
            {showPassword ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </Button>
        ) : null}
      </div>

      {hint && !resolvedError ? (
        <FieldDescription id={hintId}>{hint}</FieldDescription>
      ) : null}
      {resolvedError ? (
        <FieldError id={errorId}>{resolvedError}</FieldError>
      ) : null}
    </Field>
  );
}
