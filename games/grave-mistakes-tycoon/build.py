#!/usr/bin/env python3
"""Build Grave Mistakes Tycoon as one offline HTML page.

Usage: python3 build.py [output.html]        (default: ../grave-mistakes-tycoon.html)
"""
import base64
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent


def font(family, name, weight):
    data = base64.b64encode((HERE / "fonts" / name).read_bytes()).decode()
    return (f'@font-face{{font-family:"{family}";font-weight:{weight};font-display:swap;'
            f"src:url(data:font/woff2;base64,{data}) format('woff2')}}")


def main():
    dest = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent / "grave-mistakes-tycoon.html"
    parts = {
        "FONTS": font("Lilita One", "lilita-one.woff2", 400) + font("Nunito", "nunito.woff2", "200 1000"),
        "CSS": (HERE / "style.css").read_text(encoding="utf-8"),
        "ENGINE": (HERE / "engine.js").read_text(encoding="utf-8"),
        "ART": (HERE / "art.js").read_text(encoding="utf-8"),
        "UI": (HERE / "ui.js").read_text(encoding="utf-8"),
    }
    page = (HERE / "src.html").read_text(encoding="utf-8")
    for name, text in parts.items():
        marker = f"/*__{name}__*/"
        if page.count(marker) != 1:
            sys.exit(f"src.html needs exactly one {marker}")
        page = page.replace(marker, text)
    dest.write_text(page, encoding="utf-8")
    print(f"Wrote {dest} ({dest.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
