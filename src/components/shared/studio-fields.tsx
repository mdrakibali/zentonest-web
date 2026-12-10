import type { ReactNode } from "react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { StudioActionState } from "@/types/studio.type";

type StudioFieldProps = {
  name: string;
  label: string;
  state: StudioActionState;
  defaultValue?: string;
  maxLength: number;
  required?: boolean;
  type?: "email" | "text";
  multiline?: boolean;
};

export function StudioField({
  name,
  label,
  state,
  defaultValue,
  maxLength,
  required,
  type,
  multiline,
}: StudioFieldProps) {
  const errors = state.fields?.[name];
  const attributes = {
    id: name,
    name,
    defaultValue: state.values?.[name] ?? defaultValue ?? "",
    maxLength,
    required,
    "aria-invalid": Boolean(errors?.length),
    "aria-describedby": errors?.length ? `${name}-error` : undefined,
  };

  return (
    <Field data-invalid={Boolean(errors?.length)}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      {multiline ? (
        <Textarea {...attributes} rows={5} />
      ) : (
        <Input {...attributes} type={type} />
      )}
      {errors?.length ? (
        <FieldError id={`${name}-error`}>{errors[0]}</FieldError>
      ) : null}
    </Field>
  );
}

export function StudioStatusField({
  statuses,
  value,
}: {
  statuses: readonly string[];
  value: string;
}) {
  return (
    <Field>
      <FieldLabel htmlFor="status">Status</FieldLabel>
      <select
        id="status"
        name="status"
        defaultValue={value}
        className="h-9 w-full rounded-lg border bg-background px-2.5 text-sm focus-visible:outline-2 focus-visible:outline-ring"
      >
        {statuses.map((status) => (
          <option key={status} value={status}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function StudioFeedback({ state }: { state: StudioActionState }) {
  if (state.error)
    return (
      <p role="alert" className="text-sm text-destructive">
        {state.error}
      </p>
    );
  if (state.success)
    return (
      <p role="status" className="text-sm text-link">
        {state.success}
      </p>
    );
  return null;
}

export function StudioFormActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}
