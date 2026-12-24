import { ArrowRightLeft, RefreshCw, UserCheck, type LucideIcon } from "lucide-react";
import { getSection } from "@/lib/cms/get-section";
import { HOME_INTEGRATIONS_DEFAULTS } from "@/cms/sections/home-integrations";

/*
 * Section 13 — Integrations. Hub diagram copied from the user's reference:
 * 5 apps left, 5 apps right, AI GreenTick in the middle, thin lines with
 * bright dashes running along them.
 * Diagram coordinates use a 1540 x 440 box; nodes are placed in % of it.
 * Logos: public/assets/img/integration/brand/*.svg
 */
type Node = { name: string; logo: string; x: number; y: number; w: number; h: number; wide?: boolean };

const W = 1540;
const H = 440;

const nodes: Node[] = [
  { name: "LeadSquared", logo: "leadsquared.svg", x: 36, y: 18, w: 195, h: 110 },
  { name: "HubSpot", logo: "hubspot.svg", x: 342, y: 4, w: 195, h: 105, wide: true },
  { name: "Salesforce", logo: "salesforce.svg", x: 286, y: 163, w: 111, h: 110 },
  { name: "Tally", logo: "tally.svg", x: 104, y: 324, w: 195, h: 105, wide: true },
  { name: "Bitrix24", logo: "bitrix24.svg", x: 342, y: 331, w: 195, h: 105, wide: true },
  { name: "Zapier", logo: "zapier.svg", x: 1030, y: 2, w: 110, h: 110 },
  { name: "Zoho", logo: "zoho.svg", x: 1335, y: 21, w: 195, h: 105, wide: true },
  { name: "Google Sheets", logo: "googlesheets.svg", x: 1168, y: 163, w: 110, h: 110 },
  { name: "Pabbly", logo: "pabbly.svg", x: 1030, y: 329, w: 110, h: 110 },
  { name: "Shopify", logo: "shopify.svg", x: 1266, y: 322, w: 110, h: 110 },
];

const hub = { x: 671, y: 108, w: 222, h: 222 };

const LINKS = [
  "M231 73 H342",
  "M537 56 H565 L630 146 H671",
  "M390 109 L455 166 H671",
  "M397 216 H465 L500 239 H577 L633 199 H671",
  "M393 331 L457 261 H671",
  "M299 376 H342",
  "M537 383 H567 L632 290 H671",
  "M1030 56 H1000 L936 146 H893",
  "M1335 73 H1215 L1108 166 H893",
  "M1168 216 H1100 L1050 195 H990 L955 216 H893",
  "M1266 376 H1215 L1108 261 H893",
  "M1030 383 H998 L936 290 H893",
];

/* Icons follow the position of each label (text comes from the CMS section "home.integrations"). */
const features: { icon: LucideIcon }[] = [{ icon: RefreshCw }, { icon: UserCheck }, { icon: ArrowRightLeft }];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export async function IntegrationsSection() {
  const c = await getSection("home.integrations", HOME_INTEGRATIONS_DEFAULTS);
  return (
    <section className="gt-int pt-125" id="integrations">
      <div className="container mxw-1330">
      <div className="gt-int-band">
        <div className="gt-int-map">
          <svg className="gt-int-links" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            {LINKS.map((d, i) => (
              <g key={d}>
                <path d={d} className="gt-int-line" />
                <path
                  d={d}
                  pathLength={100}
                  className="gt-int-dash"
                  style={{ animationDelay: `${(i * -0.83) % 3.2}s` }}
                />
              </g>
            ))}
          </svg>

          {nodes.map((n) => (
            <div
              key={n.name}
              className={`gt-int-tile${n.wide ? " gt-int-tile--wide" : ""}`}
              style={{ left: pct(n.x, W), top: pct(n.y, H), width: pct(n.w, W), height: pct(n.h, H) }}
            >
              <img src={`/assets/img/integration/brand/${n.logo}`} alt={n.name} />
            </div>
          ))}

          <div
            className="gt-int-tile gt-int-tile--hub"
            style={{ left: pct(hub.x, W), top: pct(hub.y, H), width: pct(hub.w, W), height: pct(hub.h, H) }}
          >
            <img src="/assets/img/logo/ai-greentick-icon.svg" alt="AI GreenTick" />
          </div>
        </div>

        <h2 className="gt-int-title">{c.title}</h2>

        <ul className="gt-int-feats">
          {c.features.map((f, i) => {
            const Icon = features[i % features.length].icon;
            return (
              <li key={i}>
                <Icon aria-hidden="true" />
                {f.label}
              </li>
            );
          })}
        </ul>
      </div>
      </div>
    </section>
  );
}
