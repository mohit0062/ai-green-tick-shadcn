import { route } from "@/lib/server/http";
import { getSectionAdmin, removeSection, saveDraft } from "@/lib/server/content";
import { v } from "@/lib/validate";

type P = { key: string };

export const GET = route<undefined, P>({ permission: "content.read" }, async ({ params }) => getSectionAdmin(params.key));

// Body: { content: <section JSON> }. Validated against the section's field schema inside saveDraft().
export const PUT = route<{ content: unknown }, P>(
  { permission: "content.edit", body: v.object({ content: v.json() as never }) },
  async ({ params, body, user, ip }) => saveDraft(user!, ip, params.key, body.content),
);

export const DELETE = route<undefined, P>({ permission: "content.delete" }, async ({ params, user, ip }) => {
  await removeSection(user!, ip, params.key);
  return {};
});
