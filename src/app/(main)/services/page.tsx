import type { Metadata } from "next";

import { HomeServices } from "@/components/main/home-services";

export const metadata: Metadata = { title: "Services | ZentoNest" };

export default function ServicesPage() {
  return (
    <main className="pt-8 sm:pt-12">
      <HomeServices standalone />
    </main>
  );
}
