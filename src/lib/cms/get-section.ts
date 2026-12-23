import "server-only";
import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { mergeWithDefaults } from "./schema";
import { getStore } from "@/lib/server/store";
import { currentSession } from "@/lib/server/auth";

export const sectionTag = (key: string) => `section:${key}`;

/** True only for a logged-in user with content.read who entered preview. A leftover draft cookie alone shows nothing. */
export async function isDraftView(): Promise<boolean> {
  try {
    if (!(await draftMode()).isEnabled) return false;
    const s = await currentSession();
    return !!s && s.user.permissions.has("content.read");
  } catch {
    return false;
  }
}

/**
 * Public read of a section. Returns the published content (or the draft in preview), merged field by field over `defaults`.
 * If the DB is empty, missing or broken it returns `defaults`, so the public site never depends on the admin.
 * Published reads are cached with tag `section:<key>`; publishing revalidates that tag.
 */
export async function getSection<T>(key: string, defaults: T): Promise<T> {
  // A build must never create or write data/. Published content is read at run time (pages revalidate on publish).
  // The cached no-op still records the `section:<key>` tag on the prerendered page, so publish/rollback (revalidateTag) refresh it.
  // Its own cache key keeps this empty entry out of run-time reads.
  if (process.env.NEXT_PHASE === "phase-production-build") {
    await unstable_cache(async () => ({ v: null }), ["section-build", key], { tags: [sectionTag(key)] })();
    return defaults;
  }
  try {
    if (await isDraftView()) {
      const r = await getStore().getSection(key);
      const c = r?.draft ?? r?.published ?? null;
      return c == null ? defaults : mergeWithDefaults(defaults, c);
    }
    const read = unstable_cache(
      async () => {
        const r = await getStore().getSection(key);
        return { v: r?.published ?? null };
      },
      ["section", key],
      { tags: [sectionTag(key)] },
    );
    const { v } = await read();
    return v == null ? defaults : mergeWithDefaults(defaults, v);
  } catch {
    return defaults;
  }
}
