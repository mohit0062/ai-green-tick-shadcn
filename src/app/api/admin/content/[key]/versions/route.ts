import { route } from "@/lib/server/http";
import { listVersions } from "@/lib/server/content";

export const GET = route<undefined, { key: string }>({ permission: "content.read" }, async ({ params }) => listVersions(params.key));
