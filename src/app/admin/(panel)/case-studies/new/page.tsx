import { requirePageSession } from "@/lib/server/page";
import { PostEditor } from "@/components/admin/post-editor";

export default async function NewCaseStudy() {
  await requirePageSession("posts.edit");
  return <PostEditor type="case_study" initial={null} />;
}
