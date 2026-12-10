import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { IndustryIcon } from "@/components/main/industry-icon";
import { Card, CardHeader } from "@/components/ui/card";
import { INDUSTRIES } from "@/constants/industries.constant";

export function HomeIndustries({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="scroll-mt-6 bg-background bg-linear-to-b from-secondary/65 to-background to-60% py-14 text-foreground sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-5">
        <HomeSectionHeading
          id="industries-title"
          label="Industry focus"
          level={standalone ? 1 : 2}
          title={
            <>
              Custom software for{" "}
              <span className="sm:block">the way your industry works</span>
            </>
          }
        />

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIES.map(({ icon, name }) => (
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
