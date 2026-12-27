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

ROOT = Path(__file__).resolve().parents[1]
KEY = 'ringside-ramp-v1'
BRIDGE = """window.calls=[];window.RampNative={getItem:k=>k==='ringside-ramp-v1'?JSON.stringify({wins:8,credits:230,leader:0,power:0,recruits:0}):null,
setItem:(k,v)=>calls.push(['save',k,v]),activateAudio:()=>calls.push(['audio']),haptic:()=>calls.push(['haptic'])}"""
# Navigate to alternate recruit gates; no test-only health, progress or win injection.
RAMP = """() => {const G=ringsideRamp;let wasEntrance=false;for(let i=0;i<1800&&['ramp','entrance'].includes(G.state.phase);i++){
 const s=G.state;if(s.phase==='entrance')wasEntrance=true;
 if(s.bossHP!==s.bossMax||s.ringTime!==0)throw Error('boss activated before ring');
 if(s.phase==='ramp'){const gate=s.gates.find(g=>!g.done);if(gate)G.steer(gate.index%2===0?-2:2)}
 G.step(1/60)}return {state:G.state,wasEntrance}}"""
BOSS = """() => {const G=ringsideRamp;let slams=0,last=0;for(let i=0;i<9000&&['ring','finish'].includes(G.state.phase);i++){
 const s=G.state;G.steer(s.warning>0?(s.warningX>0?-3.4:3.4):0);if(s.warning>last)slams++;last=s.warning;if(s.phase==='ring'&&i%24===0)G.strike();G.finisher();G.step(1/60)}return {...G.state,slams}}"""

# Stand still, never attack or dodge: the boss must be able to win.
IDLE = """() => {const G=ringsideRamp;for(let i=0;i<9000&&['ring','finish'].includes(G.state.phase);i++){G.steer(G.state.warning>0?G.state.warningX:0);G.step(1/60)}return G.state}"""


# Enemies must visibly move: rivals close in faster than the ramp scrolls, bosses pace, stalk and charge.
MOVES = """() => {const G=ringsideRamp,steps=n=>{for(let i=0;i<n;i++)G.step(1/60)},paced=[],stalk=[];
 const a=G.state;for(let i=0;i<60;i++){G.step(1/60);paced.push(G.state.bossX)}const b=G.state;
 for(let i=0;i<1800&&['ramp','entrance'].includes(G.state.phase);i++){const g=G.state.gates.find(g=>!g.done);if(g)G.steer(g.index%2===0?-2:2);G.step(1/60)}
 let charge=-9;for(let i=0;i<300&&G.state.phase==='ring';i++){G.steer(G.state.warning>0?3.4:0);G.step(1/60);stalk.push(G.state.bossX);charge=Math.max(charge,G.state.bossZ)}
 const span=v=>Math.max(...v)-Math.min(...v);return {rival:b.rivals[2].z-a.rivals[2].z,pace:span(paced),stalk:span(stalk),charge}}"""


def movement(browser, url):
    context = browser.new_context(viewport={'width': 626, 'height': 890})
    page = context.new_page()
    page.goto(url)
    page.wait_for_function('window.ringsideRamp')
    page.locator('#go').click()
    moved = page.evaluate(MOVES)
    assert moved['rival'] > 3 and moved['pace'] > 1 and moved['stalk'] > 1.5 and moved['charge'] > .3, moved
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
    page.wait_for_function('window.ringsideRamp')
    bosses = []
    for match in range(1, 11):
        title = match == 10
        assert page.locator('#go').inner_text() == ('CHAMPIONSHIP' if title else 'PLAY')
        page.locator('#go').click()
        assert page.locator('#match').inner_text() == ('CHAMPIONSHIP' if title else f'MATCH {match} / 10')
        if match == 2:
            page.evaluate(RAMP)
            lost = page.evaluate("() => {const G=ringsideRamp;const s=G.state;G.pause(true);return s}")
            assert lost['phase'] == 'ring'
            page.locator('#quit').click()
            assert page.evaluate('ringsideRamp.state.save.wins') == 1, 'leaving a match must not advance the career'
            page.locator('#go').click()
        enter = page.evaluate(RAMP)
        assert enter['wasEntrance'] and enter['state']['phase'] == 'ring', enter
        result = page.evaluate(BOSS)
        assert result['phase'] == 'win', result
        assert result['slams'] >= 2, ('boss fell before fighting back', result)
        assert result['save']['wins'] == match and result['save']['champion'] == title, result
        bosses.append(result['boss'])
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
    page.wait_for_function('window.ringsideRamp')
    assert page.evaluate('ringsideRamp.state.save.champion')
    assert not errors, errors
    print('career: PASS (10 matches, championship in match 10)')
    context.close()


def defeat(browser, url):
    context = browser.new_context(viewport={'width': 393, 'height': 852})
    page = context.new_page()
    page.add_init_script(f"if(!localStorage.getItem('{KEY}'))localStorage.setItem('{KEY}','{{\"wins\":9}}')")
    page.goto(url)
    page.wait_for_function('window.ringsideRamp')
    page.locator('#go').click()
    page.evaluate(RAMP)
    result = page.evaluate(IDLE)
    assert result['phase'] == 'lose' and result['save']['wins'] == 9 and not result['save']['champion'], result
    assert page.locator('#matchtitle').inner_text() == 'MATCH LOST'
    assert page.locator('#go').inner_text() == 'CHAMPIONSHIP'
    print('defeat: PASS (championship can be lost and replayed)')
    context.close()


