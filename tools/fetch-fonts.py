#!/usr/bin/env python3
"""Download self-hosted woff2 fonts from Google Fonts (CSS API) and
generate assets/fonts/fonts.css. Run from the repo root."""
import re, sys, urllib.request, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "fonts" / "files"
OUT.mkdir(parents=True, exist_ok=True)

UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"}

# family, css2 param, file prefix, subsets to keep
FAMILIES = [
    ("Bricolage Grotesque", "Bricolage+Grotesque:wght@400;500;600;700;800", "BricolageGrotesque", ["latin", "latin-ext"]),
    ("Anek Bangla", "Anek+Bangla:wght@400;500;600;700;800", "AnekBangla", ["bengali", "latin"]),
    ("Inter", "Inter:wght@400;500;600;700", "Inter", ["latin", "latin-ext"]),
    ("Noto Sans Bengali", "Noto+Sans+Bengali:wght@400;500;600;700", "NotoSansBengali", ["bengali", "latin"]),
]

def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    return urllib.request.urlopen(req, timeout=30).read()

css_out = []
css_out.append("/* TopTen Agency — self-hosted fonts, all SIL Open Font License 1.1 (Google Fonts).")
css_out.append("   Bricolage Grotesque (English display) · Anek Bangla (Bangla display) ·")
css_out.append("   Inter (English body) · Noto Sans Bengali (Bangla body).")
css_out.append("   Downloaded 2026-12-09 from fonts.googleapis.com (woff2, no CDN at runtime). */")

total = 0
for family, param, prefix, subsets in FAMILIES:
    url = f"https://fonts.googleapis.com/css2?family={param}&display=swap"
    css = fetch(url).decode("utf-8")
    blocks = re.findall(r"/\*\s*([a-z-]+)\s*\*/\s*@font-face\s*{(.*?)}", css, re.S)
    kept = 0
    for subset, body in blocks:
        if subset not in subsets:
            continue
        weight = re.search(r"font-weight:\s*(\d+)", body).group(1)
        src = re.search(r"url\((https://[^)]+\.woff2)\)", body).group(1)
        fname = f"{prefix}-{subset}-{weight}.woff2"
        data = fetch(src)
        (OUT / fname).write_bytes(data)
        total += len(data)
        kept += 1
        urange = re.search(r"unicode-range:\s*([^;]+);", body).group(1).strip()
        css_out.append(f"/* {subset} */")
        css_out.append("@font-face {")
        css_out.append(f"  font-family: '{family}';")
        css_out.append("  font-style: normal;")
        css_out.append(f"  font-weight: {weight};")
        css_out.append("  font-display: swap;")
        css_out.append(f"  src: url(files/{fname}) format('woff2');")
        css_out.append(f"  unicode-range: {urange};")
        css_out.append("}")
    print(f"{family}: {kept} faces")
    if kept == 0:
        sys.exit(f"FAILED: no faces kept for {family}")

(ROOT / "assets" / "fonts" / "fonts.css").write_text("\n".join(css_out) + "\n", encoding="utf-8")
print(f"OK: {total/1024:.0f} KB total woff2")
