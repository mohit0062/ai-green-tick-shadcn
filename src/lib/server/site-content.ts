import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { getDb, tx } from "./db";
import { audit } from "./audit";
import type { SessionUser } from "./auth";
import { badRequest, notFound } from "./errors";
import { validate } from "@/lib/validate";
import {
  MENU_NAMES,
  SETTING_KEYS,
  defaultMenu,
  defaultSettings,
  menuSchema,
  seoSchema,
  settingsSchema,
  type MenuDoc,
  type MenuName,
  type SeoOverride,
  type Settings,
} from "@/lib/cms/site-content";
import { seoPageByKey } from "@/lib/cms/seo-pages";

/** Tag on every cached read of settings, menus and SEO. Saving revalidates it. */
export const SITE_TAG = "site-content";

export type SiteSnapshot = {
  settings: Record<string, unknown>;
  menus: Record<string, unknown>;
  seo: Record<string, SeoOverride>;
};

export const emptySnapshot = (): SiteSnapshot => ({ settings: {}, menus: {}, seo: {} });

const parse = (s: unknown): unknown => {
  try {
    return typeof s === "string" ? JSON.parse(s) : null;
  } catch {
    return null;
  }
};

/** Reads all three tables. Throws on DB failure; public callers catch and fall back to defaults. */
export function readSnapshot(): SiteSnapshot {
  const db = getDb();
  const out = emptySnapshot();
  for (const r of db.prepare("SELECT key, value_json FROM site_settings").all()) out.settings[String(r.key)] = parse(r.value_json);
  for (const r of db.prepare("SELECT name, json FROM site_menus").all()) out.menus[String(r.name)] = parse(r.json);
  for (const r of db.prepare("SELECT path, title, description, canonical, og_image FROM seo_overrides").all()) {
    out.seo[String(r.path)] = {
      title: (r.title as string) ?? null,
      description: (r.description as string) ?? null,
      canonical: (r.canonical as string) ?? null,
      ogImage: (r.og_image as string) ?? null,
    };
  }
  return out;
}

/** After a save: refresh the tagged reads and drop the prerendered pages, so the next request reads the DB. */
function refresh() {
  revalidateTag(SITE_TAG, { expire: 0 });
  revalidatePath("/", "layout");
}

/* ---------------------------------- settings --------------------------------- */

export function getSettingsAdmin() {
  const snap = readSnapshot();
  const defaults = defaultSettings();
  const values = { ...defaults } as Record<string, string>;
  for (const k of SETTING_KEYS) if (typeof snap.settings[k] === "string") values[k] = snap.settings[k] as string;
  return { values: values as Settings, defaults, custom: SETTING_KEYS.filter((k) => k in snap.settings) };
}

export function saveSettings(user: SessionUser, ip: string, input: unknown) {
  const r = validate(settingsSchema, input);
  if (!r.ok) throw badRequest("Settings are not valid.", r.errors);
  const before = getSettingsAdmin().values;
  tx((db) => {
    const st = db.prepare(
      "INSERT INTO site_settings (key, value_json, updated_at, updated_by) VALUES (?,?,strftime('%Y-%m-%dT%H:%M:%fZ','now'),?) ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json, updated_at=excluded.updated_at, updated_by=excluded.updated_by",
    );
    for (const k of SETTING_KEYS) st.run(k, JSON.stringify(r.value[k]), user.id);
    audit({ user, ip, action: "settings.save", targetType: "settings", targetId: "site", summary: "Site settings saved", before, after: r.value }, db);
  });
  refresh();
  return getSettingsAdmin();
}

export function resetSettings(user: SessionUser, ip: string) {
  tx((db) => {
    db.prepare("DELETE FROM site_settings").run();
    audit({ user, ip, action: "settings.reset", targetType: "settings", targetId: "site", summary: "Site settings reset to built-in values" }, db);
  });
  refresh();
}

/* ------------------------------------ menus ----------------------------------- */

