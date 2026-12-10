import type { Metadata } from "next";

import { HomeAbout } from "@/components/main/home-about";
import { HomeProcess } from "@/components/main/home-process";
import { HomeTechStack } from "@/components/main/home-tech-stack";

export const metadata: Metadata = { title: "About | ZentoNest" };

export default function AboutPage() {
  return (
    <main>
      <HomeAbout standalone />
      <HomeProcess />
      <HomeTechStack />
    </main>
  );
}
