{
  const E = Engine, KEY = 'gmt_save', $ = q => document.querySelector(q);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The iPhone app can supply window.GraveNative to own saves and haptics; browsers use localStorage.
  const store = {
    get: k => { try { return window.GraveNative ? GraveNative.getItem(k) : localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { window.GraveNative ? GraveNative.setItem(k, v) : localStorage.setItem(k, v); } catch {} },
  };
  const buzz = style => { try { window.GraveNative?.post?.({action: 'haptic', style}); } catch {} };

  const UNITS = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
  const num = n => {
    if (n < 1000) return n < 10 && n % 1 ? n.toFixed(1) : String(Math.floor(n));
    const u = Math.min(UNITS.length - 1, Math.floor(Math.log10(n) / 3 + 1e-9)), v = n / 10 ** (u * 3);
    if (v >= 1e4) return n.toExponential(2).replace('e+', 'e');
    const d = v < 10 ? 2 : v < 100 ? 1 : 0;
    return (Math.floor(v * 10 ** d) / 10 ** d).toFixed(d) + UNITS[u];
  };
  const cash = n => '$' + num(n);
  // Prices round up, so a button never shows less than it takes.
  const price = n => { const s = num(n), up = num(n * 1.0099); return '$' + (n < 1000 ? Math.ceil(n) : parseFloat(s) * 10 ** (Math.floor(Math.log10(n) / 3 + 1e-9) * 3) < n * 0.99999 ? up : s); };
  const clock = s => s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.floor(s % 3600 / 60)}m` : s >= 60 ? `${Math.floor(s / 60)}m ${Math.floor(s % 60)}s` : `${Math.ceil(s)}s`;
  const esc = s => String(s).replace(/[&<>"]/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[m]));
  const set = (el, v) => { if (el && el.textContent !== v) el.textContent = v; };

  let s, buy = '1', tab = 'building', sound = store.get('gmt_sound') !== 'off', modal = null, serial = 1;
  try { s = E.load(store.get(KEY)); } catch { s = E.fresh(); }
  let wiped = false;
  const save = () => { if (wiped) return; s.last = Date.now(); store.set(KEY, JSON.stringify(s)); };

  // ---------- sound
  let ac;
  const wake = () => { if (!sound) return; try { ac ||= new (window.AudioContext || webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch {} };
  const beep = (f, len = 0.09, type = 'triangle', vol = 0.06, to = f, when = 0) => {
    if (!sound || !ac || ac.state !== 'running') return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when;
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0005, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  };
  const tune = (notes, gap = 0.09) => notes.forEach((f, i) => beep(f, 0.16, 'triangle', 0.07, f, i * gap));
  const sfx = {
    tap: () => beep(320, 0.05, 'sine', 0.05, 420), coin: () => { beep(988, 0.05, 'square', 0.018); beep(1319, 0.12, 'square', 0.018, 1319, 0.05); },
    buy: () => beep(420, 0.1, 'triangle', 0.08, 700), no: () => beep(170, 0.14, 'sawtooth', 0.03, 120), open: () => tune([392, 494, 587, 784]),
    star: () => tune([523, 659, 784, 1047, 1319], 0.07), ghost: () => beep(500, 0.5, 'sine', 0.07, 1100), alarm: () => tune([740, 523, 740, 523], 0.13), march: () => tune([233, 233, 233, 233, 277, 262, 262, 233, 233, 220, 233], 0.24),
  };

  // ---------- small effects
  function float(textValue, x, y, cls = '') {
    if (calm || document.hidden || $('#floats').childElementCount > 14) return;
    const el = document.createElement('span'); el.className = cls; el.textContent = textValue;
    el.style.left = `${x}px`; el.style.top = `${y}px`; el.onanimationend = () => el.remove();
    $('#floats').append(el);
  }
  let toastTimer;
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }

  // ---------- rooms
  let els = [];
  function build() {
    const open = s.rooms.filter(r => r.lv).length;
    $('#rooms').innerHTML = E.ROOMS.map((r, i) => i < open ? `<section class="room" data-i="${i}">
        <button type="button" class="stage" aria-label="Work at the ${r.name}"><canvas></canvas><span class="tag"></span><span class="hint" hidden>Tap to work</span><span class="bar"><i></i></span></button>
        <div class="row"><div class="info"><b></b><span></span><div class="mile"><i></i></div></div>
        <button type="button" class="buy hire" data-act="hire"${s.rooms[i].staff ? ' hidden' : ''}>Hire ${esc(r.who)}<b></b></button>
        <button type="button" class="buy up" data-act="up"><span></span><b></b></button></div></section>`
      : i === open ? `<section class="room" data-i="${i}"><div class="locked"><div><b>${r.name}</b><span>Boarded up. Earns ${cash(E.ROOMS[i].fee * E.globalMult(s))} a guest to start.</span></div><button type="button" class="buy" data-act="open">Open<b>${price(r.unlock)}</b></button></div></section>`
      : i === open + 1 ? '<section class="room"><div class="locked far"><b>Something scratches behind this wall</b></div></section>' : '').join('');
    els = [...document.querySelectorAll('.room[data-i]')].map(el => ({el, i: +el.dataset.i, canvas: el.querySelector('canvas'), tag: el.querySelector('.tag'), hint: el.querySelector('.hint'), bar: el.querySelector('.bar i'), name: el.querySelector('.info b'), sub: el.querySelector('.info span'), mile: el.querySelector('.mile i'), hire: el.querySelector('.hire'), up: el.querySelector('.up'), open: el.querySelector('[data-act=open]')}));
    refresh();
  }
  const amount = i => buy === 'max' ? Math.max(1, E.affordable(s, i)) : +buy;
  function refresh() {
    set($('#cash'), cash(s.cash));
    const rate = E.perSecond(s) * (s.boost > 0 ? 2 : 1);
    set($('#rate'), rate ? `${cash(rate)} a second` : s.rooms[0].staff ? '' : 'Tap the front desk to serve guests');
    $('#boost').hidden = !(s.boost > 0); set($('#boost'), `2x ${Math.ceil(s.boost)}s`);
    for (const e of els) {
      const i = e.i, r = s.rooms[i], R = E.ROOMS[i];
      if (e.open) { e.open.classList.toggle('no', s.cash < R.unlock); continue; }
      const full = i > 0 && r.q >= E.cap(s), next = E.nextMilestone(r.lv), prev = [0, ...E.MILESTONES].filter(m => m <= r.lv).pop();
      const n = amount(i), c = E.cost(s, i, n);
      set(e.tag, full ? `${R.name}: full! Vivian is taking guests` : R.name); e.tag.classList.toggle('warn', full);
      set(e.name, `Level ${r.lv}`); set(e.sub, `${cash(E.fee(s, i) * (s.boost > 0 ? 2 : 1))} every ${E.time(s, i).toFixed(1)}s`);
      e.mile.style.width = next ? `${(r.lv - prev) / (next - prev) * 100}%` : '100%';
      set(e.up.firstElementChild, `Level up x${n}`); set(e.up.lastElementChild, price(c)); e.up.classList.toggle('no', s.cash < c);
      e.hire.hidden = r.staff; set(e.hire.lastElementChild, price(R.staff)); e.hire.classList.toggle('no', s.cash < R.staff);
      e.hint.hidden = r.staff || r.busy || (i > 0 && r.q < 1);
    }
    const g = E.GOALS[s.goal], gEl = $('#goal');
    if (g) {
      const now = Math.min(g.now(s), g.max), done = now >= g.max;
      gEl.classList.toggle('done', done); set(gEl.children[0], done ? `Done: ${g.text}` : g.max > 1 ? `${g.text} (${num(now)}/${num(g.max)})` : g.text);
      set(gEl.children[1], done ? `Collect ${cash(g.pay)}` : cash(g.pay)); gEl.children[2].style.width = `${now / g.max * 100}%`;
    } else { gEl.classList.remove('done'); set(gEl.children[0], `Earn ${cash(E.moveGoal(s))} in this building to move`); set(gEl.children[1], ''); gEl.children[2].style.width = `${Math.min(100, s.run / E.moveGoal(s) * 100)}%`; }
    const can = E.UPGRADES.filter(u => !s.up[u.id] && u.cost <= s.cash).length, ub = $('[data-tab=upgrades] b'), mb = $('[data-tab=move] b');
    ub.hidden = !can; set(ub, String(can)); mb.hidden = !E.halosFor(s); set(mb, '!');
    refreshSheet();
  }

  // ---------- menu
  const views = {
    upgrades: () => `<h2>Upgrades</h2><p>One-time improvements. They stay until you move to a new building.</p>` + [...E.UPGRADES].sort((a, b) => !!s.up[a.id] - !!s.up[b.id]).map(u => `<div class="item"><div><b class="t">${esc(u.name)}</b><span>${esc(u.text)}</span></div>${s.up[u.id] ? '<span class="owned">Owned</span>' : `<button type="button" class="buy" data-up="${u.id}">Buy<b>${price(u.cost)}</b></button>`}</div>`).join(''),
    move: () => `<h2>Move to a bigger building</h2><p>You start over with an empty building, but every fee doubles and you gain halos. Each halo adds 10% to everything, forever.</p>
      <ol class="ladder">${E.PLACES.map((p, i) => `<li class="${i === Math.min(s.place, 4) ? 'here' : i < s.place ? 'past' : ''}"><span>${esc(p.name)}</span><span>${i === Math.min(s.place, 4) ? 'You are here' : i < s.place ? 'Outgrown' : ''}</span></li>`).join('')}</ol>
      <div class="meter"><i id="mmeter"></i></div><p id="mtext"></p><button type="button" class="buy wide" id="domove">Move</button>`,
    office: () => `<h2>Office</h2><div class="facts"><div><b id="f1"></b>guests served</div><div><b id="f2"></b>lost to Vivian</div><div><b id="f3"></b>halos</div><div><b id="f4"></b>disasters fixed</div></div>
      <h2>Staff</h2>${E.ROOMS.map((r, i) => s.rooms[i].staff ? `<div class="item"><div><b class="t">${esc(r.who)}, ${r.name.toLowerCase()}</b><span>${esc(r.job)}</span></div></div>` : '').join('') || '<p>Nobody yet. You are doing all of this yourself.</p>'}
      <p></p><div class="stackb"><button type="button" class="plain" id="snd">Sound: ${sound ? 'on' : 'off'}</button><button type="button" class="plain" id="wipe">Start the game over</button></div>`,
  };
  const wide = matchMedia('(min-width: 680px)');
  function show(name) {
    if (name === 'building' && wide.matches) name = 'upgrades';
    tab = name; $('#panel').classList.toggle('open', name !== 'building'); $('#panel').style.setProperty('--head', `${$('header').offsetHeight}px`);
    document.querySelectorAll('nav button').forEach(b => { b.classList.toggle('on', b.dataset.tab === name); b.setAttribute('aria-pressed', b.dataset.tab === name); });
    if (views[name]) { $('#sheet').innerHTML = views[name](); $('#sheet').scrollTop = 0; }
    refreshSheet();
  }
  const redraw = () => { if (!views[tab]) return; const y = $('#sheet').scrollTop; $('#sheet').innerHTML = views[tab](); $('#sheet').scrollTop = y; refreshSheet(); };
  function refreshSheet() {
    if (tab === 'upgrades') document.querySelectorAll('[data-up]').forEach(b => b.classList.toggle('no', E.UPGRADES.find(u => u.id === b.dataset.up).cost > s.cash));
    if (tab === 'move' && $('#domove')) {
      const h = E.halosFor(s), goal = E.moveGoal(s);
      $('#mmeter').style.width = `${Math.min(100, s.run / goal * 100)}%`;
      set($('#mtext'), h ? `Moving now gives you ${h} halos. Earning more here first raises that.` : `Earned ${cash(s.run)} of ${cash(goal)} in this building.`);
      set($('#domove'), h ? `Move for ${h} halos` : 'Keep earning to move'); $('#domove').classList.toggle('no', !h);
    }
    if (tab === 'office' && $('#f1')) { set($('#f1'), num(s.stats.served || 0)); set($('#f2'), num(s.stats.lost || 0)); set($('#f3'), `${s.halos} (+${s.halos * 10}%)`); set($('#f4'), num(s.stats.fixed || 0)); }
  }

  // ---------- dialogs. One at a time; anything else waits its turn.
  const queue = [];
  function openModal(m) { if (modal) { queue.push(m); return; } modal = m; const el = $('#modal'); el.className = m.cls || ''; el.innerHTML = m.html; el.hidden = false; m.start?.(el); el.querySelector('button')?.focus({preventScroll: true}); }
  function closeModal() { const m = modal; modal = null; $('#modal').hidden = true; $('#modal').innerHTML = ''; m?.done?.(); if (!modal && queue.length) openModal(queue.shift()); }

  const STORY = {
    intro: [['Mort', "You came! I'm your Great-Uncle Mort. I passed last Tuesday. A casket brochure was involved."], ['Mort', "The funeral home is yours now. It's a bit run down. So was I."], ['Kevin', "Hey. I'm the intern. I'd answer the phone but I'm on break."], ['Mort', 'Then you do it. Tap the front desk and serve our first guest!']],
    prep: [['Mort', 'The prep room! Guests ride the lift down from the front desk, and each floor charges its own fee.'], ['Vivian', "How sweet, a second room. I'm Vivian Vance-Prestige, from across the street."], ['Vivian', 'If any floor of yours is too slow and fills up, I will happily take those guests off your hands.'], ['Mort', "Don't let her! If a floor turns red, level it up."]],
    chapel: [['Mort', 'Ah, the chapel. What could go wrong?'], ['Kevin', 'I saw a raccoon in there earlier. Should I have said something?'], ['Mort', 'When a service goes sideways, pick the right fix fast and the family will tip well.']],
    ready: [['Vivian', 'You are outgrowing that shack. I will buy it for one dollar.'], ['Mort', 'Keep your dollar, Vivian! We can move somewhere bigger. Look under Move when you are ready.']],
    move1: [['Mort', 'New building, same ghost. I come with the furniture.'], ['Kevin', "Do I have to reapply? I'm on break."]],
    move2: [['Vivian', 'A hillside. How rural. My chandeliers have chandeliers.'], ['Mort', 'And her raccoons have résumés. I knew it was her!']],
    move3: [['Kevin', 'This place has a pool.'], ['Mort', 'That is a reflecting pool, Kevin. Get out.']],
    move4: [['Vivian', 'Fine. You win. I would like to buy ONE plot. For myself. With a view.'], ['Mort', "The Grand Mausoleum! I'm so proud I could die. Again."]],
  };
  function talk(key) {
    if (s.seen[key]) return;
    s.seen[key] = 1; let n = 0, shown = 0; const lines = STORY[key];
    const next = () => { if (shown < lines[n][1].length) { shown = 999; draw(0); return; } if (++n >= lines.length) { closeModal(); return; } shown = 0; face(); };
    const face = () => { set($('#who'), {Vivian: 'Vivian Vance-Prestige', Mort: 'Great-Uncle Mort'}[lines[n][0]] || lines[n][0]); draw(0); };
    const draw = dt => { const before = Math.floor(shown); shown += dt * 48; const full = lines[n][1]; set($('#say'), full.slice(0, Math.floor(shown))); if (Math.floor(shown) > before && before % 3 === 0 && before < full.length) beep({Mort: 210, Vivian: 390, Kevin: 160}[lines[n][0]], 0.04, 'square', 0.012); };
    openModal({cls: 'talk', html: `<div class="box"><button type="button" class="speech"><canvas></canvas><span class="in"><h3 id="who"></h3><p id="say"></p></span></button><button type="button" class="skip">Skip</button></div>`,
      start: el => { el.querySelector('.speech').onclick = next; el.querySelector('.skip').onclick = closeModal; face(); if (calm) shown = 999; },
      frame: (t, dt) => { draw(dt); Art.portrait($('#modal canvas'), lines[n][0], t, shown < lines[n][1].length); }});
  }
  function notice(title, body, huge, button, done) {
    openModal({html: `<div class="box"><div class="in"><h3>${esc(title)}</h3><p>${esc(body)}</p>${huge ? `<div class="huge">${esc(huge)}</div>` : ''}<button type="button" class="buy wide" id="ok">${esc(button)}</button></div></div>`, start: () => { $('#ok').onclick = () => { closeModal(); done?.(); }; }});
  }
  function ask(title, body, yes, run) {
    openModal({html: `<div class="box"><div class="in"><h3>${esc(title)}</h3><p>${esc(body)}</p><div class="choices"><button type="button" class="buy wide" id="yes">${esc(yes)}</button><button type="button" class="plain" id="nope">Not now</button></div></div></div>`, start: () => { $('#yes').onclick = () => { closeModal(); run(); }; $('#nope').onclick = closeModal; }});
  }

  // First answer is the right one; they are shuffled on screen.
  const DISASTERS = [
    {kind: 'raccoon', title: 'There is a raccoon in the wreath', fixes: ['Lure it out with a sandwich', 'Ask it to say a few words', 'Give it a tiny suit'], win: 'It took the sandwich and left a paw print in the guest book.', lose: 'It took the microphone. It was not good.'},
    {kind: 'sprinkler', title: 'The sprinklers went off', fixes: ['Shut the water valve', 'Hand out shampoo', 'Call it a baptism'], win: 'Dry-ish! The widow says it hid her crying.', lose: 'Row three has started swimming laps.'},
    {kind: 'dark', title: 'The lights went out', fixes: ['Flip the breaker', 'Shout "surprise!"', 'Tell everyone it is naptime'], win: 'Lights on. Nobody has moved, including the guest of honour.', lose: 'Eleven people screamed. One of them was Kevin.'},
    {kind: 'phone', title: 'A phone is blasting dance music', fixes: ['Find it and turn it off', 'Start a conga line', 'Turn it up'], win: 'It was in the casket. Nobody mention it.', lose: 'Grandma did the splits. The family is divided.'},
    {kind: 'sneeze', title: 'Everyone is allergic to the lilies', fixes: ['Swap in silk flowers', 'Add more lilies', 'Sneeze louder'], win: 'Fake flowers, real tears. Lovely service.', lose: 'The eulogy was mostly "bless you".'},
    {kind: 'rolling', title: 'The casket is rolling away', fixes: ['Kick a wedge under the wheel', 'Race it to the door', 'Wave goodbye'], win: 'Stopped it an inch from the buffet.', lose: 'It went through the drive-through across the road.'},
  ];
  let lastDisaster = -1;
  function disaster(k) {
    let n = k ?? Math.floor(Math.random() * DISASTERS.length); if (n === lastDisaster) n = (n + 1) % DISASTERS.length; lastDisaster = n;
    const d = DISASTERS[n], order = [0, 1, 2].sort(() => Math.random() - 0.5); let left = 10, over = false;
    const finish = pick => {
      if (over) return; over = true; const right = pick === 0, prize = right ? E.bonus(s, 60) : 0;
      document.querySelectorAll('.choice').forEach(b => { b.disabled = true; if (+b.dataset.f === pick) b.classList.add(right ? 'right' : 'wrong'); });
      if (right) { E.earn(s, prize); E.count(s, 'fixed'); sfx.star(); buzz('success'); } else { sfx.no(); buzz('error'); }
      $('#modal .in').insertAdjacentHTML('beforeend', `<p style="margin:14px 0 10px">${esc(pick < 0 ? 'Too slow! ' + d.lose : right ? d.win : d.lose)}</p><button type="button" class="buy wide" id="ok">${right ? `Take the ${cash(prize)} tip` : 'Well, that happened'}</button>`);
      const ok = $('#ok'); ok.onclick = closeModal; ok.scrollIntoView({block: 'end'}); save();
    };
    openModal({html: `<div class="box"><canvas></canvas><div class="fuse"><i></i></div><div class="in"><h3>${esc(d.title)}</h3><p>Pick a fix, quick.</p><div class="choices">${order.map(f => `<button type="button" class="choice" data-f="${f}">${esc(d.fixes[f])}</button>`).join('')}</div></div></div>`,
      start: el => { sfx.alarm(); buzz('warning'); el.querySelectorAll('.choice').forEach(b => b.onclick = () => finish(+b.dataset.f)); },
      frame: (t, dt) => { Art.scene($('#modal canvas'), d.kind, t); if (!over) { left -= dt; $('.fuse i').style.transform = `scaleX(${Math.max(0, left / 10)})`; if (left <= 0) finish(-1); } }});
  }

  // ---------- Uncle Mort drifts past; catching him helps
  let ghostAt = 45, ghost = null, disasterAt = 40;
  function ghostFrame(t, dt) {
    const el = $('#ghost');
    if (!ghost) { if (!modal && s.seen.prep && (ghostAt -= dt) <= 0) { ghost = {x: -80, dir: 1}; el.hidden = false; sfx.ghost(); } return; }
    if (modal) return;
    ghost.x += dt * 34; const w = $('#app').clientWidth, h = $('#app').clientHeight;
    el.style.transform = `translate(${ghost.x}px,${h * 0.42 + Math.sin(t * 1.6) * 34}px)`; Art.mort(el.firstElementChild, t);
    if (ghost.x > w) endGhost();
  }
  const endGhost = () => { ghost = null; $('#ghost').hidden = true; ghostAt = (75 + Math.random() * 60) / (s.up.seance ? 2 : 1); };
  $('#ghost').onclick = () => {
    if (!ghost) return; endGhost(); E.count(s, 'ghosts'); sfx.star(); buzz('success');
    if (Math.random() < 0.6 || s.boost > 60) { s.boost += 60; toast('Mort is haunting the staff: 2x earnings for 60 seconds'); }
    else { const p = E.bonus(s, 45); E.earn(s, p); toast(`Mort found ${cash(p)} in his old coat`); }
    refresh();
  };

  // ---------- input
  $('#rooms').addEventListener('click', e => {
    const room = e.target.closest('.room[data-i]'); if (!room) return; wake();
    const i = +room.dataset.i, R = E.ROOMS[i], b = e.target.closest('button'); if (!b) return;
    const poor = c => { sfx.no(); toast(`You need ${price(c - s.cash)} more`); };
    if (b.classList.contains('stage')) {
      const busy = s.rooms[i].busy;
      if (E.tap(s, i)) { if (!busy) s.rooms[i].n = serial++; sfx.tap(); buzz('light'); } else toast(`Nobody is waiting at the ${R.name.toLowerCase()} yet`);
    } else if (b.dataset.act === 'up') {
      const n = amount(i), before = E.passed(s.rooms[i].lv);
      if (!E.act.level(s, i, n)) poor(E.cost(s, i, n));
      else if (E.passed(s.rooms[i].lv) > before) { sfx.star(); buzz('success'); toast(`${R.name} level ${s.rooms[i].lv}: higher fees and faster work`); } else { sfx.buy(); buzz('light'); }
    } else if (b.dataset.act === 'hire') {
      if (!E.act.hire(s, i)) poor(R.staff); else { sfx.open(); buzz('success'); toast(`${R.who} now runs the ${R.name.toLowerCase()}`); if (tab === 'office') redraw(); }
    } else if (b.dataset.act === 'open') {
      if (!E.act.unlock(s, i)) poor(R.unlock); else { sfx.open(); buzz('success'); build(); $(`.room[data-i="${i}"]`).scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'center'}); if (R.id === 'prep') talk('prep'); if (R.id === 'chapel') talk('chapel'); }
    }
    save(); refresh();
  });
  $('#buymode').onclick = e => { const b = e.target.closest('button'); if (b) { buy = b.dataset.n; mode(); refresh(); } };
  const mode = () => document.querySelectorAll('#buymode button').forEach(b => { b.classList.toggle('on', b.dataset.n === buy); b.setAttribute('aria-pressed', b.dataset.n === buy); });
  $('#goal').onclick = () => { wake(); const p = E.act.goal(s); if (p) { sfx.star(); buzz('success'); toast(`Collected ${cash(p)}`); save(); refresh(); } };
  $('nav').onclick = e => { const b = e.target.closest('button'); if (b) { wake(); sfx.tap(); show(b.dataset.tab === tab && !wide.matches ? 'building' : b.dataset.tab); } };
  $('#sheet').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; wake();
    if (b.dataset.up) { const u = E.UPGRADES.find(x => x.id === b.dataset.up); if (E.act.upgrade(s, u.id)) { sfx.open(); buzz('success'); toast(`Bought ${u.name}`); redraw(); refresh(); save(); } else { sfx.no(); toast(`You need ${price(u.cost - s.cash)} more`); } }
    if (b.id === 'domove') {
      const h = E.halosFor(s); if (!h) { sfx.no(); return; }
      ask(`Move to ${s.place >= 4 ? 'a new Grand Mausoleum' : E.placeOf(s.place + 1).name}?`, `Your cash, floors, staff and upgrades reset. You keep your halos, gain ${h} more, and every fee doubles.`, `Move for ${h} halos`, () => {
        E.act.move(s); sfx.march(); buzz('success'); build(); show('building'); $('#building').scrollTop = 0; save(); talk(`move${Math.min(s.place, 4)}`); refresh();
      });
    }
    if (b.id === 'snd') { sound = !sound; store.set('gmt_sound', sound ? 'on' : 'off'); wake(); sfx.coin(); redraw(); }
    if (b.id === 'wipe') ask('Start the whole game over?', 'This erases everything, including your halos. It cannot be undone.', 'Erase and start over', () => { s = E.fresh(); save(); ghostAt = 45; disasterAt = 40; build(); show('building'); $('#building').scrollTop = 0; talk('intro'); });
  };
  addEventListener('keydown', e => { if (e.key === 'Escape' && tab !== 'building' && !modal) show('building'); });

  // ---------- time away
  function returned(seconds) {
    if (seconds < 60) { for (let k = 0; k < seconds * 5; k++) E.tick(s, 0.2); return; }
    const a = E.away(s, seconds);
    if (a.cash > 0) notice('Welcome back', a.capped ? `Your staff worked ${clock(a.used)}, then went home. A night shift would keep them longer.` : `You were gone ${clock(seconds)}. The dead kept coming.`, cash(a.cash), 'Collect', () => sfx.coin());
    save();
  }

  // ---------- main loop
  let prev = performance.now(), saveAt = 5, uiAt = 0;
  const onDone = (i, pay, lost) => {
    s.rooms[i].n = serial++;
    const e = els[i]; if (!e?.canvas || modal || (tab !== 'building' && !wide.matches)) return;
    const b = e.el.getBoundingClientRect(), a = $('#app').getBoundingClientRect(), v = $('#building').getBoundingClientRect();
    if (b.top + 60 < v.top || b.top + 60 > v.bottom) return;
    float(`+${cash(pay)}`, b.left - a.left + b.width * 0.46 + Math.random() * 30, b.top - a.top + 56);
    if (lost) float('Vivian got one!', b.right - a.left - 140, b.top - a.top + 104, 'lost');
    if (!s.rooms[i].staff || E.time(s, i) > 1.4) sfx.coin();
  };
  function frame(now) {
    requestAnimationFrame(frame);
    const gap = Math.max(0, (now - prev) / 1000), dt = Math.min(gap, 0.25), t = now / 1000; prev = now;
    // The world waits while someone is talking or a disaster is on screen.
    if (!modal) E.tick(s, dt, onDone);
    if ((uiAt -= dt) <= 0) { uiAt = 0.12; refresh(); if (!modal && E.halosFor(s) && !s.seen.ready) talk('ready'); }
    if ((saveAt -= dt) <= 0) { saveAt = 5; save(); }
    if (!modal && s.rooms[3].lv && (disasterAt -= dt) <= 0) { disasterAt = 100 + Math.random() * 80; disaster(); }
    ghostFrame(t, dt);
    modal?.frame?.(t, dt);
    if (tab === 'building' || wide.matches) {
      const v = $('#building').getBoundingClientRect(), st = $('#street');
      if (st.getBoundingClientRect().bottom > v.top) Art.street(st, E.placeOf(s.place).name, s.place, calm ? 0 : t);
      for (const e of els) if (e.canvas) {
        const b = e.canvas.getBoundingClientRect(); if (b.bottom < v.top || b.top > v.bottom) continue;
        const r = s.rooms[e.i], p = r.busy ? Math.min(1, r.t / E.time(s, e.i)) : 0;
        Art.room(e.canvas, E.ROOMS[e.i].id, r, p, s.place, t); e.bar.style.transform = `scaleX(${p})`;
      }
    }
  }
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { hiddenAt = Date.now(); save(); } else if (hiddenAt) { const gone = (Date.now() - hiddenAt) / 1000; hiddenAt = 0; prev = performance.now(); if (!modal) returned(gone); else { const a = E.away(s, gone); if (a.cash) toast(`Earned ${cash(a.cash)} while away`); } } });
  addEventListener('pagehide', save);
  wide.addEventListener('change', () => show(wide.matches ? (tab === 'building' ? 'upgrades' : tab) : 'building'));

  mode(); build(); show('building');
  if (!s.seen.intro) talk('intro'); else returned((Date.now() - s.last) / 1000);
  window.__game = {get state() { return s; }, disaster, refresh, build, summon: () => { s.seen.prep = 1; ghostAt = 0; }, ended: () => !modal, save, stop: () => { wiped = true; }};
  document.fonts?.load?.('20px "Lilita One"');
  requestAnimationFrame(frame);
}
