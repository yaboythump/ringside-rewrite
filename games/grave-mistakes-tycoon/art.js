// Everything you see is drawn here on canvas. Rooms are 150 units tall and as wide as the screen allows.
const Art = (() => {
  const H = 150, FLOOR = 128, TAU = Math.PI * 2;
  let c, W, T;
  const box = (x, y, w, h, fill, r = 0) => { c.fillStyle = fill; c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fill(); };
  const oval = (x, y, rx, ry, fill) => { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); };
  const poly = (fill, ...p) => { c.fillStyle = fill; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.fill(); };
  const line = (color, w, ...p) => { c.strokeStyle = color; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
  const curve = (color, w, x, y, a, b, x2, y2) => { c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(a, b, x2, y2); c.stroke(); };
  const text = (s, x, y, size, fill, align = 'center') => { c.fillStyle = fill; c.font = `${size}px "Lilita One", Impact, sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const at = (x, y, fn, sx = 1, sy = sx, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
  const wave = (speed, amp = 1, off = 0) => Math.sin(T * speed + off) * amp;
  const ease = t => t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  const clamp = t => Math.max(0, Math.min(1, t));

  const CAST = {
    Mort: {ghost: 1, skin: '#d8f1f2', hair: '#f7ffff', coat: '#a9d5dc', stache: '#f7ffff', hat: '#54808c'},
    Kevin: {skin: '#efb48b', hair: '#b5562c', coat: '#f0a52b', shag: 1, sleepy: 1},
    Dolores: {skin: '#b97a56', hair: '#3a2236', coat: '#e86a92', bun: 1, specs: 1, lips: '#c81d4e'},
    Chip: {skin: '#f2c29c', hair: '#3b2a20', coat: '#4a90b8', slick: 1, grin: 1, tie: '#ffd24a'},
    'Reverend Dale': {skin: '#8b5a3c', hair: '#e6e0da', coat: '#26222e', collar: 1, tears: 1},
    Marguerite: {skin: '#f4cdb0', hair: '#d7d3e6', coat: '#7bb089', bun: 1, specs: 1, lips: '#d9475f'},
    'Fast Eddie': {skin: '#d79c70', hair: '#1f1a22', coat: '#c0392f', shades: 1, stache: '#1f1a22', cap: '#8f241d'},
    'Shovel Sue': {skin: '#e3a57c', hair: '#8a3f1f', coat: '#5b7d54', straw: 1, shag: 1},
    Vivian: {skin: '#f6d6c6', hair: '#f3e3a1', coat: '#5b1236', lips: '#d40d3f', big: 1, pearls: 1, brow: 1},
  };

  // Head centred on 0,0 with radius about 11, reused for portraits and staff.
  function head(p, o = {}) {
    const blink = (T + (p.coat.charCodeAt(2) % 7)) % 3.7 < 0.13;
    if (p.big) { oval(0, -4, 17, 16, p.hair); oval(-13, 6, 6, 9, p.hair); oval(13, 6, 6, 9, p.hair); }
    if (p.bun) oval(2, -14, 6, 6, p.hair);
    if (p.shag) oval(0, -1, 13, 13, p.hair);
    oval(0, 0, 10.5, 11.5, p.skin);
    c.save(); c.beginPath(); c.ellipse(0, 0, 10.5, 11.5, 0, 0, TAU); c.clip(); c.globalAlpha = 0.13; oval(9, 3, 7, 14, '#2a0f2c'); c.restore();
    // Hair sits as a cap over the brow.
    c.fillStyle = p.hair; c.beginPath();
    if (p.slick) { c.ellipse(-1, -7, 11, 6, -0.15, Math.PI, TAU); c.quadraticCurveTo(2, -4, -11, -5); }
    else { c.moveTo(-11, -2); c.quadraticCurveTo(-11, -13, 0, -13); c.quadraticCurveTo(11, -13, 11, -2); c.quadraticCurveTo(6, -7, 0, -6); c.quadraticCurveTo(-6, -6, -11, -2); }
    c.fill();
    const lid = p.sleepy ? 0.45 : 1;
    if (p.shades) { box(-9, -4, 8, 5, '#17131c', 2); box(1, -4, 8, 5, '#17131c', 2); line('#17131c', 1.4, -2, -3, 2, -3); line('#fff8', 1, -7, -3, -5, -3); }
    else for (const x of [-4, 4]) {
      if (blink || o.sleep) line('#2a1a28', 1.2, x - 2, 0, x + 2, 0);
      else { oval(x, 0, 1.6, 2.1 * lid, '#2a1a28'); oval(x - 0.5, -0.7 * lid, 0.5, 0.5, '#fff'); if (p.sleepy) line(p.hair, 1, x - 2.4, -1.4, x + 2.4, -1.4); }
    }
    if (p.specs) for (const x of [-4, 4]) { c.strokeStyle = '#4b2b3e'; c.lineWidth = 0.9; c.beginPath(); c.arc(x, 0, 3.4, 0, TAU); c.stroke(); }
    if (p.brow) { line('#7a5a20', 1.1, -7, -4, -2, -2.6); line('#7a5a20', 1.1, 7, -6, 2, -4); }
    if (p.stache) { oval(-3, 4.6, 4, 2, p.stache); oval(3, 4.6, 4, 2, p.stache); }
    if (p.tears) { const y = (T * 9) % 12; oval(-5, 2 + y * 0.6, 1, 1.6, '#8fd8f2'); oval(5, 2 + ((y + 6) % 12) * 0.6, 1, 1.6, '#8fd8f2'); }
    const talk = o.talk ? Math.abs(wave(14)) * 2.6 : 0;
    if (talk > 0.4) oval(0, 6.8, 2.8, talk, '#5a1430');
    else if (p.grin) { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 4, 5, 0.1, Math.PI - 0.1); c.fill(); }
    else curve(p.lips || '#7a3b34', p.lips ? 1.9 : 1.2, -3, 6, 0, p.tears ? 4 : 8, 3, 6);
    if (p.hat) { box(-13, -12, 26, 3, p.hat, 1.5); box(-8, -25, 16, 14, p.hat, 2); box(-8, -15, 16, 3, '#ffffff66'); }
    if (p.cap) { box(-11, -13, 22, 7, p.cap, 4); box(-3, -7.5, 15, 2.6, p.cap, 1); }
    if (p.straw) { oval(0, -8, 17, 3.6, '#d9ab55'); box(-8, -17, 16, 9, '#e9c275', 4); box(-8, -11, 16, 2.6, '#b3452c'); }
  }

  // Standing figure; x is the middle, y is the ground.
  function person(p, x, y, o = {}) {
    const s = o.scale || 1, step = o.walk ? wave(10, 4) : 0, bob = o.walk ? Math.abs(wave(10, 1.5)) : wave(2, 0.5, x);
    at(x, y, () => {
      if (!p.ghost) { oval(0, 0, 13, 2.4, '#1a081c44'); line('#2b2030', 5, -4, -14, -4 + step, -2); line('#2b2030', 5, 4, -14, 4 - step, -2); }
      c.translate(0, -bob);
      if (p.ghost) { c.globalAlpha = 0.88; c.fillStyle = p.coat; c.beginPath(); c.moveTo(-9, -37); c.quadraticCurveTo(-15, -26, -13 + wave(3, 3), 4); for (let i = -2; i < 3; i++) c.quadraticCurveTo(i * 5 + 1, i % 2 ? 6 : -6, i * 5 + 3 + wave(3, 2), 0); c.quadraticCurveTo(15, -26, 9, -37); c.fill(); }
      else { box(-10, -36, 20, 25, p.coat, 6); box(4, -35, 6, 23, '#1a081c22', 5); }
      if (p.tie) poly(p.tie, -2, -35, 2, -35, 3, -22, 0, -18, -3, -22);
      if (p.collar) box(-4, -37, 8, 3.6, '#fff', 1);
      if (p.pearls) for (let i = -3; i < 4; i++) oval(i * 2.4, -33 + (9 - i * i) * 0.35, 1.4, 1.4, '#fff');
      const [ax, ay] = o.reach || [13, -18];
      curve(p.coat, 5, 8, -31, 15, (ay - 31) / 2, ax, ay); oval(ax, ay, 2.8, 2.8, p.skin);
      const [bx, by] = o.left || [-12, -17];
      curve(p.coat, 5, -8, -31, -14, -24, bx, by); oval(bx, by, 2.8, 2.8, p.skin);
      at(0, -46, () => head(p, o));
    }, s * (o.flip ? -1 : 1), s);
  }

  const SKINS = ['#efbd98', '#9c6a49', '#d99f78', '#f3d0b5', '#7d5138'], HAIR = ['#d8d5e2', '#6b4a35', '#b9b3c4', '#2c2430', '#e4ddc9'], CLOTHES = ['#3f6f8a', '#a4476a', '#5b8a5e', '#d08a34', '#73508f'];
  const guestLook = n => ({skin: SKINS[n % 5], hair: HAIR[(n * 3 + 1) % 5], coat: CLOTHES[(n * 2) % 5], shag: n % 3 === 0, stache: n % 4 === 1 ? HAIR[(n * 3 + 1) % 5] : 0, bun: n % 5 === 2});
  // The guest of honour, tucked in on a trolley.
  function guest(n, x, y, o = {}) {
    const look = guestLook(n);
    at(x, y, () => {
      if (!o.bare) { line('#8d93a8', 2, -20, 0, -16, 10); line('#8d93a8', 2, 20, 0, 16, 10); oval(-16, 11, 2.6, 2.6, '#2b2030'); oval(16, 11, 2.6, 2.6, '#2b2030'); box(-26, -2, 52, 4, '#c3c8d8', 2); }
      box(-25, -8, 13, 6, '#fff', 3);
      c.fillStyle = o.dressed ? look.coat : '#f1eef7'; c.beginPath(); c.moveTo(-12, -2); c.quadraticCurveTo(-10, -13, 2, -12); c.quadraticCurveTo(16, -9, 22, -14); c.quadraticCurveTo(27, -11, 25, -2); c.fill();
      at(-15, -11, () => { head(look, {sleep: 1}); if (o.glam) { oval(-6, 4, 2.4, 1.8, '#ff6f8f99'); oval(6, 4, 2.4, 1.8, '#ff6f8f99'); } }, 0.62, 0.62, -1.2);
    }, o.scale || 1);
  }
  function casket(x, y, o = {}) {
    const wood = o.gold ? ['#e2a92e', '#ffd766', '#a56d14'] : ['#7c3f2a', '#a65b3b', '#55271b'];
    at(x, y, () => {
      const open = o.open || 0;
      if (open) { box(-27, -14 - 17 * open, 54, 17 * open, wood[0], 5); box(-23, -11 - 16 * open, 46, 13 * open, '#f6e7ee', 4); at(0, -9, () => guest(o.n || 0, 4, 2, {bare: 1, dressed: 1, scale: 0.8})); }
      box(-28, -13, 56, 15, wood[0], 4); box(-28, -13, 56, 4, wood[1], 2); box(-28, -2, 56, 4, wood[2], 2);
      if (!open) { c.fillStyle = wood[1]; c.beginPath(); c.moveTo(-28, -12); c.quadraticCurveTo(-24, -20, 0, -20); c.quadraticCurveTo(24, -20, 28, -12); c.fill(); }
      for (const h of [-14, 14]) line('#ffe39a', 1.8, h - 5, -6, h + 5, -6);
    }, o.scale || 1);
  }
  const flower = (x, y, color, r = 3) => { for (let i = 0; i < 5; i++) oval(x + Math.cos(i * 1.257) * r, y + Math.sin(i * 1.257) * r, r * 0.75, r * 0.75, color); oval(x, y, r * 0.55, r * 0.55, '#ffd24a'); };
  function bouquet(x, y, s = 1) { at(x, y, () => { line('#4c8a55', 2, 0, 0, -6, -13); line('#4c8a55', 2, 0, 0, 0, -16); line('#4c8a55', 2, 0, 0, 6, -13); flower(-7, -15, '#ff8fb1'); flower(7, -15, '#fff'); flower(0, -20, '#ff6b7f'); poly('#b98fd0', -6, 0, 6, 0, 4, 12, -4, 12); }, s); }
  function lamp(x, y, color = '#ffd98a') { c.globalAlpha = 0.16; poly(color, x - 7, y + 6, x + 7, y + 6, x + 34, FLOOR, x - 34, FLOOR); c.globalAlpha = 1; line('#2b1a2c', 1.5, x, 0, x, y); poly('#ffb43b', x - 4, y, x + 4, y, x + 10, y + 8, x - 10, y + 8); oval(x, y + 9, 4, 3, '#fff6cf'); }

  // Room shell. Decoration arrives with levels, so upgrading visibly furnishes the place.
  function shell(hue, sat, level, o = {}) {
    box(0, 0, W, H, `hsl(${hue} ${sat}% 36%)`);
    c.fillStyle = `hsl(${hue} ${sat}% 41%)`; for (let x = 6; x < W; x += 24) c.fillRect(x, 0, 12, FLOOR);
    box(0, 94, W, FLOOR - 94, `hsl(${hue} ${sat + 4}% 24%)`); box(0, 92, W, 3.5, `hsl(${hue} ${sat}% 56%)`);
    box(0, FLOOR - 4, W, H - FLOOR + 4, o.floor || '#6b3d35'); box(0, FLOOR - 4, W, 3, '#ffffff2b');
    if (!o.plain) for (let x = -30; x < W + 40; x += 38) line('#00000022', 1, x + 14, FLOOR, x, H);
    if (level >= 10) lamp(W * 0.34, 14);
    if (level >= 25) lamp(W * 0.74, 14);
    if (level >= 50) { box(W * 0.2, FLOOR + 5, W * 0.62, 11, '#b3264f', 5); box(W * 0.22, FLOOR + 7, W * 0.58, 7, '#d8436a', 3); }
    if (level >= 100) { c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.beginPath(); for (let x = 0; x < W; x += 30) { c.moveTo(x, 2); c.quadraticCurveTo(x + 15, 16, x + 30, 2); } c.stroke(); }
  }
  function lift(q) {
    // Guests arrive by dumbwaiter on the left; heads show who is waiting.
    box(0, 0, 13, FLOOR, '#2c1a2e'); line('#7b6a86', 1.5, 6, 0, 6, FLOOR);
    for (let i = Math.min(q, 9) - 1; i >= 0; i--) guest(i + Math.floor(q), 30 + (i % 3) * 5, FLOOR - 9 - Math.floor(i / 3) * 21 - (i % 3) * 2, {scale: 0.72, bare: i >= 3});
  }
  const frame = (x, y, w, h, fn) => { box(x - 3, y - 3, w + 6, h + 6, '#e0a83c', 2); box(x, y, w, h, '#f7e8d8'); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); fn(); c.restore(); };

  const who = (name, r) => r.staff ? CAST[name] : null;
  const ROOMS = {
    desk(r, p, hue) {
      shell(hue + 345, 36, r.lv);
      frame(W * 0.5, 24, 34, 40, () => at(W * 0.5 + 17, 51, () => head(CAST.Mort), 0.95));
      // Front door, and the family who just came through it.
      box(W - 48, 38, 36, 88, '#3a1c22', 3); box(W - 44, 42, 28, 40, '#f2b15e', 14); line('#3a1c22', 2, W - 30, 42, W - 30, 82); oval(W - 40, 96, 2.4, 2.4, '#ffd24a');
      const n = Math.floor(r.n || 0), come = r.busy ? ease(clamp(p * 3)) : 0;
      const k = who('Kevin', r);
      if (k) person(k, W * 0.36, FLOOR - 4, {talk: r.busy, reach: r.busy ? [8, -42] : [13, -16], sleep: !r.busy});
      const x = W * 0.36;
      box(x - 34, 92, 88, 34, '#8a4a2c', 3); box(x - 38, 88, 96, 6, '#b86d3f', 2); box(x - 26, 99, 32, 20, '#7a3f25', 2); box(x + 14, 99, 32, 20, '#7a3f25', 2);
      at(x + 32, 88 - (r.busy ? Math.abs(wave(30, 1)) : 0), () => { box(-9, -6, 18, 6, '#c9223f', 2); box(-11, -10, 22, 5, '#e83e58', 2.5); });
      box(x - 26, 82, 14, 6, '#fff', 1); box(x - 25, 79, 13, 3, '#dfe7f7', 1);
      if (r.busy) { person({...guestLook(n + 2), tears: 1}, W - 28 - come * (W * 0.24), FLOOR + 6, {walk: come < 1, flip: 1}); if (come > 0.9) at(W - 40 - W * 0.24, 54, () => { box(-18, -12, 36, 20, '#fff', 8); poly('#fff', 4, 6, 12, 6, 12, 13); text('$?!'.slice(0, 1 + Math.floor(T * 3) % 3), 0, -1, 12, '#5b1236'); }); }
      bouquet(W * 0.36 - 50, 112, 1.1);
    },
    prep(r, p, hue) {
      shell(hue + 185, 28, r.lv, {floor: '#5b7480', plain: 1});
      for (let x = 0; x < W; x += 24) line('#ffffff18', 1, x, FLOOR, x - 12, H);
      box(W - 78, 26, 60, 48, '#f4f6fa', 3); for (let i = 0; i < 6; i++) box(W - 73 + i * 9, i % 2 ? 36 : 40, 6, i % 2 ? 14 : 10, ['#ff8fb1', '#7ccfe0', '#ffd24a', '#b98fd0', '#ff9d5c', '#8fd19e'][i], 2); box(W - 78, 50, 60, 3, '#aab4c4'); for (let i = 0; i < 4; i++) oval(W - 68 + i * 13, 64, 5, 5, ['#7a3b34', '#d9b45c', '#2b2030', '#c24a35'][i]);
      lift(r.q);
      const x = W * 0.52, d = who('Dolores', r);
      line('#c3c8d8', 3, x - 20, 0, x - 20, 20); poly('#dfe5f0', x - 32, 28, x - 8, 28, x - 14, 18, x - 26, 18); if (r.busy) { c.globalAlpha = 0.2; poly('#fff', x - 32, 28, x - 8, 28, x + 6, 100, x - 48, 100); c.globalAlpha = 1; }
      if (d) person(d, x + 8, FLOOR - 8, {left: r.busy ? [-20 + wave(9, 4), -26 + wave(13, 3)] : [-12, -17]});
      box(x - 40, 106, 84, 5, '#cfd6e4', 2); box(x - 32, 111, 5, 17, '#8a93a8'); box(x + 32, 111, 5, 17, '#8a93a8');
      if (r.busy) { guest(Math.floor(r.n || 0), x, 104, {bare: 1, scale: 1.25, dressed: p > 0.55, glam: p > 0.3}); for (let i = 0; i < 4; i++) { const a = (T * 1.4 + i / 4) % 1; c.globalAlpha = 1 - a; oval(x - 20 + wave(3, 16, i * 2), 88 - a * 22, 2 + a * 4, 2 + a * 4, '#ffd3e2'); c.globalAlpha = 1; } }
    },
    caskets(r, p, hue) {
      shell(hue + 28, 42, r.lv, {floor: '#8a5a34'});
      line('#fff8', 1, W * 0.52, 14, W * 0.52, 0); line('#fff8', 1, W * 0.84, 14, W * 0.84, 0);
      box(W * 0.47, 12, W * 0.42, 24, '#c9223f', 4); text('Everything must go', W * 0.68, 24.5, Math.min(14, W * 0.033), '#fff');
      casket(W - 46, 84, {scale: 0.9}); box(W - 76, 86, 60, 4, '#3a1c22'); casket(W - 46, 122, {gold: 1, scale: 1.05});
      lift(r.q);
      const ch = who('Chip', r), x = W * 0.46;
      if (ch) person(ch, x + 48, FLOOR - 2, {flip: 1, talk: r.busy, reach: r.busy ? [18, -34 + wave(8, 5)] : [13, -18]});
      if (r.busy) { casket(x, 122, {open: p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3, n: Math.floor(r.n || 0), gold: Math.floor(r.n || 0) % 3 === 2, scale: 1.1}); at(x, 70, () => { poly('#ffd24a', -14, -8, 8, -8, 15, 0, 8, 8, -14, 8); text('$$$', -2, 0.5, 10, '#6b2a12'); }, 1 + wave(6, 0.06), undefined, wave(3, 0.1)); }
    },
    chapel(r, p, hue) {
      shell(hue + 268, 24, r.lv, {floor: '#54324a'});
      const cols = ['#ff8fb1', '#ffd24a', '#7ccfe0', '#ff9d5c', '#b9e08a', '#c9a2f0'];
      for (const [i, x] of [W * 0.3, W * 0.5, W * 0.7].entries()) { c.save(); c.beginPath(); c.moveTo(x - 13, 74); c.lineTo(x - 13, 36); c.quadraticCurveTo(x - 12, 18, x, 12); c.quadraticCurveTo(x + 12, 18, x + 13, 36); c.lineTo(x + 13, 74); c.closePath(); c.lineWidth = 6; c.strokeStyle = '#2c1a2e'; c.stroke(); c.clip(); for (let a = 0; a < 15; a++) poly(cols[(a * 2 + i) % 6], x - 13 + (a % 3) * 9, 10 + Math.floor(a / 3) * 13, x - 4 + (a % 3) * 9, 10 + Math.floor(a / 3) * 13, x - 4 + (a % 3) * 9, 24 + Math.floor(a / 3) * 13, x - 13 + (a % 3) * 9, 24 + Math.floor(a / 3) * 13); oval(x, 44, 6, 6, '#fff4c9'); c.restore(); }
      lift(r.q);
      const x = W * 0.45, d = who('Reverend Dale', r);
      if (r.busy) { box(x - 32, 112, 64, 12, '#efe3f2', 2); casket(x, 111, {n: Math.floor(r.n || 0), open: p < 0.8 ? 1 : (1 - p) * 5}); }
      bouquet(x - 46, 113, 1.1); bouquet(x + 46, 113, 1.1);
      if (d) person(d, x + 74, FLOOR - 6, {flip: 1, talk: r.busy, reach: [16, -32 + (r.busy ? wave(4, 6) : 0)]});
      box(x + 52, 96, 22, 30, '#8a4a2c', 2); box(x + 49, 92, 28, 5, '#b86d3f', 1);
      const seats = Math.min(6, 2 + E_passed(r.lv)); // more mourners as the chapel grows
      for (let i = 0; i < seats; i++) { const m = guestLook(i * 3 + 1), mx = W - 14 - i * 22; if (mx < x - 60) break; if (r.busy) { oval(mx, 131 + wave(2.4, 1, i), 7, 8, m.hair); box(mx - 9, 137, 18, 14, m.coat, 5); if (i % 2) box(mx + 5, 126 + wave(5, 2, i), 5, 6, '#fff', 1); } }
      box(W - 14 - seats * 22, 141, seats * 22 + 14, 9, '#6b3522', 2);
    },
    gifts(r, p, hue) {
      shell(hue + 145, 24, r.lv, {floor: '#a3694a'});
      for (const y of [44, 72]) { box(W * 0.56, y, W * 0.4, 4, '#8a4a2c'); for (let i = 0; i < Math.floor(W * 0.4 / 18); i++) at(W * 0.56 + 9 + i * 18, y, () => { const k = (i + (y > 50 ? 2 : 0)) % 4; if (k === 0) { box(-5, -11, 10, 11, '#fff', 2); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(6, -6, 3, 0, TAU); c.stroke(); flower(0, -5, '#ff6b7f', 1.6); } else if (k === 1) { box(-5, -12, 10, 12, '#7ccfe0', 4); box(-3, -15, 6, 3, '#4a90b8', 1); } else if (k === 2) { oval(0, -6, 6, 6, '#d8b08a'); oval(-4, -12, 2.4, 2.4, '#d8b08a'); oval(4, -12, 2.4, 2.4, '#d8b08a'); oval(-2, -7, 0.9, 0.9, '#222'); oval(2, -7, 0.9, 0.9, '#222'); } else { box(-6, -13, 12, 13, '#26222e', 1); text('RIP', 0, -7, 6, '#fff'); } }); }
      box(W * 0.6, 8, W * 0.32, 20, '#ffd24a', 4); text('Sorry gifts', W * 0.76, 18.5, Math.min(14, W * 0.035), '#5b1236');
      lift(r.q);
      const m = who('Marguerite', r), x = W * 0.7;
      if (m) person(m, x, FLOOR - 6, {flip: 1, reach: [14, -30]});
      box(x - 34, 98, 78, 28, '#c9223f', 3); box(x - 38, 94, 86, 6, '#ff8fb1', 2); box(x - 28, 80, 20, 14, '#3f4a63', 2); box(x - 25, 83, 14, 5, '#b9f0c8', 1);
      if (r.busy) { casket(W * 0.3 + 6, 124, {n: 1}); person({...guestLook(Math.floor(r.n || 0) + 1), tears: 1}, W * 0.3 + ease(clamp(p * 2)) * W * 0.17, FLOOR + 8, {walk: p < 0.5, reach: [15, -26]}); if (p > 0.6) { box(x - 19, 72 - wave(20, 1), 9, 9, '#fff', 1); line('#8a93a8', 1, x - 17, 75, x - 12, 75); line('#8a93a8', 1, x - 17, 78, x - 13, 78); } }
    },
    hearse(r, p, hue) {
      shell(hue + 210, 18, r.lv, {floor: '#4a4a5c', plain: 1});
      box(W - 94, 22, 94, FLOOR - 26, '#1c2140'); for (let i = 0; i < 9; i++) oval(W - 88 + (i * 37) % 84, 32 + (i * i * 13) % 41, 0.9, 0.9, '#fff'); poly('#2f4a48', W - 94, 98, W - 50, 82, W, 92, W, FLOOR - 4, W - 94, FLOOR - 4);
      box(W - 98, 12, 98, 14, '#c3c8d8', 2); for (let i = 0; i < 3; i++) box(W - 98, 14 + i * 4, 98, 1.2, '#8a93a8');
      for (let i = 0; i < 3; i++) { box(W * 0.27 + i * 22, 44, 3, 22, '#c3c8d8', 1); oval(W * 0.27 + 1.5 + i * 22, 42, 4, 4, '#c3c8d8'); }
      for (let x = 0; x < W; x += 34) box(x, 139, 18, 3, '#ffd24a');
      lift(r.q);
      const e = who('Fast Eddie', r), leaving = r.busy && p > 0.45, go = leaving ? Math.pow((p - 0.45) / 0.55, 2) * (W * 0.85) : 0, x = W * 0.42 + go;
      if (r.busy && !leaving) casket(W * 0.42 - 62 + ease(p / 0.45) * 46, 112, {scale: 0.9});
      at(x, leaving ? wave(40, 0.8) : 0, () => {
        oval(24, 134, 72, 4, '#1a081c55');
        c.fillStyle = '#2d2533'; c.beginPath(); c.moveTo(-42, 126); c.lineTo(-42, 86); c.quadraticCurveTo(-40, 76, -28, 76); c.lineTo(40, 76); c.quadraticCurveTo(54, 78, 60, 98); c.lineTo(84, 102); c.quadraticCurveTo(94, 105, 93, 126); c.fill();
        box(-42, 104, 134, 4, r.lv >= 25 ? '#ffd24a' : '#574a60'); box(-34, 82, 44, 18, '#f6dfe8', 3); poly('#c9223f', -34, 82, -22, 82, -34, 98); poly('#c9223f', 10, 82, -2, 82, 10, 98); poly('#a8dff0', 16, 82, 38, 82, 50, 99, 16, 99);
        if (leaving) casket(-12, 101, {scale: 0.55}); if (e) at(32, 94, () => head(e), 0.7); oval(90, 112, 4, 4, '#fff4c9'); if (leaving) { c.globalAlpha = 0.25; poly('#fff4c9', 92, 108, 160, 94, 160, 130, 92, 116); c.globalAlpha = 1; }
        for (const wx of [-22, 68]) { oval(wx, 126, 11, 11, '#17131c'); oval(wx, 126, 5.5, 5.5, '#c3c8d8'); line('#574a60', 1.6, wx - Math.cos(go / 9) * 5, 126 - Math.sin(go / 9) * 5, wx + Math.cos(go / 9) * 5, 126 + Math.sin(go / 9) * 5); }
      });
      if (leaving) for (let i = 0; i < 4; i++) { c.globalAlpha = 0.35; oval(x - 50 - i * 13, 124 - i * 3, 5 + i * 2.5, 4 + i * 2, '#d9d5e4'); c.globalAlpha = 1; }
    },
    graves(r, p, hue, pal) {
      const g = c.createLinearGradient(0, 0, 0, 90); g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]); box(0, 0, W, H, g);
      oval(W * 0.8, 28, 15, 15, '#fff2cf'); oval(W * 0.8 + 6, 24, 13, 13, pal[0]);
      c.fillStyle = '#33543f'; c.beginPath(); c.moveTo(0, 88); c.quadraticCurveTo(W * 0.3, 62, W * 0.6, 84); c.quadraticCurveTo(W * 0.85, 66, W, 80); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      line('#241a28', 6, W * 0.17, 104, W * 0.18, 60); line('#241a28', 3, W * 0.18, 72, W * 0.11, 48); line('#241a28', 3, W * 0.18, 64, W * 0.25, 40);
      const stones = Math.min(9, 2 + Math.floor(r.lv / 10));
      for (let i = 0; i < stones; i++) { const x = W * 0.3 + (i % 5) * W * 0.15 + (i > 4 ? 14 : 0), y = i > 4 ? 90 : 102; box(x - 9, y - 22, 18, 24, i > 4 ? '#7d7a92' : '#a9a6bd', 8); text('RIP', x, y - 11, 7, '#4a4460'); if (i % 2 === 0) flower(x + 8, y, '#ff8fb1', 2); }
      c.fillStyle = '#477a50'; c.fillRect(0, 104, W, 26); c.fillStyle = '#5c3a2c'; c.fillRect(0, 128, W, 22); for (let i = 0; i < W / 26; i++) oval(8 + i * 26, 138 + (i * 7) % 9, 3, 2, '#7d5441');
      lift(r.q);
      const s = who('Shovel Sue', r), x = W * 0.5; box(x - 34, 112, 68, 38, '#2e1a1c', 2);
      if (r.busy) { casket(x, 112 + ease(clamp(p * 1.6)) * 30, {gold: Math.floor(r.n || 0) % 3 === 2}); if (p > 0.6) { const f = (p - 0.6) / 0.4; box(x - 34, 150 - f * 38, 68, f * 38, '#6e4838', 2); for (let i = 0; i < 5; i++) { const a = (T * 2 + i / 5) % 1; oval(x + 34 - a * 38, 96 - Math.sin(a * Math.PI) * 24 + a * 24, 2, 2, '#7d5441'); } } }
      oval(x + 54, 122, 20, 9, '#6e4838');
      if (s) { person(s, x + 66, 122, {flip: 1, reach: [16, -20 + (r.busy ? wave(7, 6) : 0)]}); at(x + 50, 101 - (r.busy ? wave(7, 6) : 0), () => { line('#b88a55', 2.6, 12, -20, -6, 8); poly('#c3c8d8', -10, 6, -3, 11, -9, 20, -16, 14); }); }
    },
  };
  const E_passed = l => Engine.passed(l);

  const SKIES = [['#3b2a5a', '#e58a86'], ['#1d4a63', '#f0b27a'], ['#223a6b', '#a6b7e0'], ['#0f5a6e', '#ffc2a1'], ['#241a3d', '#d0607e']];
  const HUES = [0, 40, 200, 150, 300];
  const pal = n => SKIES[Math.min(n, 4)];

  function setup(canvas, h) {
    const r = canvas.clientWidth, dpr = Math.min(devicePixelRatio || 1, 3), px = canvas.clientHeight;
    if (!r || !px) return false;
    if (canvas.width !== Math.round(r * dpr) || canvas.height !== Math.round(px * dpr)) { canvas.width = Math.round(r * dpr); canvas.height = Math.round(px * dpr); }
    c = canvas.getContext('2d'); const k = px * dpr / h; W = r / px * h;
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, h);
    return true;
  }
  function room(canvas, id, r, p, place, t) { T = t; if (setup(canvas, H)) ROOMS[id](r, p, HUES[Math.min(place, 4)], pal(place)); }

  // The street: roof, sign, and Vivian's place glowing across the road.
  function street(canvas, name, place, t) {
    T = t; if (!setup(canvas, 200)) return;
    const [a, b] = pal(place), g = c.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, a); g.addColorStop(1, b); box(0, 0, W, 200, g);
    for (let i = 0; i < 26; i++) { c.globalAlpha = 0.4 + 0.4 * Math.sin(t + i); oval((Math.sin(i * 12.99) * 43758.5 % 1 + 1) % 1 * W, (Math.sin(i * 78.23) * 12543.1 % 1 + 1) % 1 * 86, 0.9, 0.9, '#fff'); } c.globalAlpha = 1;
    oval(W * 0.16, 46, 20, 20, '#fff2cf'); oval(W * 0.16 - 6, 42, 4, 4, '#f0dcae'); oval(W * 0.16 + 6, 52, 3, 3, '#f0dcae');
    for (let i = 0; i < 3; i++) { const x = ((t * (4 + i * 2) + i * 170) % (W + 120)) - 60; c.globalAlpha = 0.28; oval(x, 40 + i * 22, 30, 7, '#fff'); oval(x + 14, 35 + i * 22, 16, 8, '#fff'); c.globalAlpha = 1; }
    c.fillStyle = '#4a2c50'; c.beginPath(); c.moveTo(0, 170); c.quadraticCurveTo(W * 0.3, 118, W * 0.55, 156); c.quadraticCurveTo(W * 0.8, 126, W, 150); c.lineTo(W, 200); c.lineTo(0, 200); c.fill();
    // Eternal Elegance
    at(W - 54, 168, () => { box(-42, -66, 84, 70, '#7a1c49'); poly('#5b1236', -50, -64, 0, -96, 50, -64); for (const x of [-30, -8, 14]) { box(x, -34, 15, 38, '#f6d6e4', 1); box(x + 2, -31, 11, 14, '#ffe9a8'); } box(-38, -58, 76, 17, '#2c0a1c', 3); text('Eternal Elegance', 0, -49, 9, Math.sin(t * 9) > -0.93 ? '#ff7fb0' : '#7a3454'); });
    // Roof grows with each building
    const e = 14 + place * 2, w = W, top = 104 - place * 5;
    if (place >= 2) for (const x of [w * 0.12, w * 0.6]) { box(x - 13, top - 18, 26, 100, '#5a3142'); poly('#3a1c33', x - 18, top - 16, x + 18, top - 16, x, top - 50); }
    box(w * 0.22, top - 12, 16, 44, '#6b3044'); for (let i = 0; i < 3; i++) { const q = (t * 0.3 + i / 3) % 1; c.globalAlpha = 0.35 * (1 - q); oval(w * 0.22 + 8 + q * 14, top - 14 - q * 38, 5 + q * 8, 4 + q * 6, '#fff'); } c.globalAlpha = 1;
    poly('#3a1c33', 0, 196, e, top + 24, w * 0.4, top, w * 0.76 - e, top + 24, w * 0.8, 196);
    c.save(); c.beginPath(); c.moveTo(0, 196); c.lineTo(e, top + 24); c.lineTo(w * 0.4, top); c.lineTo(w * 0.76 - e, top + 24); c.lineTo(w * 0.8, 196); c.clip(); for (let y = 0; y < 11; y++) for (let x = 0; x < w / 14; x++) { c.strokeStyle = '#5a3142'; c.lineWidth = 1.2; c.beginPath(); c.arc(x * 16 + (y % 2) * 8, top + y * 10, 8, 0, Math.PI); c.stroke(); } c.restore();
    const sw = w * 0.62; box(w * 0.4 - sw / 2 - 3, 141, sw + 6, 36, '#b57a1f', 8); box(w * 0.4 - sw / 2, 144, sw, 30, '#fff2cf', 6); text(name, w * 0.4, 160, Math.min(21, sw / name.length * 1.85), '#5b1236');
    box(0, 192, W, 8, '#2c1a2e');
  }
  function portrait(canvas, name, t, talk) {
    T = t; if (!setup(canvas, 64)) return;
    const p = CAST[name]; box(0, 0, W, 64, {Mort: '#4a6f86', Vivian: '#e2648f'}[name] || '#d98a4a');
    at(W / 2, 98, () => person(p, 0, 0, {talk}), 1.45);
  }
  function mort(canvas, t) { T = t; if (setup(canvas, 84)) at(W / 2, 68, () => person(CAST.Mort, 0, 0, {reach: [17, -40 + wave(8, 4)]})); }
  function scene(canvas, kind, t) {
    T = t; if (!setup(canvas, H)) return; const keep = {lv: 60, q: 0, busy: true, staff: true, n: 1};
    ROOMS.chapel(keep, 0.4, 0, pal(0)); const x = W * 0.45;
    if (kind === 'raccoon') at(x + 46 + wave(5, 4), 96, () => { oval(0, 0, 15, 11, '#77728a'); at(-13, -7, () => { oval(-6, -8, 4, 4, '#4d485e'); oval(6, -8, 4, 4, '#4d485e'); oval(0, 0, 10, 8, '#9a95ad'); box(-8, -3, 16, 5, '#2b2430', 2); oval(-4, -1, 1.6, 1.6, '#fff'); oval(4, -1, 1.6, 1.6, '#fff'); oval(0, 4, 2, 1.5, '#1a1420'); }); for (let i = 0; i < 4; i++) oval(16 + i * 5, -2 - i * 4, 4.5, 4.5, i % 2 ? '#2b2430' : '#9a95ad'); });
    if (kind === 'sprinkler') for (let i = 0; i < 60; i++) { const y = (T * 160 + i * 47) % H; line('#a8dff0', 1.4, (i * 31) % W, y, (i * 31) % W - 2, y + 9); }
    if (kind === 'dark') { c.globalAlpha = 0.8; box(0, 0, W, H, '#0d0716'); c.globalAlpha = 1; for (let i = 0; i < 5; i++) { const ex = W * (0.2 + i * 0.16); if ((T + i) % 3 > 0.2) { oval(ex - 4, 100 + i % 2 * 12, 3, 3.6, '#fff'); oval(ex + 4, 100 + i % 2 * 12, 3, 3.6, '#fff'); } } }
    if (kind === 'phone') { for (let i = 0; i < 5; i++) text('♪', W * (0.2 + i * 0.16), 60 + wave(5, 14, i * 1.7), 26, ['#ffd24a', '#ff8fb1', '#7ccfe0'][i % 3]); c.globalAlpha = 0.18; for (let i = 0; i < 4; i++) poly(['#ff4f8b', '#4fd1ff', '#ffd24a', '#7dff9a'][i], W / 2, 0, W * ((i * 0.3 + T * 0.4) % 1.2), H, W * ((i * 0.3 + T * 0.4) % 1.2) + 50, H); c.globalAlpha = 1; }
    if (kind === 'sneeze') for (let i = 0; i < 26; i++) { const q = (T * 0.8 + i / 26) % 1; c.globalAlpha = 1 - q; oval(W * 0.45 + (i % 2 ? 1 : -1) * 46 + Math.cos(i * 2.4) * q * 90, 96 + Math.sin(i * 2.4) * q * 50, 3, 3, '#ffe27a'); c.globalAlpha = 1; }
    if (kind === 'rolling') { box(x - 34, 86, 70, 42, '#3b2440'); at(((T * 90) % (W + 90)) - 45, 124 + wave(20, 1), () => { casket(0, -4, {scale: 1.2}); oval(-22, 2, 4, 4, '#17131c'); oval(22, 2, 4, 4, '#17131c'); }); }
  }
  return {room, street, portrait, mort, scene};
})();
