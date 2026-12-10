import Link from "next/link";
import { ArrowUpRight, FilePenLine, Images, Inbox, Wrench } from "lucide-react";

import { AdminHeading } from "@/components/dashboard/admin-heading";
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
  inquiries: number;
  media: number | string;
  latest: { id: string; name: string; subject: string }[];
};

export function AdminOverview({
  caseStudies,
  services,
  inquiries,
  media,
  latest,
}: AdminOverviewProps) {
  const sections = [
    {
      label: "Case Studies",
      count: caseStudies,
      description: "Published and draft studies",
      href: "/dashboard/content/case-studies",
      icon: FilePenLine,
    },
    {
      label: "Services",
      count: services,
      description: "Published and draft services",
      href: "/dashboard/content/services",
      icon: Wrench,
    },
    {
      label: "New inquiries",
      count: inquiries,
      description: "Contact briefs awaiting review",
      href: "/dashboard/inquiries",
      icon: Inbox,
    },
    {
      label: "Media files",
      count: media,
      description: "Files in the studio library",
      href: "/dashboard/media",
      icon: Images,
    },
  ];

  return (
    <>
      <AdminHeading
        title="Overview"
        description="Manage case studies, services, incoming briefs and media."
      />
      <section className="mb-5 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-brand-surface p-5 text-brand-surface-foreground sm:p-7">
        <div>
          <h2 className="text-xl font-extrabold sm:text-2xl">Case Studies</h2>
          <p className="mt-1 text-sm text-brand-surface-muted">
            Write a case study and publish it when it’s ready.
          </p>
        </div>
        <LinkButton href="/dashboard/content/case-studies/new" variant="cta">
          New case study <ArrowUpRight data-icon="inline-end" />
        </LinkButton>
      </section>
      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {sections.map(({ label, description, href, count, icon: Icon }) => (
          <Card key={href}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-end justify-between gap-2">
              <p className="text-3xl font-bold tabular-nums">{count}</p>
              <LinkButton
                variant="ghost"
                size="icon"
                href={href}
                aria-label={`View ${label.toLowerCase()}`}
              >
                <ArrowUpRight />
              </LinkButton>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent inquiries</CardTitle>
          <CardDescription>
            Latest briefs from the public contact form
          </CardDescription>
        </CardHeader>
        <CardContent>
          {latest.length ? (
            <ul className="divide-y">
              {latest.map(({ id, name, subject }) => (
                <li
                  key={id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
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
        </CardContent>
      </Card>
    </>
  );
}
