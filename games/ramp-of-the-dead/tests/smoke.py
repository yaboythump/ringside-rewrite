"""Offline playable Ringside Ramp regression checks: compact, Duo, career and native save.

Duo sizes are the iPhone Duo inner display (1878x2670 at 3x) in both orientations;
466x678 is its outer display.
"""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

# `?cap=1` stops the live drawing loop, so checks step the real simulation quickly without a GPU.
# The `render` check runs the untouched live loop.
ROOT = Path(__file__).resolve().parents[1]
KEY = 'ringside-ramp-v1'
BOSS_MODELS = {'The Iron King': 'king', 'Gutter Jack': 'jack', 'Titan Maul': 'titan', 'The Phantom': 'phantom'}
BOSS_FINISHERS = {'chair': 'GUTTER BREAKER', 'quake': 'FAULT LINE SLAM', 'vanish': 'PHANTOM ECLIPSE', 'slam': 'IRON VERDICT'}
BRIDGE = """window.calls=[];window.RampNative={getItem:k=>k==='ringside-ramp-v1'?JSON.stringify({wins:8,credits:230,leader:0,power:0,recruits:0}):null,
setItem:(k,v)=>calls.push(['save',k,v]),activateAudio:()=>calls.push(['audio']),haptic:()=>calls.push(['haptic'])}"""
# Run the ramp as an attentive player: dodge what is coming, take the better gate, charge into rival packs.
# `prefer` is the gate type to favour. No test-only health, progress or win injection.
STEER = """(s,prefer)=>{const G=ringsideRamp,h=s.hazards[0],g=s.gates.find(g=>!g.done),worth=o=>o.type===prefer?3:o.type==='recruit'||o.type==='power'?2:0;
 if(h&&h.gap<9&&(!g||h.gap<g.gap))G.steer(h.clear);else if(g)G.steer(worth(g.left)>=worth(g.right)?-2:2);if(RR.hot())G.action()}"""
RAMP = """() => {const G=ringsideRamp,steer=STEER;let wasEntrance=false;for(let i=0;i<4500&&['ramp','entrance'].includes(G.state.phase);i++){
 const s=G.state;if(s.phase==='entrance')wasEntrance=true;
 if(s.bossHP!==s.bossMax||s.ringTime!==0)throw Error('boss activated before ring');
 if(s.phase==='ramp')steer(s,'recruit');
 G.step(1/60)}return {state:G.state,wasEntrance}}""".replace('STEER', STEER)
# An ordinary player: strikes steadily, dodges, uses the third button when it offers a pin or a throw-out, tags when hurt.
BOSS = """() => {const G=ringsideRamp;let slams=0,last=0,pins=0,held=false;for(let i=0;i<14000&&['ring','finish'].includes(G.state.phase);i++){
 const s=G.state;G.steer(s.warning>0?(s.warningX>0?-3.4:3.4):s.royal?Math.sin(i/90)*2.2:0);if(s.warning>last)slams++;last=s.warning;if(s.phase==='ring'){if(i%24===0)G.strike();
 if(s.button==='PIN!'||s.button==='THROW OUT'){if(i%12===0)G.action()}else if(s.button==='HOLD!'){if(!held)pins++;if(i%10===0)G.action()}else if(i%50===0&&s.warning<=0)G.action();held=!!s.pin;
 if(s.type==='tag'&&s.factionHP<s.ringMaxHP*.4&&s.benchHP>s.factionHP)G.tag()}G.finisher();G.step(1/60)}return {...G.state,slams,pins}}"""

# Stand still, never attack or dodge: the boss must be able to win.
IDLE = """() => {const G=ringsideRamp;for(let i=0;i<9000&&['ring','finish'].includes(G.state.phase);i++){G.steer(G.state.warning>0?G.state.warningX:0);G.step(1/60)}return G.state}"""


# Enemies must visibly move: rivals close in faster than the ramp scrolls, bosses pace, stalk and charge.
MOVES = """() => {const G=ringsideRamp,steer=STEER,steps=n=>{for(let i=0;i<n;i++)G.step(1/60)},paced=[],stalk=[];
 const a=G.state;for(let i=0;i<60;i++){G.step(1/60);paced.push(G.state.bossX)}const b=G.state;
 for(let i=0;i<4500&&['ramp','entrance'].includes(G.state.phase);i++){if(G.state.phase==='ramp')steer(G.state,'recruit');G.step(1/60)}
 let charge=-9;for(let i=0;i<300&&G.state.phase==='ring';i++){G.steer(G.state.warning>0?3.4:0);G.step(1/60);stalk.push(G.state.bossX);charge=Math.max(charge,G.state.bossZ)}
 const span=v=>Math.max(...v)-Math.min(...v);return {rival:b.rivals[2].z-a.rivals[2].z,pace:span(paced),stalk:span(stalk),charge}}""".replace('STEER', STEER)


def ready(page):
    page.wait_for_function('window.ringsideRamp && ringsideRamp.ready', timeout=120000)


def play(page, button='#go'):
    page.locator(button).click()
    skip(page)


