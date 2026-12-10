import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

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

        <ul className="grid gap-3 sm:gap-4">
          {services.map(
            ({ id, slug, title, capabilities, description, image }) => (
              <li key={id} id={id} className="scroll-mt-5">
                <Card size="sm" className="bg-muted py-0">
                  <details className="group/service">
                    <summary
                      aria-labelledby={`${id}-title`}
                      className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 rounded-[inherit] p-3 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:grid-cols-[minmax(9rem,28%)_minmax(0,1fr)_auto] sm:gap-x-5 sm:p-4 lg:gap-x-8 lg:px-6 [&::-webkit-details-marker]:hidden"
                    >
                      <span className="relative col-span-2 block aspect-[23/10] overflow-hidden rounded-lg sm:col-span-1">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1152px) 300px, (min-width: 640px) 28vw, calc(100vw - 58px)"
                          className="object-cover"
                        />
                      </span>

                      <span className="min-w-0">
                        <span
                          id={`${id}-title`}
                          className="block font-heading text-lg leading-tight font-bold tracking-tight text-heading sm:text-xl lg:text-2xl"
                        >
                          {title}
                        </span>
                        <span className="mt-2 flex flex-wrap gap-1.5 sm:mt-3">
                          {capabilities.map((capability) => (
                            <Badge key={capability} variant="secondary">
                              {capability}
                            </Badge>
                          ))}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-cta text-cta-foreground transition-colors group-hover/service:bg-cta/85 sm:size-10"
                      >
                        <ArrowRight className="size-4 transition-transform group-open/service:rotate-90 motion-reduce:transition-none" />
                      </span>
                    </summary>
                    <div className="space-y-2 border-t border-border px-4 py-3 leading-relaxed text-muted-foreground sm:px-5 sm:py-4 lg:px-6">
                      <p>{description}</p>
                      <Link
                        href={`/services/${slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-link underline-offset-4 hover:underline"
                      >
                        Explore this service
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </details>
                </Card>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
