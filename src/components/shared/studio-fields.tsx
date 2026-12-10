import type { ReactNode } from "react";

import { FormAlert } from "@/components/shared/common/form-alert";
import { FormInput } from "@/components/shared/common/form-input";
import { FormSelect } from "@/components/shared/common/form-select";
import { FormTextarea } from "@/components/shared/common/form-textarea";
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
  hint?: string;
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
  hint,
}: StudioFieldProps) {
  const attributes = {
    name,
    label,
    defaultValue: state.values?.[name] ?? defaultValue ?? "",
    maxLength,
    required,
    error: state.fields?.[name]?.[0],
    hint,
  };

  return multiline ? (
    <FormTextarea {...attributes} rows={5} />
  ) : (
    <FormInput {...attributes} type={type} />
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
    <FormSelect
      key={value}
      id="status"
      name="status"
      label="Status"
      defaultValue={value}
      required
      options={statuses.map((status) => ({
        value: status,
        label: status.charAt(0).toUpperCase() + status.slice(1),
      }))}
    />
  );
}

export function StudioFeedback({ state }: { state: StudioActionState }) {
  return state.error ? (
    <FormAlert message={state.error} />
  ) : (
    <FormAlert variant="success" message={state.success} />
  );
}

export function StudioFormActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}
