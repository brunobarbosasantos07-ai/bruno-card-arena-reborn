from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)));Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':390,'height':844},service_workers='block'); page.set_default_timeout(5000); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded',timeout=12000)
  page.wait_for_function('typeof setTab === "function"')
  page.evaluate('''()=>{logged='economytest';accounts[logged]={displayName:'Jogador'};data.profiles[logged]=makeProfile('Jogador');const pr=p();pr.completedIntro=true;pr.squad=STARTERS.slice(0,5).map(h=>h.id);for(const id of pr.squad)pr.heroes[id].owned=true;pr.gold=100000;ui.heroId=pr.squad[0];setTab('shop')}''')
  page.wait_for_function('Array.from(document.querySelectorAll(".mode-banner2343 img")).every(i=>i.complete&&i.naturalWidth>0)')
  page.screenshot(path='/mnt/data/BRUNO_V24_PREVIA_LOJA.png',full_page=True,timeout=7000)
  assert page.locator('.mode-banner2343').count()==4
  for tab in ['recruit','boxes','essenceShop','trade','inventory','duels']:
   page.evaluate('(t)=>setTab(t)',tab)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),tab
   if tab=='recruit':assert page.locator('.shop-card24').count()==5
   if tab=='duels':
    assert page.locator('.mode-banner2343').count()==19
    page.locator('.mode-banner2343 img').evaluate_all('(els)=>els.forEach(i=>i.loading="eager")')
    page.wait_for_function('Array.from(document.querySelectorAll(".mode-banner2343 img")).every(i=>i.complete&&i.naturalWidth>0)')
    page.screenshot(path='/mnt/data/BRUNO_V24_PREVIA_DUELOS.png',full_page=True,timeout=10000)
  assert not errors,errors
  print('PASS Chromium 390px: menus da economia, 19 banners, imagens carregadas, sem overflow ou erros JS')
  browser.close()
finally:server.shutdown()
