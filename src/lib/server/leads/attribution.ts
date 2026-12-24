/**
 * Where a visitor came from. The public site writes two first-party cookies (see src/components/site/lead-tracker.tsx):
 *   ais_ft = first touch (the first visit), ais_lt = last touch (the latest visit that carried a campaign or an outside referrer).
 * The cookie text is untrusted. Everything here is cut to length and checked before it is saved. Pure code, no database.
 */

export const TOUCH_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "landing", "referrer"] as const;
export type TouchKey = (typeof TOUCH_KEYS)[number];
export type Touch = Partial<Record<TouchKey, string>>;

const MAX_LEN: Record<TouchKey, number> = {
  utm_source: 100,
  utm_medium: 100,
  utm_campaign: 150,
  utm_term: 150,
  utm_content: 150,
  gclid: 200,
  fbclid: 200,
  landing: 200,
  referrer: 200,
};

/** Text with control characters removed, trimmed and cut. Empty after that = not given. */
const clean = (x: unknown, max: number): string => (typeof x === "string" ? x.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max) : "");

/** Turns anything into a touch with only the known keys. */
export function sanitizeTouch(input: unknown): Touch | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const out: Touch = {};
  for (const k of TOUCH_KEYS) {
    const s = clean((input as Record<string, unknown>)[k], MAX_LEN[k]);
    if (s) out[k] = s;
  }
  return Object.keys(out).length ? out : null;
}

/** Reads one cookie from a Cookie header and parses its JSON. A bad value gives null. */
export function readTouchCookie(cookieHeader: string | null | undefined, name: string): Touch | null {
  if (!cookieHeader || cookieHeader.length > 8192) return null;
  for (const part of cookieHeader.split(";")) {
    const i = part.indexOf("=");
    if (i < 0 || part.slice(0, i).trim() !== name) continue;
    try {
      return sanitizeTouch(JSON.parse(decodeURIComponent(part.slice(i + 1).trim())));
    } catch {
      return null;
    }
  }
  return null;
}

const hasCampaign = (t: Touch | null): boolean => !!t && !!(t.utm_source || t.utm_campaign || t.gclid || t.fbclid);

/** The referrer text is a host or a URL. Only the host is kept as a source name. */
function hostOf(ref: string | undefined): string {
  if (!ref) return "";
  try {
    return new URL(ref).hostname.replace(/^www\./, "").slice(0, 100);
  } catch {
    return ref.replace(/^www\./, "").slice(0, 100);
  }
}

/**
 * The campaign and source that get the credit. Rule: the last touch if it carried a campaign (utm or ad click id),
 * else the first touch if it did, else the last touch (an outside referrer), else the first touch.
 * An ad click id with no utm values counts as "google" (gclid) or "facebook" (fbclid). No source at all = "direct".
 */
export function credit(first: Touch | null, last: Touch | null): { campaign: string; source: string } {
  const t = hasCampaign(last) ? last : hasCampaign(first) ? first : last ?? first;
  if (!t) return { campaign: "", source: "direct" };
  const source = (t.utm_source || (t.gclid ? "google" : t.fbclid ? "facebook" : "") || hostOf(t.referrer) || "direct").toLowerCase().slice(0, 100);
  return { campaign: (t.utm_campaign ?? "").toLowerCase().slice(0, 150), source };
}

export type Attribution = { first: Touch | null; last: Touch | null; campaign: string; source: string };

export function attributionFromCookies(cookieHeader: string | null | undefined): Attribution {
  const first = readTouchCookie(cookieHeader, "ais_ft");
  const last = readTouchCookie(cookieHeader, "ais_lt");
  return { first, last, ...credit(first, last) };
}

/** Campaign and source names are compared in lower case with outer spaces removed. */
export const norm = (s: string): string => s.trim().toLowerCase();
