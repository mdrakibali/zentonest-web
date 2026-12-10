import { CaseStudyCard } from "@/components/main/case-study-card";
import { CaseStudyRail } from "@/components/main/case-study-rail";
import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { CASE_STUDY_CONCEPTS } from "@/mocks/case-study.mock";

export function HomeCaseStudies() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className="bg-brand-surface text-brand-surface-foreground"
    >
      <CaseStudyRail
        heading={
          <HomeSectionHeading
            id="case-studies-title"
            label="Our case studies"
            title="Software ideas, made tangible"
            description="Concept studies for retail, logistics, and learning software."
            variant="brand"
          />
        }
      >
        {CASE_STUDY_CONCEPTS.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </CaseStudyRail>
    </section>
  );
}
