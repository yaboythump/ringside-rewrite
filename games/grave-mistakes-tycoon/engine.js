// Rules and money. No DOM here, so tests/balance.mjs can play it headlessly.
const Engine = (() => {
  // Guests travel down this list. Each floor charges its own fee when it finishes with one.
  const ROOMS = [
    {id: 'desk', name: 'Front desk', unlock: 0, cost: 4, grow: 1.10, fee: 2, time: 2.4, staff: 60, who: 'Kevin', job: 'Intern. On break since 2019, but the phone is near his chair.'},
    {id: 'prep', name: 'Prep room', unlock: 120, cost: 45, grow: 1.11, fee: 13, time: 3, staff: 700, who: 'Dolores', job: 'Makeup artist. Her clients never complain.'},
    {id: 'caskets', name: 'Casket showroom', unlock: 2500, cost: 600, grow: 1.12, fee: 90, time: 3.4, staff: 9000, who: 'Chip', job: 'Used to sell cars. Still offers undercoating.'},
    {id: 'chapel', name: 'Chapel', unlock: 40000, cost: 9000, grow: 1.13, fee: 700, time: 4, staff: 140000, who: 'Reverend Dale', job: 'Cries at every service. Also at lunch.'},
    {id: 'gifts', name: 'Gift shop', unlock: 6e5, cost: 1.4e5, grow: 1.13, fee: 5500, time: 4, staff: 2e6, who: 'Marguerite', job: 'Sells mugs that say "World\'s Latest Grandpa".'},
    {id: 'hearse', name: 'Hearse garage', unlock: 9e6, cost: 2e6, grow: 1.14, fee: 45000, time: 4.5, staff: 3e7, who: 'Fast Eddie', job: 'Nobody in the back has ever asked him to slow down.'},
    {id: 'graves', name: 'Graveyard', unlock: 1.5e8, cost: 3e7, grow: 1.14, fee: 4e5, time: 5, staff: 5e8, who: 'Shovel Sue', job: 'Business is always picking up. Then putting down.'},
  ];
  const MILESTONES = [10, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500];
  const PLACES = [
    {name: "Mort's Old House", goal: 2e7},
    {name: 'Main Street Parlor', goal: 4e9},
    {name: 'Hillside Memorial', goal: 1.5e12},
    {name: 'Rest Easy Resort', goal: 4e14},
    {name: 'The Grand Mausoleum', goal: 1e17},
  ];
  const UPGRADES = [
    {id: 'u-desk', room: 0, cost: 900, name: 'Hold music', text: 'Front desk fees x3. Callers forget why they rang.'},
    {id: 'u-prep', room: 1, cost: 12000, name: 'Waterproof mascara', text: 'Prep room fees x3.'},
    {id: 'bench', cost: 30000, name: 'Longer benches', text: 'Every floor can hold 4 more waiting guests.'},
    {id: 'u-caskets', room: 2, cost: 1.5e5, name: 'Cup holders', text: 'Casket showroom fees x3.'},
    {id: 'night', cost: 5e5, name: 'Night shift', text: 'Earn for up to 24 hours while away, instead of 8.'},
    {id: 'u-chapel', room: 3, cost: 2.2e6, name: 'Fog machine', text: 'Chapel fees x3.'},
    {id: 'seance', cost: 8e6, name: 'Weekly seance', text: 'Uncle Mort visits twice as often.'},
    {id: 'u-gifts', room: 4, cost: 3e7, name: 'Two for one urns', text: 'Gift shop fees x3.'},
    {id: 'jingle', cost: 1.2e8, name: 'Catchy radio jingle', text: 'All fees x2. "You stab \'em, we slab \'em" was rejected.'},
    {id: 'u-hearse', room: 5, cost: 4.5e8, name: 'Racing stripes', text: 'Hearse garage fees x3.'},
    {id: 'u-graves', room: 6, cost: 8e9, name: 'Lake views', text: 'Graveyard fees x3.'},
    {id: 'franchise', cost: 9e10, name: 'Celebrity spokesghost', text: 'All fees x3.'},
  ];
  const lv = (s, i) => s.rooms[i].lv;
  const total = (s, what) => s.stats[what] || 0;
  const GOALS = [
    {text: 'Serve 5 guests at the front desk', now: s => total(s, 'served'), max: 5, pay: 15},
    {text: 'Raise the front desk to level 10', now: s => lv(s, 0), max: 10, pay: 60},
    {text: 'Hire Kevin', now: s => +s.rooms[0].staff, max: 1, pay: 90},
    {text: 'Open the prep room', now: s => +(lv(s, 1) > 0), max: 1, pay: 150},
    {text: 'Hire Dolores', now: s => +s.rooms[1].staff, max: 1, pay: 600},
    {text: 'Raise the prep room to level 25', now: s => lv(s, 1), max: 25, pay: 1500},
    {text: 'Open the casket showroom', now: s => +(lv(s, 2) > 0), max: 1, pay: 2500},
    {text: 'Buy your first upgrade', now: s => Object.keys(s.up).length, max: 1, pay: 3000},
    {text: 'Hire Chip', now: s => +s.rooms[2].staff, max: 1, pay: 8000},
    {text: 'Open the chapel', now: s => +(lv(s, 3) > 0), max: 1, pay: 25000},
    {text: 'Fix 3 disasters', now: s => total(s, 'fixed'), max: 3, pay: 60000},
    {text: 'Catch Uncle Mort 3 times', now: s => total(s, 'ghosts'), max: 3, pay: 90000},
    {text: 'Move to a bigger building', now: s => s.place, max: 1, pay: 5000},
    {text: 'Serve 2,500 guests', now: s => total(s, 'served'), max: 2500, pay: 2e5},
    {text: 'Open the hearse garage', now: s => +(lv(s, 5) > 0), max: 1, pay: 5e6},
    {text: 'Raise any floor to level 100', now: s => Math.max(...s.rooms.map(r => r.lv)), max: 100, pay: 1.5e7},
    {text: 'Open the graveyard', now: s => +(lv(s, 6) > 0), max: 1, pay: 1e8},
    {text: 'Reach Hillside Memorial', now: s => s.place, max: 2, pay: 1e6},
    {text: 'Own The Grand Mausoleum', now: s => s.place, max: 4, pay: 1e9},
  ];

  const freshRooms = () => ROOMS.map((_, i) => ({lv: i ? 0 : 1, staff: false, q: 0, t: 0, busy: false}));
  const fresh = () => ({v: 1, cash: 0, run: 0, place: 0, halos: 0, rooms: freshRooms(), up: {}, goal: 0, stats: {}, boost: 0, seen: {}, last: Date.now()});

  function load(raw) {
    const s = fresh();
    if (!raw) return s;
    const o = JSON.parse(raw);
    if (!o || o.v !== 1 || !Array.isArray(o.rooms)) return s;
    const num = (x, d = 0) => Number.isFinite(x) && x >= 0 ? x : d;
    for (const k of ['cash', 'run', 'place', 'halos', 'goal', 'boost']) s[k] = num(o[k]);
    s.last = num(o.last, Date.now());
    s.rooms.forEach((r, i) => { const p = o.rooms[i] || {}; r.lv = Math.max(r.lv, Math.floor(num(p.lv))); r.staff = !!p.staff; r.q = num(p.q); });
    s.up = {...o.up}; s.stats = {...o.stats}; s.seen = {...o.seen};
    return s;
  }

  const passed = level => MILESTONES.filter(m => level >= m).length;
  const nextMilestone = level => MILESTONES.find(m => m > level);
  const time = (s, i) => Math.max(0.6, ROOMS[i].time / Math.pow(1.25, passed(lv(s, i))));
  const globalMult = s => (1 + 0.1 * s.halos) * Math.pow(2, s.place) * (s.up.jingle ? 2 : 1) * (s.up.franchise ? 3 : 1);
  const fee = (s, i) => ROOMS[i].fee * lv(s, i) * Math.pow(1.5, passed(lv(s, i))) * (s.up['u-' + ROOMS[i].id] ? 3 : 1) * globalMult(s);
  const cap = s => 5 + (s.up.bench ? 4 : 0);
  const cost = (s, i, n = 1) => { const r = ROOMS[i]; return Math.ceil(r.cost * Math.pow(r.grow, lv(s, i) - 1) * (Math.pow(r.grow, n) - 1) / (r.grow - 1)); };
  function affordable(s, i) {
    const r = ROOMS[i], first = r.cost * Math.pow(r.grow, lv(s, i) - 1);
    let n = Math.max(0, Math.floor(Math.log(s.cash * (r.grow - 1) / first + 1) / Math.log(r.grow)));
    while (n && cost(s, i, n) > s.cash) n--;
    return n;
  }
  // Income of the staffed part of the line: each floor sees at most what the floor above lets through.
  function perSecond(s) {
    let flow = Infinity, sum = 0;
    for (let i = 0; i < ROOMS.length; i++) {
      if (!lv(s, i) || !s.rooms[i].staff) break;
      flow = Math.min(flow, 1 / time(s, i));
      sum += flow * fee(s, i);
    }
    return sum;
  }
  function earn(s, n) { s.cash += n; s.run += n; }
  const count = (s, what, n = 1) => { s.stats[what] = total(s, what) + n; };

  function tick(s, dt, on = () => {}) {
    if (s.boost > 0) s.boost = Math.max(0, s.boost - dt);
    for (let i = 0; i < ROOMS.length; i++) {
      const r = s.rooms[i];
      if (!r.lv) break;
      if (!r.busy && r.staff) begin(s, i);
      if (!r.busy) continue;
      r.t += dt;
      const need = time(s, i);
      while (r.busy && r.t >= need) {
        const left = r.t - need;
        finish(s, i, on);
        if (r.staff && begin(s, i)) r.t = left;
      }
    }
  }
  function begin(s, i) {
    const r = s.rooms[i];
    if (r.busy || !r.lv || (i && r.q < 1)) return false;
    if (i) r.q--;
    r.busy = true; r.t = 0;
    return true;
  }
  function finish(s, i, on) {
    const r = s.rooms[i], pay = fee(s, i) * (s.boost > 0 ? 2 : 1);
    r.busy = false; r.t = 0;
    earn(s, pay);
    if (!i) count(s, 'served');
    const next = s.rooms[i + 1];
    let lost = false;
    if (next && next.lv) { if (next.q < cap(s)) next.q++; else { lost = true; count(s, 'lost'); } }
    on(i, pay, lost);
  }
  function tap(s, i) {
    const r = s.rooms[i];
    if (!r.lv) return false;
    if (r.busy) { r.t += 0.35; return true; }
    return begin(s, i);
  }

  const act = {
    level(s, i, n) { const c = cost(s, i, n); if (n < 1 || !lv(s, i) || s.cash < c) return false; s.cash -= c; s.rooms[i].lv += n; return true; },
    unlock(s, i) { const c = ROOMS[i].unlock; if (lv(s, i) || !lv(s, i - 1) || s.cash < c) return false; s.cash -= c; s.rooms[i].lv = 1; return true; },
    hire(s, i) { const r = s.rooms[i], c = ROOMS[i].staff; if (r.staff || !r.lv || s.cash < c) return false; s.cash -= c; r.staff = true; return true; },
    upgrade(s, id) { const u = UPGRADES.find(x => x.id === id); if (!u || s.up[id] || s.cash < u.cost) return false; s.cash -= u.cost; s.up[id] = 1; return true; },
    goal(s) { const g = GOALS[s.goal]; if (!g || g.now(s) < g.max) return 0; earn(s, g.pay); s.goal++; return g.pay; },
    move(s) {
      const h = halosFor(s);
      if (!h) return 0;
      s.halos += h; s.place++; s.cash = 0; s.run = 0; s.up = {}; s.boost = 0; s.rooms = freshRooms();
      return h;
    },
  };
  // Past the last building you can keep reopening it: the goal keeps climbing.
  const placeOf = n => PLACES[Math.min(n, PLACES.length - 1)];
  const moveGoal = s => placeOf(s.place).goal * Math.pow(100, Math.max(0, s.place - PLACES.length + 1));
  const halosFor = s => s.run < moveGoal(s) ? 0 : Math.floor(5 * (s.place + 1) * Math.pow(s.run / moveGoal(s), 0.3));
  // A lump of cash for ghosts and disasters that stays relevant at any stage.
  const bonus = (s, seconds) => Math.max(perSecond(s) * seconds, ...s.rooms.map((r, i) => r.lv ? fee(s, i) * 6 : 0));

  function away(s, seconds) {
    const limit = (s.up.night ? 24 : 8) * 3600, used = Math.min(Math.max(0, seconds), limit);
    // The 2x boost only counts for the time it had left.
    const cash = perSecond(s) * (used + Math.min(used, s.boost));
    s.boost = Math.max(0, s.boost - used);
    earn(s, cash);
    return {cash, used, capped: seconds > limit};
  }
  return {ROOMS, MILESTONES, PLACES, UPGRADES, GOALS, fresh, load, time, fee, cap, cost, affordable, perSecond, tick, tap, act, moveGoal, halosFor, placeOf, bonus, away, earn, count, nextMilestone, passed, globalMult};
})();
if (typeof module !== 'undefined') module.exports = Engine;
