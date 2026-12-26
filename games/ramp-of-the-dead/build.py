"""Build a single offline game file for the iPhone app."""
from pathlib import Path
import base64
import sys

ROOT = Path(__file__).resolve().parent
html = (ROOT / 'index.html').read_text()


def swap(old, new):
    global html
    if html.count(old) != 1:
        raise SystemExit(f'Expected exactly one {old!r} in index.html')
    html = html.replace(old, new)


font = base64.b64encode((ROOT / 'lilita-one.woff2').read_bytes()).decode()
swap('url(lilita-one.woff2)', f'url(data:font/woff2;base64,{font})')
for name in ('three.min.js', 'characters.js', 'game.js'):
    source = (ROOT / name).read_text()
    if '</script' in source:
        raise SystemExit(f'{name} would end its inline script early')
    swap(f'<script src="{name}"></script>', '<script>\n' + source + '\n</script>')
output = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist' / 'index.html'
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(html)
print(f'Built {output.name}: {len(html):,} characters')
