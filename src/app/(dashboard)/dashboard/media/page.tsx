import { Download, FileImage, FileText } from "lucide-react";

import { removeMedia } from "@/actions/studio.action";
import { AdminHeading } from "@/components/dashboard/admin-heading";
import { DeleteRecord } from "@/components/dashboard/delete-record";
import { MediaUpload } from "@/components/dashboard/media-upload";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMedia } from "@/services/studio";

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ cursor?: string | string[] }>;
}) {
  const raw = (await searchParams).cursor;
  const cursor = typeof raw === "string" && raw.length < 2048 ? raw : undefined;
  const media = await getMedia(cursor);

  return (
    <>
      <AdminHeading
        title="Media library"
        description="Keep studio images and PDFs in private storage."
      />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,19rem)]">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Files</CardTitle>
          </CardHeader>
          <CardContent>
            {media.objects.length ? (
              <ul className="divide-y">
                {media.objects.map((file) => {
                  const Icon = file.httpMetadata?.contentType?.startsWith(
                    "image/",
                  )
                    ? FileImage
                    : FileText;
                  return (
                    <li
                      key={file.key}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Icon
                          className="size-5 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold wrap-anywhere">
                            {file.customMetadata?.name ?? file.key}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {Math.ceil(file.size / 1024)} KB
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-start gap-2">
                        <a
                          href={`/api/admin/media/${file.key}`}
                          className="inline-flex h-10 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-link hover:underline"
                          download
                        >
                          <Download className="size-4" aria-hidden="true" />{" "}
                          Download
                        </a>
                        <DeleteRecord
                          action={removeMedia.bind(null, file.key)}
                          label="file"
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No files to display.
              </p>
            )}
            {cursor || media.truncated ? (
              <nav aria-label="Media pages" className="mt-4 flex gap-2">
                {cursor ? (
                  <LinkButton
                    variant="outline"
                    size="sm"
                    href="/dashboard/media"
                  >
                    First page
                  </LinkButton>
                ) : null}
                {media.truncated ? (
                  <LinkButton
                    variant="outline"
                    size="sm"
                    href={`/dashboard/media?cursor=${encodeURIComponent(media.cursor)}`}
                  >
                    Next
                  </LinkButton>
                ) : null}
              </nav>
            ) : null}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upload a file</CardTitle>
          </CardHeader>
          <CardContent>
            <MediaUpload />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
