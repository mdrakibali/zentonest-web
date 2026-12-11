"use client";

import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";

import { PortfolioCard } from "@/components/main/portfolio-card";
import { Button } from "@/components/ui/button";
import { MOTION_EASE } from "@/constants/motion.constant";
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
  const shouldReduceMotion = useReducedMotion();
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
        {PORTFOLIO_FILTERS.map(({ id, label }) => {
          const isActive = filter === id;

          return (
            <Button
              variant="ghost"
              key={id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(id)}
              className={cn(
                "relative min-h-10 cursor-pointer overflow-hidden rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isActive
                  ? "border-cta text-brand-surface-foreground hover:bg-transparent hover:text-brand-surface-foreground"
                  : "border-border bg-card text-card-foreground hover:bg-secondary",
              )}
            >
              {isActive ? (
                <m.span
                  aria-hidden="true"
                  layoutId={
                    shouldReduceMotion ? undefined : "case-study-filter-pill"
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 -z-0 rounded-full bg-brand-surface"
                />
              ) : null}
              <span className="relative z-10">{label}</span>
            </Button>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        {visibleStudies.length} case studies shown
      </p>
      <m.ul
        layout={!shouldReduceMotion}
        className="grid gap-5 sm:grid-cols-2 sm:gap-7"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleStudies.map((study, index) => (
            <m.li
              key={study.id}
              layout={!shouldReduceMotion}
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, transition: { duration: 0.18 } }
              }
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : Math.min(index * 0.04, 0.2),
                ease: MOTION_EASE,
              }}
            >
              <PortfolioCard study={study} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </>
  );
}
