import { Check, Flag } from "lucide-react";

import {
  RevealBlock,
  RevealStagger,
  RevealStaggerItem,
} from "@/components/main/scroll-motion";
import { WaveText } from "@/components/main/wave-text";
import type { CaseStudyFields } from "@/types/content.type";

export function CaseStudyContent({
  brief,
  audience,
  challenges,
  approach,
  features,
  stack,
  validation,
}: CaseStudyFields) {
  return (
    <div className="flex min-w-0 flex-col gap-8 sm:gap-10">
      <RevealBlock>
        <section id="study-overview" className="scroll-mt-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
            <WaveText>Project overview</WaveText>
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
      </RevealBlock>

      <RevealBlock>
        <section
          id="study-challenges"
          className="scroll-mt-8 border-t border-border pt-7"
        >
          <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
            <WaveText>What needed solving</WaveText>
          </h2>
          <RevealStagger
            as="ul"
            stagger={0.07}
            className="mt-4 divide-y divide-border"
          >
            {challenges.map(({ title, description }) => (
              <RevealStaggerItem
                key={title}
                as="li"
                className="py-3 first:pt-0 last:pb-0"
              >
                <h3 className="font-extrabold text-heading">{title}</h3>
                <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </RevealStaggerItem>
            ))}
          </RevealStagger>
        </section>
      </RevealBlock>

      <RevealBlock>
        <section
          id="study-approach"
          className="scroll-mt-8 rounded-2xl bg-brand-surface p-5 text-brand-surface-foreground sm:p-7"
        >
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <WaveText>Design & engineering approach</WaveText>
          </h2>
          <p className="mt-3 max-w-prose leading-relaxed text-brand-surface-muted">
            {approach}
          </p>
        </section>
      </RevealBlock>

      <section id="study-features" className="scroll-mt-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
          <WaveText>Core features</WaveText>
        </h2>
        <RevealStagger
          as="ul"
          stagger={0.06}
          className="mt-4 grid gap-3 sm:grid-cols-2"
        >
          {features.map(({ title, description }) => (
            <RevealStaggerItem
              key={title}
              as="li"
              hoverY={-3}
              className="rounded-xl border border-border bg-card p-4 motion-safe:transition-colors hover:border-link/45"
            >
              <Check aria-hidden="true" className="size-5 text-link" />
              <h3 className="mt-2 font-extrabold text-heading">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </RevealStaggerItem>
          ))}
        </RevealStagger>
      </section>

      <RevealBlock>
        <section
          id="study-stack"
          className="scroll-mt-8 border-t border-border pt-7"
        >
          <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
            <WaveText>Technology</WaveText>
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
      </RevealBlock>

      <RevealBlock>
        <section
          id="study-validation"
          className="scroll-mt-8 rounded-2xl border border-border bg-secondary p-5 text-secondary-foreground sm:p-6"
        >
          <Flag aria-hidden="true" className="mb-3 size-5" />
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            <WaveText>Results and validation</WaveText>
          </h2>
          <p className="mt-2 max-w-prose leading-relaxed">{validation}</p>
        </section>
      </RevealBlock>
    </div>
  );
}
