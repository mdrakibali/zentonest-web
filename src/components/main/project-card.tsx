import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { CaseStudyLink } from "@/components/main/case-study-link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { CaseStudy } from "@/types/case-study.type";

export function ProjectCard({ project }: { project: CaseStudy }) {
  return (
    <li>
      <CaseStudyLink slug={project.id}>
        <Card className="h-full gap-0 rounded-2xl border-brand-surface-border bg-brand-surface py-0 text-brand-surface-foreground">
          <div className="relative aspect-[16/10] bg-brand-surface-border">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 1152px) 355px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, calc(100vw - 32px)"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start gap-2 px-4 pt-4 pb-5 sm:px-5">
            <Badge
              variant="outline"
              className="rounded-full border-brand-surface-border text-brand-surface-accent"
            >
              {project.category}
            </Badge>
            <h3 className="text-xl leading-tight font-bold">{project.title}</h3>
            <p className="text-sm leading-relaxed text-pretty text-brand-surface-muted">
              {project.summary}
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-surface-accent">
              View case study
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </div>
        </Card>
      </CaseStudyLink>
    </li>
  );
}
