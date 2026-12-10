import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { CASE_STUDIES, findCaseStudy } from "@/lib/case-studies";
import { CASE_STUDY_DETAILS } from "@/mocks/case-study-details.mock";

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = findCaseStudy(slug);
  return study
    ? { title: `${study.title} | ZentoNest`, description: study.summary }
    : {};
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = findCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const { brief, approach } = CASE_STUDY_DETAILS[study.id];

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-5 lg:py-20">
      <Link
        href="/case-studies"
        className="mb-5 inline-flex text-sm font-semibold text-link hover:underline"
      >
        All case studies
      </Link>
      <HomeSectionHeading
        id="case-study-title"
        level={1}
        label={`Concept study · ${study.category}`}
        title={study.title}
        description={study.summary}
        align="start"
      />
      <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-2xl bg-muted sm:mt-10">
        <Image
          src={study.image.src}
          alt={study.image.alt}
          fill
          sizes="(min-width: 1024px) 984px, calc(100vw - 32px)"
          className="object-cover"
        />
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-9">
        <section>
          <h2 className="text-xl font-bold text-heading">The challenge</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{brief}</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-heading">
            The proposed approach
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            {approach}
          </p>
        </section>
      </div>
    </main>
  );
}
