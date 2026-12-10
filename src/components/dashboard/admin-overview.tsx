import Link from "next/link";
import { ArrowUpRight, FolderKanban, Images, Inbox } from "lucide-react";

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
  projects: number;
  inquiries: number;
  media: number | string;
  latest: { id: string; name: string; subject: string }[];
};

export function AdminOverview({
  projects,
  inquiries,
  media,
  latest,
}: AdminOverviewProps) {
  const sections = [
    {
      label: "Projects",
      count: projects,
      description: "Projects in the studio pipeline",
      href: "/dashboard/projects",
      icon: FolderKanban,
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
        description="Manage the studio’s project pipeline, incoming briefs and media library."
      />
      <section className="mb-5 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-brand-surface p-5 text-brand-surface-foreground sm:p-7">
        <div>
          <h2 className="text-xl font-extrabold sm:text-2xl">
            Project pipeline
          </h2>
          <p className="mt-1 text-sm text-brand-surface-muted">
            Start a project and track it through delivery.
          </p>
        </div>
        <LinkButton href="/dashboard/projects/new" variant="cta">
          New project <ArrowUpRight data-icon="inline-end" />
        </LinkButton>
      </section>
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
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
