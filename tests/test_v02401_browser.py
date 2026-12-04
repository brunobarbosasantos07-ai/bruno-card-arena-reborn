from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse,unquote
import mimetypes
root=Path(__file__).resolve().parent.parent
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server'])
 page=browser.new_page(viewport={'width':390,'height':844},service_workers='block');page.set_default_timeout(3500);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def fixture(route):
  f=(root/(unquote(urlparse(route.request.url).path).lstrip('/') or 'index.html')).resolve()
  if not f.is_relative_to(root) or not f.is_file():return route.fulfill(status=404,body='Not found')
  route.fulfill(status=200,content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream',path=str(f))
 page.route('https://bruno-fixture.test/**',fixture)
 page.goto('https://bruno-fixture.test/',wait_until='domcontentloaded',timeout=7000)
 page.evaluate('''()=>{logged='test';accounts[logged]={displayName:'Jogador'};const pr=data.profiles[logged]=makeProfile('Jogador');pr.completedIntro=true;pr.squad=STARTERS.slice(0,5).map(h=>h.id);for(const id of pr.squad)pr.heroes[id].owned=true;pr.playerLevel=70;pr.avatarCard2342={id:'n-ino-yamanaka',stage:4};ui.heroId=pr.squad[0];setTab('home')}''')
 page.locator('.account-avatar-image241').wait_for();assert page.locator('.account-avatar-image241').get_attribute('src').endswith('n-ino-yamanaka_adamantite_v02401.webp')
 page.evaluate('''()=>{startFreePvp2343();ui.fight.foes.forEach(x=>x.hp=0);finishFight()}''')
 page.locator('[data-action="next-battle241"]').click();assert page.evaluate('ui.fight.status')=='running'
 assert not errors,errors
 print('PASS Chromium 390px: avatar de catálogo no cabeçalho e próxima batalha com clique real')
 browser.close()
