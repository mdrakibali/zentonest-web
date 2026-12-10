import { HomeAbout } from "@/components/main/home-about";
import { HomeCaseStudies } from "@/components/main/home-case-studies";
import { HomeFaq } from "@/components/main/home-faq";
import { HomeHero } from "@/components/main/home-hero";
import { HomeIndustries } from "@/components/main/home-industries";
import { HomeProcess } from "@/components/main/home-process";
import { HomeProjects } from "@/components/main/home-projects";
import { HomeServices } from "@/components/main/home-services";
import { HomeTechStack } from "@/components/main/home-tech-stack";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <HomeServices />
      <HomeIndustries />
      <HomeAbout />
      <HomeCaseStudies />
      <HomeProcess />
      <HomeTechStack />
      <HomeProjects />
      <HomeFaq />
    </main>
  );
}
