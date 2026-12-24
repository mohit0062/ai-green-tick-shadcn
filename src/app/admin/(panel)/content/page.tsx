import { requirePageSession } from "@/lib/server/page";
import { listSectionsAdmin } from "@/lib/server/content";
import { summarizePages } from "@/lib/admin/pages";
import { ContentList } from "@/components/admin/content-list";
import { PageHeader } from "@/components/admin/page-header";

export default async function ContentList_({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  await requirePageSession("content.read");
  const rows = await listSectionsAdmin();
  const raw = (await searchParams).page;
  const p = Array.isArray(raw) ? raw[0] : raw;
  const list = summarizePages(rows);
  const named = p === "all" ? undefined : (list.find((x) => x.slug === p) ?? list[0]);
  return (
    <>
      <PageHeader
        title={named ? `${named.name} page` : "All page text"}
        description={named ? "Pick a section to change its words and pictures. Nothing goes live until you publish." : "Pick a page, then pick a section to change its words and pictures. Nothing goes live until you publish."}
      />
      <ContentList rows={rows} page={p} />
    </>
  );
}
