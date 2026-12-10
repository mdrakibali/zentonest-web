import { ArrowDown } from "lucide-react";
import Link from "next/link";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { PortfolioCard } from "@/components/main/portfolio-card";
import { LinkButton } from "@/components/ui/button";
import { pageMetadata } from "@/lib/page-metadata";
import { PROJECT_CONCEPTS } from "@/mocks/project-concept.mock";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Browse ZentoNest’s website, mobile app, and dashboard concepts. Open any project to read the full case study.",
  path: "/projects",
});

export default function ProjectsPage() {
  const [featured, ...projects] = PROJECT_CONCEPTS;

  return (
    <main>
      <header className="bg-brand-surface px-4 py-12 text-brand-surface-foreground sm:px-5 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-5">
          <HomeSectionHeading
            id="projects-page-title"
            level={1}
            label="Portfolio"
            title="Explore our project concepts"
            description="Storefronts, dashboards, websites, and mobile apps. Open a project to see the brief and design decisions behind it."
            variant="brand"
          />
          <Link
            href="#project-gallery"
            className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-brand-surface-border px-4 text-sm font-bold hover:border-brand-surface-accent hover:text-brand-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
          >
            Browse projects
            <ArrowDown
              aria-hidden="true"
              className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
            />
          </Link>
        </div>
      </header>
      <section
        id="project-gallery"
        aria-label="Project gallery"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 sm:px-5 sm:py-12"
      >
        <ul className="grid gap-5 sm:grid-cols-2 sm:gap-7">
          <PortfolioCard study={featured} featured />
          {projects.map((project) => (
            <PortfolioCard key={project.id} study={project} />
          ))}
        </ul>
        <div className="mt-9 text-center">
          <LinkButton
            href="/case-studies"
            variant="cta"
            className="rounded-full"
          >
            Browse all case studies
          </LinkButton>
        </div>
      </section>
    </main>
  );
}
