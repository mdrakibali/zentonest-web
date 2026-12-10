import { ClipboardList, CodeXml, Lightbulb, Rocket } from "lucide-react";

const processSteps = [
  {
    icon: ClipboardList,
    title: "Discovery",
    description:
      "We learn what your users need and agree on the goals and scope before work begins.",
  },
  {
    icon: Lightbulb,
    title: "Design",
    description:
      "We map the key user journeys and share a clickable prototype for feedback.",
  },
  {
    icon: CodeXml,
    title: "Development",
    description:
      "We build and test in stages so you can review working features as they take shape.",
  },
  {
    icon: Rocket,
    title: "Launch & support",
    description:
      "We deploy the product, hand it over to your team, and help resolve issues after launch.",
  },
];

export function HomeProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="scroll-mt-6 bg-background py-14 text-foreground sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <header className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            How it works
          </p>
          <h2
            id="process-title"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-heading sm:text-5xl"
          >
            Our working <span className="text-link">process</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[49ch] text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
            From the first conversation to launch, you’ll know what we’re
            working on and when we’ll ask for your feedback.
          </p>
        </header>

        <ol className="relative mx-auto mt-9 grid max-w-lg gap-6 md:mt-12 md:max-w-none md:grid-cols-4 md:gap-0 md:before:absolute md:before:inset-x-[12.5%] md:before:top-7 md:before:border-t md:before:border-dashed md:before:border-ring/40">
          {processSteps.map(({ icon: Icon, title, description }, index) => (
            <li
              key={title}
              className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-x-4 before:absolute before:start-7 before:top-14 before:-bottom-6 before:border-s before:border-dashed before:border-ring/40 last:before:hidden md:flex md:flex-col md:items-center md:px-3 md:text-center md:before:hidden lg:px-5"
            >
              <span className="relative grid size-14 place-items-center rounded-full bg-cta text-cta-foreground">
                <Icon aria-hidden="true" className="size-6" />
              </span>

              <div className="pt-1 md:pt-4">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Step {index + 1}
                </p>
                <h3 className="mt-1.5 text-lg leading-tight font-bold tracking-tight text-heading lg:text-xl">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
