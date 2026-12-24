import { route } from "@/lib/server/http";
import { audit } from "@/lib/server/audit";
import { listSubmissions, toCsv } from "@/lib/server/forms/store";

/** GET /api/admin/forms/export?form=&status= . Downloads up to 10,000 newest rows as CSV. Each download is written to the audit log. */
export const GET = route({ permission: "forms.export" }, async ({ req, user, ip }) => {
  const q = new URL(req.url).searchParams;
  const form = q.get("form") ?? undefined;
  const status = q.get("status") ?? undefined;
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
