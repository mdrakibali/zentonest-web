import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { ProjectGallery } from "@/components/main/project-gallery";
import { LinkButton } from "@/components/ui/button";
import { PROJECT_CONCEPTS } from "@/mocks/project-concept.mock";

export function HomeProjects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-6 bg-brand-surface py-14 text-brand-surface-foreground sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <HomeSectionHeading
          id="projects-title"
          label="Latest projects"
          title="Explore our latest project concepts"
          description="See how we approach website, web app, and mobile app design across different industries."
          variant="brand"
          align="center"
        />
        <div className="mt-8 sm:mt-10">
          <ProjectGallery projects={PROJECT_CONCEPTS} />
        </div>
        <div className="mt-8 text-center">
          <LinkButton
            href="/case-studies"
            variant="cta"
            className="rounded-full"
          >
            Browse all case studies
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
