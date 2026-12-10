"use client";

import type { ReactNode } from "react";

import { useScrollLinkedRail } from "@/hooks/use-scroll-linked-rail";

type CaseStudyRailProps = {
  heading: ReactNode;
  children: ReactNode;
};

export function CaseStudyRail({ heading, children }: CaseStudyRailProps) {
  const { sceneRef, contentRef, viewportRef, trackRef } = useScrollLinkedRail();

  return (
    <div ref={sceneRef} className="group/case-studies [overflow-anchor:none]">
      <div
        className="flex items-center overflow-clip bg-brand-surface text-brand-surface-foreground group-data-[pinned]/case-studies:sticky group-data-[pinned]/case-studies:top-0"
        style={{
          marginInline:
            "calc(max(0.75rem, (100% - var(--container-6xl, 72rem)) / 2) * (1 - var(--rail-expansion, 0)))",
          borderRadius: "calc(1.25rem * (1 - var(--rail-expansion, 0)))",
          minHeight: "calc(var(--rail-expansion, 0) * 100svh)",
        }}
      >
        <div ref={contentRef} className="w-full min-w-0 py-8 sm:py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-5">{heading}</div>

          <div
            ref={viewportRef}
            role="region"
            aria-label="Case study cards"
            tabIndex={0}
            className="mt-6 overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-surface-accent sm:mt-8 group-data-[pinned]/case-studies:overflow-x-hidden"
          >
            <ul
              ref={trackRef}
              className="flex w-max gap-4 px-4 pb-2 sm:gap-6 sm:px-5 lg:px-10"
            >
              {children}
            </ul>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="h-[var(--rail-travel,0px)]" />
    </div>
  );
}
