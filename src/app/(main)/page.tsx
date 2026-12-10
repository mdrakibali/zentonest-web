import { HomeAbout } from "@/components/main/home-about";
import { HomeHero } from "@/components/main/home-hero";
import { HomeServices } from "@/components/main/home-services";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <HomeServices />
      <HomeAbout />
    </main>
  );
}
