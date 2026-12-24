from playwright.sync_api import sync_playwright
import os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, "public/assets/img/security")
exe = "/Users/apple/Library/Caches/ms-playwright/chromium_headless_shell-1148/chrome-mac/headless_shell"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=["--no-sandbox", "--disable-gpu", "--use-angle=swiftshader", "--in-process-gpu"])
    pg = b.new_page(device_scale_factor=2, viewport={"width": 300, "height": 200})
    pg.goto("file://" + os.path.join(root, "scripts/3d-icons.html"))
    for sel, name in (("#wa", "icon-whatsapp-3d.png"), ("#ch", "icon-chart-3d.png")):
        pg.locator(sel).screenshot(path=os.path.join(out, name), omit_background=True)
    b.close()
