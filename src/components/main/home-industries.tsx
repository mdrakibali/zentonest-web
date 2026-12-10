import {
  IndustryIcon,
  type IndustryIconName,
} from "@/components/main/industry-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";

const industries = [
  { name: "Travel & Hospitality", icon: "travel" },
  { name: "Media & Entertainment", icon: "media" },
  { name: "Logistics & Shipping", icon: "logistics" },
  { name: "Energy & Utilities", icon: "energy" },
  { name: "Mortgage & Lending", icon: "mortgage" },
  { name: "Food & Beverage", icon: "food" },
  { name: "Automotive", icon: "automotive" },
  { name: "Sports", icon: "sports" },
  { name: "Finance", icon: "finance" },
  { name: "Banking & Payment", icon: "banking" },
  { name: "Aviation", icon: "aviation" },
  { name: "Construction", icon: "construction" },
  { name: "E-learning & Education", icon: "education" },
  { name: "Oil & Gas", icon: "oil" },
  { name: "Fintech", icon: "fintech" },
  { name: "Real Estate", icon: "realEstate" },
  { name: "Healthcare", icon: "health" },
  { name: "Retail/FMCG", icon: "retail" },
] satisfies { name: string; icon: IndustryIconName }[];

export function HomeIndustries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="scroll-mt-6 bg-background bg-linear-to-b from-secondary/65 to-background to-60% py-14 text-foreground sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-5">
        <header className="text-center">
          <Badge
            variant="outline"
            className="rounded-full border-success/60 px-3 font-medium text-success"
          >
            Custom software
          </Badge>
          <h2
            id="industries-title"
            className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-balance text-heading sm:text-5xl"
          >
            Industries We Build For
          </h2>
        </header>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 lg:grid-cols-6">
          {industries.map(({ icon, name }) => (
            <li key={name}>
              <Card
                size="sm"
                className="h-full min-h-32 rounded-xl text-center"
              >
                <CardHeader className="justify-items-center gap-3.5 px-2 sm:px-3">
                  <IndustryIcon name={icon} />
                  <h3 className="max-w-[15ch] text-[13px] leading-snug font-semibold text-balance">
                    {name}
                  </h3>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
