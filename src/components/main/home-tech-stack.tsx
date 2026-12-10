import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { TechnologyTile } from "@/components/main/technology-tile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TECHNOLOGY_CATEGORIES } from "@/constants/technology.constant";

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
          <TabsList
            aria-label="Technology categories"
            variant="navigation"
            className="mx-auto max-w-full"
          >
            {TECHNOLOGY_CATEGORIES.map(({ id, label }) => (
              <TabsTrigger key={id} value={id}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>

          {TECHNOLOGY_CATEGORIES.map(({ id, tools }) => (
            <TabsContent
              key={id}
              value={id}
              className="rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
                {tools.map((tool) => (
                  <TechnologyTile key={tool} technology={tool} category={id} />
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
