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
   route.fulfill(status=200,content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream',path=str(f))
  page.route('https://bruno-fixture.test/**',fixture)
  page.goto('https://bruno-fixture.test/',wait_until='domcontentloaded',timeout=8000)
  id=page.evaluate('''()=>{logged='test';accounts[logged]={displayName:'Jogador'};const pr=data.profiles[logged]=makeProfile('Jogador');pr.completedIntro=true;pr.playerLevel=70;for(const h of commonPool24().slice(0,8))pr.heroes[h.id]={...makeHero(),owned:true};const id=commonPool24()[7].id;pr.heroes[id]={owned:true,stage:2,level:55,xp:42};ui.heroId=id;setTab('inventory');return id;}''')
  page.locator('[data-action="inventory-filter"][data-id="cards"]').click()
  button=page.locator(f'[data-action="v24-recycle-open"][data-id="{id}"]')
  button.click();dialog=page.locator('.recycle245-modal');dialog.wait_for()
  assert dialog.get_by_text('Confirmar conversão definitiva').is_visible()
  assert page.evaluate('p().heroes[ui.heroId].owned')
  dialog.get_by_text('Cancelar · manter carta').click();assert not dialog.count();assert page.evaluate('p().heroes[ui.heroId].owned')
  button.click();page.locator('.recycle245-modal').wait_for();amount=page.evaluate('ui.recycle245.card.amount')
  if width==390:page.screenshot(path='/mnt/data/BRUNO_V02405_CONVERSAO_IPHONE.png')
  dialog.get_by_text('Confirmar conversão definitiva').click();assert not dialog.count();assert page.evaluate('!p().heroes[ui.heroId].owned&&economy24(p()).essence=== '+str(amount))
  assert not errors,errors
  print('PASS Chromium',width,'px: filtro, modal, cancelar, confirmar e saldo real no navegador')
  page.close()
 browser.close()
