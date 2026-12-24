/** One entry per website page, built from the same section list the Page text screen uses. */
export type PageSummary = { slug: string; name: string; sections: number; drafts: number; lastPublished: string | null };

type SectionRow = { page: string; hasDraft: boolean; publishedAt: string | null };

/** "Book a Demo" -> "book-a-demo" (same ids as the SEO page keys and the ?page= link). */
export const pageSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Real public address of each page, for the live preview. A page not listed shows the home page. */
export const PAGE_PATH: Record<string, string> = {
  home: "/",
  about: "/about",
  pricing: "/pricing",
  contact: "/contact",
  "book-a-demo": "/book-a-demo",
  team: "/team",
  "e-commerce": "/ecommerce",
  education: "/education",
  healthcare: "/healthcare",
  restaurants: "/restaurants",
  agencies: "/agencies",
  "whatsapp-api": "/product/whatsapp-api",
  campaigns: "/product/campaigns",
  chatbot: "/product/chatbot",
  inbox: "/product/inbox",
};

/** Where a section starts on the public page (an element id), so the preview can scroll to it. Only ids that already exist on the site. */
export const SECTION_ANCHOR: Record<string, string> = {
  "home.challenge": "solution",
  "home.features": "feature",
  "home.industries": "industries",
  "home.journey": "customer-journey",
  "home.demo": "product-demo",
  "home.integrations": "integrations",
  "home.pricing": "pricing",
  "home.faq": "faq",
};

/** Link of the whole-page editor. */
export const editPageHref = (slug: string) => `/admin/pages/${slug}/edit`;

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
