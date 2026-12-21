"""Generate the WhatsApp chat illustrations used by the "Right message, right moment" section.

python3 scripts/gen-journey-svgs.py  ->  public/assets/img/process/journey-0{1..5}.svg
"""
import os
from xml.sax.saxutils import escape

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public/assets/img/process")
W, H = 600, 640
FONT = "Inter, -apple-system, 'Segoe UI', Roboto, sans-serif"
# Chat window geometry
WX, WY, WW, WH = 90, 36, 400, 540
CL, CR = WX + 14, WX + WW - 14  # bubble column edges

DEFS = """<defs>
<linearGradient id="hdr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#059669"/><stop offset="1" stop-color="#0a7a6c"/></linearGradient>
<linearGradient id="av" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5BF08C"/><stop offset="1" stop-color="#12A150"/></linearGradient>
<linearGradient id="promo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#059669"/><stop offset="1" stop-color="#022c22"/></linearGradient>
<linearGradient id="shoe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecfdf5"/><stop offset="1" stop-color="#d1fae5"/></linearGradient>
<linearGradient id="chipic" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#10b981"/><stop offset="1" stop-color="#047857"/></linearGradient>
<filter id="b" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="1" stdDeviation="0.8" flood-color="#022c22" flood-opacity="0.13"/></filter>
<filter id="card" x="-80%" y="-80%" width="260%" height="300%"><feDropShadow dx="0" dy="20" stdDeviation="20" flood-color="#059669" flood-opacity="0.2"/></filter>
<pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#059669" opacity="0.07"/><circle cx="12" cy="12" r="0.8" fill="#059669" opacity="0.05"/></pattern>
<clipPath id="win"><rect x="{WX}" y="{WY}" width="{WW}" height="{WH}" rx="26"/></clipPath>
</defs>""".replace("{WX}", str(WX)).replace("{WY}", str(WY)).replace("{WW}", str(WW)).replace("{WH}", str(WH))

# TICKS = '<path d="M{x} {y} l2.6 2.6 5.4 -6.2 M{x2} {y} l0 0 M{x3} {y2} l2.2 2.2 5.4 -6.2" stroke="#53bdeb" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'


def t(x, y, s, size=13.5, fill="#111b21", weight=400, anchor="start", extra=""):
    return f'<text x="{x:.0f}" y="{y:.0f}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}" {extra}>{escape(s)}</text>'


def ticks(x, y):
    return (f'<path d="M{x:.0f} {y:.0f} l2.6 2.6 5.4 -6.2" stroke="#53bdeb" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M{x + 4:.0f} {y:.0f} l2.6 2.6 5.4 -6.2" stroke="#53bdeb" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')


def bubble(kind, lines, y, time, button=None, media=None, width=None):
    """Return (svg, height). media: callable(x, y, w) -> (svg, h)."""
    pad, lh = 11, 19
    w = width or min(270, max(max(len(l) for l in lines) * 7.05 + pad * 2 + 40, 150))
    x = CR - w if kind == "out" else CL
    fill = "#d9fdd3" if kind == "out" else "#ffffff"
    parts, cy = [], y + 6
    if media:
        m, mh = media(x + 4, y + 4, w - 8)
        parts.append(m)
        cy = y + 4 + mh + 4
    for i, l in enumerate(lines):
        parts.append(t(x + pad, cy + 15 + i * lh, l))
    last = cy + 15 + (len(lines) - 1) * lh
    meta_x = x + w - pad - (14 if kind == "out" else 0)
    parts.append(t(meta_x, last + 15, time, 10, "#667781", anchor="end"))
    if kind == "out":
        parts.append(ticks(meta_x + 3, last + 11))
    h = last + 22 - y
    if button:
        parts.append(f'<line x1="{x:.0f}" y1="{y + h:.0f}" x2="{x + w:.0f}" y2="{y + h:.0f}" stroke="{"#bfe5b6" if kind == "out" else "#e9edef"}"/>')
        label, icon = button
        bx = x + w / 2
        parts.append(f'<g transform="translate({bx - len(label) * 3.6 - 12:.0f} {y + h + 12})">{icon}</g>')
        parts.append(t(bx + 8, y + h + 24, label, 13.5, "#047857", 600, "middle"))
        h += 36
    tail = (f'<path d="M{x + w - 2:.0f} {y} h10 l-10 10 z" fill="{fill}"/>' if kind == "out"
            else f'<path d="M{x + 2:.0f} {y} h-10 l10 10 z" fill="{fill}"/>')
    return f'<g filter="url(#b)"><rect x="{x:.0f}" y="{y}" width="{w:.0f}" height="{h:.0f}" rx="10" fill="{fill}"/>{tail}</g>' + "".join(parts), h


