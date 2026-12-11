import Image from "next/image";
import Link from "next/link";

import { ContactActions } from "@/components/main/contact-actions";
import { DesktopNavigation } from "@/components/main/desktop-navigation";
import { MobileNavigation } from "@/components/main/mobile-navigation";

import { getServiceNavigation } from "@/services/site-content";

export async function SiteHeader() {
  const services = await getServiceNavigation();
  return (
    <header className="sticky top-0 z-40 border-b border-brand-surface-border/60 bg-brand-surface/95 text-brand-surface-foreground backdrop-blur-md">
      <div
        id="site-header-container"
        className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-5"
      >
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
        >
          <Image
            src="/images/zentonest-wordmark.webp"
            alt="ZentoNest home"
            width={144}
            height={48}
            className="h-auto w-30 sm:w-36"
          />
        </Link>

        <DesktopNavigation services={services} />
        <div className="flex shrink-0 items-center gap-1.5">
          <ContactActions />
          <MobileNavigation services={services} />
        </div>
      </div>
    </header>
  );
}
