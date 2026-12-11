import { ArrowUpRight, CalendarDays, MessageCircle, Phone } from "lucide-react";

import {
  RevealStagger,
  RevealStaggerItem,
} from "@/components/main/scroll-motion";
import { buttonVariants, LinkButton } from "@/components/ui/button";
import {
  buildTelHref,
  buildWhatsappHref,
  normalizeHttpsUrl,
} from "@/lib/contact-links";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/content.type";

export function ContactChannels({ settings }: { settings: SiteSettings }) {
  const calendlyHref = normalizeHttpsUrl(settings.calendlyUrl);
  const whatsappHref = buildWhatsappHref(
    settings.whatsappNumber,
    settings.whatsappMessage,
  );
  const telHref = buildTelHref(settings.phoneDisplay);

  return (
    <RevealStagger stagger={0.07} className="grid gap-4 md:grid-cols-3">
      <RevealStaggerItem
        id="book"
        hoverY={-4}
        className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-border bg-card p-5 motion-safe:transition-colors hover:border-link/45"
      >
        <div>
          <span className="grid size-11 place-items-center rounded-xl bg-secondary text-link">
            <CalendarDays aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-4 text-xl font-bold text-heading">
            Book a meeting
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {settings.bookingNote ||
              "Pick a 20-minute slot to discuss scope, timeline, and next steps."}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <LinkButton
            href="#schedule-meeting"
            variant="cta"
            className="rounded-full"
          >
            Pick a date & time
          </LinkButton>
          {calendlyHref ? (
            <a
              href={calendlyHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "rounded-full",
              )}
            >
              Calendly
              <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
            </a>
          ) : null}
        </div>
      </RevealStaggerItem>

      <RevealStaggerItem
        id="whatsapp"
        hoverY={-4}
        className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-border bg-card p-5 motion-safe:transition-colors hover:border-link/45"
      >
        <div>
          <span className="grid size-11 place-items-center rounded-xl bg-secondary text-link">
            <MessageCircle aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-4 text-xl font-bold text-heading">
            Chat on WhatsApp
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Send quick project questions, links, or voice notes directly on
            WhatsApp.
          </p>
        </div>
        <div className="mt-5">
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "cta" }), "rounded-full")}
            >
              Message on WhatsApp
              <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
            </a>
          ) : (
            <LinkButton
              href="#brief-title"
              variant="outline"
              className="rounded-full"
            >
              Send a brief instead
            </LinkButton>
          )}
        </div>
      </RevealStaggerItem>

      <RevealStaggerItem
        id="call"
        hoverY={-4}
        className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-border bg-card p-5 motion-safe:transition-colors hover:border-link/45"
      >
        <div>
          <span className="grid size-11 place-items-center rounded-xl bg-secondary text-link">
            <Phone aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-4 text-xl font-bold text-heading">Direct call</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {settings.responseTime ||
              "Speak directly with the studio team about your timeline and requirements."}
          </p>
        </div>
        <div className="mt-5">
          {telHref ? (
            <a
              href={telHref}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "rounded-full font-bold",
              )}
            >
              <Phone aria-hidden="true" data-icon="inline-start" />
              Call {settings.phoneDisplay}
            </a>
          ) : (
            <LinkButton
              href="#brief-title"
              variant="outline"
              className="rounded-full"
            >
              Send a brief instead
            </LinkButton>
          )}
        </div>
      </RevealStaggerItem>
    </RevealStagger>
  );
}
