import { requirePageSession } from "@/lib/server/page";
import { PostsList, type PostsQuery } from "@/components/admin/posts-list";

export default async function CaseStudiesAdminList({ searchParams }: { searchParams: Promise<PostsQuery> }) {
  const s = await requirePageSession("content.read");
  return <PostsList type="case_study" query={await searchParams} canEdit={s.user.permissions.has("posts.edit")} />;
}
