/** Builders for schema.org JSON-LD. Pure data, no imports from the server, so pages, components and tests share them. */

export type Json = Record<string, unknown>;
const CTX = "https://schema.org";
const BRAND = "AI GreenTick";

/** One graph with the Organization and the WebSite. Shown on every public page. */
export function siteGraph(site: string, o: { email?: string; phone?: string } = {}): Json {
  const org: Json = {
    "@type": "Organization",
    "@id": `${site}/#organization`,
    name: BRAND,
    url: site,
    logo: `${site}/apple-icon.png`,
    ...(o.email || o.phone
      ? { contactPoint: [{ "@type": "ContactPoint", contactType: "sales", ...(o.email ? { email: o.email } : {}), ...(o.phone ? { telephone: o.phone } : {}) }] }
      : {}),
  };
  const web: Json = { "@type": "WebSite", "@id": `${site}/#website`, url: site, name: BRAND, publisher: { "@id": `${site}/#organization` } };
  return { "@context": CTX, "@graph": [org, web] };
}

export function faqPage(items: { q: string; a: string }[]): Json | null {
  const list = items.filter((i) => i.q && i.a);
  if (!list.length) return null;
  return {
    "@context": CTX,
    "@type": "FAQPage",
    mainEntity: list.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function breadcrumbs(crumbs: { name: string; url: string }[]): Json {
  return {
    "@context": CTX,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
}

export function article(site: string, a: { path: string; headline: string; description?: string; image?: string; author?: string; published?: string | null; modified?: string | null }): Json {
  const abs = (u: string) => (/^https?:\/\//.test(u) ? u : `${site}${u.startsWith("/") ? "" : "/"}${u}`);
  return {
    "@context": CTX,
    "@type": "Article",
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site}${a.path}` },
    headline: a.headline.slice(0, 110),
    ...(a.description ? { description: a.description } : {}),
    ...(a.image ? { image: [abs(a.image)] } : {}),
    author: a.author ? { "@type": "Person", name: a.author } : { "@type": "Organization", name: BRAND },
    publisher: { "@type": "Organization", "@id": `${site}/#organization`, name: BRAND, logo: { "@type": "ImageObject", url: `${site}/apple-icon.png` } },
    ...(a.published ? { datePublished: a.published } : {}),
    ...((a.modified ?? a.published) ? { dateModified: a.modified ?? a.published } : {}),
  };
}

/** Names of the inner pages for the breadcrumb trail. Paths not listed get no trail (for example the 404 page). */
export const PAGE_NAMES: Record<string, string> = {
  "/about": "About",
  "/pricing": "Pricing",
  "/contact": "Contact",
  "/book-a-demo": "Book a Demo",
  "/team": "Team",
  "/blog": "Blog",
  "/case-studies": "Case Studies",
  "/product/whatsapp-api": "WhatsApp API",
  "/product/campaigns": "Campaigns",
  "/product/inbox": "Shared Inbox",
  "/product/chatbot": "Chatbot",
  "/ecommerce": "E-commerce",
  "/education": "Education",
  "/healthcare": "Healthcare",
  "/restaurants": "Restaurants",
  "/agencies": "Agencies",
};

/** Trail for a fixed inner page, or null. Home and unknown paths get none. */
export function pageTrail(site: string, path: string): Json | null {
  const p = path.replace(/\/+$/, "");
  const name = PAGE_NAMES[p];
  return name ? breadcrumbs([{ name: "Home", url: site }, { name, url: `${site}${p}` }]) : null;
}

/** Script-safe text for a <script type="application/ld+json"> body. */
export const ldString = (data: Json): string => JSON.stringify(data).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
