import { route } from "@/lib/server/http";
import { getMenuAdmin, resetMenu, saveMenu } from "@/lib/server/site-content";
import { menuSchema, type MenuDoc } from "@/lib/cms/site-content";

type P = { name: string };

export const GET = route<undefined, P>({ permission: "menus.manage" }, async ({ params }) => getMenuAdmin(params.name));

export const PUT = route<MenuDoc, P>(
  { permission: "menus.manage", body: menuSchema },
  async ({ params, body, user, ip }) => saveMenu(user!, ip, params.name, body),
);

export const DELETE = route<undefined, P>({ permission: "menus.manage" }, async ({ params, user, ip }) => resetMenu(user!, ip, params.name));
