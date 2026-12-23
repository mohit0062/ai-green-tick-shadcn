import { route } from "@/lib/server/http";
import { getSeoAdmin, saveSeo } from "@/lib/server/site-content";
import { seoSchema } from "@/lib/cms/site-content";

type P = { key: string };

export const GET = route<undefined, P>({ permission: "seo.manage" }, async ({ params }) => getSeoAdmin(params.key));

// Empty strings clear a field. All four empty = the override is removed.
export const PUT = route<{ title: string; description: string; canonical: string; ogImage: string }, P>(
  { permission: "seo.manage", body: seoSchema },
  async ({ params, body, user, ip }) => saveSeo(user!, ip, params.key, body),
);

export const DELETE = route<undefined, P>({ permission: "seo.manage" }, async ({ params, user, ip }) =>
  saveSeo(user!, ip, params.key, { title: "", description: "", canonical: "", ogImage: "" }),
);
