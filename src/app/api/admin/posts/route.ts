import { route } from "@/lib/server/http";
import { createPost, listPosts } from "@/lib/server/posts";
import { POST_TYPES, type PostType } from "@/lib/server/posts-schema";
import { v } from "@/lib/validate";
import { z } from "zod";

// Reading posts needs content.read (every role has it). Writing needs posts.edit.
const query = z.object({ type: z.enum(POST_TYPES).optional(), status: z.enum(["draft", "published", "trash"]).optional(), q: z.string().max(100).optional() });

export const GET = route({ permission: "content.read", query }, async ({ query: q }) => listPosts({ type: q.type, status: q.status, q: q.q ?? "" }));

// Body: { type, slug?, content }. An empty slug is made from the title.
export const POST = route<{ type: PostType; slug?: string; content: unknown }>(
  { permission: "posts.edit", body: v.object({ type: v.oneOf(POST_TYPES), slug: v.optional(v.string({ max: 80 })), content: v.json({ maxBytes: 300 * 1024 }) as never }) },
  async ({ body, user, ip }) => createPost(user!, ip, body.type, body.slug, body.content),
);
