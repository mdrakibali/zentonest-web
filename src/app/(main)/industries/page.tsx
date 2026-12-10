import type { Metadata } from "next";

import { HomeIndustries } from "@/components/main/home-industries";

export const metadata: Metadata = { title: "Industries | ZentoNest" };

export default function IndustriesPage() {
  return (
    <main>
      <HomeIndustries standalone />
    </main>
  );
}
