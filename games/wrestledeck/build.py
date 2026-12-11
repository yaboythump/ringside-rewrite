"""Build a single offline game; no network or shared game dependencies."""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
html = (ROOT / 'src.html').read_text()
for name in ('engine.js', 'ui.js'):
    html = html.replace(f'<script src="{name}"></script>', '<script>\n' + (ROOT / name).read_text() + '\n</script>')
output = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'index.html'
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(html)
print(f'Built {output.name}: {len(html):,} characters')