def skip(page):
    """Tap through both walkouts, as a player would."""
    page.wait_for_function("['walkout','ramp','entrance'].includes(ringsideRamp.state.phase)", timeout=60000)
    for _ in range(2):
        if page.evaluate('ringsideRamp.state.phase') == 'walkout':
            page.evaluate('for(let i=0;i<30;i++)ringsideRamp.step(1/60)')
            size = page.viewport_size
            page.mouse.click(size['width'] / 2, size['height'] * .3)
    assert page.evaluate("['ramp','entrance'].includes(ringsideRamp.state.phase)")


def to_menu(page):
    page.locator('#home').click()
    page.wait_for_function("ringsideRamp.state.phase==='menu' && ringsideRamp.state.bossModel===({'The Iron King':'king','Gutter Jack':'jack','Titan Maul':'titan','The Phantom':'phantom'})[ringsideRamp.state.boss]", timeout=60000)


def movement(browser, url):
    context = browser.new_context(viewport={'width': 626, 'height': 890})
    page = context.new_page()
    page.goto(url)
    ready(page)
    play(page)
    moved = page.evaluate(MOVES)
    assert moved['rival'] > 3 and moved['pace'] > .5 and moved['stalk'] > 1.5 and moved['charge'] > .3, moved
    print('movement: PASS', {k: round(v, 1) for k, v in moved.items()})
    context.close()


def drag(page, x, y, dx):
    page.mouse.move(x, y)
    page.mouse.down()
    page.mouse.move(x + dx, y, steps=4)
    page.mouse.up()


def career(browser, url):
    """Play all ten matches from a new save through the real menus, spending only earned credits."""
    context = browser.new_context(viewport={'width': 626, 'height': 890}, has_touch=True)
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url)
    ready(page)
    bosses = []
    for match in range(1, 11):
        title = match == 10
        assert page.locator('#go').inner_text() == ('CHAMPIONSHIP' if title else 'PLAY')
        play(page)
        assert page.locator('#match').text_content() == ('TITLEMATCH' if title else f'MATCH{match} / 10')
        state = page.evaluate('ringsideRamp.state')
        assert BOSS_MODELS[state['boss']] == state['bossModel'], state
        assert state['arena'] == ('Indie Circuit' if match < 4 else 'Regional Arena' if match < 8 else 'World Stadium')
        if match == 2:
            page.evaluate(RAMP)
            lost = page.evaluate("() => {const G=ringsideRamp;const s=G.state;G.pause(true);return s}")
            assert lost['phase'] == 'ring'
            page.locator('#paused #quit').click()
            assert page.evaluate('ringsideRamp.state.save.wins') == 1, 'leaving a match must not advance the career'
            play(page)
        enter = page.evaluate(RAMP)
        assert enter['wasEntrance'] and enter['state']['phase'] == 'ring', enter
        result = page.evaluate(BOSS)
        assert result['phase'] == 'win', result
        assert result['slams'] >= 2, ('boss fell before fighting back', result)
        assert result['save']['wins'] == match and result['save']['champion'] == title, result
        bosses.append(result['boss'])
        print(f"  match {match}: {result['boss']}, {result['ringTime']:.0f}s in the ring, faction {result['count']} x{result['mult']:.1f}, slams {result['slams']}", flush=True)
        to_menu(page)
        if not title:
            page.locator('#showroster').click()
            for upgrade in ('recruits', 'power'):
                button = page.locator(f'[data-up="{upgrade}"]')
                if button.is_enabled():
                    button.click()
            page.locator('#closepanel').click()
    assert bosses[-1] == 'The Iron King' and 'The Iron King' not in bosses[:-1], bosses
    assert page.locator('#matchtitle').inner_text() == 'WORLD CHAMPION'
    assert page.locator('#go').inner_text() == 'DEFEND TITLE'
    page.reload()
    ready(page)
    assert page.evaluate('ringsideRamp.state.save.champion')
    assert not errors, errors
    print('career: PASS (10 matches, championship in match 10)')
    context.close()


def defeat(browser, url):
    context = browser.new_context(viewport={'width': 393, 'height': 852})
    page = context.new_page()
    page.add_init_script(f"if(!localStorage.getItem('{KEY}'))localStorage.setItem('{KEY}','{{\"wins\":9}}')")
    page.goto(url)
    ready(page)
    play(page)
    page.evaluate(RAMP)
    result = page.evaluate(IDLE)
    assert result['phase'] == 'lose' and result['save']['wins'] == 9 and not result['save']['champion'], result
    assert page.locator('#rtitle').inner_text() == 'DEFEATED'
    assert page.locator('#again').inner_text() == 'REMATCH'
    play(page, '#again')
    assert page.evaluate('ringsideRamp.state.boss') == 'The Iron King'
    print('defeat: PASS (championship can be lost and replayed)')
    context.close()


def controls(browser, url, viewport, duo):
    """Real pointer input: dragging must move the faction the way the finger moves."""
    context = browser.new_context(viewport=viewport)
    page = context.new_page()
    page.goto(url)
    ready(page)
    assert page.evaluate('ringsideRamp.state.duo') == duo, viewport
    w, h = viewport['width'], viewport['height']
    play(page)
    step = "()=>{for(let i=0;i<40;i++)ringsideRamp.step(1/60);return ringsideRamp.state}"
    drag(page, w * .4, h * .4, 130)
    assert page.evaluate(step)['px'] > 1
    page.evaluate(RAMP)
    drag(page, w * .4, h * .75, 130)
    assert page.evaluate(step)['ringX'] > 1
    drag(page, w * .7, h * .75, -130)
    assert page.evaluate(step)['ringX'] < 1
    before = page.evaluate('ringsideRamp.state.bossHP')
    page.locator('#strike').click()
    assert page.evaluate(step)['bossHP'] < before
    for selector in ('#strike', '#fin', '#pause'):
        box = page.locator(selector).bounding_box()
        assert box['x'] >= 0 and box['y'] >= 0 and box['x'] + box['width'] <= w and box['y'] + box['height'] <= h, box
    context.close()


