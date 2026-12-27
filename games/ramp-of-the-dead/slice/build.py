"""Bundles the vertical slice (after esbuild wrote bundle.js) into one self-contained HTML file."""
import base64,pathlib,sys
R=pathlib.Path(__file__).parent;b=lambda p:base64.b64encode(p.read_bytes()).decode()
h=(R/'index.html').read_text().replace('url(../lilita-one.woff2)','url(data:font/woff2;base64,'+b(R.parent/'lilita-one.woff2')+')')
a='<script>window.RR_ASSETS={'+','.join(f'"{p.name}":"{b(p)}"' for p in sorted((R/'assets').iterdir()))+'}</script>'
js=(R/'bundle.js').read_text().replace('</script','<\\/script')
h=h.replace('<script src="bundle.js"></script>',a+'<script>'+js+'</script>');o=pathlib.Path(sys.argv[1]);o.write_text(h);print(o,round(o.stat().st_size/1e6,2),'MB')
