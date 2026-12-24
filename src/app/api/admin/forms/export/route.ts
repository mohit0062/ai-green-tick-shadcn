import { route } from "@/lib/server/http";
import { audit } from "@/lib/server/audit";
import { listSubmissions, toCsv } from "@/lib/server/forms/store";
import { qText } from "@/lib/server/schemas";
import { z } from "zod";

/** GET /api/admin/forms/export?form=&status= . Downloads up to 10,000 newest rows as CSV. Each download is written to the audit log. */
const query = z.object({ form: qText(40), status: qText(40) });

export const GET = route({ permission: "forms.export", query }, async ({ query: q, user, ip }) => {
  const { form, status } = q;
  const rows = await listSubmissions({ form, status, limit: 10_000 });
  await audit({
    user,
    ip,
    action: "forms.export",
    targetType: "form_submission",
    summary: `Exported ${rows.length} submissions as CSV (form: ${form || "all"}, status: ${status || "all"})`,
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
