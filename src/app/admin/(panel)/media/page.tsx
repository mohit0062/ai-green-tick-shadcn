import { requirePageSession } from "@/lib/server/page";
import { listMedia, mediaUsage } from "@/lib/server/media/store";
import { MediaLibrary } from "@/components/admin/media-library";

export default async function MediaPage() {
  const s = await requirePageSession("media.read");
  const items = await Promise.all((await listMedia()).map(async (m) => ({ ...m, usedBy: await mediaUsage(m) })));
  const p = s.user.permissions;
  return <MediaLibrary items={items} canUpload={p.has("media.upload")} canDelete={p.has("media.delete")} />;
}
