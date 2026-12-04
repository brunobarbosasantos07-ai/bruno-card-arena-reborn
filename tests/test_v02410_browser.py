from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse,unquote
import mimetypes
root=Path(__file__).resolve().parent.parent
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server'])
 for width,height in [(390,844),(1366,850)]:
  page=browser.new_page(viewport={'width':width,'height':height},service_workers='block');page.set_default_timeout(4000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  def fixture(route):
   f=(root/(unquote(urlparse(route.request.url).path).lstrip('/') or 'index.html')).resolve()
   if not f.is_relative_to(root) or not f.is_file():return route.fulfill(status=404,body='Not found')
   return route.fulfill(status=200,content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream',path=str(f))
  page.route('https://bruno-fixture.test/**',fixture)
  page.goto('https://bruno-fixture.test/',wait_until='domcontentloaded',timeout=8000)
  page.evaluate('''()=>{logged='test';accounts[logged]={displayName:'test'};localStorage.setItem(AUTH_STORE,JSON.stringify(accounts));sessionStorage.setItem(SESSION,logged);const pr=data.profiles[logged]=makeProfile('test');pr.completedIntro=true;pr.playerLevel=57;pr.playerXp=1411;pr.squad=STARTERS.slice(0,5).map(h=>h.id);pr.squad.forEach(id=>pr.heroes[id]={...makeHero(),owned:true});pr.missions=[0,1,2,3,4,5,6];ui.heroId=pr.squad[0];save();setTab('profile');}''')
  page.locator('#profile2342-character').select_option('n-naruto-uzumaki');page.locator('#profile2342-stage').select_option('5');assert 'Legend' in page.locator('#profile2410-label').inner_text();page.evaluate('render()');assert page.locator('#profile2342-character').input_value()=='n-naruto-uzumaki';page.get_by_role('button',name='Usar como foto').click();assert page.evaluate("p().avatarCard2342.id==='n-naruto-uzumaki'")
  page.locator('#profile2342-character').select_option('op-brook');page.locator('#profile2342-stage').select_option('3');page.get_by_role('button',name='Usar como fundo').click();assert page.evaluate("p().coverCard2342.id==='op-brook'")
  page.evaluate('startFight(7);ui.fight.foes.forEach(x=>x.hp=0);finishFight()');assert page.get_by_text('Depois: NV 58').count()==1;assert page.evaluate('p().playerXp===1462')
  page.reload(wait_until='domcontentloaded');assert page.evaluate("p().playerXp===1462&&p().avatarCard2342.id==='n-naruto-uzumaki'&&p().coverCard2342.id==='op-brook'");assert not errors,errors
  print('PASS Chromium',width,'px: seleção, foto, fundo, XP e persistência após reload');page.close()
 browser.close()
