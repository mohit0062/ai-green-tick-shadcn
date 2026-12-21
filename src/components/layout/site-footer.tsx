import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SIGNUP_URL } from "@/components/site/cta";
import { VISIBLE_NAV_GROUPS } from "@/content/navigation";
import "./site-footer.css";

/* Section 17 — Footer. */
/*
 * Footer columns follow the header menu (src/content/navigation.ts), so both stay the same.
 * Hidden items (Help Centre, Tutorials, Careers) stay out of the footer too.
 * Extra: Brand Kit under Resources, and the Legal column.
 */
const columns: { title: string; links: [string, string][] }[] = [
  ...VISIBLE_NAV_GROUPS.map((g) => ({
    title: g.label,
    links: [
      ...g.items.map((i): [string, string] => [i.title, i.href]),
      ...(g.label === "Resources" ? ([["Brand Kit", "/brand-kit"]] as [string, string][]) : []),
    ],
  })),
  {
    title: "Legal",
    links: [
      ["Privacy Policy", "/contact"],
      ["Terms of Service", "/contact"],
      ["Refund & Cancellation Policy", "/contact"],
    ],
  },
];

const legal = columns.find((c) => c.title === "Legal")!.links;
const linkColumns = columns.filter((c) => c.title !== "Legal");

export function SiteFooter() {
  return (
    <footer className="gt-footer">
      <div className="gt-footer-bg" aria-hidden="true" />
      <div className="mxw-1330 relative px-5 lg:px-8 pt-20 pb-0">
        {/* Brand band */}
        <div className="gt-footer-band">
          <div className="gt-footer-band-copy">
            <Link href="/" className="gt-footer-brand" aria-label="AI GreenTick home">
              <img src="/assets/img/logo/ai-greentick-logo-mono-white.svg" alt="" width={206} height={64} />
            </Link>
            <p>
              AI GreenTick is a WhatsApp Business API and customer communication platform for campaigns, shared
              team conversations, AI chatbots and customer engagement.
            </p>
          </div>
          <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="gt-footer-cta">
            Get Started
            <span className="gt-footer-cta-icon" aria-hidden="true">
              <ArrowRight />
            </span>
          </a>
        </div>

        {/* Links */}
        <nav aria-label="Footer" className="gt-footer-links">
          {linkColumns.map((col) => (
            <div key={col.title}>
              <h4 className="gt-footer-title">{col.title}</h4>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom bar */}
        <div className="gt-footer-bottom">
          <p>© 2026 AI GreenTick. All rights reserved.</p>
          <ul aria-label="Legal">
            {legal.map(([label, href]) => (
              <li key={label}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="gt-footer-mark" aria-hidden="true">AI GreenTick</div>
      </div>
    </footer>
  );
}
