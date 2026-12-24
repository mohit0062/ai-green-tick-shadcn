/** One entry per website page, built from the same section list the Page text screen uses. */
export type PageSummary = { slug: string; name: string; sections: number; drafts: number; lastPublished: string | null };

type SectionRow = { page: string; hasDraft: boolean; publishedAt: string | null };

/** "Book a Demo" -> "book-a-demo" (same ids as the SEO page keys and the ?page= link). */
export const pageSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Sidebar and dashboard groups, with the page slugs of each in display order. */
export const PAGE_GROUPS: { id: string; label: string; slugs: string[] }[] = [
  { id: "main", label: "Main", slugs: ["home", "about", "pricing", "contact", "book-a-demo"] },
  { id: "product", label: "Product", slugs: ["whatsapp-api", "campaigns", "chatbot", "inbox"] },
  { id: "industries", label: "Industries", slugs: ["e-commerce", "education", "healthcare", "restaurants", "agencies"] },
  { id: "company", label: "Company", slugs: ["team"] },
];

/** Puts pages into PAGE_GROUPS. A page not listed there goes to a last "More pages" group, so it is never hidden. */
export function groupPages(pages: PageSummary[]): { id: string; label: string; pages: PageSummary[] }[] {
  const known = new Set(PAGE_GROUPS.flatMap((g) => g.slugs));
  const groups = PAGE_GROUPS.map((g) => ({
    id: g.id,
    label: g.label,
    pages: g.slugs.map((s) => pages.find((p) => p.slug === s)).filter((p): p is PageSummary => !!p),
  }));
  const rest = pages.filter((p) => !known.has(p.slug));
  if (rest.length) groups.push({ id: "more", label: "More pages", pages: rest });
  return groups.filter((g) => g.pages.length > 0);
}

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
