/* Section 04: The challenge. Keeps id="solution" so /#solution still lands. */
/* Pictures are inline SVG: Brand Kit colours only, shapes and icons, no invented text. */
const G = "#047857";
const G2 = "#10b981";
const MINT = "#d1fae5";
const MINT2 = "#ecfdf5";
const SL = "#e2e8f0";
const SL2 = "#cbd5e1";
const RED = "#ef4444";

const Frame = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <div className="gt-ch-frame" aria-hidden="true">
    <i className="tl" />
    <i className="tr" />
    <i className="bl" />
    <i className="br" />
    <svg className="gt-ch-art" viewBox="0 0 320 260" preserveAspectRatio="xMidYMid meet" focusable="false">
      <defs>
        <filter id={`${id}-sh`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
        <filter id={`${id}-sm`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
        <linearGradient id={`${id}-hd`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={G2} />
          <stop offset="1" stopColor={G} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={MINT} stopOpacity="0.9" />
          <stop offset="1" stopColor={MINT} stopOpacity="0" />
        </radialGradient>
      </defs>
      {children}
    </svg>
  </div>
);

/* little chat glyph, centred on 0,0 */
const Glyph = ({ x, y, s = 1, c = "#fff" }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-6 -6a6 6 0 0 1 12 0v2a6 6 0 0 1 -6 6h-2l-4 3v-3.5a6 6 0 0 1 0 -7.5z" fill="none" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
  </g>
);

const Phone = ({ id, x, y, w, h, rot, badge }: { id: string; x: number; y: number; w: number; h: number; rot: number; badge?: boolean }) => {
  const r = Math.round(w * 0.16);
  const pad = w * 0.1;
  const bw = w - pad * 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})`}>
      <rect width={w} height={h} rx={r} fill="#fff" stroke={SL2} strokeWidth="1.5" filter={`url(#${id}-sh)`} />
      <rect x={pad} y={pad} width={bw} height={h * 0.13} rx={r * 0.5} fill={`url(#${id}-hd)`} />
      <circle cx={pad + 7} cy={pad + h * 0.065} r="3.2" fill="#fff" opacity="0.9" />
      <rect x={pad + 14} y={pad + h * 0.065 - 1.5} width={bw * 0.4} height="3" rx="1.5" fill="#fff" opacity="0.8" />
      <rect x={pad} y={h * 0.27} width={bw * 0.7} height={h * 0.09} rx="5" fill={SL} />
      <rect x={pad + bw * 0.28} y={h * 0.4} width={bw * 0.72} height={h * 0.09} rx="5" fill={MINT} />
      <rect x={pad} y={h * 0.53} width={bw * 0.55} height={h * 0.09} rx="5" fill={SL} />
      <rect x={pad + bw * 0.4} y={h * 0.66} width={bw * 0.6} height={h * 0.09} rx="5" fill={MINT} />
      <rect x={pad} y={h - pad - h * 0.07} width={bw} height={h * 0.07} rx={h * 0.035} fill={MINT2} stroke={SL} />
      {badge && <circle cx={w - 2} cy="4" r="7" fill={RED} stroke="#fff" strokeWidth="2" />}
    </g>
  );
};

const Avatar = ({ x, y, r = 9, c = SL2 }: { x: number; y: number; r?: number; c?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={c} />
    <circle cx={x} cy={y - r * 0.2} r={r * 0.32} fill="#fff" />
    <path d={`M${x - r * 0.6} ${y + r * 0.7} a${r * 0.6} ${r * 0.5} 0 0 1 ${r * 1.2} 0z`} fill="#fff" />
  </g>
);

const Card = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <g transform={t} filter="url(#p4-sh)">
    <rect width="90" height="84" rx="14" fill="#fff" stroke={SL} strokeWidth="1.5" />
    <rect x="30" y="12" width="30" height="30" rx="9" fill={MINT} />
    {children}
    <rect x="16" y="52" width="58" height="5" rx="2.5" fill={SL2} />
    <rect x="24" y="63" width="42" height="4" rx="2" fill={SL} />
  </g>
);

