"""Builds the site pages: wraps each page in src/ with the shared header and footer from src/_layout.html.

Run:  python build.py
"""
import re
from pathlib import Path
from urllib.parse import quote

WA = "201006385597"


def wa_links(html):
    """Give every data-wa link a real wa.me address, so it works even before JavaScript runs."""
    return re.sub(r'href="#"(\s+data-wa="([^"]*)")',
                  lambda m: f'href="https://wa.me/{WA}?text={quote(m.group(2) or "السلام عليكم")}" target="_blank" rel="noopener"{m.group(1)}', html)

ROOT = Path(__file__).parent
layout = (ROOT / "src" / "_layout.html").read_text(encoding="utf-8")

for page in sorted((ROOT / "src").glob("*.html")):
    if page.name.startswith("_"):
        continue
    text = page.read_text(encoding="utf-8")
    _, front, body = text.split("---", 2)
    meta = dict(line.split(":", 1) for line in front.strip().splitlines())
    html = (layout.replace("{{title}}", meta["title"].strip())
                  .replace("{{desc}}", meta["desc"].strip())
                  .replace("{{body}}", body.strip()))
    html = wa_links(html).replace('id="calcWa" href="#"', f'id="calcWa" href="https://wa.me/{WA}" target="_blank" rel="noopener"')
    (ROOT / page.name).write_text(html, encoding="utf-8")
    print("built", page.name)
