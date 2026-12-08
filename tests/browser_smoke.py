"""Optional browser QA: python tests/browser_smoke.py [URL] [Chromium path]. Requires Playwright and local WebGL."""
import sys
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8000'
kwargs={'executable_path':sys.argv[2]} if len(sys.argv)>2 else {}
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True,args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'],**kwargs)
    page=browser.new_page(viewport={'width':1280,'height':800});errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.goto(url,wait_until='load');page.wait_for_timeout(700)
    state=lambda:page.evaluate('JSON.parse(localStorage.getItem("fisheye-v6-config"))')
    page.locator('#weapon-mode').click();page.locator('[data-weapon-choice="trident"]').click();page.locator('[data-codex-tab="Gem Socket"]').click();page.locator('[data-gem-choice="frost"]').click();page.locator('#equip-enter').click();page.wait_for_timeout(400)
    page.keyboard.press('i');page.locator('[data-slot-target="1"]').click();page.locator('[data-inventory-gear="katana"]').click();page.locator('[data-slot-target="2"]').click();page.locator('[data-inventory-gear="mace"]').click();page.locator('[data-close]').click()
    page.keyboard.press('3');assert page.locator('.quick-overlay.peek').is_visible();assert state()['active']==2
    page.keyboard.press('2');assert state()['active']==1
    page.keyboard.press('1');assert state()['active']==0;page.wait_for_timeout(1400);assert not page.locator('.quick-overlay').is_visible()
    page.keyboard.down('q');assert page.locator('.quick-overlay:not(.peek)').is_visible();page.keyboard.press('3');page.keyboard.up('q');assert not page.locator('.quick-overlay').is_visible();assert state()['active']==2
    page.mouse.move(640,400);page.mouse.wheel(0,150);page.wait_for_timeout(250);assert state()['active']==0
    before=state()['weapons']['trident']['condition'];page.keyboard.press('f');page.wait_for_timeout(1300);assert state()['weapons']['trident']['condition']==before
    page.mouse.down(button='right');page.keyboard.press('f');page.wait_for_timeout(1400);page.mouse.up(button='right');assert state()['weapons']['trident']['condition']==before-1
    page.keyboard.press('4');assert state()['active'] is None;page.wait_for_timeout(1400)
    page.keyboard.press('Backquote');page.locator('[data-page="animations"]').click();page.locator('[data-animation="action katana"]').click();page.locator('#studio-play').click();page.locator('#studio-timeline').fill('500');assert '/' in page.locator('#studio-time').inner_text();page.locator('[data-close]').click()
    page.locator('#return-menu').click();page.locator('#playground-mode').click();page.locator('[data-bench-slot="2"]').click();page.locator('[data-bench-draw]').click();assert state()['active']==2;page.locator('[data-bench-back]').click();page.screenshot(path='playground-smoke.png');page.locator('[data-bench-holster]').click();assert state()['active'] is None;page.locator('[data-close]').click()
    page.reload();assert state()['slots']==['trident','katana','mace'];assert not errors,errors
    print('Browser smoke checks passed');browser.close()
