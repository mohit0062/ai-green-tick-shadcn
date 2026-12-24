import { route } from "@/lib/server/http";
import { listSubmissions } from "@/lib/server/forms/store";
import { qInt, qText } from "@/lib/server/schemas";
import { z } from "zod";

/** GET /api/admin/forms?form=&status=&owner=&campaign=&from=&to=&q=&before=<id>&limit=50 */
const leadQuery = z.object({ form: qText(40), status: qText(40), owner: qText(12), campaign: qText(150), from: qText(10), to: qText(10), q: qText(100) });
const query = leadQuery.extend({ before: qInt(1, 2_000_000_000), limit: qInt(1, 10_000) });

export const GET = route({ permission: "forms.read", query }, async ({ query: q }) => listSubmissions({ ...q, limit: q.limit ?? 50 }));
