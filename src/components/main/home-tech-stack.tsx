import type { ReactNode } from "react";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { RevealStagger } from "@/components/main/scroll-motion";
import { TechStackTabs } from "@/components/main/tech-stack-tabs";
import { TechnologyTile } from "@/components/main/technology-tile";
import { TECHNOLOGY_CATEGORIES } from "@/constants/technology.constant";

type CategoryId = (typeof TECHNOLOGY_CATEGORIES)[number]["id"];

export function HomeTechStack() {
  const panels = Object.fromEntries(
    TECHNOLOGY_CATEGORIES.map(({ id, tools }) => [
      id,
      <RevealStagger
        key={id}
        as="ul"
        stagger={0.035}
        delay={0.02}
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6"
      >
        {tools.map((tool) => (
          <TechnologyTile key={tool} technology={tool} category={id} />
        ))}
      </RevealStagger>,
    ]),
  ) as Record<CategoryId, ReactNode>;

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      className="scroll-mt-6 bg-background py-14 text-foreground sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <HomeSectionHeading
          id="tech-stack-title"
          label="Our tech stack"
          title="Tools for building and running software"
        />

        <TechStackTabs panels={panels} />
      </div>
    </section>
  );
}
