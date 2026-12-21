"""Re-theme the marketing site to the AI GreenTick dashboard palette (emerald + slate, Sora headings).

python3 scripts/apply-dashboard-theme.py   (idempotent)
"""
import os, re, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEX = {
    "075e54": "059669",  # brand            -> dashboard primary (emerald-600)
    "054c44": "047857",  # brand-dark       -> emerald-700
    "008069": "047857",  # teal             -> emerald-700
    "006956": "065f46",  # teal-dark        -> emerald-800
    "006956": "065f46",
    "128c7e": "10b981",  # secondary teal   -> emerald-500
    "25d366": "10b981",  # action           -> emerald-500
    "20ba5a": "059669",  # action hover
    "00c076": "10b981",
    "e6f4ea": "d1fae5",  # mint             -> emerald-100
    "f0fbf7": "ecfdf5",  # mint-soft        -> emerald-50 (dashboard accent)
    "f8fafd": "f8fafc",  # soft             -> slate-50 (dashboard background)
    "0b141a": "022c22",  # ink              -> emerald-950
    "0d1738": "0f172a",  # heading          -> slate-900 (dashboard foreground)
    "5a5869": "475569",  # body             -> slate-600
    "7c7a8b": "64748b",  # subtle           -> slate-500
    "9fd8cb": "a7f3d0",
}
RGB = {
    (7, 94, 84): (5, 150, 105), (5, 76, 68): (4, 120, 87), (0, 128, 105): (4, 120, 87),
    (37, 211, 102): (16, 185, 129), (18, 140, 126): (16, 185, 129), (13, 23, 56): (15, 23, 42),
    (0, 192, 118): (16, 185, 129), (11, 20, 26): (2, 44, 34),
}

def sub_hex(s):
    return re.sub(r"#([0-9a-fA-F]{6})(?=[0-9a-fA-F]{2}\b|\b)", lambda m: "#" + HEX.get(m.group(1).lower(), m.group(1)), s)

def sub_rgb(s):
    def f(m):
        t = tuple(int(x) for x in (m.group(2), m.group(3), m.group(4)))
        if t not in RGB: return m.group(0)
        a, b, c = RGB[t]
        return f"{m.group(1)}{a}{m.group(5)}{b}{m.group(6)}{c}"
    # rgba(7, 94, 84, .3) / rgb(7 94 84 / .3) / rgb(7_94_84/0.3)
    return re.sub(r"(rgba?\(\s*)(\d+)(\s*[, _]\s*)(\d+)(\s*[, _]\s*)(\d+)", lambda m: f_wrap(m, f), s)

def f_wrap(m, f):
    t = (int(m.group(2)), int(m.group(4)), int(m.group(6)))
    if t not in RGB: return m.group(0)
    a, b, c = RGB[t]
    return f"{m.group(1)}{a}{m.group(3)}{b}{m.group(5)}{c}"

def fonts(s):
    s = re.sub(r"""font-family:\s*["']?BwGradual["']?""", "font-family: var(--font-sora), sans-serif", s)
    s = re.sub(r"""--font-heading:\s*["']?BwGradual["']?""", "--font-heading: var(--font-sora), sans-serif", s)
    return s

files = [f for pat in ("src/**/*.css", "src/**/*.tsx", "src/**/*.ts", "scripts/gen-*.py") for f in glob.glob(os.path.join(ROOT, pat), recursive=True)]
files += [os.path.join(ROOT, "public/assets/img/hero/whatsapp-3d.svg")]
changed = 0
for f in files:
    if f.endswith("apply-dashboard-theme.py"): continue
    s = open(f).read(); n = fonts(sub_rgb(sub_hex(s)))
    if n != s: open(f, "w").write(n); changed += 1
print("files changed:", changed)
