import { Marquee } from "./marquee";
import { getSection } from "@/lib/cms/get-section";
import { HOME_BRANDS_DEFAULTS, type HomeBrands } from "@/cms/sections/home-brands";

type Logo = HomeBrands["rowOne"][number];

/*
 * Text comes from the CMS section "home.brands"; with an empty DB the defaults are the original logos.
 * DEMO logos only (icons from Simple Icons, in each brand's own colour).
 * Replace with real AI GreenTick customer logos before going live.
 * kind "file": the full logo already holds the brand name (shown alone, width/height in px).
 * kind "icon": small icon plus the name. kind "text": the name only.
 */
function LogoRow({ logos }: { logos: Logo[] }) {
  return (
    <ul className="fs-brand-marquee">
      {logos.map((l, i) => (
        <li key={`${l.name}-${i}`} className="fs-marquee-item gt-brand-logo">
          {l.kind === "file" && (
            <span
              role="img"
              aria-label={l.name}
              style={{
                display: "block",
                maxWidth: "100%",
                width: l.width,
                height: l.height,
                backgroundImage: `url(${l.logo})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "contain",
              }}
            />
          )}
          {l.kind === "icon" && <img src={l.logo} alt="" width={36} height={36} />}
          {l.kind !== "file" && <span style={{ color: l.color }}>{l.name}</span>}
        </li>
      ))}
    </ul>
  );
}

export async function BrandSection() {
  const c = await getSection("home.brands", HOME_BRANDS_DEFAULTS);
  return (
    <section className="brand pt-130 pb-105">
      <div className="container mxw-1330">
        <div className="fs-brand-wrapper text-center">
          <p className="fs-brand-top">
            {c.before} <span>{c.count}</span> {c.after}
          </p>
          <Marquee className="fs-brand-marquee-wrap o-hidden marquee-left">
            <LogoRow logos={c.rowOne} />
          </Marquee>
          <Marquee className="fs-brand-marquee-wrap gt-brand-row-2 o-hidden marquee-right" direction="right">
            <LogoRow logos={c.rowTwo} />
          </Marquee>
        </div>
      </div>
    </section>
  );
}