function menuName(name: string): MenuName {
  if (!(MENU_NAMES as readonly string[]).includes(name)) throw notFound("Unknown menu.");
  return name as MenuName;
}

export function getMenuAdmin(name: string) {
  const n = menuName(name);
  const row = getDb().prepare("SELECT json FROM site_menus WHERE name = ?").get(n);
  const parsed = row ? validate(menuSchema, parse(row.json)) : null;
  return { name: n, menu: (parsed && parsed.ok ? parsed.value : defaultMenu(n)) as MenuDoc, defaults: defaultMenu(n), custom: !!(parsed && parsed.ok) };
}

export function saveMenu(user: SessionUser, ip: string, name: string, input: unknown) {
  const n = menuName(name);
  const r = validate(menuSchema, input);
  if (!r.ok) throw badRequest("The menu is not valid.", r.errors);
  if (!r.value.items.length) throw badRequest("A menu needs at least one item.");
  const before = getMenuAdmin(n).menu;
  tx((db) => {
    db.prepare(
      "INSERT INTO site_menus (name, json, updated_at, updated_by) VALUES (?,?,strftime('%Y-%m-%dT%H:%M:%fZ','now'),?) ON CONFLICT(name) DO UPDATE SET json=excluded.json, updated_at=excluded.updated_at, updated_by=excluded.updated_by",
    ).run(n, JSON.stringify(r.value), user.id);
    audit({ user, ip, action: "menu.save", targetType: "menu", targetId: n, summary: `${n} menu saved (${r.value.items.length} items)`, before, after: r.value }, db);
  });
  refresh();
  return getMenuAdmin(n);
}

export function resetMenu(user: SessionUser, ip: string, name: string) {
  const n = menuName(name);
  tx((db) => {
    db.prepare("DELETE FROM site_menus WHERE name = ?").run(n);
    audit({ user, ip, action: "menu.reset", targetType: "menu", targetId: n, summary: `${n} menu reset to built-in` }, db);
  });
  refresh();
  return getMenuAdmin(n);
}

/* ------------------------------------- SEO ------------------------------------ */

export function listSeoAdmin() {
  const snap = readSnapshot();
  return snap.seo;
}

export function getSeoAdmin(key: string) {
  const page = seoPageByKey(key);
  if (!page) throw notFound("Unknown page.");
  return { page, override: readSnapshot().seo[page.path] ?? null };
}

export function saveSeo(user: SessionUser, ip: string, key: string, input: unknown) {
  const page = seoPageByKey(key);
  if (!page) throw notFound("Unknown page.");
  const r = validate(seoSchema, input);
  if (!r.ok) throw badRequest("The SEO fields are not valid.", r.errors);
  const val = (s: string) => (s.trim() === "" ? null : s.trim());
  const next: SeoOverride = { title: val(r.value.title), description: val(r.value.description), canonical: val(r.value.canonical), ogImage: val(r.value.ogImage) };
  const before = readSnapshot().seo[page.path] ?? null;
  const empty = !next.title && !next.description && !next.canonical && !next.ogImage;
  tx((db) => {
    if (empty) db.prepare("DELETE FROM seo_overrides WHERE path = ?").run(page.path);
    else
      db.prepare(
        "INSERT INTO seo_overrides (path, title, description, canonical, og_image, updated_at, updated_by) VALUES (?,?,?,?,?,strftime('%Y-%m-%dT%H:%M:%fZ','now'),?) ON CONFLICT(path) DO UPDATE SET title=excluded.title, description=excluded.description, canonical=excluded.canonical, og_image=excluded.og_image, updated_at=excluded.updated_at, updated_by=excluded.updated_by",
      ).run(page.path, next.title, next.description, next.canonical, next.ogImage, user.id);
    audit({ user, ip, action: empty ? "seo.reset" : "seo.save", targetType: "seo", targetId: page.path, summary: `SEO ${empty ? "reset" : "saved"} for ${page.path}`, before, after: empty ? null : next }, db);
  });
  refresh();
  return getSeoAdmin(key);
}
