import { route } from "@/lib/server/http";
import { listSectionsAdmin } from "@/lib/server/content";

export const GET = route({ permission: "content.read" }, async () => listSectionsAdmin());
