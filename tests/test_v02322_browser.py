from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess,sys,time
root=Path(__file__).resolve().parent.parent
server=subprocess.Popen([sys.executable,'-m','http.server','18722','--bind','127.0.0.1'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.6)
 with sync_playwright() as p:
  b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1280,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  # Browser environment blocks local HTTP navigation; inject exact local shell resources.
  poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
  scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
  page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
  def load_images():
   import base64,mimetypes
   paths=page.locator('img').evaluate_all("els=>[...new Set(els.map(x=>x.getAttribute('src')))]")
   mapping={}
   for path in paths:
    if not path or path.startswith('data:'):continue
    f=root/path
    if f.is_file():mapping[path]='data:'+str(mimetypes.guess_type(f)[0])+';base64,'+base64.b64encode(f.read_bytes()).decode()
   page.evaluate("m=>document.querySelectorAll('img').forEach(i=>{if(m[i.getAttribute('src')])i.src=m[i.getAttribute('src')]})",mapping)
  page.evaluate('''()=>{logged='kametest';accounts[logged]={displayName:'BrunoMaster'};const pr=makeProfile('BrunoMaster');data.profiles[logged]=pr;pr.completedIntro=true;pr.squad=rollStarterBox();for(const id of pr.squad){pr.heroes[id].owned=true;pr.heroes[id].level=12;}pr.guild={...newGuild(),founded:true,name:'Aurora',level:0,roster:pr.squad.slice()};pr.items.despertar=2;ui.tab='home';render()}''')
  page.locator('[data-action=kame-open]').click();assert page.locator('#kame2322-title').inner_text()=='Mestre Kame'
  page.locator('#kame2322-input').fill('Como evoluir uma carta Comum?');page.locator('#kame2322-input').press('Enter');assert '2/5' in page.locator('.kame2322-msg.master').last.inner_text()
  page.locator('[data-action=kame-example][data-id="1"]').click();assert 'La-Liga' in page.locator('.kame2322-msg.master').last.inner_text()
  load_images();page.screenshot(path='/mnt/data/MESTRE_KAME_V02322_DESKTOP.png')
  page.locator('[data-action=kame-example][data-id="3"]').click();assert 'Sinergias' in page.locator('.kame2322-msg.master').last.inner_text()
  page.locator('[data-action=kame-go]').last.click();assert page.evaluate('ui.tab')=='squad';assert page.locator('#kame2322-title').count()==0
  page.locator('[data-action=kame-open]').click();assert page.locator('.kame2322-msg.player').count()==3
  page.locator('#kame2322-input').fill('<img src=x onerror=alert(1)>');page.locator('#kame2322-input').press('Enter');assert page.locator('.kame2322-msg.player img').count()==0
  page.locator('#kame2322-input').press('Escape');assert page.locator('#kame2322-title').count()==0
  page.set_viewport_size({'width':390,'height':844});page.locator('[data-action=kame-open]').click();page.locator('[data-action=kame-clear]').click();page.locator('[data-action=kame-example][data-id="2"]').click();assert 'Selo da Lenda' in page.locator('.kame2322-msg.master').last.inner_text()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert page.evaluate('document.querySelector(".kame2322-dialog").scrollWidth<=document.querySelector(".kame2322-dialog").clientWidth+2');load_images();page.screenshot(path='/mnt/data/MESTRE_KAME_V02322_MOBILE.png')
  page.evaluate('''()=>{logged='other';data.profiles[logged]=makeProfile('Outro');data.profiles[logged].completedIntro=true;ui.tab='home';render()}''');page.locator('[data-action=kame-open]').click();assert page.locator('.kame2322-msg.player').count()==0
  assert not errors,errors
  b.close();print('PASS browser desktop/mobile chat, typed question, prompts, links, close, escaping, account isolation, no overflow/errors')
finally:server.terminate();server.wait()
