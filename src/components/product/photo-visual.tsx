/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

/**
 * Realistic photo (Gemini-generated, Indian small businesses) with an optional floating
 * WhatsApp-style status chip — the "pop-up" that shows what AI GreenTick did.
 */
export function PhotoVisual({
  src,
  alt,
  chip,
  chipIcon = "fa-solid fa-check",
  className,
  ratio = "aspect-[4/3]",
}: {
  src: string;
  alt: string;
  chip?: string;
  chipIcon?: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div className={cn("relative w-full overflow-hidden rounded-[14px] bg-[#f1f5f2]", ratio, className)}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="!block !h-full !w-full object-cover" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent,rgb(0_0_0/0.28))]" />
      {chip && (
        <span className="absolute bottom-3 left-3 flex max-w-[calc(100%-24px)] items-center gap-2 rounded-full bg-white/95 py-1.5 pr-3.5 pl-1.5 text-[12.5px] font-semibold text-[#0b1f17] shadow-[0_10px_24px_-10px_rgb(0_0_0/0.45)] backdrop-blur">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-[11px] text-white">
            <i className={chipIcon} aria-hidden />
          </span>
          <span className="truncate">{chip}</span>
        </span>
      )}
    </div>
  );
}

export const PRODUCT_IMG = (name: string) => `/assets/img/products/${name}.webp`;
