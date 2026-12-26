"""Play the built offline game on a phone-sized screen, with and without the app's save bridge."""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
KEY = 'ramp-of-the-dead-v1'
BRIDGE = """window.calls=[];window.RampNative={getItem:()=>JSON.stringify({level:4,coins:500}),
setItem:(k,v)=>calls.push(['save',k,v]),activateAudio:()=>calls.push(['audio']),haptic:()=>calls.push(['haptic'])}"""
AUTOPLAY = """() => { const G = rampGame; let x = 0;
  for (let i = 0; i < 9000 && G.s.phase === 'run'; i++) {
    if (i % 6 === 0) { const s = G.s, ahead = s.items.filter(o => o.g.position.z < -.5 && o.g.position.z > -24);
      const worth = g => g.mul ? s.n * (g.mul - 1) : g.v;
      const gates = ahead.filter(o => o.kind === 'gate' && !o.small).sort((a, b) => worth(b) - worth(a));
      const barrel = ahead.find(o => o.kind === 'barrel'), near = s.zoms.filter(z => !z.dead && z.z > -22).sort((a, b) => b.z - a.z).slice(0, 12);
      if (gates.length) x = gates[0].x; else if (barrel) x = barrel.x;
      else if (near.length) x = near.reduce((t, z) => t + z.x, 0) / near.length; else if (s.boss) x = s.boss.x; }
    G.steer(x); G.step(1 / 60); }
  const phase = G.s.phase; for (let i = 0; i < 120; i++) G.step(1 / 60); return phase; }"""

FEATURES = """() => { const G = rampGame, go = s => { for (let i = 0; i < s * 60; i++) G.step(1 / 60); };
  for (let w = 0; w < G.WEAPONS.length; w++) { G.start(); G.setGun(w); go(5.5);
    if (G.s.phase === 'run' && !G.s.zoms.length && !G.s.kills) return 'no zombies arrived';
    if (!G.s.kills) return G.WEAPONS[w].name + ' never dropped a zombie'; }
  for (const p of ['shield', 'rage', 'freeze', 'bomb', 'medic']) { G.start(); go(1); const n = G.s.n; G.take(p, 0, 0); go(.2);
    if (p === 'medic' && G.s.n <= n) return 'medic added nobody'; }
  G.start(); go(3.4); const before = G.s.kills; while (G.s.meter < G.s.need && G.s.phase === 'run') { G.s.zoms.length; G.take('bomb', 0, 0); G.take('medic', 0, 0); go(.5); }
  G.finisher(); go(1.4); if (G.s.kills <= before) return 'finisher did nothing'; return ''; }"""

with tempfile.TemporaryDirectory() as folder, sync_playwright() as p:
    built = Path(folder) / 'index.html'
    subprocess.run([sys.executable, str(ROOT / 'build.py'), str(built)], check=True)
    options = {'args': ['--use-gl=swiftshader', '--enable-unsafe-swiftshader']}
    if exe := os.environ.get('CHROMIUM_EXECUTABLE'):
        options['executable_path'] = exe
    browser = p.chromium.launch(**options)
    for bridged in (False, True):
        page = browser.new_context(viewport={'width': 393, 'height': 852}, has_touch=True, is_mobile=True).new_page()
        errors, requests = [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: requests.append(r.url))
        if bridged:
            page.add_init_script(BRIDGE)
        page.goto(built.as_uri())
        page.wait_for_function('window.rampGame && document.fonts.check("20px \\"Lilita One\\"")')
        if bridged:
            assert page.locator('#lv').inner_text() == 'Level 4'
            page.locator('[data-k=power]').click()
        page.locator('#go').click()
        page.locator('#pause').click()
        before = page.evaluate('rampGame.s.dist')
        page.wait_for_timeout(300)
        assert page.evaluate('rampGame.s.dist') == before, 'pause must hold the run'
        page.locator('#pause').click()
        page.wait_for_function("rampGame.audio === 'running'")
        problem = page.evaluate(FEATURES)
        assert not problem, problem
        page.evaluate('rampGame.start()')
        outcome = page.evaluate(AUTOPLAY)
        assert outcome in ('win', 'lose'), outcome
        assert page.locator('#go').is_visible(), 'the next run must be offered'
        if bridged:
            calls = page.evaluate('calls')
            kinds = {c[0] for c in calls}
            assert {'save', 'audio', 'haptic'} <= kinds, kinds
            last = [c for c in calls if c[0] == 'save'][-1]
            assert last[1] == KEY and json.loads(last[2])['power'] == 1
        else:
            assert json.loads(page.evaluate(f"localStorage.getItem('{KEY}')"))['coins'] > 0
        assert not errors, errors
        assert all(u.startswith(('file:', 'data:', 'blob:')) for u in requests), requests
        print(f"{'app' if bridged else 'browser'} run: PASS ({outcome})")
    browser.close()
