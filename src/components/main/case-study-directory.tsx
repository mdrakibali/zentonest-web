"use client";

import { useState } from "react";

import { PortfolioCard } from "@/components/main/portfolio-card";
import { Button } from "@/components/ui/button";
import { PORTFOLIO_FILTERS } from "@/constants/portfolio.constant";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/types/case-study.type";

type Filter = (typeof PORTFOLIO_FILTERS)[number]["id"];

export function CaseStudyDirectory({
  studies,
}: {
  studies: readonly CaseStudy[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const visibleStudies = studies.filter(
    (study) => filter === "all" || study.format === filter,
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filter case studies"
        className="mb-6 flex flex-wrap gap-2 border-b border-border pb-5 sm:mb-8"
      >
        {PORTFOLIO_FILTERS.map(({ id, label }) => (
          <Button
            variant="ghost"
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={cn(
              "min-h-10 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              filter === id
                ? "border-cta bg-brand-surface text-brand-surface-foreground"
                : "border-border bg-card text-card-foreground hover:bg-secondary",
            )}
          >
            {label}
          </Button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {visibleStudies.length} case studies shown
      </p>
      <ul className="grid gap-5 sm:grid-cols-2 sm:gap-7">
        {visibleStudies.map((study) => (
          <PortfolioCard key={study.id} study={study} />
        ))}
      </ul>
    </>
  );
}
