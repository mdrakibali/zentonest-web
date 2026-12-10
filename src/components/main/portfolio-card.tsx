import Image from "next/image";
import Link from "next/link";

import { PortfolioArrow } from "@/components/main/portfolio-arrow";
import type { CaseStudy } from "@/types/case-study.type";

export function PortfolioCard({ study }: { study: CaseStudy }) {
  return (
    <li className="portfolio-reveal">
      <Link
        href={`/case-studies/${study.id}`}
        className="group grid h-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground hover:border-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={study.image.src}
            alt={study.image.alt}
            fill
            sizes="(min-width: 1152px) 545px, (min-width: 640px) 50vw, calc(100vw - 32px)"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
          />
        </div>
        <div className="flex items-start gap-4 p-4 sm:p-5">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-link">{study.category}</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading">
              {study.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
              {study.summary}
            </p>
            <span className="mt-4 block text-sm font-bold text-link group-hover:underline">
              Read case study
            </span>
          </div>
          <PortfolioArrow />
        </div>
      </Link>
    </li>
  );
}
