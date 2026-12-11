import { Clock, Mail } from "lucide-react";
import Link from "next/link";

import { ContactChannels } from "@/components/main/contact-channels";
import { ContactInquiryForm } from "@/components/main/contact-inquiry-form";
import { HomeFaq } from "@/components/main/home-faq";
import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { MeetingScheduler } from "@/components/main/meeting-scheduler";
import { RevealBlock } from "@/components/main/scroll-motion";
import { WaveText } from "@/components/main/wave-text";
import { getUpcomingBookingDates } from "@/lib/booking-dates";
import { pageMetadata } from "@/lib/page-metadata";
import { getUpcomingBookedSlots } from "@/services/bookings";
import { getSiteSettings } from "@/services/site-settings";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with ZentoNest about product design, web development, mobile apps, or custom software.",
  path: "/contact",
});

export default async function ContactPage() {
  const dates = getUpcomingBookingDates();
  const fromDate = dates[0]?.isoDate ?? "";
  const toDate = dates[dates.length - 1]?.isoDate ?? fromDate;

  const [settings, bookedSlots] = await Promise.all([
    getSiteSettings(),
    fromDate ? getUpcomingBookedSlots(fromDate, toDate) : Promise.resolve([]),
  ]);

  return (
    <main>
      <section
        aria-labelledby="contact-title"
        className="bg-brand-surface px-4 py-12 text-brand-surface-foreground sm:px-5 sm:py-18"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 lg:gap-14">
          <div>
            <HomeSectionHeading
              id="contact-title"
              level={1}
              label="Contact ZentoNest"
              title="Let’s talk about your project"
              description="Share the problem you’re solving, who the product is for, and when you’d like to start."
              variant="brand"
            />
            {settings.responseTime || settings.studioEmail ? (
              <div className="mt-5 flex flex-wrap gap-3 text-xs text-brand-surface-muted sm:text-sm">
                {settings.responseTime ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-surface-border px-3 py-1">
                    <Clock
                      aria-hidden="true"
                      className="size-3.5 text-brand-surface-accent"
                    />
                    {settings.responseTime}
                  </span>
                ) : null}
                {settings.studioEmail ? (
                  <a
                    href={`mailto:${settings.studioEmail}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-surface-border px-3 py-1 transition-colors hover:border-brand-surface-accent hover:text-brand-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
                  >
                    <Mail
                      aria-hidden="true"
                      className="size-3.5 text-brand-surface-accent"
                    />
                    {settings.studioEmail}
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
          <RevealBlock direction="left" delay={0.14}>
            <div className="rounded-2xl border border-brand-surface-border p-5 sm:p-6">
              <h2 className="text-xl font-extrabold">
                What to include in your brief
              </h2>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-brand-surface-muted marker:text-brand-surface-accent">
                <li>The workflow or customer problem you want to improve</li>
                <li>Any existing designs, tools, or integrations</li>
                <li>Your launch timeline and budget range, if known</li>
              </ul>
            </div>
          </RevealBlock>
        </div>
      </section>

      <section
        aria-label="Contact options"
        className="mx-auto max-w-6xl px-4 pt-8 sm:px-5 sm:pt-12"
      >
        <ContactChannels settings={settings} />
        <Link
          href="#faq"
          className="mt-5 inline-block text-sm font-semibold text-link hover:underline"
        >
          Read answers to common project questions
        </Link>
      </section>

      <section
        aria-labelledby="schedule-meeting"
        className="mx-auto max-w-6xl px-4 pt-10 sm:px-5 sm:pt-14"
      >
        <div className="mb-4">
          <h2
            id="schedule-meeting"
            className="scroll-mt-24 text-2xl font-extrabold text-heading sm:text-3xl"
          >
            <WaveText>Schedule a meeting</WaveText>
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Choose an open date and time slot that works for you.
          </p>
        </div>
        <MeetingScheduler
          dates={dates}
          initialBookedSlots={bookedSlots}
          bookingNote={settings.bookingNote}
        />
      </section>

      <section
        aria-labelledby="brief-title"
        className="mx-auto max-w-6xl px-4 pt-10 sm:px-5 sm:pt-14"
      >
        <RevealBlock className="max-w-2xl rounded-2xl border bg-card p-5 sm:p-7">
          <h2
            id="brief-title"
            className="mb-5 scroll-mt-24 text-2xl font-extrabold text-heading"
          >
            <WaveText>Send a project brief</WaveText>
          </h2>
          <ContactInquiryForm />
        </RevealBlock>
      </section>
      <HomeFaq />
    </main>
  );
}
