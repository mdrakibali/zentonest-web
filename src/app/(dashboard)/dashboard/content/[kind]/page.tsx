import { ArrowUpRight, ImageIcon, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminHeading } from "@/components/dashboard/admin-heading";
import { IndustryIcon } from "@/components/main/industry-icon";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { contentImage, getAdminContent } from "@/services/site-content";
import { contentKindSchema } from "@/validators/content.validator";

const sections = {
  "case-studies": {
    label: "Case Studies",
    singular: "case study",
    description:
      "Manage the portfolio stories and cover images shown on the website.",
  },
  services: {
    label: "Services",
    singular: "service",
    description: "Manage your service pages, descriptions and cover images.",
  },
  industries: {
    label: "Industries",
    singular: "industry",
    description:
      "Manage your industry cards and the logos displayed on the website.",
  },
};

export default async function ContentListPage({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const result = contentKindSchema.safeParse((await params).kind);
  if (!result.success) notFound();
  const kind = result.data;
  const section = sections[kind];
  const entries = await getAdminContent(kind);
  const isIndustry = kind === "industries";

  return (
    <>
      <AdminHeading
        title={section.label}
        description={section.description}
        action={
          <LinkButton href={`/dashboard/content/${kind}/new`} variant="cta">
            <Plus data-icon="inline-start" /> New {section.singular}
          </LinkButton>
        }
      />
      {entries.length ? (
        <ul
          aria-label={section.label}
          className={cn(
            "grid gap-4 sm:grid-cols-2",
            !isIndustry && "xl:grid-cols-3",
          )}
        >
          {entries.map((entry) => {
            const image =
              entry.imageKey || entry.imagePath
                ? contentImage(entry)
                : undefined;
            return (
              <li key={entry.slug} className="min-w-0">
                <Link
                  href={`/dashboard/content/${kind}/${entry.slug}`}
                  className={cn(
                    "group flex h-full overflow-hidden rounded-xl border bg-card text-card-foreground transition-colors hover:border-link/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    isIndustry ? "items-center gap-3 p-4" : "flex-col",
                  )}
                >
                  {isIndustry && entry.icon ? (
                    <IndustryIcon
                      icon={entry.icon}
                      image={image ? { ...image, alt: "" } : undefined}
                    />
                  ) : (
                    <div className="relative grid aspect-[2.15/1] place-items-center overflow-hidden bg-secondary text-muted-foreground">
                      {image ? (
                        <Image
                          src={image.src}
                          alt=""
                          fill
                          sizes="(min-width: 1280px) 400px, (min-width: 640px) 42vw, 100vw"
                          className="object-cover"
                        />
                      ) : (
                        <span className="flex items-center gap-2 text-xs">
                          <ImageIcon className="size-4" aria-hidden="true" /> No
                          cover image
                        </span>
                      )}
                    </div>
                  )}
                  <div
                    className={cn(
                      "flex min-w-0 flex-1 items-start justify-between gap-2",
                      !isIndustry && "p-4",
                    )}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-heading wrap-anywhere">
                        {entry.title}
                      </p>
                      {!isIndustry ? (
                        <Badge
                          variant={
                            entry.status === "published"
                              ? "secondary"
                              : "outline"
                          }
                          className="mt-2 capitalize"
                        >
                          {entry.status}
                        </Badge>
                      ) : (
                        <p className="mt-1 text-xs text-muted-foreground capitalize">
                          {entry.status}
                        </p>
                      )}
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-link"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <Card>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              No {section.label.toLowerCase()} yet.
            </p>
          </CardContent>
        </Card>
      )}
    </>
  );
}
