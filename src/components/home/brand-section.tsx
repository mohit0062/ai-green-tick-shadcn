import { Marquee } from "./marquee";

type Logo = { slug: string; name: string; color: string };

/**
 * DEMO logos only (icons from Simple Icons, in each brand's own colour).
 * Replace with real AI GreenTick customer logos before going live.
 */
const rowOne: Logo[] = [
  { slug: "google", name: "Google", color: "#4285F4" },
  { slug: "netflix", name: "Netflix", color: "#E50914" },
  { slug: "spotify", name: "Spotify", color: "#1ED760" },
  { slug: "airbnb", name: "Airbnb", color: "#FF5A5F" },
  { slug: "shopify", name: "Shopify", color: "#7AB55C" },
  { slug: "swiggy", name: "Swiggy", color: "#FC8019" },
  { slug: "razorpay", name: "Razorpay", color: "#0C2451" },
  { slug: "meta", name: "Meta", color: "#0467DF" },
];

const rowTwo: Logo[] = [
  { slug: "stripe", name: "Stripe", color: "#635BFF" },
  { slug: "paypal", name: "PayPal", color: "#002991" },
  { slug: "figma", name: "Figma", color: "#F24E1E" },
  { slug: "dropbox", name: "Dropbox", color: "#0061FF" },
  { slug: "hubspot", name: "HubSpot", color: "#FF7A59" },
  { slug: "notion", name: "Notion", color: "#000000" },
  { slug: "zendesk", name: "Zendesk", color: "#03363D" },
];

function LogoRow({ logos }: { logos: Logo[] }) {
  return (
    <ul className="fs-brand-marquee">
      {logos.map((l) => (
        <li key={l.slug} className="fs-marquee-item gt-brand-logo">
          <img src={`/assets/img/brand/demo/${l.slug}.svg`} alt="" width={36} height={36} />
          <span style={{ color: l.color }}>{l.name}</span>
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
            Trusted by <span>620K+</span> global brands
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
