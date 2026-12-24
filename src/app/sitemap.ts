import type { MetadataRoute } from "next";
import { publishedPosts } from "@/lib/server/posts";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aigreentick.com").replace(/\/+$/, "");

// Public pages. Not listed: /admin, /brand-kit, /brochure, /carousel, /error, /home-2, /case-details (internal or noindex).
const PAGES = [
  "/",
  "/about",
  "/pricing",
  "/contact",
  "/book-a-demo",
  "/team",
  "/blog",
  "/case-studies",
  "/product/whatsapp-api",
  "/product/campaigns",
  "/product/inbox",
  "/product/chatbot",
  "/ecommerce",
  "/education",
  "/healthcare",
  "/restaurants",
  "/agencies",
];

/** Pages plus published blog posts and case studies. If posts cannot be read, only the pages are listed. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = PAGES.map((p) => ({ url: `${SITE}${p === "/" ? "" : p}` }));
  try {
    const [blog, cases] = await Promise.all([publishedPosts("blog"), publishedPosts("case_study")]);
    const at = (p: { publishedAt: string | null }) => (p.publishedAt ? new Date(p.publishedAt) : undefined);
    return [
      ...pages,
      ...blog.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: at(p) })),
      ...cases.map((p) => ({ url: `${SITE}/case-studies/${p.slug}`, lastModified: at(p) })),
    ];
  } catch {
    return pages;
  }
}
