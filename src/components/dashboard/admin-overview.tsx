import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  FolderKanban,
  Plus,
  SlidersHorizontal,
} from "lucide-react";

import { AdminHeading } from "@/components/dashboard/admin-heading";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type AdminOverviewProps = {
  caseStudies: number;
  services: number;
  industries: number;
  inquiries: number;
  latest: { id: string; name: string; subject: string }[];
};

export function AdminOverview({
  caseStudies,
  services,
  industries,
  inquiries,
  latest,
}: AdminOverviewProps) {
  const sections = [
    {
      title: "Case Studies",
      count: caseStudies,
      href: "/dashboard/content/case-studies",
      image: "/images/case-study-stockroom.webp",
      caption: "Portfolio and project stories",
    },
    {
      title: "Services",
      count: services,
      href: "/dashboard/content/services",
      image: "/images/service-web-development.webp",
      caption: "Offerings and service pages",
    },
    {
      title: "Industries",
      count: industries,
      href: "/dashboard/content/industries",
      image: "/images/about-studio.webp",
      caption: "Industry cards and logos",
    },
  ];

  return (
    <>
      <AdminHeading
        title="Overview"
        description="Manage your website content and review incoming briefs."
        action={
          <LinkButton href="/dashboard/content/case-studies/new" variant="cta">
            <Plus data-icon="inline-start" /> New case study
          </LinkButton>
        }
      />
      <section aria-labelledby="website-content-title" className="mb-6">
        <h2
          id="website-content-title"
          className="mb-3 text-lg font-bold text-heading"
        >
          Website content
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {sections.map(({ title, count, href, image, caption }) => (
            <li key={href} className="min-w-0">
              <Link
                href={href}
                className="group block h-full overflow-hidden rounded-2xl border bg-card text-card-foreground transition-colors hover:border-link/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="relative aspect-[2.4/1] overflow-hidden bg-secondary">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 640px) 30vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h3 className="font-bold text-heading">{title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {caption}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="tabular-nums"
                    aria-label={`${count} entries`}
                  >
                    {count}
                  </Badge>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <Card>
          <CardHeader>
            <CardTitle>Recent inquiries</CardTitle>
            <CardDescription>
              {inquiries
                ? `${inquiries} awaiting review`
                : "No inquiries awaiting review"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {latest.length ? (
              <ul className="divide-y">
                {latest.map(({ id, name, subject }) => (
                  <li
                    key={id}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-sm"
                  >
                    <Link
                      className="min-w-0 font-semibold text-link wrap-anywhere hover:underline"
                      href={`/dashboard/inquiries/${id}`}
                    >
                      {subject}
                    </Link>
                    <span className="min-w-0 text-muted-foreground wrap-anywhere">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                New contact briefs will appear here.
              </p>
            )}
            <LinkButton
              href="/dashboard/inquiries"
              size="sm"
              variant="outline"
              className="mt-3"
            >
              View inquiries
            </LinkButton>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle>Studio tools</CardTitle>
          </CardHeader>
          <CardContent className="divide-y">
            <Link
              href="/dashboard/bookings"
              className="flex items-center gap-2 rounded-md py-2.5 text-sm font-semibold hover:text-link focus-visible:outline-2 focus-visible:outline-ring"
            >
              <CalendarDays className="size-4" aria-hidden="true" /> Scheduled
              Meetings
              <ArrowUpRight className="ms-auto size-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-2 rounded-md py-2.5 text-sm font-semibold hover:text-link focus-visible:outline-2 focus-visible:outline-ring"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" /> Site
              Settings
              <ArrowUpRight className="ms-auto size-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard/projects"
              className="flex items-center gap-2 rounded-md py-2.5 text-sm font-semibold hover:text-link focus-visible:outline-2 focus-visible:outline-ring"
            >
              <FolderKanban className="size-4" aria-hidden="true" /> Studio
              Pipeline
              <ArrowUpRight className="ms-auto size-3.5" aria-hidden="true" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
