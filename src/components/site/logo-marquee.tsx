import { Marquee } from "./marquee";
import { cn } from "@/lib/utils";
import { SiteImage } from "./site-image";

const BRAND_LOGOS = Array.from({ length: 6 }, (_, i) => `/assets/img/brand/brand-logo00${i + 1}.png`);

/** "Trusted by" strip with the scrolling customer logos. */
export function LogoMarquee({ label = "Trusted by 90k+ global brands", className }: { label?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-10", className)}>
      <div className="flex items-center gap-4">
        <span className="shrink-0 rounded-full bg-teal px-5 py-2 font-medium text-white">{label}</span>
        <span aria-hidden className="h-px flex-1 bg-teal/60" />
      </div>
      <Marquee speed={40}>
        <ul className="flex items-center">
          {BRAND_LOGOS.map((src) => (
            <li key={src} className="px-10">
              <SiteImage src={src} alt="Customer logo" className="h-9 w-auto max-w-none" />
            </li>
          ))}
        </ul>
      </Marquee>
    </div>
  );
}
