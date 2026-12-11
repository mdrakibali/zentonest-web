import { notFound } from "next/navigation";

import { deleteContent } from "@/actions/content.action";
import { AdminHeading } from "@/components/dashboard/admin-heading";
import { ContentEditor } from "@/components/dashboard/content-editor";
import { DeleteRecord } from "@/components/dashboard/delete-record";
import { LinkButton } from "@/components/ui/button";
import { CONTENT_SECTION_META } from "@/constants/content.constant";
import { requireAdmin } from "@/services/admin-session";
import { contentImage, getAdminContentEntry } from "@/services/site-content";
import { contentKindSchema } from "@/validators/content.validator";

export default async function ContentEditPage({
  params,
}: {
  params: Promise<{ kind: string; slug: string }>;
}) {
  const { kind: rawKind, slug } = await params;
  const result = contentKindSchema.safeParse(rawKind);
  if (!result.success) notFound();
  const kind = result.data;
  const label = CONTENT_SECTION_META[kind].editLabel;
  await requireAdmin();
  const entry =
    slug === "new" ? undefined : await getAdminContentEntry(kind, slug);
  if (slug !== "new" && !entry) notFound();
  const image =
    entry && (entry.imageKey || entry.imagePath)
      ? contentImage(entry)
      : undefined;
  const publicHref = kind === "industries" ? "/industries" : `/${kind}/${slug}`;

  return (
    <>
      <AdminHeading
        title={`${entry ? "Edit" : "New"} ${label}`}
        description={
          entry
            ? entry.title
            : "Add the content and choose when it appears on the site."
        }
        action={
          entry?.status === "published" ? (
            <LinkButton href={publicHref} variant="outline">
              View on website
            </LinkButton>
          ) : undefined
        }
      />
      <ContentEditor
        key={entry?.revision ?? kind}
        kind={kind}
        entry={entry}
        image={image}
      />
      {entry?.revision ? (
        <div className="mt-6 border-t pt-4">
          <DeleteRecord
            action={deleteContent.bind(null, kind, slug, entry.revision)}
            label={label}
          />
        </div>
      ) : null}
    </>
  );
}
