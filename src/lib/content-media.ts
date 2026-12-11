import { env } from "cloudflare:workers";

export async function discardContentCover(key: string) {
  try {
    await env.CONTENT_MEDIA.delete(key);
  } catch {
    console.error("CMS cover cleanup failed");
  }
}
