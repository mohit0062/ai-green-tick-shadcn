"""Generate src/lib/image-manifest.json: intrinsic sizes of every /assets image referenced in src/.

Run after adding or referencing new images:  python3 scripts/gen-image-manifest.py
"""
import json, os, re, subprocess, xml.etree.ElementTree as ET
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
used = set(re.findall(r'/assets/img/[^"\'`\s)]+\.(?:png|jpe?g|webp|avif|gif|svg)',
                      subprocess.run(["grep", "-rhoE", r"/assets/img/[^\"'` )]+", os.path.join(ROOT, "src")],
                                     capture_output=True, text=True).stdout))

def svg_size(path):
    r = ET.parse(path).getroot()
    num = lambda v: float(re.match(r"[\d.]+", v).group()) if v and re.match(r"[\d.]+", v) else None
    w, h = num(r.get("width")), num(r.get("height"))
    if not (w and h) and r.get("viewBox"):
        _, _, w, h = map(float, re.split(r"[\s,]+", r.get("viewBox").strip()))
    return round(w), round(h)

out, missing = {}, []
for u in sorted(used):
    f = os.path.join(ROOT, "public", u.lstrip("/"))
    if not os.path.exists(f):
        missing.append(u); continue
    try:
        out[u] = list(svg_size(f) if f.endswith(".svg") else Image.open(f).size)
    except Exception as e:  # noqa: BLE001
        missing.append(f"{u} ({e})")
json.dump(out, open(os.path.join(ROOT, "src/lib/image-manifest.json"), "w"), separators=(",", ":"))
print(len(out), "images;", "missing:", *missing, sep="\n  ")