ICON_LINK = '<path d="M0 6 a4 4 0 0 1 4 -4 h3 M12 6 a4 4 0 0 1 -4 4 h-3 M3.5 6 h5" stroke="#047857" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
ICON_CART = '<path d="M0 1h2l1.6 7.5h7.4L12.6 3H3" stroke="#047857" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4.5" cy="11" r="1.1" fill="#047857"/><circle cx="10" cy="11" r="1.1" fill="#047857"/>'
ICON_PIN = '<path d="M6 12 C2 7.5 1 6 1 4.5 a5 5 0 0 1 10 0 C11 6 10 7.5 6 12z" stroke="#047857" stroke-width="1.6" fill="none"/><circle cx="6" cy="4.6" r="1.6" fill="#047857"/>'
ICON_REPLY = '<path d="M5 1 L1 5 L5 9 M1 5 h6 a5 5 0 0 1 5 5 v1" stroke="#047857" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'


def media_shoe(x, y, w):
    h = 104
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="url(#shoe)"/>'
            f'<g transform="translate({x + w / 2 - 70:.0f} {y + 26}) scale(1 0.9)">'
            '<path d="M6 52 C6 36 18 30 34 28 L58 8 C64 4 72 6 76 12 L84 26 C98 30 124 34 136 44 C142 50 140 60 132 62 L14 62 C8 62 6 58 6 52Z" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>'
            '<path d="M6 54 H138" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>'
            '<path d="M44 26 l8 8 M52 20 l8 8 M60 14 l8 8" stroke="#047857" stroke-width="2.4" stroke-linecap="round"/>'
            '<circle cx="104" cy="42" r="5" fill="#10b981"/></g>'
            f'<rect x="{x + 10}" y="{y + 10}" width="100" height="22" rx="11" fill="#0f172a"/>'
            + t(x + 60, y + 25, "BACK IN STOCK", 9.5, "#a7f3d0", 700, "middle", 'letter-spacing="0.6"')
            + t(x + w - 12, y + 26, "Rs 3,499", 13, "#059669", 800, "end")), h


def media_promo(x, y, w):
    h = 128
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="url(#promo)"/>'
            f'<circle cx="{x + w - 34}" cy="{y + 40}" r="30" fill="#10b981" opacity="0.22"/>'
            f'<circle cx="{x + w - 70}" cy="{y + h - 26}" r="18" fill="#10b981" opacity="0.16"/>'
            + t(x + 16, y + 34, "FESTIVE SALE", 11, "#a7f3d0", 700, extra='letter-spacing="2"')
            + t(x + 16, y + 72, "Flat 30% OFF", 28, "#ffffff", 800)
            + f'<rect x="{x + 16}" y="{y + 88}" width="112" height="24" rx="12" fill="#10b981"/>'
            + t(x + 72, y + 104, "Code: FEST30", 11, "#059669", 700, "middle")), h


def media_track(x, y, w):
    h = 92
    steps = ["Packed", "Shipped", "Out", "Delivered"]
    gap = (w - 40) / 3
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="#ffffff"/>'
    s += t(x + 14, y + 24, "Order #48237", 13, "#0f172a", 700) + t(x + w - 14, y + 24, "2 items", 11.5, "#667781", anchor="end")
    s += f'<line x1="{x + 20}" y1="{y + 50}" x2="{x + w - 20}" y2="{y + 50}" stroke="#e9edef" stroke-width="4" stroke-linecap="round"/>'
    s += f'<line x1="{x + 20}" y1="{y + 50}" x2="{x + 20 + gap * 2:.0f}" y2="{y + 50}" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>'
    for i, lab in enumerate(steps):
        cx = x + 20 + gap * i
        done = i < 3
        s += f'<circle cx="{cx:.0f}" cy="{y + 50}" r="8" fill="{"#10b981" if done else "#ffffff"}" stroke="{"#10b981" if done else "#cfd6da"}" stroke-width="2"/>'
        if done:
            s += f'<path d="M{cx - 3.5:.0f} {y + 50} l2.5 2.5 4.5 -5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
        s += t(cx, y + 76, lab, 10.5, "#0f172a" if done else "#8696a0", 600 if i == 2 else 400, "middle")
    return s, h


