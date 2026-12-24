import { badRequest, route } from "@/lib/server/http";
import { publishPost } from "@/lib/server/posts";
import { v } from "@/lib/validate";

export const POST = route<{ note?: string }, { id: string }>(
  { permission: "posts.publish", body: v.object({ note: v.optional(v.string({ max: 300 })) }) },
  async ({ params, body, user, ip }) => {
    const id = Number(params.id);
    if (!Number.isInteger(id) || id < 1) throw badRequest("Bad post id.");
    return publishPost(user!, ip, id, body.note ?? "");
  },
);
