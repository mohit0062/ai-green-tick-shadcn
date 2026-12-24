import { route } from "@/lib/server/http";
import { cleanDisplayName, listMedia, saveMedia } from "@/lib/server/media/store";
import { checkImage, readCapped } from "@/lib/server/media/upload";

export const GET = route({ permission: "media.read" }, async () => listMedia());

/**
 * Upload: the body is the raw image file (not multipart). route() already checks Origin, session, media.upload and the
 * x-csrf-token header (no body schema is given, so it leaves the body to us). Display name comes in x-file-name, URL-encoded.
 */
export const POST = route({ permission: "media.upload" }, async ({ req, user, ip }) => {
  const bytes = await readCapped(req);
  const kind = checkImage(bytes);
  let name = "";
  try {
    name = decodeURIComponent(req.headers.get("x-file-name") ?? "");
  } catch {}
  return await saveMedia(user!, ip, bytes, kind, cleanDisplayName(name));
});
