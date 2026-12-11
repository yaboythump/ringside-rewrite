"""Offline mobile integration tests. Uses system Chromium when available."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import shutil
import subprocess
import threading

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
subprocess.run(['python3', str(ROOT / 'build.py')], check=True)


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/index.html'
screens = ROOT / 'review'
screens.mkdir(exist_ok=True)
try:
    with sync_playwright() as p:
        options = {'headless': True}
        if executable := os.environ.get('CHROMIUM_EXECUTABLE') or shutil.which('chromium'):
            options['executable_path'] = executable
        browser = p.chromium.launch(**options)
        context = browser.new_context(viewport={'width': 393, 'height': 852}, device_scale_factor=2, is_mobile=True, has_touch=True)
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        requests = []
        page.on('request', lambda request: requests.append(request.url))
        page.goto(url)
        page.screenshot(path=str(screens / '01-headquarters.png'), full_page=True)
        assert page.locator('#coins').inner_text() == '450'
        page.locator('#nav [data-page="collection"]').click()
        assert page.locator('.grid .card').count() == 11
        page.locator('.grid [data-card="nacho"]').click()
        page.locator('[data-equip="nacho"]').click()
        page.locator('[data-replace="0"]').click()
        assert page.evaluate("JSON.parse(localStorage.getItem('wrestledeck-save-v1')).deck[0]") == 'nacho'
        page.locator('#nav [data-page="packs"]').click()
        page.screenshot(path=str(screens / '02-packs.png'), full_page=True)
        page.locator('#open-pack').click()
        page.screenshot(path=str(screens / '03-pack-reveal.png'), full_page=True)
        assert page.locator('#coins').inner_text() == '300'
        pending = page.evaluate("JSON.parse(localStorage.getItem('wrestledeck-save-v1')).pending")
        page.reload()
        assert page.locator('#claim').is_visible()
        assert page.locator(f'.modal [aria-hidden="true"]').count() > 0
        assert page.evaluate("JSON.parse(localStorage.getItem('wrestledeck-save-v1')).pending") == pending
        page.locator('#claim').click()
        page.locator('#nav [data-page="arena"]').click()
        page.locator('#start-battle').click()
        page.screenshot(path=str(screens / '04-arena.png'), full_page=True)
        for i in range(3):
            page.locator('#special').click()
            page.locator('#fight').click()
            assert page.locator('#next-round').is_visible()
            page.locator('#next-round').click()
            if i == 0:
                # A fresh app process must resume the match at the next duel.
                page.reload()
                page.locator('#nav [data-page="arena"]').click()
                assert 'ROUND 2 OF 3' in page.locator('#main').inner_text()
        page.screenshot(path=str(screens / '05-final-bell.png'), full_page=True)
        assert page.locator('#finish-battle').is_visible()
        page.locator('#finish-battle').click()
        saved = page.evaluate("JSON.parse(localStorage.getItem('wrestledeck-save-v1'))")
        assert saved['battle'] is None
        assert saved['wins'] + saved['draws'] + saved['losses'] == 1
        assert saved['coins'] in [335, 360, 400]
        before = saved['coins']
        page.reload()
        assert int(page.locator('#coins').inner_text()) == before
        assert not page.locator('#finish-battle').count()
        page.locator('#settings').click()
        page.locator('#sound').click()
        page.locator('[data-close]').click()
        page.reload()
        assert page.evaluate("JSON.parse(localStorage.getItem('wrestledeck-save-v1')).sound") is False
        for width in [320, 375, 393, 430]:
            page.set_viewport_size({'width': width, 'height': 852})
            for section in ['home', 'collection', 'packs', 'arena']:
                page.locator(f'#nav [data-page="{section}"]').click()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, section)
        page.emulate_media(reduced_motion='reduce')
        page.locator('#nav [data-page="packs"]').click()
        for _ in range(2):
            page.locator('#open-pack').click()
            page.locator('#claim').click()
        assert page.locator('#open-pack').is_disabled()
        assert not errors, errors
        assert all(request.startswith(f'http://127.0.0.1:{server.server_port}/') for request in requests)
        context.close()

        # Match native app behavior: a synchronous bootstrap and native save bridge,
        # with WebKit localStorage unavailable and an offline file:// document.
        native_context = browser.new_context(viewport={'width': 393, 'height': 852})
        native_context.add_init_script("""
          window.__saves = {};
          Object.defineProperty(window, 'WrestleDeckNative', {value: {
            getItem(key) { return window.__saves[key] || null; },
            setItem(key, value) { window.__saves[key] = value; },
            haptic() {}, activateAudio() {}
          }});
          Object.defineProperty(window, 'localStorage', {get() {throw Error('No file-origin storage');}});
        """)
        native_page = native_context.new_page()
        native_page.on('pageerror', lambda error: errors.append(str(error)))
        native_page.goto((ROOT / 'index.html').as_uri())
        native_page.locator('#nav [data-page="packs"]').click()
        native_page.locator('#open-pack').click()
        assert native_page.evaluate("JSON.parse(window.__saves['wrestledeck-save-v1']).coins") == 300
        native_page.locator('#claim').click()
        assert not errors, errors
        browser.close()
        print('PASS: pack purchase/recovery, collection, lineup edits, full match, resumable saves, rewards, audio setting, 320–430px layouts, offline/native bridge')
finally:
    server.shutdown()
