export function extractFormStrings(formData: FormData): Record<string, string> {
  return Object.fromEntries(
    Array.from(formData.entries()).flatMap(([key, value]) =>
      typeof value === "string" && !key.startsWith("$ACTION")
        ? [[key, value]]
        : [],
    ),
  );
}

export function resolveFieldError(
  error?: string | string[],
): string | undefined {
  if (Array.isArray(error)) {
    return error[0];
  }
  return error;
}
