import { notFound } from "next/navigation";
import { requirePageSession } from "@/lib/server/page";
import { getSectionAdmin, listSectionsAdmin } from "@/lib/server/content";
import { PAGE_PATH, pageSlug } from "@/lib/admin/pages";
import { PageEditor } from "@/components/admin/page-editor";

export default async function EditWholePage({ params }: { params: Promise<{ page: string }> }) {
  await requirePageSession("content.read");
  const { page } = await params;
  const rows = (await listSectionsAdmin()).filter((r) => pageSlug(r.page) === page);
  if (rows.length === 0) notFound();
  const sections = await Promise.all(rows.map((r) => getSectionAdmin(r.key)));
  return <PageEditor slug={page} name={rows[0].page} previewPath={PAGE_PATH[page] ?? "/"} initial={JSON.parse(JSON.stringify(sections))} />;
}
