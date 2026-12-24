import { route } from "@/lib/server/http";
import { audit } from "@/lib/server/audit";
import { listSubmissions, toCsv } from "@/lib/server/forms/store";
import { qText } from "@/lib/server/schemas";
import { z } from "zod";

/** GET /api/admin/forms/export?form=&status=&owner=&campaign=&from=&to=&q= . Downloads up to 10,000 newest rows as CSV. Each download is written to the audit log. */
const query = z.object({ form: qText(40), status: qText(40), owner: qText(12), campaign: qText(150), from: qText(10), to: qText(10), q: qText(100) });

export const GET = route({ permission: "forms.export", query }, async ({ query: q, user, ip }) => {
  const rows = await listSubmissions({ ...q, limit: 10_000 });
  const filters = Object.entries(q).filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`).join(", ") || "none";
  await audit({
    user,
    ip,
    action: "forms.export",
    targetType: "form_submission",
    summary: `Exported ${rows.length} submissions as CSV (filters: ${filters})`.slice(0, 480),
  });
  return new Response(toCsv(rows), {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="form-submissions-${new Date().toISOString().slice(0, 10)}.csv"`,
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
});
