"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { resolveFieldError } from "@/lib/form-data";

import type { FormSelectProps } from "@/types/form.type";

export function FormSelect({
  id,
  name,
  label,
  placeholder,
  options,
  value,
  defaultValue,
  onValueChange,
  error,
  required = false,
  disabled = false,
}: FormSelectProps) {
  const resolvedError = resolveFieldError(error);
  const errorId = `${id}-error`;

  return (
    <Field data-invalid={resolvedError ? "true" : undefined}>
      <FieldLabel htmlFor={id}>
        <span>{label}</span>
        {required ? (
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        ) : null}
      </FieldLabel>

      <Select
        name={name}
        items={options}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next ?? "")}
        required={required}
        disabled={disabled}
      >
        <SelectTrigger
          id={id}
          className="w-full cursor-pointer"
          aria-invalid={resolvedError ? true : undefined}
          aria-describedby={resolvedError ? errorId : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      {resolvedError ? (
        <FieldError id={errorId}>{resolvedError}</FieldError>
      ) : null}
    </Field>
  );
}
