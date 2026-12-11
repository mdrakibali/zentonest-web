import Image from "next/image";

import { CaseStudyLink } from "@/components/main/case-study-link";
import { Card } from "@/components/ui/card";
import type { CaseStudy } from "@/types/case-study.type";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <li className="w-[82vw] shrink-0 sm:w-[65vw] lg:w-[min(53vw,43rem)]">
      <CaseStudyLink slug={study.id}>
        <Card className="h-full gap-0 rounded-2xl border-brand-surface-border bg-brand-surface py-0 text-brand-surface-foreground motion-safe:transition-colors group-hover/case-card:border-brand-surface-accent/70">
          <div className="relative aspect-[16/10] max-h-[min(42svh,25rem)] overflow-hidden bg-brand-surface-border">
            <Image
              src={study.image.src}
              alt={study.image.alt}
              fill
              sizes="(min-width: 1024px) min(53vw, 688px), (min-width: 640px) 65vw, 82vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/case-card:scale-[1.04]"
            />
          </div>

          <div className="flex flex-col gap-1 border-t border-brand-surface-border px-4 py-3 sm:px-5 sm:py-4">
            <p className="text-xs font-semibold text-brand-surface-accent">
              {study.category}
            </p>
            <h3 className="text-lg leading-snug font-bold sm:text-2xl">
              {study.title}
            </h3>
            <p className="text-sm leading-relaxed text-pretty text-brand-surface-muted">
              {study.summary}
            </p>
          </div>
        </Card>
      </CaseStudyLink>
    </li>
  );
}
