/**
 * Pure logic for menus, settings and SEO overrides (part B1). No server imports, so the admin UI, the public
 * layout and scripts/tests/b1.mjs all share it. Relative imports on purpose (the test loader resolves them).
 */
import type { Metadata } from "next";
import { isSafeImage, isSafeLink, v, type Schema } from "../validate";
import { ANALYTICS_KEYS, ANALYTICS_LABELS, adsPairError, analyticsDefaults, analyticsShape } from "./analytics";
import { NAV_GROUPS, NAV_LINKS, NAV_ORDER, VISIBLE_NAV_GROUPS, type NavGroup } from "../../content/navigation";

/* ---------------------------------- menus ---------------------------------- */

export type MenuChild = { label: string; href: string };
export type MenuItem = { label: string; href: string; children?: MenuChild[] };
export type MenuDoc = { items: MenuItem[] };
export const MENU_NAMES = ["header", "footer"] as const;
export type MenuName = (typeof MENU_NAMES)[number];

const linkSchema: Schema<string> = (i, p) => {
  const r = v.string({ min: 1, max: 500 })(i, p);
  return r.ok && !isSafeLink(r.value)
    ? { ok: false, errors: [{ path: p, message: "Allowed: https, http, mailto, tel, /path, #anchor." }] }
    : r;
};
const childSchema = v.object({ label: v.string({ min: 1, max: 60 }), href: linkSchema });
const itemSchema = v.object({
  label: v.string({ min: 1, max: 60 }),
  href: linkSchema,
  children: v.optional(v.array(childSchema, { max: 20 })),
});
export const menuSchema = v.object({ items: v.array(itemSchema, { max: 30 }) });

/** Header today: one entry per NAV_ORDER label. A dropdown has children; "#" is its (unused) own link. */
export function defaultHeaderMenu(): MenuDoc {
  return {
    items: NAV_ORDER.flatMap((label): MenuItem[] => {
      const g = VISIBLE_NAV_GROUPS.find((x) => x.label === label);
      if (g) return [{ label, href: "#", children: g.items.map((i) => ({ label: i.title, href: i.href })) }];
      const l = NAV_LINKS.find((x) => x.title === label);
      return l ? [{ label: l.title, href: l.href }] : [];
    }),
  };
}

/** Footer today: the header groups, Brand Kit added to Resources, then the Legal column. */
export function defaultFooterMenu(): MenuDoc {
  return {
    items: [
      ...VISIBLE_NAV_GROUPS.map((g) => ({
        label: g.label,
        href: "#",
        children: [
          ...g.items.map((i) => ({ label: i.title, href: i.href })),
          ...(g.label === "Resources" ? [{ label: "Brand Kit", href: "/brand-kit" }] : []),
        ],
      })),
      {
        label: "Legal",
        href: "#",
        children: [
          { label: "Privacy Policy", href: "/contact" },
          { label: "Terms of Service", href: "/contact" },
          { label: "Refund & Cancellation Policy", href: "/contact" },
        ],
      },
    ],
  };
}

export const defaultMenu = (name: MenuName): MenuDoc => (name === "header" ? defaultHeaderMenu() : defaultFooterMenu());

/** Icon and description of a built-in link, matched by href then title, so an edited menu keeps its look. */
function look(label: string, href: string) {
  const all = NAV_GROUPS.flatMap((g) => g.items);
  const hit = all.find((i) => i.href === href && i.title === label) ?? all.find((i) => i.title === label) ?? all.find((i) => i.href === href && href !== "#");
  return { icon: hit?.icon ?? "fa-solid fa-arrow-right", description: hit?.description };
}

export type HeaderModel = { groups: NavGroup[]; order: string[]; links: { title: string; href: string }[] };

/** With no stored menu this returns today's exported objects unchanged. */
export function headerModel(doc: MenuDoc | null): HeaderModel {
  if (!doc) return { groups: VISIBLE_NAV_GROUPS, order: NAV_ORDER, links: NAV_LINKS };
  const groups: NavGroup[] = [];
  const links: { title: string; href: string }[] = [];
  for (const it of doc.items) {
    if (it.children?.length) {
      const base = NAV_GROUPS.find((g) => g.label === it.label);
      groups.push({
        label: it.label,
        ...(base?.columns ? { columns: base.columns } : {}),
        ...(base?.feature ? { feature: base.feature } : {}),
        items: it.children.map((c) => {
          const l = look(c.label, c.href);
          return { title: c.label, href: c.href, icon: l.icon, ...(l.description ? { description: l.description } : {}) };
        }),
      });
    } else links.push({ title: it.label, href: it.href });
  }
  return { groups, order: doc.items.map((i) => i.label), links };
}

export type FooterColumn = { title: string; links: [string, string][] };

export function footerColumns(doc: MenuDoc | null): FooterColumn[] {
  return (doc ?? defaultFooterMenu()).items
    .filter((i) => i.children?.length)
    .map((i) => ({ title: i.label, links: i.children!.map((c): [string, string] => [c.label, c.href]) }));
}

/* --------------------------------- settings --------------------------------- */

export const SETTING_KEYS = ["signupUrl", "whatsappNumber", "whatsappMessage", "contactEmail", "salesEmail", "phone", "address", "hours", ...ANALYTICS_KEYS] as const;
export type SettingKey = (typeof SETTING_KEYS)[number];
export type Settings = Record<SettingKey, string>;

