import { notFound } from "next/navigation";

import { CaseStudyContent } from "@/components/main/case-study-content";
import { CaseStudySidebar } from "@/components/main/case-study-sidebar";
import { DetailHero } from "@/components/main/detail-hero";
import { NextStudyLink } from "@/components/main/next-study-link";
import { ProjectInquiry } from "@/components/main/project-inquiry";
import { getPublicCaseStudies } from "@/services/site-content";
import { pageMetadata } from "@/lib/page-metadata";

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const studies = await getPublicCaseStudies();
  const study = studies.find((item) => item.id === slug);

  if (!study) notFound();

  return pageMetadata({
    title: `${study.title} Case Study`,
    description: study.summary,
    path: `/case-studies/${study.id}`,
    image: study.image,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const studies = await getPublicCaseStudies();
  const study = studies.find((item) => item.id === slug);

  if (!study) notFound();

  const nextStudy =
    studies.length > 1
      ? studies[(studies.indexOf(study) + 1) % studies.length]
      : null;

  return (
    <main>
      <article>
        <DetailHero
          parent={{ href: "/case-studies", label: "Case Studies" }}
          title={study.title}
          description={study.summary}
          image={study.image}
          jumpLink={{ href: "#study-overview", label: "Read the study" }}
        />
        <div className="mx-auto grid max-w-5xl items-start gap-8 px-4 py-10 sm:px-5 sm:py-14 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
          <CaseStudySidebar category={study.category} scope={study.scope} />
          <CaseStudyContent {...study} />
        </div>
        <div className="px-4 sm:px-5">
          {nextStudy ? <NextStudyLink study={nextStudy} /> : null}
        </div>
      </article>
      <ProjectInquiry />
    </main>
  );
}
