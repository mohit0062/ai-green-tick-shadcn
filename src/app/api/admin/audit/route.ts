import { route } from "@/lib/server/http";
import { listAudit } from "@/lib/server/audit";
import { qInt, qText } from "@/lib/server/schemas";
import { z } from "zod";

const query = z.object({ before: qInt(1, 2_000_000_000), action: qText(40) });

export const GET = route({ permission: "audit.read", query }, async ({ query: q }) => listAudit({ before: q.before, action: q.action || undefined, limit: 50 }));
