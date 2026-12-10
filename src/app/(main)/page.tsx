import { HomeAbout } from "@/components/main/home-about";
import { HomeHero } from "@/components/main/home-hero";
import { HomeProcess } from "@/components/main/home-process";
import { HomeServices } from "@/components/main/home-services";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <HomeServices />
      <HomeAbout />
      <HomeProcess />
    </main>
  );
}
