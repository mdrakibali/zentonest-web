import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { ServiceMarquee } from "@/components/main/service-marquee";
import { LinkButton } from "@/components/ui/button";
import { PROJECT_STAGES } from "@/constants/project-process.constant";

import { getServiceNavigation } from "@/services/site-content";

export async function HomeAbout({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const services = await getServiceNavigation();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-6 bg-brand-surface text-brand-surface-foreground"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-5 sm:py-18 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 lg:gap-16 lg:py-24">
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-brand-surface-border/35 ring-1 ring-brand-surface-border">
          <Image
            src="/images/about-studio.webp"
            alt="Designers and engineers working together around a studio desk"
            fill
            sizes="(min-width: 1152px) 524px, (min-width: 768px) 46vw, calc(100vw - 32px)"
            className="object-cover"
          />
        </div>

        <div>
          <HomeSectionHeading
            id="about-title"
            label="About us"
            level={standalone ? 1 : 2}
            title={
              <>
                Why work with{" "}
                <span className="text-brand-surface-accent">ZentoNest?</span>
              </>
            }
            description="We help startups and growing teams turn ideas into software. Work with one team from the first prototype through launch and ongoing improvements."
            variant="brand"
          />

          <ol className="mt-6 grid grid-cols-1 gap-3 border-t border-brand-surface-border pt-4 min-[360px]:grid-cols-3 min-[360px]:gap-0">
            {PROJECT_STAGES.map(({ title, description }) => (
              <li
                key={title}
                className="min-w-0 min-[360px]:border-s min-[360px]:border-brand-surface-border min-[360px]:px-2.5 min-[360px]:first:border-0 min-[360px]:first:ps-0 lg:px-4"
              >
                <p className="font-heading text-base font-bold sm:text-lg">
                  {title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-brand-surface-muted">
                  {description}
                </p>
              </li>
            ))}
          </ol>

          <LinkButton
            href="/services"
            variant="cta"
            className="mt-7 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
          >
            Explore services
            <ArrowUpRight data-icon="inline-end" />
          </LinkButton>
        </div>
      </div>

      {services.length ? <ServiceMarquee services={services} /> : null}
    </section>
  );
}
