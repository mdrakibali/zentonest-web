import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { ServiceAccordionList } from "@/components/main/service-accordion-list";

import type { PublicService } from "@/types/content.type";

export function HomeServices({ services }: { services: PublicService[] }) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-6 bg-background px-4 pt-5 pb-16 text-foreground sm:px-5 sm:pt-8 sm:pb-24"
    >
      <div className="mx-auto max-w-[1112px]">
        <HomeSectionHeading
          id="services-title"
          label="Our services"
          level={2}
          title="What we can build for you"
          description="Explore our services, from designing your first product to improving the software your customers already use."
          className="mb-8 sm:mb-11"
        />

        <ServiceAccordionList services={services} />
      </div>
    </section>
  );
}
