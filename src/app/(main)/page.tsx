import { HomeAbout } from "@/components/main/home-about";
import { HomeCaseStudies } from "@/components/main/home-case-studies";
import { HomeFaq } from "@/components/main/home-faq";
import { HomeHero } from "@/components/main/home-hero";
import { HomeIndustries } from "@/components/main/home-industries";
import { HomeProcess } from "@/components/main/home-process";
import { HomeServices } from "@/components/main/home-services";
import { HomeTechStack } from "@/components/main/home-tech-stack";
import { pageMetadata } from "@/lib/page-metadata";

import {
  getPublicCaseStudies,
  getPublicServices,
} from "@/services/site-content";

export const metadata = pageMetadata({
  title: "Software Design & Development Studio",
  description:
    "ZentoNest designs and builds websites, mobile apps, and custom software for startups and growing teams.",
  path: "/",
  image: {
    src: "/images/studio-hero.webp",
    alt: "Software design team at work",
  },
});

export default async function HomePage() {
  const [services, studies] = await Promise.all([
    getPublicServices(),
    getPublicCaseStudies(),
  ]);
  const featured = studies.filter((study) => study.featured);
  return (
    <main>
      <HomeHero services={services} />
      <HomeServices services={services} />
      <HomeIndustries />
      <HomeAbout />
      {featured.length ? <HomeCaseStudies studies={featured} /> : null}
      <HomeProcess />
      <HomeTechStack />
      <HomeFaq />
    </main>
  );
}
