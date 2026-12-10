import Image from "next/image";

const services = ["Web design", "Web development", "UI/UX design"];

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate bg-background pb-10 text-brand-surface-foreground sm:pb-14"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-20 -z-10 bg-brand-surface sm:bottom-32 lg:bottom-40"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="flex flex-col items-center px-1 pt-12 pb-10 text-center sm:pt-16 sm:pb-12 lg:pt-20">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-brand-surface-muted sm:text-sm">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-brand-surface-accent"
            />
            Digital design agency
          </p>

          <h1
            id="hero-title"
            className="mt-4 max-w-4xl text-[clamp(2.25rem,5.8vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.06em] text-balance"
          >
            We design and build{" "}
            <span className="block text-brand-surface-accent">
              websites with purpose.
            </span>
          </h1>

          <p className="mt-5 max-w-[47ch] text-sm leading-relaxed text-pretty text-brand-surface-muted sm:text-base">
            ZentoNest brings design and development together to create websites
            that make it easier for customers to understand what you do.
          </p>

          <ul
            id="services"
            aria-label="Services"
            className="mt-6 flex scroll-mt-6 flex-wrap justify-center gap-2"
          >
            {services.map((service) => (
              <li
                key={service}
                className="rounded-full border border-brand-surface-border px-3 py-1.5 text-xs font-medium text-brand-surface-foreground sm:px-4"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div
          id="studio"
          className="relative aspect-[4/3] scroll-mt-4 overflow-hidden rounded-2xl bg-brand-surface ring-1 ring-brand-surface-border/60 sm:aspect-[21/10]"
        >
          <Image
            src="/images/studio-hero.webp"
            alt="Two designers collaborating at a monitor in a studio"
            fill
            sizes="(min-width: 1152px) 1112px, (min-width: 640px) calc(100vw - 40px), calc(100vw - 32px)"
            preload
            className="object-cover object-[65%_50%] sm:object-center"
          />
        </div>
      </div>
    </section>
  );
}
