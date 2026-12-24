/**
 * Pure logic for analytics and tracking settings: ID formats (Zod), the Content-Security-Policy for the tags in use,
 * and the consent cookie. No server imports, so the admin form, the public layout and the tests share it.
 * Relative imports on purpose (the test loader resolves them).
 */
import { z } from "zod";
import type { Schema } from "../validate";

export const ANALYTICS_KEYS = ["ga4Id", "gscCode", "clarityId", "metaPixelId", "adsId", "adsLabel"] as const;
export type AnalyticsKey = (typeof ANALYTICS_KEYS)[number];
export type AnalyticsIds = Record<AnalyticsKey, string>;

export const ANALYTICS_LABELS: Record<AnalyticsKey, { label: string; help: string; placeholder: string }> = {
  ga4Id: { label: "Google Analytics 4 Measurement ID", help: "Starts with G-. Found in Google Analytics > Admin > Data streams. Empty = not used.", placeholder: "G-XXXXXXXXXX" },
  gscCode: { label: "Google Search Console verification code", help: "Only the code from the HTML tag method. You may paste the whole <meta> tag; the code is picked out. Empty = not used.", placeholder: "abcDEF123..." },
  clarityId: { label: "Microsoft Clarity project ID", help: "Letters and digits, found in Clarity > Settings > Overview. Empty = not used.", placeholder: "abcd1234ef" },
  metaPixelId: { label: "Meta Pixel ID", help: "Digits only, found in Meta Events Manager. Empty = not used.", placeholder: "123456789012345" },
  adsId: { label: "Google Ads conversion ID", help: "Starts with AW-. Empty = not used.", placeholder: "AW-123456789" },
  adsLabel: { label: "Google Ads conversion label", help: "The label after the slash in the Ads tag. Needs the conversion ID. Empty = no conversion is sent.", placeholder: "AbC-D_efGhIjKlMnOp" },
};

export const analyticsDefaults = (): AnalyticsIds => ({ ga4Id: "", gscCode: "", clarityId: "", metaPixelId: "", adsId: "", adsLabel: "" });

const opt = <T extends z.ZodType<string>>(s: T) => z.union([z.literal(""), s]);

/** Accepts the bare code or the whole <meta name="google-site-verification" content="..."> tag. */
const gscNormalize = (s: string): string => {
  const m = /content\s*=\s*["']([^"']+)["']/i.exec(s);
  return (m ? m[1] : s).trim();
};

const zod = {
  ga4Id: opt(z.string().regex(/^G-[A-Z0-9]{4,14}$/, "Use the form G-XXXXXXXXXX (capital letters and digits).")),
  gscCode: z.preprocess(
    (x) => (typeof x === "string" ? gscNormalize(x) : x),
    opt(z.string().regex(/^[A-Za-z0-9_-]{20,100}$/, "Paste only the verification code (20 to 100 letters, digits, - or _).")),
  ),
  clarityId: opt(z.string().regex(/^[a-z0-9]{8,12}$/, "Use 8 to 12 lowercase letters and digits.")),
  metaPixelId: opt(z.string().regex(/^\d{8,20}$/, "Digits only, 8 to 20 of them.")),
  adsId: opt(z.string().regex(/^AW-\d{6,12}$/, "Use the form AW-123456789.")),
  adsLabel: opt(z.string().regex(/^[A-Za-z0-9_-]{8,40}$/, "Use 8 to 40 letters, digits, - or _.")),
} satisfies Record<AnalyticsKey, z.ZodType>;

/** Adapter so a Zod rule fits the hand-written `v.object` of the settings schema. */
function fromZod(key: AnalyticsKey): Schema<string> {
  return (input, path) => {
    if (typeof input !== "string") return { ok: false, errors: [{ path, message: "Must be text." }] };
    const r = zod[key].safeParse(input.trim());
    return r.success ? { ok: true, value: r.data as string } : { ok: false, errors: [{ path, message: r.error.issues[0]?.message ?? "Not valid." }] };
  };
}

export const analyticsShape = Object.fromEntries(ANALYTICS_KEYS.map((k) => [k, fromZod(k)])) as Record<AnalyticsKey, Schema<string>>;

/** A conversion label is useless without the conversion ID. */
export function adsPairError(s: Partial<Record<AnalyticsKey, string>>): string | null {
  return s.adsLabel && !s.adsId ? "Enter the Google Ads conversion ID too." : null;
}

/* ------------------------------ what is switched on ------------------------------ */

export type Used = { ga4: boolean; clarity: boolean; pixel: boolean; ads: boolean; gsc: boolean };
export const usedTags = (s: Partial<AnalyticsIds>): Used => ({ ga4: !!s.ga4Id, clarity: !!s.clarityId, pixel: !!s.metaPixelId, ads: !!s.adsId, gsc: !!s.gscCode });
/** The cookie notice shows only when a tag that needs consent is set. Search Console verification needs none. */
export const needsConsent = (s: Partial<AnalyticsIds>): boolean => !!(s.ga4Id || s.clarityId || s.metaPixelId || s.adsId);

/**
 * Content-Security-Policy for the tags in use, or null when none is used (no policy, the site stays as it is).
 * Only script-src and connect-src are limited: the site loads no outside script. Pixel images come over https.
 * 'unsafe-inline' stays because Next writes small inline scripts; 'unsafe-eval' only in development.
 */
export function cspFor(s: Partial<AnalyticsIds>, dev = false): string | null {
  if (!needsConsent(s)) return null;
  const script = new Set<string>(["'self'", "'unsafe-inline'"]);
  const connect = new Set<string>(["'self'"]);
  if (dev) script.add("'unsafe-eval'");
  if (s.ga4Id || s.adsId) {
    script.add("https://www.googletagmanager.com");
    ["https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com"].forEach((h) => connect.add(h));
  }
  if (s.adsId) {
    ["https://www.googleadservices.com", "https://googleads.g.doubleclick.net"].forEach((h) => script.add(h));
    ["https://www.googleadservices.com", "https://*.g.doubleclick.net", "https://www.google.com"].forEach((h) => connect.add(h));
  }
  if (s.clarityId) {
    ["https://www.clarity.ms", "https://scripts.clarity.ms"].forEach((h) => script.add(h));
    ["https://*.clarity.ms", "https://c.bing.com"].forEach((h) => connect.add(h));
  }
  if (s.metaPixelId) {
    script.add("https://connect.facebook.net");
    ["https://connect.facebook.net", "https://www.facebook.com"].forEach((h) => connect.add(h));
  }
  return `script-src ${[...script].join(" ")}; connect-src ${[...connect].join(" ")}`;
}

/* ----------------------------------- consent cookie ----------------------------------- */

export const CONSENT_COOKIE = "ais_consent";
export type Consent = { analytics: boolean; ads: boolean };

/** Cookie value "a1m0": analytics 1, marketing (ads) 0. Anything else = no choice made yet. */
export function parseConsent(raw: string | null | undefined): Consent | null {
  const m = /^a([01])m([01])$/.exec(raw ?? "");
  return m ? { analytics: m[1] === "1", ads: m[2] === "1" } : null;
}
export const formatConsent = (c: Consent): string => `a${c.analytics ? 1 : 0}m${c.ads ? 1 : 0}`;

/* ----------------------------------- site URL ----------------------------------- */

/** The public address, no trailing slash. Same source as the sitemap and metadataBase. */
export const siteUrl = (): string => (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aigreentick.com").replace(/\/+$/, "");
