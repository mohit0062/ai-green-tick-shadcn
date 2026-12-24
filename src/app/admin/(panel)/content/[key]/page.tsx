import { notFound } from "next/navigation";
import { requirePageSession } from "@/lib/server/page";
import { getSectionAdmin } from "@/lib/server/content";
import { SectionEditor } from "@/components/admin/section-editor";

/** Where a section shows on the public site. Used only to open the live preview on the right page. */
const PREVIEW_PATH: Record<string, string> = { home: "/", about: "/about", pricing: "/pricing", bookademo: "/book-a-demo" };

export default async function EditSection({ params }: { params: Promise<{ key: string }> }) {
  await requirePageSession("content.read");
  const { key } = await params;
  let data;
  try {
    data = await getSectionAdmin(key);
  } catch {
    notFound();
  }
  return <SectionEditor initial={JSON.parse(JSON.stringify(data))} previewPath={PREVIEW_PATH[key.split(".")[0]] ?? "/"} />;
}
