import { route, badRequest } from "@/lib/server/http";
import { deleteMedia, getMedia, mediaUsage, setAlt } from "@/lib/server/media/store";
import { notFound } from "@/lib/server/errors";
import { v } from "@/lib/validate";

const ID = /^[0-9a-f]{16}$/;
const okId = (id: string) => {
  if (!ID.test(id)) throw badRequest("Not a valid image id.");
  return id;
};

export const GET = route<undefined, { id: string }>({ permission: "media.read" }, async ({ params }) => {
  const m = await getMedia(okId(params.id));
  if (!m) throw notFound("Image not found.");
  return { ...m, usedBy: await mediaUsage(m) };
});

export const PATCH = route<{ alt: string }, { id: string }>(
  { permission: "media.upload", body: v.object({ alt: v.string({ max: 200 }) }) },
  async ({ params, body, user, ip }) => setAlt(user!, ip, okId(params.id), body.alt),
);

export const DELETE = route<undefined, { id: string }>({ permission: "media.delete" }, async ({ params, user, ip }) => {
  await deleteMedia(user!, ip, okId(params.id));
  return { deleted: true };
});
