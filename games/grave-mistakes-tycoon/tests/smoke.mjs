// Plays the built page on a phone-sized screen. Usage: node tests/smoke.mjs [screenshot folder]
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium} = createRequire(import.meta.url)('playwright');
const page$ = new URL('../../grave-mistakes-tycoon.html', import.meta.url).href, out = process.argv[2];
const browser = await chromium.launch();
const context = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true});
const page = await context.newPage(); page.setDefaultTimeout(8000);
const errors = [], requests = [];
page.on('pageerror', e => errors.push(String(e))); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
page.on('request', r => /^https?:/.test(r.url()) && requests.push(r.url()));
const shot = name => out ? page.screenshot({path: `${out}/${name}.png`}) : null;
const cash = () => page.evaluate(() => __game.state.cash);
const give = n => page.evaluate(x => { __game.state.cash += x; __game.refresh(); }, n);
const skip = async () => { while (await page.locator('.skip').count()) await page.locator('.skip').click(); };

await page.goto(page$); await page.waitForTimeout(700); await shot('01-intro');
for (let i = 0; i < 8 && await page.locator('.speech').count(); i++) await page.locator('.speech').click();
assert.equal(await page.locator('#modal').isVisible(), false, 'intro can be tapped through');

// Serve by hand
await page.locator('.stage').first().click(); await page.waitForTimeout(800); await shot('02-first-guest');
await page.waitForFunction(() => __game.state.cash >= 2);
await page.locator('.up').first().click(); assert.equal(await page.evaluate(() => __game.state.rooms[0].lv), 1, 'cannot overspend');
// Hire: the desk now runs alone
await give(60); await page.locator('.hire').first().click();
const a = await cash(); await page.waitForTimeout(3200); assert(await cash() > a, 'staff earn without taps');
// Collect a goal
await page.evaluate(() => { __game.state.stats.served = 5; __game.refresh(); }); await page.locator('#goal').click({force: true}); // it pulses, so never counts as still
assert.equal(await page.evaluate(() => __game.state.goal), 1);
// Open the prep room, meet Vivian
await give(120); await page.locator('[data-act=open]').click(); await page.waitForTimeout(900); await shot('03-prep-story'); await skip();
// A slow floor shows as full
await page.evaluate(() => { __game.state.rooms[1].q = 5; }); await page.waitForTimeout(250); assert(await page.locator('.tag.warn').count(), 'full floors are flagged');
// Whole building
await page.evaluate(() => { const s = __game.state; s.rooms.forEach((r, i) => { r.lv = [60, 55, 100, 52, 26, 25, 40][i]; r.staff = true; r.q = i ? 2 : 0; }); s.seen.ready = s.seen.chapel = 1; __game.build(); });
for (const [n, y] of [[0, 0], [1, 500], [2, 1000], [3, 1600]]) { await page.evaluate(v => { document.querySelector('#building').scrollTop = v; }, y); await page.waitForTimeout(900); await shot(`04-building-${n}`); }
assert.equal(await page.evaluate(() => document.querySelector('header').getBoundingClientRect().top), 0, 'the header stays on screen');
// Max buying spends no more than you have
await page.locator('[data-n=max]').click(); await give(1e9); await page.locator('.up').last().click(); assert(await cash() >= 0);
// Disaster: every kind draws, the right answer pays
for (let k = 0; k < 6; k++) { await page.evaluate(n => __game.disaster(n), k); await page.waitForTimeout(500); await shot(`05-disaster-${k}`); await page.locator(k === 1 ? '[data-f="1"]' : '[data-f="0"]').click(); await page.locator('#ok').click(); }
assert.equal(await page.evaluate(() => __game.state.stats.fixed), 5);
// Mort
await page.evaluate(() => __game.summon()); await page.waitForTimeout(4000); await shot('06-ghost'); await page.locator('#ghost').click({force: true});
assert.equal(await page.evaluate(() => __game.state.stats.ghosts), 1);
// Menus
for (const t of ['upgrades', 'move', 'office']) { await page.locator(`nav [data-tab=${t}]`).click(); await page.waitForTimeout(350); await shot(`07-${t}`); }
await page.locator('nav [data-tab=upgrades]').click(); await page.locator('[data-up=bench]').click(); assert(await page.evaluate(() => __game.state.up.bench));
// Move
await page.evaluate(() => { __game.state.run = 3e7; __game.refresh(); }); await page.locator('nav [data-tab=move]').click(); await page.locator('#domove').click(); await page.locator('#yes').click(); await skip();
const moved = await page.evaluate(() => ({p: __game.state.place, h: __game.state.halos, lv: __game.state.rooms[1].lv}));
assert(moved.p === 1 && moved.h > 0 && moved.lv === 0); await page.waitForTimeout(400); await shot('08-moved');
// Save, then come back two hours later
await page.evaluate(() => { const s = __game.state; s.rooms[0].staff = true; __game.save(); __game.stop(); const o = JSON.parse(localStorage.gmt_save); o.last -= 7200e3; localStorage.gmt_save = JSON.stringify(o); });
await page.reload(); await page.waitForTimeout(500); assert((await page.locator('.huge').textContent()).startsWith('$')); await shot('09-welcome-back'); await page.locator('#ok').click();
assert.equal(await page.evaluate(() => __game.state.place), 1, 'progress survives a reload');
// A broken save must not brick the game
await page.evaluate(() => { __game.stop(); localStorage.gmt_save = '{oops'; }); await page.reload(); await page.waitForTimeout(400); assert.equal(await cash(), 0); await skip();
// Layouts
await page.evaluate(() => { __game.state.rooms.forEach((r, i) => { r.lv = i < 3 ? 26 : 0; r.staff = i < 3; r.q = i ? 2 : 0; }); __game.build(); });
for (const [w, h] of [[320, 568], [390, 844], [720, 760], [844, 390], [1200, 900]]) {
  await page.setViewportSize({width: w, height: h}); await page.waitForTimeout(350);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}`);
  assert(await page.locator('.up').first().isVisible()); await shot(`10-${w}x${h}`);
}
assert.deepEqual(errors, []); assert.deepEqual(requests, [], 'the game must work offline');
await browser.close(); console.log('smoke ok');
