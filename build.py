"""Combine the interactive figures and all local resources in a single HTML file."""
from pathlib import Path
from base64 import b64encode
from html import escape
import json
import sys

ROOT = Path(__file__).resolve().parent


def uri(path, mime):
    return "data:" + mime + ";base64," + b64encode(path.read_bytes()).decode("ascii")


def build(output):
    assets = ROOT / "assets"
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "style.css").read_text(encoding="utf-8")
    for path in assets.glob("*.woff2"):
        css = css.replace("assets/" + path.name, uri(path, "font/woff2"))
    page = page.replace("assets/mark.svg", uri(assets / "mark.svg", "image/svg+xml"))
    page = page.replace('<link rel="stylesheet" href="style.css">', "<style>" + css + "</style>")
    plates = {p.stem.split("_")[1]: uri(p, "image/webp") for p in sorted(assets.glob("Figure_*.webp"))}
    licence = escape((assets / "FONT-LICENCE.txt").read_text(encoding="utf-8"))
    page = page.replace(
        "<body>", '<body>\n<template id="font-licence">' + licence + "</template>"
    )
    for name in ("reference", "model", "figures", "app"):
        script = (ROOT / (name + ".js")).read_text(encoding="utf-8")
        if name == "app":
            script = "window.plateData=" + json.dumps(plates) + ";\n" + script
        assert "</script" not in script.lower()
        page = page.replace(f'<script src="{name}.js"></script>', "<script>\n" + script + "\n</script>")
    assert '<script src="' not in page and 'src="assets/' not in page and "url(assets/" not in page
    output.write_text(page, encoding="utf-8")


if __name__ == "__main__":
    build(Path(sys.argv[1] if len(sys.argv) > 1 else "NPB.html"))