const problems = [
  {
    title: "One Number. Too Many Conversations.",
    text: "When multiple employees handle chats across different devices, conversations become difficult to manage and follow up.",
    visual: (
      <Frame id="p1">
        <circle cx="160" cy="130" r="105" fill="url(#p1-glow)" />
        <path d="M128 70 C100 40 70 50 58 78" fill="none" stroke={G2} strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        <path d="M192 70 C220 40 250 50 262 78" fill="none" stroke={G2} strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        <Phone id="p1" x={20} y={80} w={62} h={118} rot={-9} badge />
        <Phone id="p1" x={238} y={80} w={62} h={118} rot={9} badge />
        <Phone id="p1" x={112} y={52} w={96} h={178} rot={0} />
        <g filter="url(#p1-sm)">
          <rect x="128" y="30" width="64" height="26" rx="13" fill={G} />
          <circle cx="144" cy="43" r="8" fill="#fff" />
          <Glyph x={144} y={43} s={0.75} c={G} />
          <rect x="157" y="39.5" width="26" height="3.5" rx="1.75" fill="#fff" />
          <rect x="157" y="45.5" width="17" height="3" rx="1.5" fill="#fff" opacity="0.6" />
        </g>
        <g filter="url(#p1-sm)">
          <rect x="8" y="30" width="46" height="22" rx="9" fill="#fff" />
          <rect x="15" y="38" width="26" height="3.5" rx="1.75" fill={SL2} />
          <rect x="15" y="44" width="16" height="3" rx="1.5" fill={SL} />
          <rect x="268" y="28" width="44" height="22" rx="9" fill={MINT} />
          <rect x="275" y="36" width="24" height="3.5" rx="1.75" fill={G} opacity="0.55" />
          <rect x="275" y="42" width="14" height="3" rx="1.5" fill={G} opacity="0.3" />
          <rect x="8" y="214" width="48" height="22" rx="9" fill={MINT} />
          <rect x="15" y="222" width="26" height="3.5" rx="1.75" fill={G} opacity="0.55" />
          <rect x="262" y="212" width="48" height="22" rx="9" fill="#fff" />
          <rect x="269" y="220" width="28" height="3.5" rx="1.75" fill={SL2} />
          <rect x="269" y="226" width="16" height="3" rx="1.5" fill={SL} />
        </g>
      </Frame>
    ),
  },
  {
    title: "Campaigns Without Conversation Management.",
    text: "Sending a promotional message is only the beginning. Businesses also need a way to manage the responses and enquiries that follow.",
    visual: (
      <Frame id="p2">
        <circle cx="250" cy="60" r="80" fill="url(#p2-glow)" />
        <g filter="url(#p2-sh)">
          <rect x="132" y="28" width="168" height="62" rx="14" fill="#fff" stroke={MINT} strokeWidth="1.5" />
          <rect x="142" y="37" width="48" height="44" rx="9" fill="url(#p2-hd)" />
          <path d="M153 70 l9 -12 l6 7 l5 -5 l7 10z" fill="#fff" opacity="0.85" />
          <circle cx="176" cy="49" r="4" fill="#fff" opacity="0.9" />
          <rect x="198" y="40" width="86" height="6" rx="3" fill={SL2} />
          <rect x="198" y="52" width="64" height="5" rx="2.5" fill={SL} />
          <rect x="198" y="64" width="52" height="16" rx="8" fill={G} />
          <rect x="208" y="70.5" width="32" height="3.5" rx="1.75" fill="#fff" />
        </g>
        <rect x="212" y="4" width="88" height="20" rx="10" fill={MINT} stroke={G2} strokeWidth="1" />
        <text x="256" y="18" textAnchor="middle" fontSize="10.5" fontWeight="600" letterSpacing="0.9" fill={G} style={{ fontFamily: "var(--font-sans)" }}>
          CAMPAIGN
        </text>
        <path d="M262 94 C 306 112 306 132 272 144" fill="none" stroke={G2} strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        <path d="M276 136 l-8 8 l10 3" fill="none" stroke={G2} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        {[
          { y: 112, x: 14, o: 0.55, w: 120, rot: -2 },
          { y: 140, x: 30, o: 0.75, w: 138, rot: 1.5 },
          { y: 168, x: 12, o: 0.9, w: 150, rot: -1.5 },
          { y: 198, x: 40, o: 1, w: 170, rot: 1 },
        ].map((r, i) => (
          <g key={i} opacity={r.o} transform={`rotate(${r.rot} ${r.x + r.w / 2} ${r.y + 14})`} filter="url(#p2-sm)">
            <rect x={r.x} y={r.y} width={r.w} height="30" rx="12" fill="#fff" stroke={SL} />
            <Avatar x={r.x + 17} y={r.y + 15} r={9} c={i % 2 ? SL2 : "#a7f3d0"} />
            <rect x={r.x + 32} y={r.y + 9} width={r.w * 0.5} height="4.5" rx="2.25" fill={SL2} />
            <rect x={r.x + 32} y={r.y + 18} width={r.w * 0.33} height="3.5" rx="1.75" fill={SL} />
            <circle cx={r.x + r.w - 12} cy={r.y + 15} r="4.5" fill={RED} />
          </g>
        ))}
      </Frame>
    ),
  },
  {
    title: "The Same Questions, Every Day.",
    text: "Your team spends valuable time answering repetitive questions about prices, products, services and availability.",
    visual: (
      <Frame id="p3">
        <circle cx="258" cy="130" r="80" fill="url(#p3-glow)" />
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 14 + (i % 2) * 22 + i * 4;
          const y = 26 + i * 42;
          const ty = 130 + (i - 2) * 8;
          return (
            <g key={i}>
              <path d={`M${x + 132} ${y + 17} C ${x + 160} ${y + 17} 205 ${ty} 224 ${ty}`} fill="none" stroke={G2} strokeWidth="1.4" strokeDasharray="3 4" strokeLinecap="round" opacity="0.8" />
              <g filter="url(#p3-sm)">
                <rect x={x} y={y} width="132" height="34" rx="13" fill="#fff" stroke={SL} />
                <circle cx={x + 18} cy={y + 17} r="10" fill={MINT} />
                <path d={`M${x + 14.5} ${y + 14.5} a3.5 3.2 0 1 1 5 2.8 c-1 0.6 -1.5 1 -1.5 2.2`} fill="none" stroke={G} strokeWidth="1.8" strokeLinecap="round" />
                <circle cx={x + 18} cy={y + 22.6} r="1.2" fill={G} />
                <rect x={x + 36} y={y + 10} width="76" height="5" rx="2.5" fill={SL2} />
                <rect x={x + 36} y={y + 20} width="50" height="4" rx="2" fill={SL} />
              </g>
            </g>
          );
        })}
        <g filter="url(#p3-sh)">
          <rect x="226" y="86" width="82" height="88" rx="18" fill="#fff" stroke={MINT} strokeWidth="1.5" />
        </g>
        <circle cx="267" cy="118" r="17" fill="url(#p3-hd)" />
        <circle cx="267" cy="113" r="5.5" fill="#fff" />
        <path d="M255.5 129 a11.5 8 0 0 1 23 0z" fill="#fff" />
        <rect x="244" y="146" width="46" height="5" rx="2.5" fill={SL2} />
        <rect x="252" y="157" width="30" height="4" rx="2" fill={SL} />
        <g filter="url(#p3-sm)">
          <circle cx="298" cy="92" r="13" fill={G} stroke="#fff" strokeWidth="2.5" />
          <path d="M292.5 91 a6 6 0 0 1 10.5 -2.2" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M304.5 86 l-0.5 4 l-4 -0.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M303.5 94 a6 6 0 0 1 -10.5 2.2" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M291.5 99 l0.5 -4 l4 0.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Frame>
    ),
  },
  {
    title: "Customer Information Everywhere.",
    text: "When contacts, conversations and customer details are disconnected, it becomes harder to understand and serve each customer.",
    visual: (
      <Frame id="p4">
        <circle cx="160" cy="80" r="100" fill="url(#p4-glow)" />
        <Card t="translate(14 28) rotate(-5 45 40)">
          <circle cx="45" cy="23" r="5" fill={G} />
          <path d="M36 37 a9 7 0 0 1 18 0z" fill={G} />
        </Card>
        <Card t="translate(115 50) rotate(2 45 40)">
          <Glyph x={45} y={26} s={1.05} c={G} />
        </Card>
        <Card t="translate(216 28) rotate(5 45 40)">
          <circle cx="45" cy="22" r="5.5" fill="none" stroke={G} strokeWidth="2" />
          <path d="M36 38 a9 7 0 0 1 18 0" fill="none" stroke={G} strokeWidth="2" strokeLinecap="round" />
        </Card>
        <path d="M104 74 L112 80" stroke={RED} strokeWidth="2" strokeLinecap="round" />
        <path d="M208 82 L216 76" stroke={RED} strokeWidth="2" strokeLinecap="round" />
        <path d="M18 212 C 50 170 86 246 118 198 L132 196" fill="none" stroke={SL2} strokeWidth="7" strokeLinecap="round" />
        <path d="M18 212 C 50 170 86 246 118 198 L132 196" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        <path d="M302 206 C 270 244 238 176 206 214 L192 214" fill="none" stroke={SL2} strokeWidth="7" strokeLinecap="round" />
        <path d="M302 206 C 270 244 238 176 206 214 L192 214" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        <g filter="url(#p4-sm)">
          <rect x="126" y="186" width="26" height="22" rx="6" fill={G} />
          <rect x="152" y="191" width="9" height="4" rx="1.5" fill="#94a3b8" />
          <rect x="152" y="199" width="9" height="4" rx="1.5" fill="#94a3b8" />
          <rect x="168" y="204" width="26" height="22" rx="6" fill={G2} />
          <rect x="159" y="209" width="9" height="4" rx="1.5" fill="#94a3b8" />
          <rect x="159" y="217" width="9" height="4" rx="1.5" fill="#94a3b8" />
        </g>
        <path d="M164 176 l-3 8 M172 178 l1 9 M180 176 l4 7" stroke={G2} strokeWidth="2" strokeLinecap="round" />
      </Frame>
    ),
  },
];

