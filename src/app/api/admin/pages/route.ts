import { route } from "@/lib/server/http";
import { SEO_PAGES } from "@/lib/cms/seo-pages";
import { SECTIONS } from "@/cms/registry";
import { listSeoAdmin } from "@/lib/server/site-content";

/** Every public page with its section count and whether it has a saved SEO override. */
export const GET = route({ permission: "content.read" }, async () => {
  const seo = await listSeoAdmin();
  return SEO_PAGES.map((p) => ({
    key: p.key,
    path: p.path,
    label: p.label,
    sections: SECTIONS.filter((s) => s.key.startsWith(p.key + ".")).length,
    seoOverride: !!seo[p.path],
  }));
});
