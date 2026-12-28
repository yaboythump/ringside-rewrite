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
BRIDGE = """window.calls=[];window.RampNative={getItem:k=>k==='ringside-ramp-v1'?JSON.stringify({wins:8,credits:230,leader:0,power:0,recruits:0}):null,
setItem:(k,v)=>calls.push(['save',k,v]),activateAudio:()=>calls.push(['audio']),haptic:()=>calls.push(['haptic'])}"""
# Navigate to alternate recruit gates; no test-only health, progress or win injection.
RAMP = """() => {const G=ringsideRamp;let wasEntrance=false;for(let i=0;i<1800&&['ramp','entrance'].includes(G.state.phase);i++){
 const s=G.state;if(s.phase==='entrance')wasEntrance=true;
 if(s.bossHP!==s.bossMax||s.ringTime!==0)throw Error('boss activated before ring');
 if(s.phase==='ramp'){const gate=s.gates.find(g=>!g.done);if(gate)G.steer(gate.index%2===0?-2:2)}
 G.step(1/60)}return {state:G.state,wasEntrance}}"""
# An ordinary player: strikes steadily, dodges, uses the third button when it offers a pin or a throw-out, tags when hurt.
BOSS = """() => {const G=ringsideRamp;let slams=0,last=0,pins=0,held=false;for(let i=0;i<14000&&['ring','finish'].includes(G.state.phase);i++){
 const s=G.state;G.steer(s.warning>0?(s.warningX>0?-3.4:3.4):s.royal?Math.sin(i/90)*2.2:0);if(s.warning>last)slams++;last=s.warning;if(s.phase==='ring'){if(i%24===0)G.strike();
 if(s.button==='PIN!'||s.button==='THROW OUT'){if(i%12===0)G.action()}else if(s.button==='HOLD!'){if(!held)pins++;if(i%10===0)G.action()}else if(i%50===0&&s.warning<=0)G.action();held=!!s.pin;
 if(s.type==='tag'&&s.factionHP<s.ringMaxHP*.4&&s.benchHP>s.factionHP)G.tag()}G.finisher();G.step(1/60)}return {...G.state,slams,pins}}"""

# Stand still, never attack or dodge: the boss must be able to win.
IDLE = """() => {const G=ringsideRamp;for(let i=0;i<9000&&['ring','finish'].includes(G.state.phase);i++){G.steer(G.state.warning>0?G.state.warningX:0);G.step(1/60)}return G.state}"""


# Enemies must visibly move: rivals close in faster than the ramp scrolls, bosses pace, stalk and charge.
MOVES = """() => {const G=ringsideRamp,steps=n=>{for(let i=0;i<n;i++)G.step(1/60)},paced=[],stalk=[];
 const a=G.state;for(let i=0;i<60;i++){G.step(1/60);paced.push(G.state.bossX)}const b=G.state;
 for(let i=0;i<1800&&['ramp','entrance'].includes(G.state.phase);i++){const g=G.state.gates.find(g=>!g.done);if(g)G.steer(g.index%2===0?-2:2);G.step(1/60)}
 let charge=-9;for(let i=0;i<300&&G.state.phase==='ring';i++){G.steer(G.state.warning>0?3.4:0);G.step(1/60);stalk.push(G.state.bossX);charge=Math.max(charge,G.state.bossZ)}
 const span=v=>Math.max(...v)-Math.min(...v);return {rival:b.rivals[2].z-a.rivals[2].z,pace:span(paced),stalk:span(stalk),charge}}"""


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
    state = page.evaluate(RAMP.replace('gate.index%2===0?-2:2', 'gate.index%2===0?2:-2'))['state']
    assert state['phase'] == 'ring' and state['mult'] == 4 and state['count'] >= 1, state
    print(f"power route: PASS (faction {state['count']}, power {state['mult']}x)")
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
    assert enter['state']['gateChoices'] == 6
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
                const e=R.state;return {kind:s.warnKind,lost:hp-e.factionHP,down:e.bossDown>0,ok,gain:e.meter-meter}}""" % json.dumps(attack), plan)
            context.close()
        got = {plan: seen[attack, plan] for plan in ('stand', 'dodge', 'counter', 'early')}
        assert all(g['kind'] == attack for g in got.values()), got
        assert got['stand']['lost'] > 10 and got['early']['ok'] is False and got['early']['lost'] > 10, got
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
    out = page.evaluate("""()=>{const R=ringsideRamp,G=RR.G,run=(n,f)=>{for(let i=0;i<n&&!f?.();i++)R.step(1/60)};G.nextSlam=G.nextJab=1e9;run(30);const o={};
        o.standing=R.state.button;G.bossHP=G.bossMax*.9;G.bossDown=1;o.fresh=R.state.button;run(200,()=>G.bossDown<=0);run(120);
        G.bossHP=G.bossMax*.30;G.bossDown=1;o.weak=R.state.button;o.pin=R.action();run(400,()=>!R.state.pin);o.kicked=R.state.phase;o.again=R.action();
        run(600,()=>G.wind>0);o.rally=R.state.winded;const low=R.state.bossHP;run(150);o.healed=R.state.bossHP>low+G.bossMax*.15;
        run(200);G.bossHP=0;G.bossDown=1;R.action();run(60);o.count=R.state.pin&&R.state.pin.hold;run(200,()=>R.state.phase!=='ring');o.end=R.state.phase;o.wins=R.state.save.wins;return o}""")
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


CHECKS = {
    'single': lambda b, u: journey(b, u, 'single', {'width': 393, 'height': 852}, False),
    'duo': lambda b, u: journey(b, u, 'duo', {'width': 626, 'height': 890}, False),
    'native': lambda b, u: journey(b, u, 'native-career', {'width': 626, 'height': 890}, True),
    'controls': all_controls, 'movement': movement, 'defeat': defeat, 'power': power_route, 'render': render, 'finishers': finishers, 'specials': specials, 'signatures': signatures, 'rules': rules, 'walkouts': walkouts, 'career': career,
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
