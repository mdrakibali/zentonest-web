import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { TechnologyTile } from "@/components/main/technology-tile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TECHNOLOGY_CATEGORIES } from "@/constants/technology.constant";
import { cn } from "@/lib/utils";

export function HomeTechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      className="scroll-mt-6 bg-background py-14 text-foreground sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <HomeSectionHeading
          id="tech-stack-title"
          label="Our tech stack"
          title="Tools for building and running software"
        />

        <Tabs defaultValue="web" className="mt-7 gap-5 sm:mt-9 sm:gap-8">
          <div className="overflow-x-auto px-1 py-2">
            <TabsList
              aria-label="Technology categories"
              variant="line"
              className="mx-auto flex min-h-10 min-w-max gap-1.5 sm:gap-4"
            >
              {TECHNOLOGY_CATEGORIES.map(({ id, label }) => (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="px-2.5 after:bg-link data-active:text-link sm:px-4"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {TECHNOLOGY_CATEGORIES.map(({ id, tools }) => (
            <TabsContent
              key={id}
              value={id}
              className="rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <ul
                className={cn(
                  "grid gap-2.5 sm:gap-3",
                  tools.length === 1
                    ? "mx-auto w-full max-w-44"
                    : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
                )}
              >
                {tools.map((tool) => (
                  <TechnologyTile key={tool} technology={tool} />
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
