import "server-only";
import type { Metadata } from "next";
import { readSite } from "./settings";
import { applySeo } from "./site-content";

/**
 * Metadata helper for pages: `export async function generateMetadata() { return seoFor("/pricing", DEFAULT_META) }`.
 * Returns `defaults` as they are until an override is saved in the admin (title, description, canonical, share image).
 * Owner of the `metadata`/`generateMetadata` export in page files: part B1.
 */
export async function seoFor(path: string, defaults: Metadata): Promise<Metadata> {
  try {
    return applySeo(defaults, (await readSite()).seo[path]);
  } catch {
    return defaults;
  }
}
