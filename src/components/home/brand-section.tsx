import { Marquee } from "./marquee";

// No slug = no verified logo file: shown as a text wordmark only.
// file = full logo that already contains the brand name (shown alone, h = height in px).
type Logo = { slug?: string; file?: string; h?: number; w?: number; name: string; color: string };

/**
 * DEMO logos only (icons from Simple Icons, in each brand's own colour).
 * Replace with real AI GreenTick customer logos before going live.
 */
const rowOne: Logo[] = [
  { slug: "airbnb", name: "Airbnb", color: "#FF5A5F" },
  { slug: "shopify", name: "Shopify", color: "#7AB55C" },
  { file: "dominos.svg", w: 120, h: 28, name: "Domino's", color: "#006491" },
  { slug: "swiggy", name: "Swiggy", color: "#FC8019" },
  { file: "makemytrip.svg", w: 120, h: 38, name: "MakeMyTrip", color: "#EB2026" },
  { file: "taj-hotels.svg", w: 50, h: 44, name: "Taj Hotels", color: "#8B6B3E" },
  { slug: "marriott", name: "Marriott", color: "#A70023" },
  { file: "mahindra.svg", w: 150, h: 20, name: "Mahindra", color: "#DD052B" },
  { file: "goibibo.svg", w: 110, h: 38, name: "Goibibo", color: "#2276E3" },
  { file: "grras.svg", w: 60, h: 50, name: "GRRAS", color: "#1F2937" },
  { file: "krutik.png", w: 120, h: 40, name: "Krutik", color: "#1F2937" },
  { file: "chaayos.png", w: 110, h: 26, name: "Chaayos", color: "#5B7F2B" },
];

const rowTwo: Logo[] = [
  { slug: "figma", name: "Figma", color: "#F24E1E" },
  { file: "kfc.svg", w: 80, h: 28, name: "KFC", color: "#F40027" },
  { slug: "zendesk", name: "Zendesk", color: "#03363D" },
  { file: "oyo.svg", w: 90, h: 31, name: "OYO", color: "#EE2E24" },
  { file: "cafe-coffee-day.svg", w: 42, h: 60, name: "Cafe Coffee Day", color: "#C4002B" },
  { slug: "starbucks", name: "Starbucks", color: "#006241" },
  { file: "lemon-tree-hotels.png", w: 100, h: 40, name: "Lemon Tree Hotels", color: "#7AB51D" },
  { name: "LNB", color: "#1F2937" },
  { file: "ap2v.png", w: 110, h: 38, name: "AP2V", color: "#1F2937" },
  { file: "yatra.svg", w: 90, h: 38, name: "Yatra", color: "#EA2330" },
  { file: "gip.png", w: 156, h: 29, name: "Global IT Providers (GIP)", color: "#1F2937" },
];

function LogoRow({ logos }: { logos: Logo[] }) {
  return (
    <ul className="fs-brand-marquee">
      {logos.map((l) => (
        <li key={l.name} className="fs-marquee-item gt-brand-logo">
          {l.file && (
            <span
              role="img"
              aria-label={l.name}
              style={{
                display: "block",
                maxWidth: "100%",
                width: l.w,
                height: l.h,
                backgroundImage: `url(/assets/img/brand/demo/${l.file})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "contain",
              }}
            />
          )}
          {l.slug && <img src={`/assets/img/brand/demo/${l.slug}.svg`} alt="" width={36} height={36} />}
          {!l.file && <span style={{ color: l.color }}>{l.name}</span>}
        </li>
      ))}
    </ul>
  );
}

export function BrandSection() {
  return (
    <section className="brand pt-130 pb-105">
      <div className="container mxw-1330">
        <div className="fs-brand-wrapper text-center">
          <p className="fs-brand-top">
            Trusted by <span>300+</span> global brands
          </p>
          <Marquee className="fs-brand-marquee-wrap o-hidden marquee-left">
            <LogoRow logos={rowOne} />
          </Marquee>
          <Marquee className="fs-brand-marquee-wrap gt-brand-row-2 o-hidden marquee-right" direction="right">
            <LogoRow logos={rowTwo} />
          </Marquee>
        </div>
      </div>
    </section>
  );
}