def power_route(browser, url):
    """Power gates alone must be a playable choice in the first match."""
    context = browser.new_context(viewport={'width': 466, 'height': 678})
    page = context.new_page()
    page.goto(url)
    ready(page)
    play(page)
    state = page.evaluate(RAMP.replace("steer(s,'recruit')", "steer(s,'power')"))['state']
    assert state['phase'] == 'ring' and state['mult'] >= 2 and state['count'] >= 1, state
    print(f"power route: PASS (faction {state['count']}, power {state['mult']:.1f}x)")
    context.close()


def render(browser, url):
    """The real drawing loop: every kind of frame must draw without errors."""
    context = browser.new_context(viewport={'width': 313, 'height': 445})
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.goto(url.replace('cap=1', 'view=duo'))
    ready(page)
    play(page)
    page.wait_for_function('ringsideRamp.state.progress > 1', timeout=60000)
    info = page.evaluate('RR.info()')
    assert info['triangles'] > 200000 and info['calls'] > 100, info
    page.evaluate(RAMP)
    page.wait_for_function('ringsideRamp.state.ringTime > .3', timeout=60000)
    # The live loop pauses with the match, so drawing stays correct after resuming.
    page.evaluate('ringsideRamp.pause(true)')
    assert page.locator('#paused').is_visible()
    page.locator('#resume').click()
    assert not errors, errors
    print('render: PASS', {k: info[k] for k in ('calls', 'triangles')})
    context.close()


def journey(browser, url, label, viewport, bridged):
    context = browser.new_context(viewport=viewport, has_touch=True, is_mobile=True)
    page = context.new_page()
    errors, requests = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: requests.append(r.url))
    if bridged:
        page.add_init_script(BRIDGE)
    page.goto(url)
    ready(page)
    assert page.evaluate("document.fonts.check('20px Lilita One')")
    assert page.locator('#go').is_visible()
    assert page.evaluate('ringsideRamp.state.duo') == (label != 'single')
    page.locator('#showroster').click()
    page.locator('[data-hero="1"]').click()
    assert page.evaluate('ringsideRamp.state.save.leader') == 1
    assert page.evaluate('ringsideRamp.state.leaderModel') == 'volt'
    page.locator('[data-hero="0"]').click()
    page.locator('#closepanel').click()
    page.locator('#showcareer').click()
    assert page.locator('#career>div').count() == 10
    assert page.locator('#career .titlematch').inner_text() == '🔒 10 • CHAMPIONSHIP'
    page.locator('#closepanel').click()
    play(page)
    assert page.locator('#strike').is_hidden()
    page.evaluate('RR.draw()')
    assert page.locator('#boss').is_visible() == (label != 'single')
    page.locator('#pause').click()
    before = page.evaluate('ringsideRamp.state.progress')
    page.evaluate('ringsideRamp.step(.1)')
    assert page.evaluate('ringsideRamp.state.progress') == before
    page.locator('#resume').click()
    enter = page.evaluate(RAMP)
    assert enter['wasEntrance'] and enter['state']['phase'] == 'ring', enter
    assert enter['state']['gateChoices'] == 11
    assert enter['state']['bossHP'] == enter['state']['bossMax']
    assert page.locator('#strike').is_visible()
    result = page.evaluate(BOSS)
    assert result['phase'] == 'win', result
    assert result['save']['wins'] == (9 if bridged else 1)
    assert not result['save']['champion']
    if bridged:
        assert page.locator('#again').inner_text() == 'CHAMPIONSHIP'
        play(page, '#again')
        enter = page.evaluate(RAMP)
        assert enter['state']['phase'] == 'ring' and enter['state']['bossModel'] == 'king', enter
        result = page.evaluate(BOSS)
        assert result['phase'] == 'win' and result['save']['champion'] and result['save']['wins'] == 10, result
        calls = page.evaluate('calls')
        assert {'save', 'audio', 'haptic'} <= {c[0] for c in calls}
        last = [c for c in calls if c[0] == 'save'][-1]
        assert last[1] == KEY and json.loads(last[2])['champion']
    else:
        persisted = json.loads(page.evaluate(f"localStorage.getItem('{KEY}')"))
        assert persisted['wins'] == 1 and persisted['credits'] > 0
        page.reload()
        ready(page)
        assert page.evaluate('ringsideRamp.state.save.wins') == 1
        # Resizing changes the view without changing the current match record.
        page.set_viewport_size({'width': 393, 'height': 852})
        page.wait_for_function('!ringsideRamp.state.duo')
    assert not errors, errors
    assert all(u.startswith(('file:', 'data:', 'blob:')) for u in requests), requests
    print(f'{label}: PASS ({result["save"]["wins"]} wins, champion={result["save"]["champion"]})')
    context.close()


