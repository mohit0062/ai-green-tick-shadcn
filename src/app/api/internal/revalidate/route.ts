import crypto from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { SECTIONS } from "@/cms/registry";
import { sectionTag } from "@/lib/cms/get-section";
import { SITE_TAG } from "@/lib/server/site-content";
import { POSTS_TAG } from "@/lib/server/posts";

export const dynamic = "force-dynamic";

/**
 * Called once by the app itself at start-up (src/instrumentation.ts). A re-created container starts with the
 * pages from the image build; this marks every page and every content read as stale, so the next visit reads
 * the published content from PostgreSQL. Needs the ADMIN_SECRET in the "x-internal-token" header.
 */
export async function POST(req: Request) {
  const secret = process.env.ADMIN_SECRET ?? "";
  const given = req.headers.get("x-internal-token") ?? "";
  const a = crypto.createHash("sha256").update(secret).digest();
  const b = crypto.createHash("sha256").update(given).digest();
  if (secret.length < 32 || !crypto.timingSafeEqual(a, b)) return new Response("Forbidden", { status: 403 });
  for (const s of SECTIONS) revalidateTag(sectionTag(s.key), { expire: 0 });
  revalidateTag(SITE_TAG, { expire: 0 });
  revalidateTag(POSTS_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  return new Response(JSON.stringify({ ok: true }), { headers: { "cache-control": "no-store", "content-type": "application/json" } });
}
