import { env } from "cloudflare:workers";

import { hasAdminSession } from "@/services/admin-session";
import { recordIdSchema } from "@/validators/studio.validator";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const headers = new Headers({ "Cache-Control": "private, no-store" });
  if (!(await hasAdminSession()))
    return new Response("Unauthorized", { status: 401, headers });

  const { id } = await params;
  const file = recordIdSchema.safeParse(id).success
    ? await env.MEDIA.get(id)
    : null;
  if (!file) return new Response("File not found", { status: 404, headers });

  const name = encodeURIComponent(file.customMetadata?.name ?? "file");
  headers.set("Content-Disposition", `attachment; filename*=UTF-8''${name}`);
  headers.set("Content-Type", "application/octet-stream");
  headers.set("Content-Length", String(file.size));
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(file.body, { headers });
}
