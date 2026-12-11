import { ArrowUpRight } from "lucide-react";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { IndustryIcon } from "@/components/main/industry-icon";
import {
  RevealBlock,
  RevealStagger,
  RevealStaggerItem,
} from "@/components/main/scroll-motion";
import { WaveText } from "@/components/main/wave-text";
import { LinkButton } from "@/components/ui/button";
import {
  contentImage,
  getPublishedContent,
  getPublicServices,
} from "@/services/site-content";

export async function HomeIndustries({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [entries, services] = await Promise.all([
    getPublishedContent("industries"),
    getPublicServices(),
  ]);
  const industries = entries.filter(
    ({ data }) => data.placement === "industry",
  );
  const education = entries.filter(
    ({ data }) => data.placement === "education",
  );
  const featured = entries.filter(({ data }) => data.placement === "featured");
  const webDevelopment = services.find(
    (service) => service.slug === "web-development",
  );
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

        <RevealStagger
          as="ul"
          stagger={0.055}
          ariaLabel="Industries we serve"
          className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:grid-cols-3 lg:grid-cols-6"
        >
          {industries.map(({ slug, title, data: { icon }, ...entry }) => (
            <RevealStaggerItem
              key={slug}
              as="li"
              hoverY={-4}
              className="flex min-w-0 flex-col items-start justify-between gap-3 rounded-xl border border-border bg-card p-3.5 text-card-foreground motion-safe:transition-colors hover:border-link/45"
            >
              <IndustryIcon
                icon={icon}
                image={
                  entry.imageKey || entry.imagePath
                    ? contentImage(entry)
                    : undefined
                }
              />
              <span className="text-sm leading-snug font-bold text-heading">
                {title}
              </span>
            </RevealStaggerItem>
          ))}
        </RevealStagger>

        {education.length || featured.length ? (
          <>
            <Subheading className="mt-9 text-2xl font-extrabold tracking-tight text-heading sm:mt-12">
              <WaveText>Education and portfolio websites</WaveText>
            </Subheading>
            <div className="mt-4 grid gap-4 sm:mt-5 lg:grid-cols-[1.6fr_1fr]">
              <RevealStagger
                as="ul"
                stagger={0.07}
                ariaLabel="Education websites"
                className="grid gap-4 sm:grid-cols-2"
              >
                {education.map(
                  ({ slug, title, data: { icon, description }, ...entry }) => (
                    <RevealStaggerItem
                      key={slug}
                      as="li"
                      hoverY={-3}
                      className="flex items-start gap-3.5 rounded-2xl border border-border bg-card p-4 text-card-foreground motion-safe:transition-colors hover:border-link/45 sm:p-5"
                    >
                      <IndustryIcon
                        icon={icon}
                        image={
                          entry.imageKey || entry.imagePath
                            ? contentImage(entry)
                            : undefined
                        }
                      />
                      <div>
                        <CardHeading className="text-base font-extrabold text-heading">
                          {title}
                        </CardHeading>
                        <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">
                          {description}
                        </p>
                      </div>
                    </RevealStaggerItem>
                  ),
                )}
              </RevealStagger>

              {featured.length ? (
                <RevealBlock direction="up" delay={0.12} className="grid gap-4">
                  {featured.map(
                    ({
                      slug,
                      title,
                      data: { icon, description },
                      ...entry
                    }) => (
                      <div
                        key={slug}
                        className="flex flex-col items-start rounded-2xl bg-brand-surface p-5 text-brand-surface-foreground sm:p-6"
                      >
                        <IndustryIcon
                          icon={icon}
                          image={
                            entry.imageKey || entry.imagePath
                              ? contentImage(entry)
                              : undefined
                          }
                        />
                        <CardHeading className="mt-4 text-2xl font-extrabold tracking-tight">
                          {title}
                        </CardHeading>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-pretty text-brand-surface-muted">
                          {description}
                        </p>
                        <LinkButton
                          href={
                            webDevelopment
                              ? "/services/web-development"
                              : "/services"
                          }
                          variant="cta"
                          className="mt-5 rounded-full"
                        >
                          {webDevelopment
                            ? "Explore web development"
                            : "Explore services"}{" "}
                          <ArrowUpRight aria-hidden="true" />
                        </LinkButton>
                      </div>
                    ),
                  )}
                </RevealBlock>
              ) : null}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
