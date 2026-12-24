import { badRequest, route } from "@/lib/server/http";
import { rollbackPost } from "@/lib/server/posts";
import { v } from "@/lib/validate";

export const POST = route<{ versionId: number }, { id: string }>(
  { permission: "posts.publish", body: v.object({ versionId: v.int({ min: 1 }) }) },
  async ({ params, body, user, ip }) => {
    const id = Number(params.id);
    if (!Number.isInteger(id) || id < 1) throw badRequest("Bad post id.");
    return rollbackPost(user!, ip, id, body.versionId);
  },
);
