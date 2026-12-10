"use client";

import { RefreshCw } from "lucide-react";
import { useEffect } from "react";

import { StatusPage } from "@/components/shared/status-page";
import { Button, LinkButton } from "@/components/ui/button";

type RouteErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function RouteError({ error, reset }: RouteErrorProps) {
  useEffect(() => {
    console.error("ZentoNest route error:", error);
  }, [error]);

  return (
    <StatusPage
      label="Page error"
      imageSrc="/images/about-studio.webp"
      title="We couldn’t load this page"
      description="Give it another try. You can also go back to the home page and continue from there."
    >
      <Button onClick={reset} variant="cta" className="rounded-full">
        <RefreshCw aria-hidden="true" /> Try again
      </Button>
      <LinkButton href="/" variant="outline" className="rounded-full">
        Back to home
      </LinkButton>
    </StatusPage>
  );
}
