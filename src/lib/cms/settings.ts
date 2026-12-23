import "server-only";
import { unstable_cache } from "next/cache";
import { emptySnapshot, readSnapshot, SITE_TAG, type SiteSnapshot } from "@/lib/server/site-content";
import { menuSchema } from "@/lib/cms/site-content";
import { validate } from "@/lib/validate";

/**
 * Public reads of settings, menus and SEO overrides (part B1). Signatures are fixed by docs/cms-contract.md.
 * Reads never throw: on any failure they return `defaults`. They never use cookies or headers, so pages stay static.
 */
const readLive = unstable_cache(async (): Promise<SiteSnapshot> => readSnapshot(), ["site-content"], { tags: [SITE_TAG] });
// During `next build` the DB is never touched, but the prerendered page still records the tag,
// so saving in the admin (revalidateTag) refreshes it. A different cache key keeps this empty entry out of run time.
const readBuild = unstable_cache(async (): Promise<SiteSnapshot> => emptySnapshot(), ["site-content-build"], { tags: [SITE_TAG] });

export async function readSite(): Promise<SiteSnapshot> {
  try {
    return process.env.NEXT_PHASE === "phase-production-build" ? await readBuild() : await readLive();
  } catch {
    return emptySnapshot();
  }
}

export async function getSetting<T>(key: string, defaults: T): Promise<T> {
  const s = await readSite();
  const val = s.settings[key];
  return val !== undefined && val !== null && typeof val === typeof defaults ? (val as T) : defaults;
}

/** Menu by name ("header" | "footer"). Returns the stored document when it is valid, else `defaults`. Shape: docs/cms-contract.md. */
export async function getMenu<T>(name: string, defaults: T): Promise<T> {
  const s = await readSite();
  const r = validate(menuSchema, s.menus[name]);
  return r.ok ? (r.value as T) : defaults;
}
