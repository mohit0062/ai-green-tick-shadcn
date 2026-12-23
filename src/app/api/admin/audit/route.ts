import { route } from "@/lib/server/http";
import { listAudit } from "@/lib/server/audit";

export const GET = route({ permission: "audit.read" }, async ({ req }) => {
  const u = new URL(req.url);
  const before = Number(u.searchParams.get("before") ?? 0) || undefined;
  const action = u.searchParams.get("action")?.slice(0, 40) || undefined;
  return listAudit({ before, action, limit: 50 });
});
