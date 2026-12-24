import { Contact, MessageCircle, UserRound } from "lucide-react";
import { getSection } from "@/lib/cms/get-section";
import { HOME_CHALLENGE_DEFAULTS } from "@/cms/sections/home-challenge";

/* Section 04: The challenge. Keeps id="solution" so /#solution still lands. */
const Frame = ({ children }: { children: React.ReactNode }) => (
  <div className="gt-ch-frame" aria-hidden="true">
    <i className="tl" />
    <i className="tr" />
    <i className="bl" />
    <i className="br" />
    {children}
  </div>
);

const Phone = ({ lines, dim }: { lines: number; dim?: boolean }) => (
  <div className={`gt-ch-phone${dim ? " is-dim" : ""}`}>
    <b />
    {Array.from({ length: lines }).map((_, i) => (
      <span key={i} className={i % 2 ? "out" : ""} />
    ))}
  </div>
);

const problems = [
  {
    visual: (
      <Frame>
        <div className="gt-ch-phones">
          <Phone lines={3} />
          <Phone lines={2} dim />
          <Phone lines={3} />
        </div>
      </Frame>
    ),
  },
  {
    visual: (
      <Frame>
        <div className="gt-ch-lbl r">Campaign</div>
        <span className="gt-ch-bar out" />
        <span className="gt-ch-bar" />
        <span className="gt-ch-bar s" />
        <span className="gt-ch-bar" />
        <span className="gt-ch-bar s faded" />
      </Frame>
    ),
  },
  {
    visual: (
      <Frame>
        <span className="gt-ch-bar s" />
        <span className="gt-ch-bar s" />
        <span className="gt-ch-bar s" />
        <span className="gt-ch-bar s faded" />
      </Frame>
    ),
  },
  {
    visual: (
      <Frame>
        <div className="gt-ch-pieces">
          <div className="gt-ch-piece"><Contact /></div>
          <div className="gt-ch-piece"><MessageCircle /></div>
          <div className="gt-ch-piece"><UserRound /></div>
        </div>
        <svg viewBox="0 0 220 60" className="gt-ch-cable">
          <path d="M10 40 C40 5 60 60 90 32" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
          <rect x="90" y="26" width="16" height="12" rx="3" fill="#0f172a" />
          <rect x="122" y="26" width="16" height="12" rx="3" fill="#0f172a" />
          <path d="M138 32 C165 8 185 55 212 22" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </Frame>
    ),
  },
];

export async function SolutionSection() {
  const c = await getSection("home.challenge", HOME_CHALLENGE_DEFAULTS);
  return (
    <section className="gt-ch" id="solution">
      <div className="gt-ch-dots" aria-hidden="true" />
      <div className="gt-ch-head">
        <p className="gt-ch-eyebrow">
          <span className="gt-ch-deco" />
          {c.eyebrow}
          <span className="gt-ch-deco" />
        </p>
        <h2 className="gt-ch-title">{c.title}</h2>
        <p className="gt-ch-lead">{c.lead}</p>
      </div>
      <div className="gt-ch-grid">
        {c.problems.map((p, i) => (
          <article className="gt-ch-col" key={i}>
            <p className="gt-ch-label">PROBLEM {i + 1}</p>
            <h3 className="gt-ch-h3">{p.title}</h3>
            <p className="gt-ch-text">{p.text}</p>
            {problems[i]?.visual}
          </article>
        ))}
      </div>
      <p className="gt-ch-close">{c.closing}</p>
      <div className="gt-ch-dots" aria-hidden="true" />
    </section>
  );
}
