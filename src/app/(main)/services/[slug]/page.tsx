import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { SERVICES } from "@/constants/services.constant";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  return service
    ? {
        title: `${service.title} | ZentoNest`,
        description: service.menuDescription,
      }
    : {};
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-5 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12 lg:py-20">
      <div>
        <Link
          href="/services"
          className="mb-5 inline-flex text-sm font-semibold text-link hover:underline"
        >
          All services
        </Link>
        <HomeSectionHeading
          id="service-title"
          level={1}
          label="Our services"
          title={service.title}
          description={service.description}
          align="start"
        />
        <ul aria-label="Capabilities" className="mt-5 flex flex-wrap gap-2">
          {service.capabilities.map((capability) => (
            <li
              key={capability}
              className="rounded-full border border-border px-3 py-1.5 text-sm font-medium"
            >
              {capability}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
        <Image
          src={`/images/${service.id}.webp`}
          alt=""
          fill
          sizes="(min-width: 1152px) 530px, (min-width: 1024px) 48vw, calc(100vw - 32px)"
          className="object-cover"
        />
      </div>
    </main>
  );
}
