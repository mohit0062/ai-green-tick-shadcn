import { route } from "@/lib/server/http";
import { getSettingsAdmin, resetSettings, saveSettings } from "@/lib/server/site-content";
import { settingsSchema } from "@/lib/cms/site-content";

export const GET = route({ permission: "settings.read" }, async () => getSettingsAdmin());

export const PUT = route(
  { permission: "settings.manage", body: settingsSchema },
  async ({ body, user, ip }) => saveSettings(user!, ip, body),
);

export const DELETE = route({ permission: "settings.manage" }, async ({ user, ip }) => {
  await resetSettings(user!, ip);
  return getSettingsAdmin();
});
