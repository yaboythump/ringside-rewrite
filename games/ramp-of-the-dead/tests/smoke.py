"""Offline playable Ringside Ramp regression checks: compact, Duo, career and native save."""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
KEY = 'ringside-ramp-v1'
BRIDGE = """window.calls=[];window.RampNative={getItem:k=>k==='ringside-ramp-v1'?JSON.stringify({wins:9,credits:230,leader:0,power:0,recruits:0}):null,
setItem:(k,v)=>calls.push(['save',k,v]),activateAudio:()=>calls.push(['audio']),haptic:()=>calls.push(['haptic'])}"""
# Navigate to alternate recruit gates; no test-only health, progress or win injection.
RAMP = """() => {const G=ringsideRamp;let wasEntrance=false;for(let i=0;i<1800&&['ramp','entrance'].includes(G.state.phase);i++){
 const s=G.state;if(s.phase==='entrance')wasEntrance=true;
 if(s.bossHP!==s.bossMax||s.ringTime!==0)throw Error('boss activated before ring');
 if(s.phase==='ramp'){const gate=s.gates.find(g=>!g.done);if(gate)G.steer(gate.index%2===0?-2:2)}
 G.step(1/60)}return {state:G.state,wasEntrance}}"""
BOSS = """() => {const G=ringsideRamp;for(let i=0;i<2400&&G.state.phase==='ring';i++){
 const s=G.state;G.steer(s.warning>0?(s.warningX>0?-3.4:3.4):0);G.strike();G.finisher();G.step(1/60)}return G.state}"""

with tempfile.TemporaryDirectory() as folder, sync_playwright() as p:
    built = Path(folder) / 'index.html'
    subprocess.run([sys.executable, str(ROOT / 'build.py'), str(built)], check=True)
    options = {'args': ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']}
    if exe := os.environ.get('CHROMIUM_EXECUTABLE'):
        options['executable_path'] = exe
    browser = p.chromium.launch(**options)
    for label, viewport, bridged in (
        ('single', {'width':393,'height':852},False),
        ('duo', {'width':810,'height':780},False),
        ('native-career',{'width':810,'height':780},True),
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
        assert page.locator('#career>div').count()==11
        assert page.locator('#career .titlematch').inner_text()=='🔒 CHAMPIONSHIP'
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
        assert result['save']['wins']==(10 if bridged else 1)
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
    browser.close()
