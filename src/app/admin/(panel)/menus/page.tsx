import { requirePageSession } from "@/lib/server/page";
import { getMenuAdmin } from "@/lib/server/site-content";
import { SiteMenusEditor } from "@/components/admin/site-menus-editor";

export default async function Page() {
  await requirePageSession("menus.manage");
  const data = JSON.parse(JSON.stringify({ header: await getMenuAdmin("header"), footer: await getMenuAdmin("footer") }));
  return <SiteMenusEditor header={data.header} footer={data.footer} canEdit />;
}
