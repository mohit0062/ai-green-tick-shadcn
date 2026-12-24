import { route } from "@/lib/server/http";
import { publish } from "@/lib/server/content";
import { v } from "@/lib/validate";

export const POST = route<{ note?: string }, { key: string }>(
  { permission: "content.publish", body: v.object({ note: v.optional(v.string({ max: 300 })) }) },
  async ({ params, body, user, ip }) => publish(user!, ip, params.key, body.note ?? ""),
);
