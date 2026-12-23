import { route } from "@/lib/server/http";
import { contactSchema } from "@/lib/server/forms/schemas";
import { submit } from "@/lib/server/forms/submit";

export const POST = route({ permission: "public", body: contactSchema }, async ({ body }) => submit("contact", body));
