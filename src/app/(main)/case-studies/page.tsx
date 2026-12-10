import { CaseStudyDirectory } from "@/components/main/case-study-directory";
import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { getPublicCaseStudies } from "@/services/site-content";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Case Studies",
  description:
    "Explore ZentoNest’s software and design case studies, from customer-facing websites and mobile apps to platforms for internal teams.",
  path: "/case-studies",
});

export default async function CaseStudiesPage() {
  const studies = (await getPublicCaseStudies()).map(
    ({ id, title, category, format, summary, image }) => ({
      id,
      title,
      category,
      format,
      summary,
      image,
    }),
  );
  return (
    <main className="bg-background pb-12 sm:pb-20">
      <div className="border-b border-border bg-secondary px-4 py-12 sm:px-5 sm:py-17">
        <div className="mx-auto max-w-6xl">
          <HomeSectionHeading
            id="case-studies-page-title"
            level={1}
            label="Selected work"
            title="Case studies"
            description="Explore the problem behind each concept and how we would approach the design and development."
            align="start"
          />
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pt-7 sm:px-5 sm:pt-10">
        <CaseStudyDirectory studies={studies} />
      </div>
    </main>
  );
}
