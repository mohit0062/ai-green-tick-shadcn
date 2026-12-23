import { requirePageSession } from "@/lib/server/page";
import { listSectionsAdmin } from "@/lib/server/content";
import { ContentList } from "@/components/admin/content-list";
import { PageHeader } from "@/components/admin/page-header";

export default async function ContentList_() {
  await requirePageSession("content.read");
  const rows = await listSectionsAdmin();
  return (
    <>
      <PageHeader title="Page text" description="Pick a section to change its words, buttons and pictures. Nothing goes live until you publish." />
      <ContentList rows={rows} />
    </>
  );
}
