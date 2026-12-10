import { ArrowUpRight } from "lucide-react";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { IndustryIcon } from "@/components/main/industry-icon";
import { LinkButton } from "@/components/ui/button";
import {
  EDUCATION_WEBSITES,
  INDUSTRIES,
} from "@/constants/industries.constant";

export function HomeIndustries({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Subheading = standalone ? "h2" : "h3";
  const CardHeading = standalone ? "h3" : "h4";

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="scroll-mt-6 bg-background px-4 py-12 sm:px-5 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <HomeSectionHeading
          id="industries-title"
          label="Industries we serve"
          level={standalone ? 1 : 2}
          title="Websites and software for your industry"
          description="We design websites, mobile apps, and custom tools around what your customers and teams need to do."
          align="start"
        />

        <ul
          aria-label="Industries we serve"
          className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:grid-cols-3 lg:grid-cols-6"
        >
          {INDUSTRIES.map(({ icon, name }) => (
            <li
              key={name}
              className="flex min-w-0 flex-col items-start justify-between gap-3 rounded-xl border border-border bg-card p-3.5 text-card-foreground"
            >
              <IndustryIcon icon={icon} />
              <span className="text-sm font-bold leading-snug text-heading">
                {name}
              </span>
            </li>
          ))}
        </ul>

        <Subheading className="mt-9 text-2xl font-extrabold tracking-tight text-heading sm:mt-12">
          Education and portfolio websites
        </Subheading>
        <div className="mt-4 grid gap-4 sm:mt-5 lg:grid-cols-[1.6fr_1fr]">
          <ul
            aria-label="Education websites"
            className="grid gap-4 sm:grid-cols-2"
          >
            {EDUCATION_WEBSITES.map(({ icon, name, description }) => (
              <li
                key={name}
                className="flex items-start gap-3.5 rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-5"
              >
                <IndustryIcon icon={icon} />
                <div>
                  <CardHeading className="text-base font-extrabold text-heading">
                    {name}
                  </CardHeading>
                  <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-start rounded-2xl bg-brand-surface p-5 text-brand-surface-foreground sm:p-6">
            <IndustryIcon icon="portfolio" />
            <CardHeading className="mt-4 text-2xl font-extrabold tracking-tight">
              Portfolio websites
            </CardHeading>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-pretty text-brand-surface-muted">
              A complete site for professionals, creatives, and studios, from
              content planning and design to project pages, a contact form,
              technical SEO, hosting setup, and launch.
            </p>
            <LinkButton
              href="/services/web-development"
              variant="cta"
              className="mt-5 rounded-full"
            >
              Explore web development <ArrowUpRight aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
