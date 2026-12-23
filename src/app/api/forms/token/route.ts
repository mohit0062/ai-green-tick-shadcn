import { route, badRequest } from "@/lib/server/http";
import { issueToken } from "@/lib/server/forms/guard";
import { FORM_KEYS, type FormKey } from "@/lib/server/forms/schemas";

/** The form asks for this when it mounts: GET /api/forms/token?form=contact. The token is only valid a few seconds later. */
export const GET = route({ permission: "public" }, async ({ req }) => {
  const form = new URL(req.url).searchParams.get("form") ?? "";
  if (!(FORM_KEYS as readonly string[]).includes(form)) throw badRequest("Unknown form.");
  return { token: issueToken(form as FormKey) };
});
