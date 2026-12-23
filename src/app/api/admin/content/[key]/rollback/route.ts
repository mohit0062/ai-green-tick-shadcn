import { route } from "@/lib/server/http";
import { rollback } from "@/lib/server/content";
import { v } from "@/lib/validate";

export const POST = route<{ versionId: number }, { key: string }>(
  { permission: "content.publish", body: v.object({ versionId: v.int({ min: 1 }) }) },
  async ({ params, body, user, ip }) => rollback(user!, ip, params.key, body.versionId),
);
