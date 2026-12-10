import { CASE_STUDY_CONCEPTS } from "@/mocks/case-study.mock";
import { PROJECT_CONCEPTS } from "@/mocks/project-concept.mock";

export const CASE_STUDIES = [...CASE_STUDY_CONCEPTS, ...PROJECT_CONCEPTS];

export function findCaseStudy(slug: string) {
  return CASE_STUDIES.find(({ id }) => id === slug);
}
