from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess,sys,time,base64,mimetypes
from urllib.parse import urlparse
root=Path(__file__).resolve().parent.parent
server=subprocess.Popen([sys.executable,'-m','http.server','18721','--bind','127.0.0.1'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.6)
 with sync_playwright() as p:
  b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(viewport={'width':1280,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
  scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
  page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
  def load_images():
   paths=page.locator('img').evaluate_all("els=>[...new Set(els.map(x=>x.getAttribute('src')))]")
   mapping={}
   for path in paths:
    if not path or path.startswith('data:'):continue
    f=root/path
    if f.is_file():mapping[path]='data:'+str(mimetypes.guess_type(f)[0])+';base64,'+base64.b64encode(f.read_bytes()).decode()
   page.evaluate("m=>document.querySelectorAll('img').forEach(i=>{if(m[i.getAttribute('src')])i.src=m[i.getAttribute('src')]})",mapping)
  page.evaluate('''()=>{logged='medaltest';accounts[logged]={displayName:'BrunoMaster'};const pr=makeProfile('BrunoMaster');data.profiles[logged]=pr;pr.completedIntro=true;pr.wins=100;pr.tower2319={floor:90};pr.guild={...newGuild(),founded:true,name:'Aurora',level:35};pr.liga={championships:1,paid:[]};for(const h of cupPool23('naruto'))pr.heroes[h.id].owned=true;ui.tab='profile';render()}''')
  page.locator('[data-action=profile232-tab][data-id=medals]').click();assert page.locator('.medal2321-card').count()==16
  load_images();page.wait_for_function('Array.from(document.querySelectorAll(".medal2321-card img")).every(i=>i.complete&&i.naturalWidth>0)')
  page.screenshot(path='/mnt/data/MEDALHAS_V02321.png',full_page=True)
  page.locator('[data-action=profile232-tab][data-id=highlights]').click()
  for k in ['m:naruto','m:tower90','t:laliga']:page.locator(f'[data-action=highlight2321][data-id="{k}"]').first.click()
  assert page.evaluate('p().medals2321.featured.length')==3
  assert page.locator('[data-action=highlight2321][data-id="m:tower30"]').is_disabled()
  page.locator('[data-action=profile232-tab][data-id=overview]').click();assert page.locator('.highlight2321-grid img').count()==3
  load_images();page.screenshot(path='/mnt/data/PERFIL_DESTAQUES_V02321.png',full_page=True)
  page.set_viewport_size({'width':390,'height':844});page.locator('[data-action=profile232-tab][data-id=medals]').click();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  page.evaluate('()=>{ui.tab="cups";ui.cup23="naruto";render()}');assert page.locator('.item2321-art').count()==6;load_images();page.wait_for_function('Array.from(document.querySelectorAll(".item2321-art img")).every(i=>i.complete&&i.naturalWidth>0)');assert page.locator('.item2321-art span').all_inner_texts()==['1★','2★','3★','4★','5★','6★'];assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  assert not errors,errors
  b.close();print('PASS desktop/mobile medals, slots, unlock-only, 3-limit, image loading, Cups stars, no horizontal overflow, no JS errors')
finally:server.terminate();server.wait()
