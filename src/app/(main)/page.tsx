import { HomeAbout } from "@/components/main/home-about";
import { HomeCaseStudies } from "@/components/main/home-case-studies";
import { HomeHero } from "@/components/main/home-hero";
import { HomeIndustries } from "@/components/main/home-industries";
import { HomeProcess } from "@/components/main/home-process";
import { HomeServices } from "@/components/main/home-services";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <HomeServices />
      <HomeIndustries />
      <HomeAbout />
      <HomeCaseStudies />
      <HomeProcess />
    </main>
  );
}
