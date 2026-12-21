"""Compress the ported template's font sizes to the dashboard-like type scale.

Sizes <=16px are untouched; page/section titles (>=38px) are handled by globals.css.
python3 scripts/apply-type-scale.py   (run once; re-running compresses again)
"""
import glob, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAP = {17: 16, 18: 17, 19: 18, 20: 18, 21: 19, 22: 19, 23: 20, 24: 20, 25: 22, 26: 22, 27: 24, 28: 24,
       30: 28, 32: 28, 34: 28, 35: 28, 36: 28}

def fix(v):
    n = float(v)
    return MAP.get(int(n), None) if n == int(n) else None

def css(s):
    return re.sub(r"(font-size:\s*)(\d+)px", lambda m: f"{m.group(1)}{fix(m.group(2)) or m.group(2)}px", s)

def tsx(s):
    s = re.sub(r'(fontSize:\s*")(\d+)px"', lambda m: f'{m.group(1)}{fix(m.group(2)) or m.group(2)}px"', s)
    return s

n = 0
for f in glob.glob(os.path.join(ROOT, "src/components/**/*.css"), recursive=True):
    s = open(f).read(); t = css(s)
    if t != s: open(f, "w").write(t); n += 1
for f in glob.glob(os.path.join(ROOT, "src/components/**/*-content.tsx"), recursive=True) + glob.glob(os.path.join(ROOT, "src/components/home/*.tsx")):
    s = open(f).read(); t = tsx(s)
    if t != s: open(f, "w").write(t); n += 1
print("files:", n)
