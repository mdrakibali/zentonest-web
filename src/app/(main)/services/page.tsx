import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { ProjectInquiry } from "@/components/main/project-inquiry";
import { RevealStagger } from "@/components/main/scroll-motion";
import { ServiceDirectoryCard } from "@/components/main/service-directory-card";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublicServices } from "@/services/site-content";

export const metadata = pageMetadata({
  title: "Software & Design Services",
  description:
    "ZentoNest offers product design, web and mobile development, custom software, cloud deployment, and ongoing support.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getPublicServices();
  return (
    <main>
      <div className="bg-secondary px-4 py-12 sm:px-5 sm:py-18">
        <div className="mx-auto max-w-6xl">
          <HomeSectionHeading
            id="services-page-title"
            level={1}
            label="Services"
            title="Design, development, and support for your product"
            description="Get help with a specific part of your project or work with us from the first prototype through launch."
            align="start"
          />
        </div>
      </div>
      <RevealStagger
        as="ul"
        stagger={0.07}
        className="mx-auto grid max-w-6xl gap-5 px-4 py-10 sm:grid-cols-2 sm:px-5 sm:py-14 lg:grid-cols-3"
      >
        {services.map((service) => (
          <ServiceDirectoryCard key={service.id} service={service} />
        ))}
      </RevealStagger>
      <ProjectInquiry />
    </main>
  );
}
