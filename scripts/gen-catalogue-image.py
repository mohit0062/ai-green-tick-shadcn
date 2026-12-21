"""Build public/assets/img/feature/fea-catalogue.png.

Takes the hands + phone photo (fea-img07.png), renders the WhatsApp catalogue
screen from scripts/catalogue-screen.html, turns it 90° clockwise (the phone is
held sideways, its top on the right) and pastes it over the old phone screen.

Run from the repo root:  python3 scripts/gen-catalogue-image.py
Needs: pip install playwright pillow  (and a Chromium for Playwright)
"""
import os
import shutil
import sys

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "public/assets/img/feature/fea-img07.png")
OUT = os.path.join(ROOT, "public/assets/img/feature/fea-catalogue.png")
HTML = os.path.join(ROOT, "scripts/catalogue-screen.html")
PHOTOS = ["cmp-festive.webp", "cmp-launch.webp", "cmp-offer.webp", "cmp-reconnect.webp"]

# Phone screen inside fea-img07.png (1290x469): visible part right of the card.
BOX = (606, 137, 975, 349)  # left, top, right, bottom
RADIUS = 26  # rounded corners on the right (top of the phone)
SCALE = 3


def render_screen(path):
    for name in PHOTOS:
        src = os.path.join(ROOT, "public/assets/img/products", name)
        dst = os.path.join(ROOT, "scripts", name)
        if not os.path.exists(dst):
            shutil.copy(src, dst)
    exe = os.environ.get("CHROMIUM_PATH")  # optional custom browser
    with sync_playwright() as p:
        kw = {"args": ["--no-sandbox", "--disable-gpu", "--use-angle=swiftshader", "--in-process-gpu"]}
        if exe:
            kw["executable_path"] = exe
        b = p.chromium.launch(**kw)
        pg = b.new_page(viewport={"width": 260, "height": 420}, device_scale_factor=SCALE)
        pg.goto("file://" + HTML)
        pg.wait_for_timeout(500)
        pg.locator("#screen").screenshot(path=path)
        b.close()


def main():
    tmp = os.path.join(ROOT, "scripts", ".catalogue-screen.png")
    render_screen(tmp)
    w, h = BOX[2] - BOX[0], BOX[3] - BOX[1]
    screen = Image.open(tmp).convert("RGBA").rotate(-90, expand=True)  # top -> right
    screen = screen.resize((w, h), Image.LANCZOS)

    # The card covers the screen's bottom (left) edge, so round only the right corners.
    mask = Image.new("L", (w + RADIUS, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((-RADIUS, 0, w - 1, h - 1), radius=RADIUS, fill=255)
    mask = mask.crop((0, 0, w, h))

    base = Image.open(SRC).convert("RGBA")
    base.paste(screen, BOX[:2], mask)
    base.save(OUT, optimize=True)
    os.remove(tmp)
    print("wrote", OUT, base.size)


if __name__ == "__main__":
    sys.exit(main())
