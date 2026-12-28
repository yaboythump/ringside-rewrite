// Draws the app icon with the game's own art. Usage: node make_icon.mjs
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
const {chromium} = createRequire(import.meta.url)('playwright');
const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const browser = await chromium.launch(), page = await browser.newPage({viewport: {width: 1024, height: 1024}});
const font = readFileSync(new URL('../fonts/lilita-one.woff2', import.meta.url)).toString('base64');
await page.setContent(`<style>@font-face{font-family:L;src:url(data:font/woff2;base64,${font})}canvas{position:absolute;left:62px;top:20px;width:900px;height:1010px}</style><body style="margin:0;height:1024px;overflow:hidden;position:relative;background:linear-gradient(#3b2a5a,#e58a86 78%)">
<svg viewBox="0 0 1024 1024" style="position:absolute;inset:0"><circle cx="512" cy="470" r="395" fill="#ffd24a"/><path d="M0 860Q260 730 540 830T1024 790V1024H0Z" fill="#33543f"/><path d="M95 960V760a105 105 0 0 1 210 0V960Z" fill="#a9a6bd"/><path d="M719 960V760a105 105 0 0 1 210 0V960Z" fill="#a9a6bd"/><g font-family="L" font-size="104" fill="#4a4460" text-anchor="middle"><text x="200" y="830">RIP</text><text x="824" y="830">RIP</text></g><path d="M0 930Q500 850 1024 930V1024H0Z" fill="#477a50"/></svg>
<canvas></canvas><canvas></canvas><canvas></canvas></body>`);
await page.addScriptTag({content: read('engine.js') + read('art.js') + ';window.A=Art'});
// Stacked copies make the see-through ghost solid enough to read at icon size.
await page.evaluate(async () => { await document.fonts.ready; document.querySelectorAll('canvas').forEach(c => A.mort(c, 1.2)); });
await page.screenshot({path: new URL('../ios/GraveTycoon/Assets.xcassets/AppIcon.appiconset/AppIcon.png', import.meta.url).pathname});
await browser.close();
