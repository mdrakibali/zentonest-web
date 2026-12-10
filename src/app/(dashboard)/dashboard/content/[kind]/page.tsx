import { Plus } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminHeading } from "@/components/dashboard/admin-heading";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CONTENT_KINDS } from "@/constants/content.constant";
import { getAdminContent } from "@/services/site-content";
import { contentKindSchema } from "@/validators/content.validator";

const singular = {
  "case-studies": "case study",
  services: "service",
  industries: "industry card",
};

const labels = {
  "case-studies": "Case Studies",
  services: "Services",
  industries: "Industries",
};

export default async function ContentListPage({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const result = contentKindSchema.safeParse((await params).kind);
  if (!result.success) notFound();
  const kind = result.data;
  const entries = await getAdminContent(kind);

  return (
    <>
      <AdminHeading
        title={labels[kind]}
        description="Write, publish and update the content on the public site."
        action={
          <LinkButton href={`/dashboard/content/${kind}/new`} variant="cta">
            <Plus data-icon="inline-start" /> New {singular[kind]}
          </LinkButton>
        }
      />
      <nav className="mb-4 flex flex-wrap gap-2" aria-label="Content sections">
        {CONTENT_KINDS.map((item) => (
          <LinkButton
            key={item}
            href={`/dashboard/content/${item}`}
            variant={item === kind ? "default" : "outline"}
            aria-current={item === kind ? "page" : undefined}
          >
            {labels[item]}
          </LinkButton>
        ))}
      </nav>
      <Card>
        <CardContent>
          {entries.length ? (
            <ul aria-label={labels[kind]} className="divide-y">
              {entries.map((entry) => (
                <li
                  key={entry.slug}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/dashboard/content/${kind}/${entry.slug}`}
                      className="text-sm font-bold text-link wrap-anywhere hover:underline"
                    >
                      {entry.title}
                    </Link>
                    <p className="text-xs text-muted-foreground wrap-anywhere">
                      {entry.slug}
                    </p>
                  </div>
                  <Badge
                    variant={
                      entry.status === "published" ? "default" : "secondary"
                    }
                    className="shrink-0 capitalize"
                  >
                    {entry.status}
                  </Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              There are no entries here yet.
            </p>
          )}
        </CardContent>
      </Card>
    </>
  );
}
