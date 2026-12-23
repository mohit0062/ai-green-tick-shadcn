import { route } from "@/lib/server/http";
import { demoSchema } from "@/lib/server/forms/schemas";
import { submit } from "@/lib/server/forms/submit";

export const POST = route({ permission: "public", body: demoSchema }, async ({ body }) => submit("demo", body));
