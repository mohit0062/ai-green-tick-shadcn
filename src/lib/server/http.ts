import "server-only";
import { validate, type Schema } from "@/lib/validate";
import { currentSession, csrfFor, safeEqual, type SessionUser } from "./auth";
import { HttpError, badRequest, forbidden, tooLarge, unauthorized } from "./errors";
import { limit, publicLimit, userLimit } from "./ratelimit";
import { paramsSchema } from "./schemas";
import type { ZodType } from "zod";

export { badRequest, HttpError };

/** Largest request body the admin API reads. Section JSON is capped at 256 KB by the validator; the rest is far smaller. */
const MAX_BODY_BYTES = 512 * 1024;

const trustProxy = () => process.env.ADMIN_TRUST_PROXY === "1";

/**
 * The client address, or "local" when it cannot be known.
 * A route handler cannot see the socket, so the address only comes from the proxy header, and only when ADMIN_TRUST_PROXY=1
 * (set it only when a proxy you control sets the header). We take the LAST entry: the one our own proxy added.
 */
export function clientIp(req: Request): string {
  if (!trustProxy()) return "local";
  const xff = req.headers.get("x-forwarded-for");
  const raw = (xff ? xff.split(",").pop() : req.headers.get("x-real-ip"))?.trim() ?? "";
  return /^[0-9a-fA-F:.]{2,45}$/.test(raw) ? raw : "local";
}

function checkOrigin(req: Request): void {
  const origin = req.headers.get("origin");
  const host = (trustProxy() ? req.headers.get("x-forwarded-host")?.split(",").pop()?.trim() : null) || req.headers.get("host");
  if (!origin || !host) throw forbidden("Request origin is missing.");
  let o: string;
  try {
    o = new URL(origin).host;
  } catch {
    throw forbidden("Request origin is not valid.");
  }
  if (o !== host) throw forbidden("Request origin does not match.");
}

/** Reads the body as text and stops as soon as it passes the limit, even without a content-length header. */
async function readText(req: Request): Promise<string> {
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) throw tooLarge();
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => {});
      throw tooLarge();
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

export type RouteCtx<B, P, Q = undefined> = {
  req: Request;
  body: B;
  params: P;
  /** The query string, checked by the route's zod `query` schema. */
  query: Q;
  /** null only for `permission: "public"`. */
  user: SessionUser | null;
  ip: string;
};

export type RouteOptions<B, Q = undefined> = {
  /** Zod schema for the query string (unknown keys are dropped). A bad value answers 400. */
  query?: ZodType<Q>;
  /** Runs right after the permission check and before the body is read, so a refusal (403) wins over a bad body (400). Throw to refuse. */
  gate?: (req: Request, user: SessionUser) => void;
  /** "public" = no session needed; "any" = any signed-in user; otherwise the permission key that is checked on the server. */
  permission: string;
  /** Input schema. Unknown fields are rejected. */
  body?: Schema<B>;
  /** Accept a regular HTML form post (urlencoded) instead of JSON. The `_csrf` field carries the token. */
  form?: boolean;
};

const json = (status: number, payload: unknown) =>
  Response.json(payload, { status, headers: { "cache-control": "no-store" } });

/**
 * The one wrapper for every admin API route. In this order: origin check (state-changing methods), session, permission,
 * CSRF token, body size and shape, then the handler. Errors become `{ ok: false, error }`; unknown errors never show their text.
 */
export function route<B = undefined, P = Record<string, string>, Q = undefined>(
  opts: RouteOptions<B, Q>,
  handler: (ctx: RouteCtx<B, P, Q>) => Promise<unknown>,
): (req: Request, ctx: { params: Promise<P> }) => Promise<Response> {
  return async (req, ctx) => {
    try {
      const mutating = !["GET", "HEAD", "OPTIONS"].includes(req.method);
      if (mutating) checkOrigin(req);

      // Request limit per visitor address (public routes) or per signed-in user, counted in the database.
      if (opts.permission === "public") await limit(`rl:pub:${clientIp(req)}`, publicLimit());

      let user: SessionUser | null = null;
      let csrf: string | null = null;
      if (opts.permission !== "public") {
        const s = await currentSession();
        if (!s) throw unauthorized();
        if (opts.permission !== "any" && !s.user.permissions.has(opts.permission)) throw forbidden();
        await limit(`rl:u:${s.user.id}`, userLimit());
        user = s.user;
        csrf = csrfFor(s);
        opts.gate?.(req, user);
      }

      // Address and query are checked after the permission check, so a refusal (403) wins over a bad value (400).
      const rawParams = await ctx.params;
      const pr = paramsSchema.safeParse(rawParams ?? {});
      if (!pr.success) throw badRequest("The address is not valid.", pr.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })));

      let query = undefined as Q;
      if (opts.query) {
        const qr = opts.query.safeParse(Object.fromEntries(new URL(req.url).searchParams));
        if (!qr.success) throw badRequest("Some query values are not valid.", qr.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })));
        query = qr.data;
      }

      let body = undefined as B;
      if (opts.body) {
        const text = await readText(req);
        let data: Record<string, unknown>;
        if (opts.form) {
          data = Object.fromEntries(new URLSearchParams(text));
        } else {
          try {
            data = text ? JSON.parse(text) : {};
          } catch {
            throw badRequest("The request body is not valid JSON.");
          }
        }
        if (mutating && csrf) {
          const sent = req.headers.get("x-csrf-token") ?? (typeof data?._csrf === "string" ? data._csrf : "");
          if (!safeEqual(sent, csrf)) throw forbidden("Security token is missing or wrong. Reload the page.");
        }
        if (data && typeof data === "object" && !Array.isArray(data)) delete data._csrf;
        const r = validate(opts.body, data);
        if (!r.ok) throw badRequest("Some fields are not valid.", r.errors);
        body = r.value;
      } else if (mutating && csrf) {
        // No body to read: the token must come in the header.
        if (!safeEqual(req.headers.get("x-csrf-token") ?? "", csrf)) throw forbidden("Security token is missing or wrong. Reload the page.");
      }

      const out = await handler({ req, body, params: rawParams, query, user, ip: clientIp(req) });
      return out instanceof Response ? out : json(200, { ok: true, data: out });
    } catch (e) {
      if (e instanceof HttpError) return json(e.status, { ok: false, error: { message: e.message, details: e.details } });
      // Let Next's own control-flow errors (redirect, not-found) pass.
      if (typeof (e as { digest?: unknown })?.digest === "string") throw e;
      console.error("[admin api]", req.method, new URL(req.url).pathname, e instanceof Error ? e.message : "unknown error");
      return json(500, { ok: false, error: { message: "Something went wrong on the server." } });
    }
  };
}
