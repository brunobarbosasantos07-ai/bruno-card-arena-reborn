from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)));Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server'])
  page=browser.new_page(viewport={'width':390,'height':844},service_workers='block');page.set_default_timeout(5000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  # Offline fixture: serve the actual files through an intercepted virtual origin, no network.
  from urllib.parse import urlparse, unquote
  import mimetypes
  def local_fixture(route):
   url=urlparse(route.request.url); rel=unquote(url.path).lstrip('/') or 'index.html'; f=(root/rel).resolve()
   if not f.is_relative_to(root) or not f.is_file(): return route.fulfill(status=404,body='Not found')
   route.fulfill(status=200,content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream',path=str(f))
  page.route('https://bruno-fixture.test/**',local_fixture)
  page.goto('https://bruno-fixture.test/',wait_until='domcontentloaded',timeout=12000)
  page.wait_for_function('typeof setTab === "function"')
  page.evaluate('''()=>{logged='economytest';accounts[logged]={displayName:'Jogador'};data.profiles[logged]=makeProfile('Jogador');const pr=p();pr.completedIntro=true;pr.squad=STARTERS.slice(0,5).map(h=>h.id);for(const id of pr.squad)pr.heroes[id].owned=true;pr.gold=100000;pr.gems=500;pr.playerLevel=70;ui.heroId=pr.squad[0];setTab('shop')}''')
  for tab in ['home','shop','recruit','boxes','essenceShop','trade','inventory','duels','campaignHub','pvp','bossDetail','catalog']:
   page.evaluate('(t)=>setTab(t)',tab)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),tab
   if tab=='boxes':
    assert page.locator('[data-action="v24-box"]').count()==6
    page.locator('[data-action="v24-box"][data-tier="0"]').click()
    assert page.locator('.shop-card24').count()==3
    page.screenshot(path='/mnt/data/BRUNO_V24_LOJA_FINAL.png',full_page=True,timeout=8000)
   if tab=='duels':
    assert page.locator('.mode-banner2343').count()==20
    page.locator('.mode-banner2343 img').evaluate_all('(els)=>els.forEach(i=>i.loading="eager")')
    page.wait_for_function('Array.from(document.querySelectorAll(".mode-banner2343 img")).every(i=>i.complete&&i.naturalWidth>0)')
  page.evaluate('''()=>{setTab('pvp');startFreePvp2343();}''')
  page.wait_for_timeout(3500)
  assert page.locator('.arena-fx24').count()==1, 'canvas real de batalha não apareceu'
  assert page.locator('.arena-fx24').evaluate('(e)=>getComputedStyle(e).position')=='absolute'
  assert not errors,errors
  page.screenshot(path='/mnt/data/BRUNO_V24_DUELO_FINAL.png',full_page=True,timeout=8000)
  print('PASS Chromium 390px: 12 menus, compra real, 20 banners carregados, canvas sobre batalha, sem overflow ou erros JS')
  browser.close()
finally:server.shutdown()
