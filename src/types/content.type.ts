import type { z } from "zod";

import type {
  CONTENT_KINDS,
  CONTENT_STATUSES,
} from "@/constants/content.constant";
import type {
  caseStudyFieldsSchema,
  serviceFieldsSchema,
  industryFieldsSchema,
} from "@/validators/content.validator";

export type ContentKind = (typeof CONTENT_KINDS)[number];
export type ContentStatus = (typeof CONTENT_STATUSES)[number];
export type CaseStudyFields = z.infer<typeof caseStudyFieldsSchema>;
export type ServiceFields = z.infer<typeof serviceFieldsSchema>;
export type IndustryFields = z.infer<typeof industryFieldsSchema>;

type EntryFields = {
  slug: string;
  title: string;
  status: ContentStatus;
  position: number;
  imageKey: string | null;
  imageAlt: string;
  imagePath: string | null;
  revision: string | null;
};

type ContentPayload =
  | { kind: "case-studies"; data: CaseStudyFields }
  | { kind: "services"; data: ServiceFields }
  | { kind: "industries"; data: IndustryFields };

export type ContentEntry = EntryFields & ContentPayload;
export type ContentEntryOf<K extends ContentKind> = Extract<
  ContentEntry,
  { kind: K }
>;
export type PublicService = ServiceFields & {
  id: string;
  slug: string;
  title: string;
  image: { src: string; alt: string };
};
export type ServiceNavEntry = Pick<
  PublicService,
  "id" | "slug" | "group" | "shortTitle" | "menuDescription"
>;
