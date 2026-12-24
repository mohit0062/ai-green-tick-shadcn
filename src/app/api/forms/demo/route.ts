import { route } from "@/lib/server/http";
import { demoSchema } from "@/lib/server/forms/schemas";
import { submit } from "@/lib/server/forms/submit";

export const POST = route({ permission: "public", body: demoSchema }, async ({ body, req }) => submit("demo", body, req.headers.get("cookie")));