def controls(browser, url, viewport, duo):
    """Real pointer input: dragging must move the faction the way the finger moves."""
    context = browser.new_context(viewport=viewport)
    page = context.new_page()
    page.goto(url)
    page.wait_for_function('window.ringsideRamp')
    assert page.evaluate('ringsideRamp.state.duo') == duo, viewport
    w, h = viewport['width'], viewport['height']
    page.locator('#go').click()
    drag(page, w * .4, h * .4, 130)
    page.wait_for_function(f"{'-1' if duo else '1'}*ringsideRamp.state.px > 1")
    page.evaluate(RAMP)
    drag(page, w * .4, h * .75, 130)
    page.wait_for_function('ringsideRamp.state.ringX > 1')
    drag(page, w * .7, h * .75, -130)
    page.wait_for_function('ringsideRamp.state.ringX < 1')
    before = page.evaluate('ringsideRamp.state.bossHP')
    page.locator('#strike').click()
    assert page.evaluate('ringsideRamp.state.bossHP') < before
    for selector in ('#strike', '#fin', '#pause'):
        box = page.locator(selector).bounding_box()
        assert box['x'] >= 0 and box['y'] >= 0 and box['x'] + box['width'] <= w and box['y'] + box['height'] <= h, box
    context.close()


with tempfile.TemporaryDirectory() as folder, sync_playwright() as p:
    built = Path(folder) / 'index.html'
    subprocess.run([sys.executable, str(ROOT / 'build.py'), str(built)], check=True)
    options = {'args': ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']}
    if exe := os.environ.get('CHROMIUM_EXECUTABLE'):
        options['executable_path'] = exe
    browser = p.chromium.launch(**options)
    for label, viewport, bridged in (
        ('single', {'width':393,'height':852},False),
        ('duo', {'width':626,'height':890},False),
        ('native-career',{'width':626,'height':890},True),
    ):
        context=browser.new_context(viewport=viewport,has_touch=True,is_mobile=True)
        page=context.new_page()
        errors,requests=[],[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda r:requests.append(r.url))
        if bridged: page.add_init_script(BRIDGE)
        page.goto(built.as_uri())
        page.wait_for_function("window.ringsideRamp && document.fonts.check('20px Lilita One')")
        assert page.locator('#go').is_visible()
        assert page.evaluate('ringsideRamp.state.duo') == (label!='single')
        page.locator('#showroster').click()
        page.locator('[data-hero="1"]').click()
        assert page.evaluate('ringsideRamp.state.save.leader')==1
        page.locator('[data-hero="0"]').click()
        page.locator('#closepanel').click()
        page.locator('#showcareer').click()
        assert page.locator('#career>div').count()==10
        assert page.locator('#career .titlematch').inner_text()==('🔒 10 • CHAMPIONSHIP')
        page.locator('#closepanel').click()
        page.locator('#go').click()
        assert page.evaluate('ringsideRamp.state.phase')=='ramp'
        assert page.locator('#strike').is_hidden()
        assert page.locator('#ringhud').is_visible() == (label!='single')
        page.locator('#pause').click()
        before=page.evaluate('ringsideRamp.state.progress')
        page.wait_for_timeout(200)
        assert page.evaluate('ringsideRamp.state.progress')==before
        page.locator('#resume').click()
        enter=page.evaluate(RAMP)
        assert enter['wasEntrance'] and enter['state']['phase']=='ring',enter
        assert enter['state']['gateChoices']==6
        assert enter['state']['bossHP']==enter['state']['bossMax']
        assert page.locator('#strike').is_visible()
        result=page.evaluate(BOSS)
        assert result['phase']=='win',result
        assert result['save']['wins']==(9 if bridged else 1)
        assert not result['save']['champion']
        if bridged:
            assert page.locator('#go').inner_text()=='CHAMPIONSHIP'
            page.locator('#go').click()
            enter=page.evaluate(RAMP)
            assert enter['state']['phase']=='ring' and enter['state']['bossHP']==enter['state']['bossMax']
            result=page.evaluate(BOSS)
            assert result['phase']=='win' and result['save']['champion'] and result['save']['wins']==10,result
            calls=page.evaluate('calls')
            assert {'save','audio','haptic'} <= {c[0] for c in calls}
            last=[c for c in calls if c[0]=='save'][-1]
            assert last[1]==KEY and json.loads(last[2])['champion']
        else:
            persisted=json.loads(page.evaluate(f"localStorage.getItem('{KEY}')"))
            assert persisted['wins']==1 and persisted['credits']>0
            page.reload()
            page.wait_for_function('window.ringsideRamp')
            assert page.evaluate('ringsideRamp.state.save.wins')==1
            # Resizing changes the view without changing the current match record.
            page.set_viewport_size({'width':393,'height':852})
            page.wait_for_function('!ringsideRamp.state.duo')
        assert not errors, errors
        assert all(u.startswith(('file:','data:','blob:')) for u in requests),requests
        print(f'{label}: PASS ({result["save"]["wins"]} wins, champion={result["save"]["champion"]})')
        context.close()
    for viewport, duo in (({'width':393,'height':852},False),({'width':466,'height':678},False),({'width':852,'height':393},False),
                          ({'width':626,'height':890},True),({'width':890,'height':626},True)):
        controls(browser, built.as_uri(), viewport, duo)
    print('controls: PASS (five screen shapes)')
    movement(browser, built.as_uri())
    defeat(browser, built.as_uri())
    career(browser, built.as_uri())
    browser.close()
