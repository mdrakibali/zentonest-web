import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";

import { studioDb } from "@/db/client";
import { siteContent } from "@/db/schema";
import { hasAdminSession } from "@/services/admin-session";
import { recordIdSchema } from "@/validators/studio.validator";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  });
  if (!recordIdSchema.safeParse(id).success)
    return new Response(null, { status: 404, headers });

  const [entry] = await studioDb()
    .select({ status: siteContent.status })
    .from(siteContent)
    .where(eq(siteContent.imageKey, id))
    .limit(1);
  if (!entry || (entry.status === "draft" && !(await hasAdminSession())))
    return new Response(null, { status: 404, headers });

  const object = await env.CONTENT_MEDIA.get(id);
  const contentType = object?.httpMetadata?.contentType;
  if (!object || !contentType?.startsWith("image/"))
    return new Response(null, { status: 404, headers });

  if (entry.status === "published") {
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    headers.set("ETag", object.httpEtag);
    if (request.headers.get("if-none-match") === object.httpEtag)
      return new Response(null, { status: 304, headers });
  }
  headers.set("Content-Type", contentType);
  headers.set("Content-Length", String(object.size));
  return new Response(object.body, { headers });
}