export const SETTING_LABELS: Record<SettingKey, { label: string; help: string; textarea?: boolean }> = {
  signupUrl: { label: "Sign-up URL", help: "Where every Get Started button goes (https://...)." },
  whatsappNumber: { label: "WhatsApp number", help: "Digits only with country code, e.g. 919876543210. Empty: the floating button opens /contact." },
  whatsappMessage: { label: "WhatsApp first message", help: "Text typed for the visitor in WhatsApp.", textarea: true },
  contactEmail: { label: "Contact email", help: "" },
  salesEmail: { label: "Sales email", help: "" },
  phone: { label: "Phone", help: "Empty = not shown." },
  address: { label: "Address", help: "Empty = not shown.", textarea: true },
  hours: { label: "Opening hours", help: "Empty = not shown." },
  ...ANALYTICS_LABELS,
};

/** Today's values. The WhatsApp number comes from the same env var the button reads today. */
export function defaultSettings(): Settings {
  return {
    signupUrl: "https://ai-greentick-dashboard-one.vercel.app/signup",
    whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
    whatsappMessage: "Hi AI GreenTick, I would like to know more about your WhatsApp Business API platform.",
    contactEmail: "contact@aigreentick.com",
    salesEmail: "sales@aigreentick.com",
    phone: "",
    address: "",
    hours: "",
    ...analyticsDefaults(),
  };
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emailOrEmpty: Schema<string> = (i, p) => {
  const r = v.string({ max: 120 })(i, p);
  return r.ok && r.value !== "" && !emailRe.test(r.value) ? { ok: false, errors: [{ path: p, message: "Not a valid email." }] } : r;
};
const signupSchema: Schema<string> = (i, p) => {
  const r = v.string({ min: 1, max: 500 })(i, p);
  return r.ok && !/^https?:\/\//.test(r.value) && !r.value.startsWith("/") ? { ok: false, errors: [{ path: p, message: "Use an https:// URL or a /path." }] } : r.ok && !isSafeLink(r.value) ? { ok: false, errors: [{ path: p, message: "Not a safe link." }] } : r;
};
const settingsObject = v.object({
  signupUrl: signupSchema,
  whatsappNumber: v.string({ max: 15, pattern: /^\d*$/ }),
  whatsappMessage: v.string({ max: 300 }),
  contactEmail: emailOrEmpty,
  salesEmail: emailOrEmpty,
  phone: v.string({ max: 40 }),
  address: v.string({ max: 300 }),
  hours: v.string({ max: 120 }),
  ...analyticsShape,
});
export const settingsSchema: Schema<Settings> = (i, p) => {
  const r = settingsObject(i, p);
  const pair = r.ok ? adsPairError(r.value) : null;
  return pair ? { ok: false, errors: [{ path: p ? `${p}.adsLabel` : "adsLabel", message: pair }] } : (r as ReturnType<typeof settingsObject>) as ReturnType<Schema<Settings>>;
};

/* ------------------------------------ SEO ------------------------------------ */

export type SeoOverride = { title: string | null; description: string | null; canonical: string | null; ogImage: string | null };

const optText = (max: number): Schema<string> => v.string({ max });
const canonicalSchema: Schema<string> = (i, p) => {
  const r = v.string({ max: 500 })(i, p);
  return r.ok && r.value !== "" && !(/^https?:\/\//.test(r.value) || r.value.startsWith("/")) ? { ok: false, errors: [{ path: p, message: "Use an https:// URL or a /path." }] } : r.ok && !isSafeLink(r.value) ? { ok: false, errors: [{ path: p, message: "Not a safe link." }] } : r;
};
const ogImageSchema: Schema<string> = (i, p) => {
  const r = v.string({ max: 500 })(i, p);
  return r.ok && !isSafeImage(r.value) ? { ok: false, errors: [{ path: p, message: "Use a /path or an https:// image URL." }] } : r;
};
/** Empty string = no override for that field. */
export const seoSchema = v.object({ title: optText(120), description: optText(320), canonical: canonicalSchema, ogImage: ogImageSchema });

/** Overlay an override on the page's built-in metadata. No override = the same object back. */
export function applySeo(defaults: Metadata, ov: SeoOverride | null | undefined): Metadata {
  if (!ov || (!ov.title && !ov.description && !ov.canonical && !ov.ogImage)) return defaults;
  const m: Metadata = { ...defaults };
  if (ov.title) m.title = ov.title;
  if (ov.description) m.description = ov.description;
  if (ov.canonical) m.alternates = { ...defaults.alternates, canonical: ov.canonical };
  if (ov.title || ov.description || ov.ogImage) {
    m.openGraph = {
      ...defaults.openGraph,
      ...(ov.title ? { title: ov.title } : {}),
      ...(ov.description ? { description: ov.description } : {}),
      ...(ov.ogImage ? { images: [ov.ogImage] } : {}),
    } as Metadata["openGraph"];
  }
  if (ov.ogImage) m.twitter = { ...defaults.twitter, card: "summary_large_image", images: [ov.ogImage] } as Metadata["twitter"];
  return m;
}
