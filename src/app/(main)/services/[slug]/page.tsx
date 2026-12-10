import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DetailHero } from "@/components/main/detail-hero";
import { ProjectInquiry } from "@/components/main/project-inquiry";
import { SERVICES } from "@/constants/services.constant";
import { pageMetadata } from "@/lib/page-metadata";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) notFound();

  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: { src: `/images/${service.id}.webp`, alt: service.title },
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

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
        image={{ src: `/images/${service.id}.webp`, alt: "" }}
      />
      <div className="mx-auto grid max-w-5xl gap-9 px-4 py-10 sm:px-5 sm:py-14 md:grid-cols-[1fr_18rem]">
        <section
          aria-labelledby="service-capabilities"
          className="portfolio-reveal"
        >
          <h2
            id="service-capabilities"
            className="scroll-mt-24 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl"
          >
            What we can help with
          </h2>
          <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card px-4 sm:px-5">
            {service.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-center gap-3 py-3.5 font-semibold text-card-foreground"
              >
                <Check
                  aria-hidden="true"
                  className="size-5 shrink-0 text-link"
                />
                {capability}
              </li>
            ))}
          </ul>
        </section>
        <aside
          aria-labelledby="other-services"
          className="rounded-2xl bg-muted p-5"
        >
          <h2 id="other-services" className="font-extrabold text-heading">
            Explore other services
          </h2>
          <ul className="mt-2 divide-y divide-border">
            {SERVICES.filter((item) => item.slug !== slug).map((item) => (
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
      </div>
      <ProjectInquiry />
    </main>
  );
}
