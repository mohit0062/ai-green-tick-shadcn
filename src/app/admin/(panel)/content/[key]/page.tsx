import { notFound } from "next/navigation";
import { requirePageSession } from "@/lib/server/page";
import { getSectionAdmin } from "@/lib/server/content";
import { SectionEditor } from "@/components/admin/section-editor";

export default async function EditSection({ params }: { params: Promise<{ key: string }> }) {
  await requirePageSession("content.read");
  const { key } = await params;
  let data;
  try {
    data = await getSectionAdmin(key);
  } catch {
    notFound();
  }
  return <SectionEditor initial={JSON.parse(JSON.stringify(data))} />;
}
