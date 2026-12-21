import Image, { type ImageProps } from "next/image";
import manifest from "@/lib/image-manifest.json";

const sizes = manifest as unknown as Record<string, [number, number]>;

type SiteImageProps = Omit<ImageProps, "src" | "alt"> & { src: string; alt?: string };

/**
 * next/image for files in /public/assets. Intrinsic width/height come from
 * src/lib/image-manifest.json (regenerate with `python3 scripts/gen-image-manifest.py`).
 */
export function SiteImage({ src, alt = "", width, height, fill, unoptimized, ...props }: SiteImageProps) {
  const known = sizes[src];
  const dims = fill ? {} : { width: width ?? known?.[0] ?? 800, height: height ?? known?.[1] ?? 600 };
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      // Animated GIFs and SVGs are served as-is.
      unoptimized={unoptimized ?? /\.(gif|svg)$/.test(src)}
      {...dims}
      {...props}
    />
  );
}
