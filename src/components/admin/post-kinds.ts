import type { PostType } from "@/lib/server/posts-schema";

/** Plain words and addresses for the two kinds of post. One place, so the list, the editor and the pages agree. */
export const POST_KINDS: Record<PostType, { one: string; many: string; base: string; site: string; slugHelp: string }> = {
  blog: { one: "blog post", many: "Blog posts", base: "/admin/blog", site: "/blog", slugHelp: "Address of the post on your site" },
  case_study: { one: "case study", many: "Case studies", base: "/admin/case-studies", site: "/case-studies", slugHelp: "Address of the case study on your site" },
};
