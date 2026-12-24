import { route } from "@/lib/server/http";
import { listSubmissions } from "@/lib/server/forms/store";
import { qInt, qText } from "@/lib/server/schemas";
import { z } from "zod";

/** GET /api/admin/forms?form=contact&status=new&before=<id>&limit=50 */
const query = z.object({ form: qText(40), status: qText(40), before: qInt(1, 2_000_000_000), limit: qInt(1, 10_000) });

export const GET = route({ permission: "forms.read", query }, async ({ query: q }) =>
  listSubmissions({ form: q.form, status: q.status, before: q.before, limit: q.limit ?? 50 }),
);
