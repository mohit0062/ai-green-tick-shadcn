import "server-only";
import type { Metadata } from "next";

/**
 * Metadata helper for pages: `export async function generateMetadata() { return seoFor("/pricing", { title: "Pricing", ... }) }`.
 * Returns `defaults` today. The SEO branch (migration 004) overlays per-path overrides stored in the DB.
 * Owner of the `metadata`/`generateMetadata` export in page files: the SEO branch only.
 */
export async function seoFor(_path: string, defaults: Metadata): Promise<Metadata> {
  return defaults;
}
