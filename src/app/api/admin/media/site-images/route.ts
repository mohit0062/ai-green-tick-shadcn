import { route } from "@/lib/server/http";
import manifest from "@/lib/image-manifest.json";

/**
 * Images that ship with the site (public/assets). The list is src/lib/image-manifest.json, made by scripts/gen-image-manifest.py,
 * which only reads public/assets. Each value is [width, height].
 */
export const GET = route({ permission: "media.read" }, async () =>
  Object.entries(manifest as Record<string, number[]>)
    .filter(([p]) => p.startsWith("/assets/"))
    .map(([path, size]) => ({ path, width: size[0], height: size[1] })),
);
