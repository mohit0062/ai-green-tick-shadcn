import { requirePageSession } from "@/lib/server/page";
import { getSettingsAdmin } from "@/lib/server/site-content";
import { SiteSettingsEditor } from "@/components/admin/site-settings-editor";

export default async function Page() {
  await requirePageSession("settings.read");
  return <SiteSettingsEditor initial={JSON.parse(JSON.stringify(await getSettingsAdmin()))} />;
}
