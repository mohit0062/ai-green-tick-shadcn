/** One entry per website page, built from the same section list the Page text screen uses. */
export type PageSummary = { slug: string; name: string; sections: number; drafts: number; lastPublished: string | null };

type SectionRow = { page: string; hasDraft: boolean; publishedAt: string | null };

/** "Book a Demo" -> "book-a-demo" (same ids as the SEO page keys and the ?page= link). */
export const pageSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Pages in registry order, Home first. */
export function summarizePages(rows: SectionRow[]): PageSummary[] {
  const m = new Map<string, PageSummary>();
  for (const r of rows) {
    const slug = pageSlug(r.page);
    const e = m.get(slug) ?? { slug, name: r.page, sections: 0, drafts: 0, lastPublished: null };
    e.sections += 1;
    if (r.hasDraft) e.drafts += 1;
    if (r.publishedAt && (!e.lastPublished || r.publishedAt > e.lastPublished)) e.lastPublished = r.publishedAt;
    m.set(slug, e);
  }
  return [...m.values()].sort((a, b) => (a.slug === "home" ? -1 : b.slug === "home" ? 1 : 0));
}
