"""Main Event: exercise real user flows on mobile, plus the native save bridge."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import shutil
import subprocess
import threading
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
subprocess.run(['python3',str(ROOT/'build.py')],check=True)
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
shots=ROOT/'review-v2';shots.mkdir(exist_ok=True)
KEY='wrestledeck-save-v1'
try:
 with sync_playwright() as p:
  options={'headless':True}
  if exe:=os.environ.get('CHROMIUM_EXECUTABLE') or shutil.which('chromium'):options['executable_path']=exe
  browser=p.chromium.launch(**options)
  ctx=browser.new_context(viewport={'width':393,'height':852},device_scale_factor=2,is_mobile=True,has_touch=True)
  page=ctx.new_page();errors=[];requests=[]
  page.on('pageerror',lambda error:errors.append(str(error)))
  page.on('request',lambda request:requests.append(request.url))
  # Start from a real v1-shaped save: the upgrade must preserve this career.
  old={'version':1,'coins':450,'owned':{'bobby':1,'doctor':1,'tommy':1,'nacho':1},'deck':['bobby','doctor','tommy'],'wins':2,'losses':1,'draws':0,'packs':1,'history':[],'battle':None,'pending':None,'sound':True}
  ctx.add_init_script("if(!localStorage.getItem('"+KEY+"'))localStorage.setItem('"+KEY+"',"+json.dumps(json.dumps(old))+");")
  page.goto(url);page.locator('#intro-done').click()
  def saved():return page.evaluate("JSON.parse(localStorage.getItem('"+KEY+"'))")
  assert saved()['version']==2 and saved()['coins']==450 and saved()['wins']==2 and len(saved()['deck'])==4
  page.screenshot(path=str(shots/'01-home.png'),full_page=True)
  assert page.locator('.hero img').evaluate('(img)=>img.complete&&img.naturalWidth>0')
  page.locator('#nav [data-page="collection"]').click()
  assert page.locator('.grid .card').count()==11
  card_bounds=page.locator('.grid .card').first.bounding_box();art_bounds=page.locator('.grid .card img').first.bounding_box()
  assert abs(card_bounds['y']-art_bounds['y'])<5, 'Portrait must fill the card from its top edge'
  page.screenshot(path=str(shots/'02-collection.png'),full_page=True)
  page.locator('.grid [data-card="bobby"]').click()
  page.locator('[data-train="bobby"]').click()
  assert saved()['coins']==390 and saved()['cards']['bobby']['xp']==20
  page.locator('[data-close]').click()
  page.locator('#nav [data-page="packs"]').click();page.screenshot(path=str(shots/'03-store.png'),full_page=True)
  page.locator('#buy-pack').click();assert saved()['coins']==240
  pending=saved()['pending'];page.reload();assert page.locator('#rip-pack').is_visible() and saved()['pending']==pending
  page.locator('#rip-pack').click();page.screenshot(path=str(shots/'04-reveal.png'),full_page=True)
  page.locator('#claim-pack').click()
  page.locator('#nav [data-page="play"]').click();page.locator('[data-start="quick"]').click()
  page.screenshot(path=str(shots/'05-match-selection.png'),full_page=True)
  assert page.locator('.arena-stage .card-back').count()==1
  assert not page.locator('[data-stat]').count() # The event sets stats; the player selects cards.
  for i in range(4):
   battle=saved()['battle'];event=battle['events'][i]
   ids=battle['player'][:2 if event['tag'] else 1]
   for wrestler in ids:page.locator(f'.match-deck [data-card="{wrestler}"]').click()
   if page.locator('#special').is_enabled():page.locator('#special').click()
   lock_bounds=page.locator('#lock-in').bounding_box();nav_bounds=page.locator('#nav').bounding_box()
   assert lock_bounds['y']+lock_bounds['height']<=nav_bounds['y'], 'Lock-in control must fit above navigation at 393px'
   page.locator('#lock-in').click()
   assert saved()['battle']['awaiting'] is True
   assert len(saved()['battle']['rounds'])==i+1
   if i==0:
    page.wait_for_timeout(1700)
    page.screenshot(path=str(shots/'06-animated-bout.png'),full_page=True)
    # A restart must go straight to the already-resolved result and never play twice.
    page.reload();page.locator('#nav [data-page="play"]').click()
    assert page.locator('#continue-bout').is_visible()
   else:
    page.locator('#skip-bout').click()
   page.locator('#continue-bout').click()
  assert page.locator('#collect-rewards').is_visible()
  page.screenshot(path=str(shots/'07-match-rewards.png'),full_page=True)
  before=saved();page.locator('#collect-rewards').click();after=saved()
  assert after['battle'] is None and after['wins']+after['losses']+after['draws']==4
  assert after['coins']-before['coins'] in [50,70,120] and after['picks']>before['picks']
  assert page.locator('.draft-grid .card-back').count()==12
  page.locator('[data-draft="0"]').click();drafted=saved()['board']['cards'][0]
  assert saved()['picks']==after['picks']-1
  page.locator('[data-close]').click();page.screenshot(path=str(shots/'08-draft-board.png'),full_page=True)
  page.reload();page.locator('#nav [data-page="draft"]').click()
  assert not page.locator('[data-draft="0"]').count() and saved()['board']['cards'][0]==drafted
  page.locator('#nav [data-page="play"]').click();page.locator('[data-tour-page]').click()
  assert page.locator('.tour-stop').count()==8 and page.locator('.tour-stop:not([disabled])').count()==1
  page.screenshot(path=str(shots/'09-road-to-gold.png'),full_page=True)
  page.locator('#settings').click();page.locator('#sound').click();page.locator('[data-close]').click();page.reload()
  assert saved()['sound'] is False and saved()['picks']==after['picks']-1
  for width in [320,375,393,430]:
   page.set_viewport_size({'width':width,'height':852})
   for section in ['home','collection','packs','draft','play']:
    page.locator(f'#nav [data-page="{section}"]').click()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,section)
    assert page.locator('img').evaluate_all('(imgs)=>imgs.every(img=>img.complete&&img.naturalWidth>0)')
  page.emulate_media(reduced_motion='reduce')
  page.locator('[data-start="quick"]').click()
  battle=saved()['battle'];event=battle['events'][0]
  for wrestler in battle['player'][:2 if event['tag'] else 1]:page.locator(f'.match-deck [data-card="{wrestler}"]').click()
  page.locator('#lock-in').click();assert page.locator('#continue-bout').is_visible()
  assert not errors,errors
  assert all(request.startswith(f'http://127.0.0.1:{server.server_port}/') or request.startswith('data:') for request in requests)
  ctx.close()
  # Actual native bridge API: file:// and no localStorage access.
  native=browser.new_context(viewport={'width':393,'height':852})
  native.add_init_script("""window.__saves={};Object.defineProperty(window,'WrestleDeckNative',{value:{getItem(k){return __saves[k]||null},setItem(k,v){__saves[k]=v},haptic(){},activateAudio(){}}});Object.defineProperty(window,'localStorage',{get(){throw Error('No file-origin storage')}});""")
  np=native.new_page();np.on('pageerror',lambda error:errors.append(str(error)));np.goto((ROOT/'index.html').as_uri());np.locator('#intro-done').click()
  np.locator('#nav [data-page="packs"]').click();np.locator('#buy-pack').click();np.locator('#rip-pack').click();np.locator('#claim-pack').click()
  assert np.evaluate("JSON.parse(__saves['"+KEY+"']).coins")==300
  assert np.evaluate("Boolean(__saves['"+KEY+"-backup'])")
  assert not errors,errors
  recovery=browser.new_context(viewport={'width':393,'height':852})
  recovery.add_init_script("localStorage.setItem('wrestledeck-save-v1','{bad');localStorage.setItem('wrestledeck-save-v1-backup',"+json.dumps(json.dumps(old))+");")
  rp=recovery.new_page();rp.goto(url);assert rp.locator('#save-error').is_visible()
  assert rp.evaluate("JSON.parse(localStorage.getItem('wrestledeck-save-v1')).coins")==450
  assert rp.evaluate("JSON.parse(localStorage.getItem('wrestledeck-save-v1-backup')).coins")==450
  browser.close();print('PASS: v1 migration, art loading, training, pack/reload, four bouts with solo/tag selection, saved results, one-time rewards, draft/reload, tour, sound, reduced motion, 320–430px layouts, native persistence, zero external requests')
finally:server.shutdown()
