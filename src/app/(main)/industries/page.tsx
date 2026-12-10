import { HomeIndustries } from "@/components/main/home-industries";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Education & Portfolio Websites",
  description:
    "ZentoNest designs and builds websites for schools, colleges, madrasas, universities, and professional portfolios.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <main>
      <HomeIndustries standalone />
    </main>
  );
}
