import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { ProcessTimeline } from "@/components/main/process-timeline";

export function HomeProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="scroll-mt-6 bg-background py-14 text-foreground sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <HomeSectionHeading
          id="process-title"
          label="How it works"
          title={
            <>
              Our working <span className="text-link">process</span>
            </>
          }
          description="From the first conversation to launch, you’ll know what we’re working on and when we’ll ask for your feedback."
        />

        <ProcessTimeline />
      </div>
    </section>
  );
}
