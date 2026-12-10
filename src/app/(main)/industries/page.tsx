import { HomeIndustries } from "@/components/main/home-industries";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "Explore the industries ZentoNest serves with websites, apps, and custom software, including education, healthcare, retail, finance, and logistics.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <main>
      <HomeIndustries standalone />
    </main>
  );
}
