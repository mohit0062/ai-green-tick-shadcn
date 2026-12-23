import { requirePageSession } from "@/lib/server/page";
import { listMedia, mediaUsage } from "@/lib/server/media/store";
import { MediaLibrary } from "@/components/admin/media-library";

export default async function MediaPage() {
  const s = await requirePageSession("media.read");
  const items = listMedia().map((m) => ({ ...m, usedBy: mediaUsage(m) }));
  const p = s.user.permissions;
  return (
    <>
      <h1>Media</h1>
      <MediaLibrary items={items} canUpload={p.has("media.upload")} canDelete={p.has("media.delete")} />
    </>
  );
}
