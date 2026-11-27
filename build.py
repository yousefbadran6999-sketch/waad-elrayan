"""Builds the site pages: wraps each page in src/ with the shared header and footer from src/_layout.html.

Run:  python build.py
"""
from pathlib import Path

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
    (ROOT / page.name).write_text(html, encoding="utf-8")
    print("built", page.name)
