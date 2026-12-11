import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DetailHero } from "@/components/main/detail-hero";
import { ProjectInquiry } from "@/components/main/project-inquiry";
import {
  RevealBlock,
  RevealStagger,
  RevealStaggerItem,
} from "@/components/main/scroll-motion";
import { WaveText } from "@/components/main/wave-text";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublicServices } from "@/services/site-content";

type ServicePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const services = await getPublicServices();
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const services = await getPublicServices();
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  return (
    <main>
      <DetailHero
        parent={{ href: "/services", label: "Services" }}
        title={service.title}
        description={service.description}
        jumpLink={{
          href: "#service-capabilities",
          label: "Explore capabilities",
        }}
        image={service.image}
      />
      <div className="mx-auto grid max-w-5xl gap-9 px-4 py-10 sm:px-5 sm:py-14 md:grid-cols-[1fr_18rem]">
        <section aria-labelledby="service-capabilities">
          <h2
            id="service-capabilities"
            className="scroll-mt-24 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl"
          >
            <WaveText>What we can help with</WaveText>
          </h2>
          <RevealStagger
            as="ul"
            stagger={0.055}
            className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card px-4 sm:px-5"
          >
            {service.capabilities.map((capability) => (
              <RevealStaggerItem
                key={capability}
                as="li"
                className="flex items-center gap-3 py-3.5 font-semibold text-card-foreground"
              >
                <Check
                  aria-hidden="true"
                  className="size-5 shrink-0 text-link"
                />
                {capability}
              </RevealStaggerItem>
            ))}
          </RevealStagger>
        </section>
        <RevealBlock delay={0.12}>
          <aside
            aria-labelledby="other-services"
            className="rounded-2xl bg-muted p-5"
          >
            <h2 id="other-services" className="font-extrabold text-heading">
              Explore other services
            </h2>
            <ul className="mt-2 divide-y divide-border">
              {services
                .filter((item) => item.slug !== slug)
                .map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="flex items-center justify-between gap-2 py-2.5 text-sm font-semibold text-link hover:underline"
                    >
                      {item.shortTitle}{" "}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                    </Link>
                  </li>
                ))}
            </ul>
          </aside>
        </RevealBlock>
      </div>
      <ProjectInquiry />
    </main>
  );
}
