import type { ContentKind } from "@/types/content.type";
import {
  caseStudyFieldsSchema,
  industryFieldsSchema,
  publishedCaseStudySchema,
  publishedIndustrySchema,
  publishedServiceSchema,
  serviceFieldsSchema,
} from "@/validators/content.validator";

function splitLines(text = ""): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitStructuredLines(text: string | undefined): [string, string][] {
  return splitLines(text).map((line) => {
    const separator = line.indexOf("|");
    return separator < 0
      ? [line, ""]
      : [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
  });
}

export function parseContentPayload(
  kind: ContentKind,
  values: Record<string, string>,
) {
  const published = values.status === "published";

  switch (kind) {
    case "case-studies":
      return (
        published ? publishedCaseStudySchema : caseStudyFieldsSchema
      ).safeParse({
        ...values,
        featured: values.featured === "on",
        scope: splitLines(values.scope),
        challenges: splitStructuredLines(values.challenges).map(
          ([title, description]) => ({ title, description }),
        ),
        features: splitStructuredLines(values.features).map(
          ([title, description]) => ({ title, description }),
        ),
        stack: splitStructuredLines(values.stack).map(([label, list]) => ({
          label,
          tools: list
            .split(",")
            .map((tool) => tool.trim())
            .filter(Boolean),
        })),
      });
    case "services":
      return (
        published ? publishedServiceSchema : serviceFieldsSchema
      ).safeParse({ ...values, capabilities: splitLines(values.capabilities) });
    case "industries":
      return (
        published ? publishedIndustrySchema : industryFieldsSchema
      ).safeParse(values);
  }
}
