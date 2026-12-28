"""Build a single offline game file for the iPhone app: page, font, code and models in one."""
from pathlib import Path
import base64
import sys

ROOT = Path(__file__).resolve().parent
ASSETS = ('vex.glb', 'volt.glb', 'gold.glb', 'king.glb', 'jack.glb', 'titan.glb', 'phantom.glb', 'redc.glb', 'steel.glb', 'crowd.webp', 'voice.mp3',
          *(f'audio/{n}.mp3' for n in ('main', 'vex', 'volt', 'gold', 'king', 'jack', 'titan', 'phantom', 'crowd', 'sfx', 'commentary', 'elevenfx')))
html = (ROOT / 'index.html').read_text()


def b64(path):
    return base64.b64encode(path.read_bytes()).decode()


def swap(old, new):
    global html
    if html.count(old) != 1:
        raise SystemExit(f'Expected exactly one {old!r} in index.html')
    html = html.replace(old, new)


swap('url(lilita-one.woff2)', f"url(data:font/woff2;base64,{b64(ROOT / 'lilita-one.woff2')})")
code = (ROOT / 'bundle.js').read_text().replace('</script', '<\\/script')
models = ','.join(f'"{name}":"{b64(ROOT / "assets" / name)}"' for name in ASSETS)
swap('<script src="bundle.js"></script>', '<script>window.RR_ASSETS={' + models + '}</script><script>\n' + code + '\n</script>')
output = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist' / 'index.html'
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(html)
print(f'Built {output.name}: {len(html):,} characters')
