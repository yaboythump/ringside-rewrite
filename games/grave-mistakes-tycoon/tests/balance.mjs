// Plays the economy with a simple bot and checks the rules and the pacing.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const E = createRequire(import.meta.url)('../engine.js');

// Rules
{
  const s = E.fresh();
  assert.equal(E.tap(s, 0), true);
  E.tick(s, 3);
  assert.equal(s.cash, 2);
  assert.equal(s.rooms[0].busy, false, 'without staff a floor waits for a tap');
  assert.equal(E.tap(s, 1), false, 'a locked floor cannot work');
  s.cash = 1e4; assert(E.act.unlock(s, 1)); assert(!E.act.unlock(s, 3), 'floors open in order');
  assert.equal(E.tap(s, 1), false, 'nobody is waiting yet');
  s.rooms[1].q = E.cap(s); E.tap(s, 0); E.tick(s, 3);
  assert.equal(s.stats.lost, 1, 'a full floor loses the guest');
  const n = E.affordable(s, 0);
  assert(E.cost(s, 0, n) <= s.cash && E.cost(s, 0, n + 1) > s.cash, 'Max buys as many as possible');
  assert.equal(E.act.move(s), 0, 'cannot move before the goal');
}
// Time away must pay what playing would have paid, and saves must round trip.
{
  const make = () => { const s = E.fresh(); s.rooms.slice(0, 4).forEach((r, i) => { r.lv = 12 + i * 9; r.staff = true; }); return s; };
  const live = make(), idle = make();
  for (let i = 0; i < 36000; i++) E.tick(live, 0.1);
  E.away(idle, 3600);
  assert(Math.abs(live.cash / idle.cash - 1) < 0.02, `live ${live.cash} vs away ${idle.cash}`);
  const capped = E.away(make(), 1e6); assert.equal(capped.used, 8 * 3600); assert(capped.capped);
  const back = E.load(JSON.stringify(live)); assert.equal(back.cash, live.cash); assert.equal(back.rooms[3].lv, live.rooms[3].lv);
}

// Pacing: an attentive player who buys the best value they can afford, once a second.
const s = E.fresh(), marks = [];
let t = 0, note = x => marks.push([t / 60, x]);
const horizon = 12 * 3600;
let started = 0;
while (t < horizon && s.place < 4) {
  for (let i = 0; i < 7; i++) if (!s.rooms[i].staff) E.tap(s, i);
  for (let k = 0; k < 5; k++) E.tick(s, 0.2);
  t++;
  while (E.act.goal(s));
  for (let i = 1; i < 7; i++) if (E.act.unlock(s, i)) note(`${s.place}: opened ${E.ROOMS[i].name}`);
  for (let i = 0; i < 7; i++) if (E.act.hire(s, i)) note(`${s.place}: hired ${E.ROOMS[i].who}`);
  for (const u of E.UPGRADES) E.act.upgrade(s, u.id);
  // Save up when the next floor or hire is within a minute; otherwise buy the level with the best return.
  const open = s.rooms.filter(r => r.lv).length, rate = E.perSecond(s);
  const targets = [open < 7 ? E.ROOMS[open].unlock : Infinity, ...s.rooms.map((r, i) => r.lv && !r.staff ? E.ROOMS[i].staff : Infinity)];
  if (!targets.some(c => c - s.cash < rate * 60)) {
    let best = -1, value = 0;
    for (let i = 0; i < open; i++) { const v = E.fee(s, i) / s.rooms[i].lv / E.time(s, i) / E.cost(s, i); if (E.cost(s, i) <= s.cash && v > value) { value = v; best = i; } }
    if (best >= 0) E.act.level(s, best, Math.max(1, Math.floor(E.affordable(s, best) / 3)));
  }
  if (E.halosFor(s)) { const h = E.act.move(s); note(`MOVED to ${E.placeOf(s.place).name} (+${h} halos) after ${((t - started) / 60).toFixed(1)} min`); started = t; }
}
for (const [m, x] of marks) if (process.argv.includes('-v') || x.startsWith('MOVED')) console.log(m.toFixed(1).padStart(7), x);
const moves = marks.filter(m => m[1].startsWith('MOVED'));
assert(moves.length >= 4, 'every building must be reachable');
assert(moves[0][0] > 12 && moves[0][0] < 60, 'first move should take 12 to 60 minutes');
console.log('balance ok');
