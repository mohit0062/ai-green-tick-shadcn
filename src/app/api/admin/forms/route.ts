import { route } from "@/lib/server/http";
import { listSubmissions } from "@/lib/server/forms/store";

/** GET /api/admin/forms?form=contact&status=new&before=<id>&limit=50 */
export const GET = route({ permission: "forms.read" }, async ({ req }) => {
  const q = new URL(req.url).searchParams;
  return listSubmissions({
    form: q.get("form") ?? undefined,
    status: q.get("status") ?? undefined,
    before: Number(q.get("before")) || undefined,
    limit: Number(q.get("limit")) || 50,
  });
});
