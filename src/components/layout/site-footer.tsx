import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SIGNUP_URL } from "@/components/site/cta";
import { footerColumns, type FooterColumn } from "@/lib/cms/site-content";
import "./site-footer.css";

/* Section 17 — Footer. */
/*
 * Columns come from the "footer" menu (admin: Menus). With no stored menu they are today's columns
 * (defaultFooterMenu in src/lib/cms/site-content.ts: the header groups, Brand Kit under Resources, and the Legal column).
 */
export function SiteFooter({ columns = footerColumns(null), signupUrl = SIGNUP_URL }: { columns?: FooterColumn[]; signupUrl?: string } = {}) {
  const legal = columns.find((c) => c.title === "Legal")?.links ?? [];
  const linkColumns = columns.filter((c) => c.title !== "Legal");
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
          <a href={signupUrl} target="_blank" rel="noopener noreferrer" className="gt-footer-cta">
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
