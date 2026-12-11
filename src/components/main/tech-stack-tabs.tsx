"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOTION_SPRING } from "@/constants/motion.constant";
import { TECHNOLOGY_CATEGORIES } from "@/constants/technology.constant";
import { cn } from "@/lib/utils";

type CategoryId = (typeof TECHNOLOGY_CATEGORIES)[number]["id"];

export function TechStackTabs({
  panels,
}: {
  panels: Record<CategoryId, ReactNode>;
}) {
  const [activeTab, setActiveTab] = useState<CategoryId>("web");
  const shouldReduceMotion = useReducedMotion();

  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => setActiveTab(value as CategoryId)}
      className="mt-7 gap-6 sm:mt-9 sm:gap-8"
    >
      <div className="flex justify-center">
        <TabsList
          aria-label="Technology categories"
          variant="line"
          className="h-auto max-w-full flex-wrap justify-center gap-1 bg-transparent p-0 sm:gap-2"
        >
          {TECHNOLOGY_CATEGORIES.map(({ id, label }) => {
            const isActive = activeTab === id;

            return (
              <TabsTrigger
                key={id}
                value={id}
                className={cn(
                  "relative h-10 flex-none rounded-md border-0 bg-transparent px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors after:hidden hover:bg-transparent hover:text-link focus-visible:bg-transparent data-active:bg-transparent data-active:shadow-none before:pointer-events-none before:absolute before:inset-x-3 before:bottom-0.5 before:h-0.5 before:origin-left before:scale-x-0 before:rounded-full before:bg-link hover:before:scale-x-100 motion-safe:before:transition-transform motion-safe:before:duration-200 sm:px-3.5",
                  isActive
                    ? "text-link before:opacity-0 data-active:text-link"
                    : "text-muted-foreground",
                )}
              >
                <span className="relative z-10">{label}</span>
                {isActive ? (
                  <m.span
                    aria-hidden="true"
                    layoutId={
                      shouldReduceMotion ? undefined : "tech-stack-tab-line"
                    }
                    transition={MOTION_SPRING}
                    className="pointer-events-none absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-link"
                  />
                ) : null}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>

      {TECHNOLOGY_CATEGORIES.map(({ id }) => (
        <TabsContent
          key={id}
          value={id}
          className="rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {panels[id]}
        </TabsContent>
      ))}
    </Tabs>
  );
}
