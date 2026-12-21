"""One WhatsApp number, many people: illustration for the Shared Team Inbox "problem" section.

python3 scripts/gen-inbox-illustration.py -> public/assets/img/process/inbox-problem.svg
"""
import os

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public/assets/img/process/inbox-problem.svg")
W, H = 560, 480
INK, SKIN = "#1e1b3a", "#f6c9a4"
FONT = "Inter, -apple-system, 'Segoe UI', Roboto, sans-serif"


def person(x, y, shirt, hair="#2b2140", flip=False):
    return (f'<g transform="translate({x} {y})" filter="url(#s)"><circle r="40" fill="#fff"/></g>'
            f'<g transform="translate({x} {y})"><clipPath id="c{x}{y}"><circle r="36"/></clipPath><g clip-path="url(#c{x}{y})">'
            f'<circle r="36" fill="{shirt}" opacity="0.18"/>'
            f'<path d="M-24 40 C-24 18 -14 10 0 10 C14 10 24 18 24 40Z" fill="{shirt}"/>'
            f'<circle cx="0" cy="-8" r="13" fill="{SKIN}"/>'
            f'<path d="M-14 -10 C-15 -27 14 -28 14 -12 C8 -18 -4 -19 -14 -10Z" fill="{hair}"/></g></g>')


def bubble(x, y, text, color, icon):
    w = len(text) * 7 + 46
    return (f'<g filter="url(#s)"><rect x="{x}" y="{y}" width="{w}" height="32" rx="16" fill="#fff"/></g>'
            f'<circle cx="{x + 16}" cy="{y + 16}" r="10" fill="{color}"/>'
            f'<text x="{x + 16}" y="{y + 20.5}" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">{icon}</text>'
            f'<text x="{x + 32}" y="{y + 20.5}" font-size="12" font-weight="600" fill="{INK}">{text}</text>')


svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">
<defs>
<filter id="s" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#0f172a" flood-opacity="0.14"/></filter>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecfdf5"/><stop offset="1" stop-color="#d1fae5"/></linearGradient>
<linearGradient id="ph" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#059669"/><stop offset="1" stop-color="#047857"/></linearGradient>
</defs>
<rect width="{W}" height="{H}" rx="28" fill="url(#bg)"/>
<circle cx="280" cy="240" r="170" fill="#fff" opacity="0.6"/>
<circle cx="280" cy="240" r="115" fill="#fff" opacity="0.7"/>
<!-- tangled lines from people to the phone -->
<g fill="none" stroke-width="2.2" stroke-dasharray="6 6" stroke-linecap="round">
<path d="M110 120 C190 120 160 230 240 210" stroke="#f97316"/>
<path d="M450 120 C360 110 400 260 320 230" stroke="#7c3aed"/>
<path d="M110 370 C200 380 170 250 240 270" stroke="#2563eb"/>
<path d="M450 370 C370 390 390 230 320 260" stroke="#db2777"/>
<path d="M110 120 C260 60 360 420 450 370" stroke="#cbd5e1"/>
<path d="M450 120 C300 40 230 420 110 370" stroke="#cbd5e1"/>
</g>
<!-- phone -->
<g filter="url(#s)"><rect x="222" y="140" width="116" height="200" rx="22" fill="url(#ph)"/></g>
<rect x="230" y="152" width="100" height="176" rx="15" fill="#efeae2"/>
<rect x="230" y="152" width="100" height="30" rx="15" fill="#059669"/><rect x="230" y="168" width="100" height="14" fill="#059669"/>
<circle cx="246" cy="167" r="7" fill="#10b981"/><rect x="258" y="163" width="44" height="6" rx="3" fill="#d1fae5"/>
<rect x="238" y="192" width="58" height="18" rx="7" fill="#fff"/>
<rect x="264" y="216" width="58" height="18" rx="7" fill="#d9fdd3"/>
<rect x="238" y="240" width="48" height="18" rx="7" fill="#fff"/>
<rect x="258" y="264" width="64" height="18" rx="7" fill="#d9fdd3"/>
<rect x="238" y="288" width="52" height="18" rx="7" fill="#fff"/>
<rect x="266" y="146" width="28" height="5" rx="2.5" fill="#022c22"/>
<!-- unread badge -->
<g filter="url(#s)"><circle cx="336" cy="146" r="17" fill="#ef4444"/></g>
<text x="336" y="151" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">99+</text>
<!-- people -->
{person(110, 120, "#f97316")}
{person(450, 120, "#7c3aed", "#5a3b2e")}
{person(110, 370, "#2563eb", "#8a5a3c")}
{person(450, 370, "#db2777")}
<!-- confusion -->
{bubble(140, 40, "Who's replying?", "#f97316", "?")}
{bubble(360, 200, "Missed chat!", "#ef4444", "!")}
{bubble(40, 228, "No context", "#2563eb", "?")}
{bubble(300, 424, "Already answered?", "#db2777", "?")}
</svg>'''
open(OUT, "w").write(svg)
print("ok")
