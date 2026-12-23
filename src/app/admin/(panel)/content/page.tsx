import { requirePageSession } from "@/lib/server/page";
import { listSectionsAdmin } from "@/lib/server/content";
import { ContentList } from "@/components/admin/content-list";

export default async function ContentList_() {
  await requirePageSession("content.read");
  const rows = await listSectionsAdmin();
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Page text</h1>
          <p>Pick a section to change its words, buttons and pictures. Nothing goes live until you publish.</p>
        </div>
      </div>
      <ContentList rows={rows} />
    </>
  );
}
