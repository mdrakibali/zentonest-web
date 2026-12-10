import Link from "next/link";

import { CASE_STUDY_SECTIONS } from "@/constants/portfolio.constant";

type CaseStudySidebarProps = {
  category: string;
  scope: readonly string[];
};

export function CaseStudySidebar({ category, scope }: CaseStudySidebarProps) {
  return (
    <aside className="min-w-0 rounded-2xl border border-border bg-muted p-5 md:sticky md:top-6 md:max-h-[calc(100dvh-3rem)] md:overflow-y-auto">
      <p className="font-extrabold text-heading">Project at a glance</p>
      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm md:grid-cols-1">
        <div>
          <dt className="text-muted-foreground">Category</dt>
          <dd className="mt-1 font-semibold text-heading">{category}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Status</dt>
          <dd className="mt-1 font-semibold text-heading">Concept study</dd>
        </div>
      </dl>

      <p className="mt-5 border-t border-border pt-4 text-sm font-bold text-heading">
        Scope of work
      </p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {scope.map((item) => (
          <li
            key={item}
            className="rounded-full border border-border bg-card px-2.5 py-1 text-xs font-semibold text-card-foreground"
          >
            {item}
          </li>
        ))}
      </ul>

      <nav
        aria-label="In this case study"
        className="mt-5 border-t border-border pt-4"
      >
        <p className="text-sm font-bold text-heading">In this study</p>
        <ul className="mt-2 grid grid-cols-2 gap-x-3 md:grid-cols-1">
          {CASE_STUDY_SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <Link
                href={`#${id}`}
                className="inline-flex min-h-8 items-center rounded-sm text-sm font-semibold text-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