def all_controls(browser, url):
    for viewport, duo in (({'width': 393, 'height': 852}, False), ({'width': 466, 'height': 678}, False), ({'width': 852, 'height': 393}, False),
                          ({'width': 626, 'height': 890}, True), ({'width': 890, 'height': 626}, True)):
        controls(browser, url, viewport, duo)
    print('controls: PASS (five screen shapes)')


def specials(browser, url):
    """Every special match can be won and lost, pays credits, and leaves the career record alone."""
    context = browser.new_context(viewport={'width': 393, 'height': 852})
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url)
    ready(page)
    for kind in ('tag', 'cage', 'royal'):
        page.locator('#showspecial').click()
        before = page.evaluate('ringsideRamp.state.save')
        page.locator(f'[data-match="{kind}"]').click()
        skip(page)
        page.evaluate(RAMP)
        assert page.evaluate('ringsideRamp.state.type') == kind
        if kind == 'royal':
            assert page.evaluate('ringsideRamp.state.rivalsLeft') >= 8
        assert page.locator('#tag').is_visible() == (kind == 'tag') or page.evaluate('RR.draw()') is None and page.locator('#tag').is_visible() == (kind == 'tag')
        won = page.evaluate(BOSS)
        assert won['phase'] == 'win', won
        assert won['save']['wins'] == before['wins'] and won['save'][kind] == before[kind] + 1 and won['save']['credits'] > before['credits'], won
        print(f"  {kind}: won in {won['ringTime']:.0f}s, health left {won['factionHP']:.0f}/{won['ringMaxHP']:.0f}, pins {won['pins']}", flush=True)
        play(page, '#again')
        page.evaluate(RAMP)
        lost = page.evaluate(IDLE)
        assert lost['phase'] == 'lose' and lost['save'][kind] == before[kind] + 1, lost
        print(f"  {kind}: standing still loses in {lost['ringTime']:.0f}s", flush=True)
        page.locator('#home').click()
        page.wait_for_function("ringsideRamp.state.phase==='menu' && ringsideRamp.state.bossModel==='jack'", timeout=60000)
    assert not errors, errors
    print('specials: PASS')
    context.close()


def signatures(browser, url):
    """Each boss uses their own attack; it hurts if ignored, can be dodged, and can be countered inside the window only."""
    seen = {}
    for wins, attack in ((0, 'chair'), (1, 'quake'), (2, 'vanish')):
        for plan in ('stand', 'dodge', 'counter', 'early'):
            context = browser.new_context(viewport={'width': 393, 'height': 852})
            page = context.new_page()
            page.add_init_script("localStorage.setItem('%s',JSON.stringify({wins:%d}))" % (KEY, wins))
            page.goto(url)
            ready(page)
            play(page)
            page.evaluate(RAMP)
            seen[attack, plan] = page.evaluate("""plan=>{const R=ringsideRamp;let i=0;while(R.state.warnKind!==%s&&i++<2400){R.steer(R.state.warning>0?(R.state.warningX>0?-3.4:3.4):0);R.step(1/60)}
                RR.G.nextJab=1e9;RR.G.jabAt=0;const s=R.state,hp=s.factionHP,meter=s.meter;let pressed=false,ok=null;i=0;while(R.state.warning>0&&i++<400){const q=R.state;R.steer(plan==='dodge'?(q.warningX>0?-3.4:3.4):q.warningX);
                if(!pressed&&(plan==='counter'&&q.warning<.36||plan==='early'&&q.warning<.6)){pressed=true;ok=R.action()}R.step(1/60)}for(let k=0;k<8;k++)R.step(1/60);
                const show=RR.G.bf?.F.name;i=0;while(RR.G.bf&&i++<900)R.step(1/60);const e=R.state;return {show,kind:s.warnKind,lost:hp-e.factionHP,down:e.bossDown>0,ok,gain:e.meter-meter}}""" % json.dumps(attack), plan)
            context.close()
        got = {plan: seen[attack, plan] for plan in ('stand', 'dodge', 'counter', 'early')}
        assert all(g['kind'] == attack for g in got.values()), got
        assert got['stand']['lost'] > 10 and got['early']['ok'] is False and got['early']['lost'] > 10, got
        assert got['stand']['show'] == got['early']['show'] == BOSS_FINISHERS[attack] and not got['dodge'].get('show') and not got['counter'].get('show'), got
        assert got['dodge']['lost'] == 0 and got['counter']['ok'] and got['counter']['lost'] == 0, got
        assert got['counter']['down'] == (attack != 'quake'), got  # the ring shaker is jumped, not reversed
    print('signatures: PASS', ', '.join(sorted({k[0] for k in seen})))


