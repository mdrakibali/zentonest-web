import { CalendarDays, Phone } from "lucide-react";
import Link from "next/link";

import { ContactInquiryForm } from "@/components/main/contact-inquiry-form";
import { HomeFaq } from "@/components/main/home-faq";
import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with ZentoNest about product design, web development, mobile apps, or custom software.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <section
        aria-labelledby="contact-title"
        className="bg-brand-surface px-4 py-12 text-brand-surface-foreground sm:px-5 sm:py-18"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 lg:gap-14">
          <HomeSectionHeading
            id="contact-title"
            level={1}
            label="Contact ZentoNest"
            title="Let’s talk about your project"
            description="Share the problem you’re solving, who the product is for, and when you’d like to start."
            variant="brand"
          />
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
        </div>
      </section>
      <section
        aria-label="Contact options"
        className="mx-auto max-w-6xl px-4 pt-8 sm:px-5 sm:pt-12"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div
            id="book"
            className="scroll-mt-24 rounded-2xl border border-border bg-card p-5"
          >
            <CalendarDays aria-hidden="true" className="size-6 text-link" />
            <h2 className="mt-3 text-xl font-bold text-heading">Book a call</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Online booking is currently unavailable.
            </p>
          </div>
          <div
            id="call"
            className="scroll-mt-24 rounded-2xl border border-border bg-card p-5"
          >
            <Phone aria-hidden="true" className="size-6 text-link" />
            <h2 className="mt-3 text-xl font-bold text-heading">Call now</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A direct phone number is currently unavailable.
            </p>
          </div>
        </div>
        <Link
          href="#faq"
          className="mt-5 inline-block text-sm font-semibold text-link hover:underline"
        >
          Read answers to common project questions
        </Link>
      </section>
      <section
        aria-labelledby="brief-title"
        className="mx-auto max-w-6xl px-4 pt-10 sm:px-5 sm:pt-14"
      >
        <div className="max-w-2xl rounded-2xl border bg-card p-5 sm:p-7">
          <h2
            id="brief-title"
            className="mb-5 text-2xl font-extrabold text-heading"
          >
            Send a project brief
          </h2>
          <ContactInquiryForm />
        </div>
      </section>
      <HomeFaq />
    </main>
  );
}
