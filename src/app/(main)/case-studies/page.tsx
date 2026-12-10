import type { Metadata } from "next";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { ProjectGallery } from "@/components/main/project-gallery";
import { CASE_STUDIES } from "@/lib/case-studies";

export const metadata: Metadata = { title: "Case Studies | ZentoNest" };

export default function CaseStudiesPage() {
  return (
    <main className="bg-brand-surface py-14 text-brand-surface-foreground sm:py-18 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <HomeSectionHeading
          id="case-studies-page-title"
          level={1}
          label="Selected work"
          title="Case studies"
          description="Concept projects showing how we approach product design and software development."
          variant="brand"
          align="center"
        />
        <div className="mt-8 sm:mt-12">
          <ProjectGallery projects={CASE_STUDIES} />
        </div>
      </div>
    </main>
  );
}