def rules(browser, url):
    """Pins: a beaten boss stays down for three, a fresher one kicks out unless held, and the champion rallies once."""
    context = browser.new_context(viewport={'width': 393, 'height': 852})
    page = context.new_page()
    page.add_init_script("localStorage.setItem('%s',JSON.stringify({wins:9}))" % KEY)
    page.goto(url)
    ready(page)
    play(page)
    page.evaluate(RAMP)
    out = page.evaluate("""()=>{const R=ringsideRamp,G=RR.G,run=(n,f)=>{for(let i=0;i<n&&!f?.();i++)R.step(1/60)},heroes0=()=>!RR.actors().some(a=>a.down>0);G.nextSlam=G.nextJab=1e9;run(30);const o={};
        o.standing=R.state.button;G.bossHP=G.bossMax*.9;G.bossDown=1;o.fresh=R.state.button;run(200,()=>G.bossDown<=0);run(120);
        G.bossHP=G.bossMax*.30;G.bossDown=1;o.weak=R.state.button;o.pin=R.action();run(400,()=>!R.state.pin);o.kicked=R.state.phase;o.again=R.action();
        run(600,()=>G.wind>0);o.rally=R.state.winded;const low=R.state.bossHP;run(150);o.healed=R.state.bossHP>low+G.bossMax*.15;
        run(200);G.nextSlam=1e9;run(600,()=>!G.bf&&G.slam<=0&&G.warning<=0&&heroes0());G.bossHP=0;G.bossDown=1;R.action();run(60);o.count=R.state.pin&&R.state.pin.hold;run(200,()=>R.state.phase!=='ring');o.end=R.state.phase;o.wins=R.state.save.wins;return o}""")
    assert out['standing'] == 'GRAPPLE' and out['fresh'] == 'GRAPPLE' and out['weak'] == 'PIN!' and out['pin'], out
    assert out['kicked'] == 'ring' and out['again'] is False and out['rally'] and out['healed'] and out['count'] == 1 and out['end'] == 'finish' and out['wins'] == 10, out
    print('rules: PASS (kick-out, second wind, three count)')
    context.close()


def walkouts(browser, url):
    """Every wrestler gets a walkout with their own name and music, it ends on its own, and the live mix never clips."""
    context = browser.new_context(viewport={'width': 393, 'height': 852})
    page = context.new_page()
    problems = []
    page.on('pageerror', lambda e: problems.append(str(e)))
    page.on('console', lambda m: problems.append(m.text) if 'voices unavailable' in m.text or m.text.startswith('theme') else None)
    page.add_init_script("""const join=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...r){if(d instanceof AudioDestinationNode&&!(d.context instanceof OfflineAudioContext)&&!window.tap){window.tap=d.context.createAnalyser();tap.fftSize=32768;join.call(this,tap)}return join.call(this,d,...r)}""")
    seen, loudest = {}, 0
    page.goto(url)
    for wins, leader in ((0, 0), (1, 1), (2, 2), (9, 0)):
        page.evaluate("([k,v])=>localStorage.setItem(k,JSON.stringify(v))", [KEY, {'wins': wins, 'leader': leader}])
        page.reload()
        ready(page)
        page.locator('#go').click()
        page.wait_for_function("ringsideRamp.state.phase==='walkout'", timeout=60000)
        page.wait_for_function("RR.sound.state==='running'")
        for _ in range(2):
            name = page.locator('#cname').inner_text()
            assert page.locator('#card').is_visible() and not page.locator('#act').is_visible()
            seen[name] = page.evaluate("""async()=>{await new Promise(r=>setTimeout(r,2600));const d=new Float32Array(32768);tap.getFloatTimeDomainData(d);return [Math.max(...d.map(Math.abs)),Math.sqrt(d.reduce((a,v)=>a+v*v,0)/d.length)]}""")
            loudest = max(loudest, seen[name][0])
            page.evaluate("name=>{for(let i=0;i<900&&RR.G.phase==='walkout'&&document.querySelector('#cname').textContent.toUpperCase()===name.toUpperCase();i++)ringsideRamp.step(1/60)}", name)
        assert page.evaluate('ringsideRamp.state.phase') == 'ramp', 'the walkouts must end on their own'
    assert len(seen) == 7, seen
    assert all(level[1] > .02 for level in seen.values()), ('silent walkout', seen)
    assert loudest < 1, ('clipping', seen)
    assert not problems, problems
    print('walkouts: PASS', ', '.join(seen), f'(peak {loudest:.2f})')
    context.close()


