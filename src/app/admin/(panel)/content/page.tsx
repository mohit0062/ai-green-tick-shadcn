import { requirePageSession } from "@/lib/server/page";
import { listSectionsAdmin } from "@/lib/server/content";
import { ContentList } from "@/components/admin/content-list";
import { PageHeader } from "@/components/admin/page-header";

export default async function ContentList_({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  await requirePageSession("content.read");
  const rows = await listSectionsAdmin();
  const p = (await searchParams).page;
  return (
    <>
      <PageHeader title="Page text" description="Pick a page, then pick a section to change its words and pictures. Nothing goes live until you publish." />
      <ContentList rows={rows} page={Array.isArray(p) ? p[0] : p} />
    </>
  );
}
