import { route } from "@/lib/server/http";
import { listSeoAdmin } from "@/lib/server/site-content";
import { SEO_PAGES } from "@/lib/cms/seo-pages";

export const GET = route({ permission: "seo.manage" }, async () => ({ pages: SEO_PAGES, overrides: await listSeoAdmin() }));