def media_reorder(x, y, w):
    h = 70
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="#ffffff"/>'
    s += f'<rect x="{x + 10}" y="{y + 10}" width="50" height="50" rx="10" fill="#7c4a2d"/>'
    s += f'<ellipse cx="{x + 30}" cy="{y + 30}" rx="6" ry="9" fill="#c08457" transform="rotate(-25 {x + 30} {y + 30})"/>'
    s += f'<ellipse cx="{x + 42}" cy="{y + 40}" rx="6" ry="9" fill="#d69e6c" transform="rotate(20 {x + 42} {y + 40})"/>'
    s += t(x + 72, y + 30, "Arabica Coffee Beans", 13, "#0f172a", 700) + t(x + 72, y + 50, "500 g  ·  Rs 649", 12, "#667781")
    return s, h


def typing(y):
    x = CL
    return (f'<g filter="url(#b)"><rect x="{x}" y="{y}" width="58" height="30" rx="15" fill="#fff"/></g>'
            + "".join(f'<circle cx="{x + 18 + i * 11}" cy="{y + 15}" r="3.5" fill="#8696a0" opacity="{0.5 + i * 0.2:.1f}"/>' for i in range(3)))


STEPS = [
    dict(contact="Priya Sharma", tag="Shopper", chip=("+32%", "interest to purchase"), msgs=[
        ("out", ["The sneakers you viewed are", "back in size 7, Priya!"], "10:41", ("View product", ICON_LINK), media_shoe, 250),
        ("in", ["Love it! Is the white", "one available?"], "10:42", None, None, None),
        ("out", ["Yes! Use PRIYA10 for 10% off."], "10:42", None, None, None)]),
    dict(contact="Rahul Verma", tag="VIP customer", chip=("92%", "campaign read rate"), msgs=[
        ("out", ["Early access for you: the new", "collection is live till 11 PM."], "09:30", ("Shop now", ICON_CART), media_promo, 262),
        ("in", ["Adding to cart right now!"], "09:31", None, None, None)], typing=True),
    dict(contact="Ananya Iyer", tag="Order #48237", chip=("-40%", "where-is-my-order tickets"), msgs=[
        ("out", ["Your order is out for delivery.", "Delivery OTP: 4821"], "11:05", ("Track order", ICON_PIN), media_track, 262),
        ("in", ["Perfect, thank you!"], "11:06", None, None, None)]),
    dict(contact="Karan Mehta", tag="Repeat buyer", chip=("+27%", "repeat orders"), msgs=[
        ("out", ["Running low on coffee? Reorder", "your usual in one tap."], "08:15", ("Reorder", ICON_REPLY), media_reorder, 262),
        ("in", ["Yes please, same as last time"], "08:16", None, None, None),
        ("out", ["Done! Order #48251 confirmed."], "08:16", None, None, None)]),
    dict(contact="Sneha Kapoor", tag="New enquiry", chip=("< 45s", "average reply time"), msgs=[
        ("in", ["Hi, do you deliver to Pune?"], "18:02", None, None, None),
        ("out", ["Yes! 2-3 days, free shipping", "on orders above Rs 999."], "18:02", None, None, None),
        ("in", ["Can I pay on delivery?"], "18:03", None, None, None),
        ("out", ["Of course, COD is available", "for your pincode."], "18:03", None, None, None)]),
]


