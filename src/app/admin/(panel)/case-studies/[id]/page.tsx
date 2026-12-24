import { notFound } from "next/navigation";
import { requirePageSession } from "@/lib/server/page";
import { getPost } from "@/lib/server/posts";
import { PostEditor } from "@/components/admin/post-editor";

export default async function EditCaseStudy({ params }: { params: Promise<{ id: string }> }) {
  await requirePageSession("content.read");
  const id = Number((await params).id);
  let post;
  try {
    post = Number.isInteger(id) && id > 0 ? await getPost(id) : null;
  } catch {
    post = null;
  }
  if (!post || post.type !== "case_study" || post.deleted) notFound();
  return <PostEditor type="case_study" initial={JSON.parse(JSON.stringify(post))} />;
}
