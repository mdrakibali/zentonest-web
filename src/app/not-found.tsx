import { ArrowLeft } from "lucide-react";

import { StatusPage } from "@/components/shared/status-page";
import { LinkButton } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <StatusPage
      label="404 · Page not found"
      imageSrc="/images/studio-hero.webp"
      title="We couldn’t find that page"
      description="The address may have changed. Head back home or explore the websites and software we build."
    >
      <LinkButton href="/" variant="cta" className="rounded-full">
        <ArrowLeft aria-hidden="true" /> Back to home
      </LinkButton>
      <LinkButton href="/services" variant="outline" className="rounded-full">
        Explore services
      </LinkButton>
    </StatusPage>
  );
}