def svg(step):
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">', DEFS,
         f'<g filter="url(#card)"><rect x="{WX}" y="{WY}" width="{WW}" height="{WH}" rx="26" fill="#efeae2"/></g>',
         f'<g clip-path="url(#win)"><rect x="{WX}" y="{WY}" width="{WW}" height="{WH}" fill="url(#dots)"/>',
         # header
         f'<rect x="{WX}" y="{WY}" width="{WW}" height="70" fill="url(#hdr)"/>',
         f'<path d="M{WX + 22} {WY + 35} l8 -8 M{WX + 22} {WY + 35} l8 8" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
         f'<circle cx="{WX + 58}" cy="{WY + 35}" r="19" fill="url(#av)"/>',
         t(WX + 58, WY + 41, step["contact"][0], 15, "#fff", 700, "middle"),
         t(WX + 86, WY + 31, step["contact"], 15, "#fff", 700),
         f'<circle cx="{WX + 90}" cy="{WY + 46}" r="3.5" fill="#10b981"/>',
         t(WX + 98, WY + 50, "online · " + step["tag"], 11.5, "#d1fae5"),
         # video + call icons
         f'<g stroke="#fff" stroke-width="1.8" fill="none" stroke-linejoin="round"><rect x="{WX + WW - 86}" y="{WY + 28}" width="16" height="13" rx="3"/><path d="M{WX + WW - 70} {WY + 32} l6 -3 v11 l-6 -3"/>'
         f'<path d="M{WX + WW - 42} {WY + 27} c-2 0 -3 2 -2 5 c2 5 5 8 10 10 c3 1 5 0 5 -2 l-1 -3 l-4 -1 l-2 2 c-2 -1 -4 -3 -5 -5 l2 -2 l-1 -4 z"/></g>',
         # date pill
         f'<rect x="{WX + WW / 2 - 28:.0f}" y="{WY + 84}" width="56" height="22" rx="8" fill="#ffffff" opacity="0.92"/>',
         t(WX + WW / 2, WY + 99, "Today", 11, "#54656f", 600, "middle")]
    y = WY + 120
    for kind, lines, time, button, media, width in step["msgs"]:
        g, h = bubble(kind, lines, y, time + " AM" if int(time[:2]) < 12 else time + " PM", button, media, width)
        p.append(g)
        y += h + 10
    if step.get("typing"):
        p.append(typing(y))
    # composer
    cy = WY + WH - 52
    p.append(f'<rect x="{WX}" y="{cy}" width="{WW}" height="52" fill="#f0f2f5"/>'
             f'<rect x="{WX + 12}" y="{cy + 9}" width="{WW - 70}" height="34" rx="17" fill="#fff"/>'
             f'<circle cx="{WX + 32}" cy="{cy + 26}" r="8" fill="none" stroke="#8696a0" stroke-width="1.6"/>'
             f'<circle cx="{WX + 29}" cy="{cy + 24}" r="1" fill="#8696a0"/><circle cx="{WX + 35}" cy="{cy + 24}" r="1" fill="#8696a0"/>'
             f'<path d="M{WX + 28} {cy + 28} q4 3 8 0" stroke="#8696a0" stroke-width="1.3" fill="none"/>'
             + t(WX + 50, cy + 31, "Type a message", 12.5, "#8696a0")
             + f'<circle cx="{WX + WW - 30}" cy="{cy + 26}" r="19" fill="#047857"/>'
             f'<path d="M{WX + WW - 37} {cy + 19} l15 7 -15 7 2.5 -7z" fill="#fff"/></g>')
    # stat chip (bottom-right, overlapping the window edge)
    v, label = step["chip"]
    cw = max(178, len(label) * 6.6 + 84)
    cx, cyy = W - cw - 24, H - 96
    p.append(f'<g filter="url(#card)"><rect x="{cx:.0f}" y="{cyy}" width="{cw:.0f}" height="70" rx="18" fill="#fff"/></g>'
             f'<rect x="{cx + 14:.0f}" y="{cyy + 14}" width="42" height="42" rx="12" fill="url(#chipic)"/>'
             f'<path d="M{cx + 23:.0f} {cyy + 44} l8 -9 6 5 10 -12 M{cx + 41:.0f} {cyy + 28} h6 v6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
             + t(cx + 68, cyy + 33, v, 20, "#0f172a", 800)
             + t(cx + 68, cyy + 52, label, 11.5, "#475569"))
    # floating WhatsApp badge (top-left)
    p.append('<g filter="url(#card)"><circle cx="70" cy="96" r="30" fill="url(#chipic)"/></g>'
             '<g transform="translate(55 81) scale(1.25)"><path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></g>')
    p.append("</svg>")
    return "".join(p)


for i, st in enumerate(STEPS, 1):
    open(os.path.join(OUT, f"journey-0{i}.svg"), "w").write(svg(st))
print("ok")