def ramp(browser, url):
    """The ramp is a real run: long enough, different each time, dodgeable, and costly to ignore."""
    context = browser.new_context(viewport={'width': 393, 'height': 852})
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url)
    run = """alert=>{const G=ringsideRamp,steer=STEER,kinds=new Set(),plan=G.state.gates.map(g=>g.left.type+g.right.type).join();let hits=0,unfair=0,t=0;
        while(G.state.phase==='ramp'&&t<4500){const s=G.state,h=s.hazards[0];if(h)kinds.add(h.kind);if(alert)steer(s,'recruit');else G.steer(0);
          const n=s.hazards.length&&h.gap;G.step(1/60);t++;if(document.querySelector('#toast').textContent.startsWith('OUCH')&&!window.was)hits++;window.was=document.querySelector('#toast').textContent.startsWith('OUCH')}
        const s=G.state;return {phase:s.phase,sec:t/60,count:s.count,hits,plan,kinds:[...kinds],toast:document.querySelector('#act').offsetParent!==null}}""".replace('STEER', STEER)
    plans, kinds, alert, idle = set(), set(), [], []
    for wins in (0, 4, 9):
        page.evaluate("([k,v])=>localStorage.setItem(k,JSON.stringify(v))", [KEY, {'wins': wins, 'power': wins // 3, 'recruits': wins // 4}])
        page.reload()
        ready(page)
        for attentive in (True, False):
            play(page) if attentive else (page.evaluate("()=>{ringsideRamp.menu();ringsideRamp.start('career')}"), skip(page))
            got = page.evaluate(run, attentive)
            plans.add(got['plan'])
            kinds.update(got['kinds'])
            (alert if attentive else idle).append(got)
    assert not errors, errors
    assert len(plans) == 6, 'every run must be laid out afresh'
    assert {'rail', 'twin', 'case', 'spear', 'fire'} <= kinds, kinds
    for got in alert:
        assert got['phase'] == 'entrance' and 30 < got['sec'] < 60 and got['hits'] <= 2 and got['count'] >= 8, got
    assert sum(g['hits'] for g in idle) >= 6 and any(g['phase'] in ('finish', 'lose') for g in idle), idle
    print('ramp: PASS, seconds', [round(g['sec']) for g in alert], 'faction', [g['count'] for g in alert], '| standing still:', [(g['phase'], g['count']) for g in idle])
    context.close()


def finishers(browser, url):
    """Each leader has their own finisher: it must run start to end, land once, and hand control back."""
    lengths = []
    for leader in range(3):
        context = browser.new_context(viewport={'width': 466, 'height': 678})
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.add_init_script("localStorage.setItem('%s',JSON.stringify({leader:%d}))" % (KEY, leader))
        page.goto(url)
        ready(page)
        play(page)
        page.evaluate(RAMP)
        out = page.evaluate("""()=>{const R=ringsideRamp,G=RR.G;while(G.ringTime<.5)R.step(1/60);G.meter=100;const hp=R.state.bossHP,wins=R.state.save.wins;
            if(!R.finisher())return null;let n=0,drops=0,last=hp,bad=0,top=0,span=0;while(G.finT&&n<3000){R.step(1/60);n++;const s=R.state;if(s.bossHP<last){drops++;last=s.bossHP}
            const x=RR.lead();if(![x.x,x.y,x.z,s.bossX,s.bossZ].every(Number.isFinite)||Math.abs(x.x)>3.6||Math.abs(x.z)>3.6||Math.abs(s.bossX)>3.4||Math.abs(s.bossZ)>3.4)bad++;top=Math.max(top,x.y);span=Math.max(span,Math.abs(x.x))}
            const lost=hp-R.state.bossHP,due=R.state.bossMax*.16+20;for(let i=0;i<60;i++)R.step(1/60);return {n,drops,bad,top,span,lost,due,phase:R.state.phase,y:RR.lead().y,strike:R.strike()!==undefined}}""")
        assert out and out['drops'] == 1 and out['bad'] == 0 and out['n'] < 900, out
        assert abs(out['lost'] - out['due']) < .01 and out['phase'] == 'ring' and abs(out['y'] - .45) < .01, out
        assert (out['top'] > 1.9) == (leader == 1), out  # only Volt Ace leaves the top rope
        assert not errors, errors
        lengths.append(round(out['n'] / 60, 1))
        context.close()
    print('finishers: PASS, seconds', lengths)


def bossfins(browser, url):
    """Boss finishers: damage once, both wrestlers stay in the ring, control comes back; entrance gear never reaches the ring."""
    lengths = {}
    for wins, attack, size in ((0, 'chair', (393, 852)), (1, 'quake', (626, 890)), (2, 'vanish', (393, 852)), (9, 'slam', (890, 626))):
        context = browser.new_context(viewport={'width': size[0], 'height': size[1]})
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.add_init_script("localStorage.setItem('%s',JSON.stringify({wins:%d,leader:%d}))" % (KEY, wins, wins % 3))
        page.goto(url)
        ready(page)
        page.locator('#go').click()
        page.wait_for_function("ringsideRamp.state.phase==='walkout'", timeout=60000)
        gear = """()=>{const a=RR.actors().find(a=>a.kind==='king'),on=n=>!!a&&Object.entries(a.parts).some(([k,l])=>k.startsWith(n)&&l.some(o=>o.visible));return {mantle:on('mantle'),worn:on('belt'),held:RR.shots.belt()}}"""
        page.evaluate('for(let i=0;i<150;i++)ringsideRamp.step(1/60)')
        page.evaluate('RR.draw()')
        entrance = page.evaluate(gear)
        assert entrance == {'mantle': wins == 9, 'worn': False, 'held': wins == 9}, entrance
        skip(page)
        page.evaluate(RAMP)
        out = page.evaluate("""attack=>{const R=ringsideRamp,G=RR.G;while(G.ringTime<.5)R.step(1/60);G.nextSlam=G.nextJab=1e9;G.factionHP=G.ringMax;const hp=R.state.factionHP,boss=R.state.bossHP;
            G.sig=true;RR.bossFinisher(attack);let n=0,drops=0,last=hp,bad=0,fx={ghosts:0,swirl:false,crack:false};const name=document.querySelector('#plate').textContent,plate=!document.querySelector('#plate').hidden,held=[R.strike(),R.finisher(),R.action()].some(x=>x===true);
            while(G.bf&&n<3000){R.step(1/60);n++;const s=R.state,x=RR.lead();if(s.factionHP<last){drops++;last=s.factionHP}fx.ghosts=Math.max(fx.ghosts,RR.shots.ghosts());fx.swirl||=RR.shots.swirl();fx.crack||=RR.shots.crack();
            if(![x.x,x.y,x.z,s.bossX,s.bossZ].every(Number.isFinite)||Math.abs(x.x)>3.4||Math.abs(x.z)>3.4||Math.abs(s.bossX)>3.4||Math.abs(s.bossZ)>3.4)bad++}
            const lost=hp-R.state.factionHP;for(let i=0;i<150;i++)R.step(1/60);return {n,drops,bad,lost,fx,name,plate,held,boss:boss-R.state.bossHP,phase:R.state.phase,y:RR.lead().y,hidden:document.querySelector('#plate').hidden,cine:document.body.classList.contains('cine'),swirl:RR.shots.swirl(),ghosts:RR.shots.ghosts()}}""", attack)
        assert out['drops'] == 1 and out['bad'] == 0 and out['lost'] > 5 and not out['held'], out
        assert out['name'] == BOSS_FINISHERS[attack] and out['plate'] and out['hidden'] and not out['cine'], out
        assert out['phase'] == 'ring' and abs(out['y'] - .45) < .01 and not out['swirl'] and not out['ghosts'], out
        assert out['fx']['ghosts'] == (3 if attack == 'vanish' else 0) and out['fx']['swirl'] == (attack in ('vanish', 'slam')) and out['fx']['crack'] == (attack == 'quake'), out
        page.evaluate('RR.draw()')
        ring = page.evaluate(gear)
        assert not ring['mantle'] and not ring['worn'] and not ring['held'], ring
        # a finisher that ends the match hands over to the result screen once
        end = page.evaluate("""attack=>{const R=ringsideRamp,G=RR.G;let i=0;while((G.bf||G.finT||G.pin)&&i++<900)R.step(1/60);G.factionHP=1;G.rallied=true;G.count=1;const c=RR.save.credits;RR.bossFinisher(attack);i=0;while(!['win','lose'].includes(R.state.phase)&&i++<2400)R.step(1/60);return {phase:R.state.phase,bf:!!G.bf,plate:document.querySelector('#plate').hidden,paid:RR.save.credits-c-G.earned}}""", attack)
        assert end['phase'] == 'lose' and not end['bf'] and end['plate'] and end['paid'] == 0, end
        assert not errors, errors
        lengths[attack] = round(out['n'] / 60, 1)
        context.close()
    print('bossfins: PASS, seconds', lengths)


def settings(browser, url):
    """Old saves keep working; five volumes, mute and vibration persist; one track plays at a time and few stay decoded."""
    context = browser.new_context(viewport={'width': 393, 'height': 852})
    page = context.new_page()
    problems = []
    page.on('pageerror', lambda e: problems.append(str(e)))
    page.on('console', lambda m: problems.append(m.text) if m.type in ('warning', 'error') and ('unavailable' in m.text or m.text.startswith(('track', 'theme'))) else None)
    page.goto(url)
    page.evaluate("([k,v])=>localStorage.setItem(k,v)", [KEY, json.dumps({'wins': 4, 'credits': 321, 'leader': 1, 'power': 2, 'recruits': 3, 'volMusic': 'loud', 'volSfx': 7})])
    page.reload()
    ready(page)
    save = page.evaluate('ringsideRamp.state.save')
    assert [save[k] for k in ('wins', 'credits', 'leader', 'power', 'recruits')] == [4, 321, 1, 2, 3], save
    assert save['volMusic'] == .8 and save['volSfx'] == 1 and save['haptics'] is True, save
    page.locator('#showsettings').click()
    page.wait_for_function("RR.sound.state==='running'&&RR.sound.playing?.name==='main'&&RR.sound.playing.recorded", timeout=60000)
    page.wait_for_function("RR.sound.commentaryReady&&RR.sound.effectsReady", timeout=60000)
    for key, value in (('volMusic', 35), ('volCrowd', 0), ('volVoice', 50)):
        page.locator(f'[data-vol={key}]').evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}", value)
    page.locator('[data-set=haptics]').click()
    page.wait_for_function("Math.abs(RR.sound.graph.bus.music.gain.value-.35)<.02&&RR.sound.graph.bus.crowd.gain.value<.02")
    page.locator('[data-set=mute]').click()
    page.wait_for_function("RR.sound.graph.master.gain.value<.01")
    page.locator('[data-set=mute]').click()
    page.reload()
    ready(page)
    save = page.evaluate('ringsideRamp.state.save')
    assert (save['volMusic'], save['volCrowd'], save['volVoice'], save['haptics'], save['mute'], save['wins']) == (.35, 0, .5, False, False, 4), save
    page.locator('#showroster').click()
    assert page.locator('#turn').is_visible() and 'Live Wire' in page.locator('#who').inner_text()
    page.locator('[data-hero="2"]').click()
    assert 'Heavy on Gold' in page.locator('#who').inner_text()
    page.locator('#closepanel').click()
    page.locator('#showcareer').click()
    assert 'Fault line slam' in page.locator('#next').inner_text()
    page.locator('#closepanel').click()
    page.locator('#go').click()
    page.wait_for_function("ringsideRamp.state.phase==='walkout'", timeout=60000)
    page.wait_for_function("RR.sound.playing?.name==='titan'&&RR.sound.playing.recorded", timeout=60000)
    skip(page)
    page.wait_for_function("RR.sound.playing?.name==='gold'")
    page.wait_for_function("RR.sound.commentaryHistory.includes('start')&&RR.sound.commentaryHistory.includes('start_reply')")
    assert page.evaluate("RR.sound.comment('start')") is False  # suppress repeating the same call
    page.evaluate(RAMP)
    page.wait_for_function("RR.sound.playing?.name==='main'")
    assert page.evaluate('RR.sound.cached.length') <= 3
    assert not problems, problems
    print('settings: PASS')
    context.close()



def expansion(browser, url):
    context = browser.new_context(viewport={'width': 393, 'height': 852})
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("if(!localStorage.getItem('%s')) localStorage.setItem('%s', JSON.stringify({credits:5000,power:8,careerXP:100}))" % (KEY,KEY))
    page.goto(url)
    ready(page)
    page.locator('#showexpansion').click()
    page.locator('[name=customName]').fill('Test Thunder')
    page.locator('[name=factionName]').fill('Thunder Crew')
    page.locator('[name=customGear]').select_option('1')
    page.locator('[name=customBuild]').select_option('2')
    page.locator('[name=customFin]').select_option('2')
    page.locator('[name=customSong]').select_option('1')
    page.locator('[name=arenaPick]').select_option('1')
    page.locator('[data-create]').click()
    assert page.evaluate('ringsideRamp.state.save.customName') == 'Test Thunder'
    page.locator('#closepanel').click()
    page.reload()
    ready(page)
    assert page.evaluate('ringsideRamp.state.save.factionName') == 'Thunder Crew'
    assert page.evaluate('ringsideRamp.state.save.customFin') == 2
    for kind in ('ladder','tables','lastman','handicap','tournament','tournament','tournament'):
        page.locator('#showspecial').click()
        before = page.evaluate('ringsideRamp.state.save')
        page.locator(f'[data-match="{kind}"]').click()
        skip(page)
        page.evaluate(RAMP)
        assert page.evaluate('ringsideRamp.state.type') == kind
        assert page.evaluate('ringsideRamp.state.arena') == 'Neon Coliseum'
        if kind == 'ladder':
            replay = page.evaluate('''() => {const R=ringsideRamp;RR.G.meter=100;R.finisher();for(let i=0;i<900&&RR.G.finT;i++)R.step(1/60);const before={hp:R.state.bossHP,credits:R.state.save.credits};document.querySelector('#replay').click();const playing=R.state.replaying;for(let i=0;i<900&&R.state.replaying;i++)R.step(1/60);return {playing,finished:!R.state.replaying,same:before.hp===R.state.bossHP&&before.credits===R.state.save.credits}}''')
            assert replay == {'playing':True,'finished':True,'same':True}, replay
        # Normal inputs only. Different win conditions require different positioning.
        won = page.evaluate('''() => {const G=ringsideRamp;let seen=[];for(let i=0;i<24000&&['ring','finish'].includes(G.state.phase);i++){
           const s=G.state,table=s.type==='tables',ladder=s.type==='ladder',last=s.type==='lastman';
           G.steer(s.bossDown>0&&table?2.5:s.warning>0?(s.warningX>0?-3.4:3.4):0);
           if(s.phase==='ring'){if(i%24===0&&!s.bossDown)G.strike();if(i%8===0&&(s.button.startsWith('CLIMB')||s.button==='TABLE SLAM'||s.button==='PIN!'||s.button==='HOLD!'))G.action();else if(i%50===0&&!s.bossDown&&s.warning<=0)G.action();if(!s.bossDown)G.finisher();}
           if(!seen.includes(s.button))seen.push(s.button);G.step(1/60)}return {...G.state,seen}}''')
        print('  expansion', kind, won['phase'], won['ringTime'], won['seen'], flush=True)
        assert won['phase'] == 'win', won
        assert won['save']['wins'] == before['wins'] and won['save'][kind] == before[kind]+1, won
        if kind=='tables': assert won['tableBroken']
        if kind=='handicap': assert won['handicapDone']
        if kind=='tournament': assert won['save']['tourStage'] == (before['tourStage']+1)%3
        to_menu(page)
    assert page.evaluate('ringsideRamp.state.save.history.some(x=>x.includes("ELIMINATION CUP"))')
    assert not errors, errors
    print('expansion: PASS')
    context.close()

CHECKS = {
    'expansion': expansion,
    'single': lambda b, u: journey(b, u, 'single', {'width': 393, 'height': 852}, False),
    'duo': lambda b, u: journey(b, u, 'duo', {'width': 626, 'height': 890}, False),
    'native': lambda b, u: journey(b, u, 'native-career', {'width': 626, 'height': 890}, True),
    'controls': all_controls, 'movement': movement, 'defeat': defeat, 'power': power_route, 'render': render, 'finishers': finishers, 'bossfins': bossfins, 'settings': settings, 'specials': specials, 'signatures': signatures, 'rules': rules, 'walkouts': walkouts, 'ramp': ramp, 'career': career,
}

if __name__ == '__main__':
    names = sys.argv[1:] or list(CHECKS)
    with tempfile.TemporaryDirectory() as folder, sync_playwright() as p:
        built = Path(folder) / 'index.html'
        subprocess.run([sys.executable, str(ROOT / 'build.py'), str(built)], check=True)
        options = {'args': ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']}
        if exe := os.environ.get('CHROMIUM_EXECUTABLE'):
            options['executable_path'] = exe
        browser = p.chromium.launch(**options)
        for name in names:
            CHECKS[name](browser, built.as_uri() + '?cap=1')
        browser.close()
