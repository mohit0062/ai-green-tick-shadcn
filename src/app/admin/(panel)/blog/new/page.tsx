import { requirePageSession } from "@/lib/server/page";
import { PostEditor } from "@/components/admin/post-editor";

export default async function NewBlogPost() {
  await requirePageSession("posts.edit");
  return <PostEditor type="blog" initial={null} />;
}
