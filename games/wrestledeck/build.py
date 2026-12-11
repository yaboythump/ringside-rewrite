"""Build a single offline game; no network or shared game dependencies."""
from pathlib import Path
import base64
import json
import sys

ROOT = Path(__file__).resolve().parent
html = (ROOT / 'src.html').read_text()
art = {}
for path in sorted((ROOT / 'assets').rglob('*.webp')):
    art[path.stem] = 'data:image/webp;base64,' + base64.b64encode(path.read_bytes()).decode()
required = {'bobby', 'doctor', 'tommy', 'nacho', 'mariposa', 'sasquatch', 'rusty', 'baron', 'madame', 'luna', 'boss', 'arena'}
if set(art) != required:
    raise SystemExit(f'Artwork missing or unexpected: {set(art) ^ required}')
for name in ('engine.js', 'rules.js', 'ui.js'):
    source = (ROOT / name).read_text().replace('__WRESTLE_ART__', json.dumps(art, separators=(',', ':')))
    html = html.replace(f'<script src="{name}"></script>', '<script>\n' + source + '\n</script>')
output = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'index.html'
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(html)
print(f'Built {output.name}: {len(html):,} characters')
