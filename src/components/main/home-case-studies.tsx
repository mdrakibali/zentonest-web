import { CaseStudyCard } from "@/components/main/case-study-card";
import { CaseStudyRail } from "@/components/main/case-study-rail";
import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { LinkButton } from "@/components/ui/button";
import type { CaseStudy } from "@/types/case-study.type";

export function HomeCaseStudies({
  studies,
}: {
  studies: readonly CaseStudy[];
}) {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className="bg-brand-surface py-10 sm:py-14"
    >
      <CaseStudyRail
        heading={
          <div className="flex flex-wrap items-end justify-between gap-4">
            <HomeSectionHeading
              id="case-studies-title"
              label="Our case studies"
              title="Software ideas, made tangible"
              description="Explore concept studies for retail, logistics, education, healthcare, and hospitality."
              variant="brand"
            />
            <LinkButton
              href="/case-studies"
              variant="cta"
              className="rounded-full"
            >
              View all case studies
            </LinkButton>
          </div>
        }
      >
        {studies.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </CaseStudyRail>
    </section>
  );
}
