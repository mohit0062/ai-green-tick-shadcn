import { route } from "@/lib/server/http";
import { createPost, listPosts } from "@/lib/server/posts";
import { POST_TYPES, type PostType } from "@/lib/server/posts-schema";
import { v } from "@/lib/validate";

// Reading posts needs content.read (every role has it). Writing needs posts.edit.
export const GET = route({ permission: "content.read" }, async ({ req }) => {
  const u = new URL(req.url).searchParams;
  const type = u.get("type");
  const status = u.get("status");
  return listPosts({
    type: (POST_TYPES as readonly string[]).includes(type ?? "") ? (type as PostType) : undefined,
    status: status === "draft" || status === "published" || status === "trash" ? status : undefined,
    q: (u.get("q") ?? "").slice(0, 100),
  });
});

// Body: { type, slug?, content }. An empty slug is made from the title.
export const POST = route<{ type: PostType; slug?: string; content: unknown }>(
  { permission: "posts.edit", body: v.object({ type: v.oneOf(POST_TYPES), slug: v.optional(v.string({ max: 80 })), content: v.json({ maxBytes: 300 * 1024 }) as never }) },
  async ({ body, user, ip }) => createPost(user!, ip, body.type, body.slug, body.content),
);