export function SolutionSection() {
  return (
    <section className="gt-ch" id="solution">
      <div className="gt-ch-dots" aria-hidden="true" />
      <div className="gt-ch-head">
        <p className="gt-ch-eyebrow">
          <span className="gt-ch-deco" />
          THE CHALLENGE
          <span className="gt-ch-deco" />
        </p>
        <h2 className="gt-ch-title">Your Customers Are on WhatsApp. Is Your Business Ready for Every Conversation?</h2>
        <p className="gt-ch-lead">
          Customers use WhatsApp to discover products, ask questions, compare options and make purchase decisions. But managing all those conversations manually can quickly become difficult as your business grows.
        </p>
      </div>
      <div className="gt-ch-grid">
        {problems.map((p, i) => (
          <article className="gt-ch-col" key={p.title}>
            <p className="gt-ch-label">PROBLEM {i + 1}</p>
            <h3 className="gt-ch-h3">{p.title}</h3>
            <p className="gt-ch-text">{p.text}</p>
            {p.visual}
          </article>
        ))}
      </div>
      <p className="gt-ch-close">
        AI GreenTick brings campaigns, conversations, chatbots and customer management together in one WhatsApp Business platform.
      </p>
      <div className="gt-ch-dots" aria-hidden="true" />
    </section>
  );
}
