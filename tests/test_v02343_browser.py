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
  for w in [1440,390]:
   page=browser.new_page(viewport={'width':w,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   from urllib.parse import urlparse,unquote
   def serve(route):
    path=root/unquote(urlparse(route.request.url).path.lstrip('/'))
    if path.is_file():route.fulfill(path=str(path))
    else:route.abort()
   page.route('https://bruno.test/**',serve)
   poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
   scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
   page.set_content('<html><head><base href="https://bruno.test/"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
   page.wait_for_function('typeof setTab === "function"')
   page.evaluate('''()=>{logged='hubtest';accounts[logged]={displayName:'Jogador'};data.profiles[logged]=makeProfile('Jogador');const pr=p();pr.completedIntro=true;pr.squad=STARTERS.slice(0,5).map(h=>h.id);for(const id of pr.squad)pr.heroes[id].owned=true;ui.heroId=pr.squad[0];setTab('home')}''')
   nav=page.locator('.global-nav'); assert nav.locator('button[data-tab=duels]').count()==1; assert nav.locator('button[data-tab=campaignHub]').count()==1; assert nav.locator('button[data-tab=pvp]').count()==1
   nav.locator('button[data-tab=duels]').click(); cards=page.locator('.mode-banner2343');assert cards.count()==19,cards.count()
   for i in range(19):
    cards.nth(i).scroll_into_view_if_needed();cards.nth(i).locator('img').evaluate('(e)=>e.loading="eager"')
   page.wait_for_function('Array.from(document.querySelectorAll(".mode-banner2343 img")).every(i=>i.complete&&i.naturalWidth>0)')
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   page.evaluate('scrollTo(0,0)'); page.screenshot(path=f'/tmp/duelos-{w}.png',full_page=True)
   for id in page.locator('.mode-banner2343').evaluate_all('(els)=>els.map(e=>e.dataset.id)'):
    page.locator(f'.mode-banner2343[data-id="{id}"]').click();assert page.locator('.hub-back2343').is_visible(),id
    if id=='blast':assert page.locator('#c20-blast').is_visible() and not page.locator('#c20-laliga').is_visible()
    if id=='dragon':assert page.locator('.cup233-detail-trophy').is_visible() and page.locator('.cup233-trophy').count()==0
    if id.startswith('asc-'):assert page.locator('#c20-ascension .c20-cups article').count()==1
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),id
    page.locator('.hub-back2343 button[data-tab=duels]').click()
   nav.locator('button[data-tab=campaignHub]').click();assert page.locator('.mode-banner2343').count()==4
   for tab in ['campaign','tower','dungeons','firstJourney']:
    page.locator(f'.mode-banner2343[data-tab={tab}]').click();assert page.locator('.hub-back2343').is_visible();page.locator('.hub-back2343 button[data-tab=campaignHub]').click()
   nav.locator('button[data-tab=pvp]').click();assert page.locator('.mode-banner2343').count()==3
   page.locator('.mode-banner2343[data-tab=invitePvp]').click();assert 'não há código de convite funcional' in page.locator('main').inner_text();nav.locator('button[data-tab=pvp]').click()
   page.locator('.mode-banner2343[data-tab=guildPvp]').click();assert page.locator('button[data-action=c20-training]').is_disabled();nav.locator('button[data-tab=pvp]').click()
   page.locator('.mode-banner2343[data-tab=freePvp]').click();assert not page.locator('button[data-action=free-pvp2343]').first.is_disabled();page.locator('button[data-action=free-pvp2343]').first.click();assert page.evaluate('ui.fight.free2343 && ui.fight.allies.length===5 && ui.fight.foes.length===5 && !p().guild.founded')
   assert not errors,errors
   print(f'PASS {w}px: 19 banners com arte, 19 destinos, 4 campanhas, 3 duelos, 5×5 sem guilda, sem overflow/erros')
   page.close()
  browser.close()
finally:server.shutdown()
