import { route } from "@/lib/server/http";
import { issueToken } from "@/lib/server/forms/guard";
import { FORM_KEYS } from "@/lib/server/forms/schemas";
import { z } from "zod";

/** The form asks for this when it mounts: GET /api/forms/token?form=contact. The token is only valid a few seconds later. */
export const GET = route({ permission: "public", query: z.object({ form: z.enum(FORM_KEYS, { error: "Unknown form." }) }) }, async ({ query }) => ({
  token: issueToken(query.form),
}));
