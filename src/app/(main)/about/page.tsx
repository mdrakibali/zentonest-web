import { HomeAbout } from "@/components/main/home-about";
import { HomeProcess } from "@/components/main/home-process";
import { HomeTechStack } from "@/components/main/home-tech-stack";
import { ProjectInquiry } from "@/components/main/project-inquiry";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Meet the ZentoNest software studio and learn how we plan, design, build, and support digital products.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <HomeAbout standalone />
      <HomeProcess />
      <HomeTechStack />
      <ProjectInquiry />
    </main>
  );
}
