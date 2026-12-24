import { requirePageSession } from "@/lib/server/page";
import { listSeoAdmin } from "@/lib/server/site-content";
import { SEO_PAGES } from "@/lib/cms/seo-pages";
import { SiteSeoEditor } from "@/components/admin/site-seo-editor";

export default async function Page() {
  await requirePageSession("seo.manage");
  return <SiteSeoEditor pages={SEO_PAGES} overrides={JSON.parse(JSON.stringify(await listSeoAdmin()))} />;
}
