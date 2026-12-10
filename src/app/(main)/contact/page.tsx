import type { Metadata } from "next";
import Link from "next/link";

import { HomeFaq } from "@/components/main/home-faq";
import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Contact | ZentoNest" };

export default function ContactPage() {
  return (
    <main>
      <section
        aria-labelledby="contact-title"
        className="mx-auto max-w-5xl px-4 pt-14 sm:px-5 sm:pt-18"
      >
        <HomeSectionHeading
          id="contact-title"
          level={1}
          label="Contact ZentoNest"
          title="Plan your project with ZentoNest"
          description="Share the problem you’re solving, who the product is for, and when you’d like to start."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card id="book" className="scroll-mt-24">
            <CardContent className="space-y-3">
              <h2 className="text-xl font-bold text-heading">Book a call</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Online booking is currently unavailable.
              </p>
            </CardContent>
          </Card>
          <Card id="call" className="scroll-mt-24">
            <CardContent className="space-y-3">
              <h2 className="text-xl font-bold text-heading">Call now</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                A direct phone number is currently unavailable.
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="mt-5 text-center">
          <Link
            href="#faq"
            className="text-sm font-semibold text-link hover:underline"
          >
            Learn what to prepare before contacting us
          </Link>
        </div>
      </section>
      <HomeFaq />
    </main>
  );
}
