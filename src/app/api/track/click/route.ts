import { CLICK_KINDS, allowClick, recordClick } from "@/lib/server/leads/clicks";
import { clientIp } from "@/lib/server/http";
import { validate, v } from "@/lib/validate";

/**
 * POST /api/track/click   { kind, page, campaign?, source? }
 * Public. Counts one click on a tracked button. Same-site only (Origin must match the host), at most 1 KB, rate limited
 * per visitor with a hashed key. No address, no user agent and no cookie value is stored. Answers 204.
 */
const schema = v.object({
  kind: v.oneOf(CLICK_KINDS),
  page: v.string({ min: 1, max: 300 }),
  campaign: v.optional(v.string({ max: 150 })),
  source: v.optional(v.string({ max: 100 })),
});

const none = (status: number) => new Response(null, { status, headers: { "cache-control": "no-store" } });

export async function POST(req: Request): Promise<Response> {
  try {
    const trust = process.env.ADMIN_TRUST_PROXY === "1";
    const host = (trust ? req.headers.get("x-forwarded-host")?.split(",").pop()?.trim() : null) || req.headers.get("host");
    const origin = req.headers.get("origin");
    let same = false;
    try {
      same = !!origin && !!host && new URL(origin).host === host;
    } catch {}
    if (!same) return none(403);
    const declared = Number(req.headers.get("content-length"));
    if (Number.isFinite(declared) && declared > 1024) return none(413);
    const raw = await req.text();
    if (raw.length > 1024) return none(413);
    let data: unknown;
    try {
      data = JSON.parse(raw);
    } catch {
      return none(400);
    }
    const r = validate(schema, data);
    if (!r.ok) return none(400);
    if (!(await allowClick(clientIp(req)))) return none(429);
    await recordClick(r.value);
    return none(204);
  } catch (e) {
    console.error("[click]", e instanceof Error ? e.message : "error");
    return none(500);
  }
}
