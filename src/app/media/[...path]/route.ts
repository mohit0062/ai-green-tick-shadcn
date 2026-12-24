import { readMediaFile } from "@/lib/server/media/store";
import { sniffImage } from "@/lib/server/media/sniff";

export const dynamic = "force-dynamic";

const headers = (extra: Record<string, string> = {}) => ({
  "x-content-type-options": "nosniff",
  "content-security-policy": "default-src 'none'",
  ...extra,
});

/** Public. Serves ADMIN_DATA_DIR/uploads/<id>.<ext>. The type sent is the one found in the bytes, never the file name. */
export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const bytes = path.length === 1 ? await readMediaFile(path[0]) : null;
  const kind = bytes ? sniffImage(bytes) : null;
  if (!bytes || !kind || !kind.ok) return new Response("Not found", { status: 404, headers: headers({ "content-type": "text/plain; charset=utf-8" }) });
  return new Response(new Uint8Array(bytes), {
    headers: headers({
      "content-type": kind.value.mime,
      "content-length": String(bytes.byteLength),
      // The id never repeats, so a long cache is safe. A deleted file is gone from the origin at once.
      "cache-control": "public, max-age=86400",
    }),
  });
}
