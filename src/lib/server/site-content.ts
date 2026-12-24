import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import type { Prisma } from "@prisma/client";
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

/** Reads all three tables. Throws on DB failure; public callers catch and fall back to defaults. */
export async function readSnapshot(): Promise<SiteSnapshot> {
  const db = getDb();
  const out = emptySnapshot();
  for (const r of await db.site_settings.findMany()) out.settings[r.key] = r.value_json;
  for (const r of await db.site_menus.findMany()) out.menus[r.name] = r.json;
  for (const r of await db.seo_overrides.findMany()) {
    out.seo[r.path] = { title: r.title ?? null, description: r.description ?? null, canonical: r.canonical ?? null, ogImage: r.og_image ?? null };
  }
  return out;
}

/** After a save: refresh the tagged reads and drop the prerendered pages, so the next request reads the DB. */
function refresh() {
  revalidateTag(SITE_TAG, { expire: 0 });
  revalidatePath("/", "layout");
}

/* ---------------------------------- settings --------------------------------- */

export async function getSettingsAdmin() {
  const snap = await readSnapshot();
  const defaults = defaultSettings();
  const values = { ...defaults } as Record<string, string>;
  for (const k of SETTING_KEYS) if (typeof snap.settings[k] === "string") values[k] = snap.settings[k] as string;
  return { values: values as Settings, defaults, custom: SETTING_KEYS.filter((k) => k in snap.settings) };
}

export async function saveSettings(user: SessionUser, ip: string, input: unknown) {
  const r = validate(settingsSchema, input);
  if (!r.ok) throw badRequest("Settings are not valid.", r.errors);
  const before = (await getSettingsAdmin()).values;
  await tx(async (db) => {
    for (const k of SETTING_KEYS) {
      const value_json = r.value[k] as Prisma.InputJsonValue;
      await db.site_settings.upsert({
        where: { key: k },
        create: { key: k, value_json, updated_by: user.id },
        update: { value_json, updated_at: new Date(), updated_by: user.id },
      });
    }
    await audit({ user, ip, action: "settings.save", targetType: "settings", targetId: "site", summary: "Site settings saved", before, after: r.value }, db);
  });
  refresh();
  return getSettingsAdmin();
}

export async function resetSettings(user: SessionUser, ip: string) {
  await tx(async (db) => {
    await db.site_settings.deleteMany();
    await audit({ user, ip, action: "settings.reset", targetType: "settings", targetId: "site", summary: "Site settings reset to built-in values" }, db);
  });
  refresh();
}

/* ------------------------------------ menus ----------------------------------- */

function menuName(name: string): MenuName {
  if (!(MENU_NAMES as readonly string[]).includes(name)) throw notFound("Unknown menu.");
  return name as MenuName;
}

export async function getMenuAdmin(name: string) {
  const n = menuName(name);
  const row = await getDb().site_menus.findUnique({ where: { name: n } });
  const parsed = row ? validate(menuSchema, row.json) : null;
  return { name: n, menu: (parsed && parsed.ok ? parsed.value : defaultMenu(n)) as MenuDoc, defaults: defaultMenu(n), custom: !!(parsed && parsed.ok) };
}

export async function saveMenu(user: SessionUser, ip: string, name: string, input: unknown) {
  const n = menuName(name);
  const r = validate(menuSchema, input);
  if (!r.ok) throw badRequest("The menu is not valid.", r.errors);
  if (!r.value.items.length) throw badRequest("A menu needs at least one item.");
  const before = (await getMenuAdmin(n)).menu;
  await tx(async (db) => {
    const json = JSON.parse(JSON.stringify(r.value)) as Prisma.InputJsonValue;
    await db.site_menus.upsert({
      where: { name: n },
      create: { name: n, json, updated_by: user.id },
      update: { json, updated_at: new Date(), updated_by: user.id },
    });
    await audit({ user, ip, action: "menu.save", targetType: "menu", targetId: n, summary: `${n} menu saved (${r.value.items.length} items)`, before, after: r.value }, db);
  });
  refresh();
  return getMenuAdmin(n);
}

export async function resetMenu(user: SessionUser, ip: string, name: string) {
  const n = menuName(name);
  await tx(async (db) => {
    await db.site_menus.deleteMany({ where: { name: n } });
    await audit({ user, ip, action: "menu.reset", targetType: "menu", targetId: n, summary: `${n} menu reset to built-in` }, db);
  });
  refresh();
  return getMenuAdmin(n);
}

/* ------------------------------------- SEO ------------------------------------ */

export async function listSeoAdmin() {
  const snap = await readSnapshot();
  return snap.seo;
}

export async function getSeoAdmin(key: string) {
  const page = seoPageByKey(key);
  if (!page) throw notFound("Unknown page.");
  return { page, override: (await readSnapshot()).seo[page.path] ?? null };
}

export async function saveSeo(user: SessionUser, ip: string, key: string, input: unknown) {
  const page = seoPageByKey(key);
  if (!page) throw notFound("Unknown page.");
  const r = validate(seoSchema, input);
  if (!r.ok) throw badRequest("The SEO fields are not valid.", r.errors);
  const val = (s: string) => (s.trim() === "" ? null : s.trim());
  const next: SeoOverride = { title: val(r.value.title), description: val(r.value.description), canonical: val(r.value.canonical), ogImage: val(r.value.ogImage) };
  const before = (await readSnapshot()).seo[page.path] ?? null;
  const empty = !next.title && !next.description && !next.canonical && !next.ogImage;
  await tx(async (db) => {
    if (empty) await db.seo_overrides.deleteMany({ where: { path: page.path } });
    else {
      const f = { title: next.title, description: next.description, canonical: next.canonical, og_image: next.ogImage };
      await db.seo_overrides.upsert({
        where: { path: page.path },
        create: { path: page.path, ...f, updated_by: user.id },
        update: { ...f, updated_at: new Date(), updated_by: user.id },
      });
    }
    await audit({ user, ip, action: empty ? "seo.reset" : "seo.save", targetType: "seo", targetId: page.path, summary: `SEO ${empty ? "reset" : "saved"} for ${page.path}`, before, after: empty ? null : next }, db);
  });
  refresh();
  return getSeoAdmin(key);
}
