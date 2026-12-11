import Image from "next/image";
import Link from "next/link";

import { PortfolioArrow } from "@/components/main/portfolio-arrow";
import { RevealBlock } from "@/components/main/scroll-motion";
import type { CaseStudy } from "@/types/case-study.type";

export function NextStudyLink({ study }: { study: CaseStudy }) {
  return (
    <RevealBlock>
      <Link
        href={`/case-studies/${study.id}`}
        className="group mx-auto mb-10 grid max-w-5xl items-center gap-4 rounded-2xl border border-border bg-secondary p-4 text-secondary-foreground hover:border-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors sm:mb-14 sm:grid-cols-[10rem_1fr_auto] sm:gap-6"
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-muted">
          <Image
            src={study.image.src}
            alt=""
            fill
            sizes="(min-width: 640px) 160px, calc(100vw - 64px)"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
        </div>
        <div className="flex items-center justify-between gap-4 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold">Next case study</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {study.title}
            </p>
          </div>
          <PortfolioArrow />
        </div>
      </Link>
    </RevealBlock>
  );
}
