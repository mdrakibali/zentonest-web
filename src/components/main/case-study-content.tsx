import { Check, Flag } from "lucide-react";

import type { CASE_STUDY_DETAILS } from "@/mocks/case-study-details.mock";

type StudyContent =
  (typeof CASE_STUDY_DETAILS)[keyof typeof CASE_STUDY_DETAILS];

export function CaseStudyContent({
  brief,
  audience,
  challenges,
  approach,
  features,
  stack,
  validation,
}: StudyContent) {
  return (
    <div className="flex min-w-0 flex-col gap-8 sm:gap-10">
      <section id="study-overview" className="scroll-mt-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
          Project overview
        </h2>
        <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
          {brief}
        </p>
        <div className="mt-4 border-s-2 border-link ps-4">
          <h3 className="text-sm font-bold text-heading">Who it’s for</h3>
          <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted-foreground">
            {audience}
          </p>
        </div>
      </section>

      <section
        id="study-challenges"
        className="portfolio-reveal scroll-mt-8 border-t border-border pt-7"
      >
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
          What needed solving
        </h2>
        <ul className="mt-4 divide-y divide-border">
          {challenges.map(({ title, description }) => (
            <li key={title} className="py-3 first:pt-0 last:pb-0">
              <h3 className="font-extrabold text-heading">{title}</h3>
              <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="study-approach"
        className="portfolio-reveal scroll-mt-8 rounded-2xl bg-brand-surface p-5 text-brand-surface-foreground sm:p-7"
      >
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Design & engineering approach
        </h2>
        <p className="mt-3 max-w-prose leading-relaxed text-brand-surface-muted">
          {approach}
        </p>
      </section>

      <section id="study-features" className="portfolio-reveal scroll-mt-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
          Core features
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {features.map(({ title, description }) => (
            <li
              key={title}
              className="rounded-xl border border-border bg-card p-4"
            >
              <Check aria-hidden="true" className="size-5 text-link" />
              <h3 className="mt-2 font-extrabold text-heading">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="study-stack"
        className="scroll-mt-8 border-t border-border pt-7"
      >
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
          Proposed tech stack
        </h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {stack.map(({ label, tools }) => (
            <div key={label} className="rounded-xl bg-muted px-4 py-3">
              <dt className="text-sm font-bold text-heading">{label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {tools.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="study-validation"
        className="portfolio-reveal scroll-mt-8 rounded-2xl border border-border bg-secondary p-5 text-secondary-foreground sm:p-6"
      >
        <Flag aria-hidden="true" className="mb-3 size-5" />
        <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
          How we’d measure success
        </h2>
        <p className="mt-2 max-w-prose leading-relaxed">{validation}</p>
      </section>
    </div>
  );
}
