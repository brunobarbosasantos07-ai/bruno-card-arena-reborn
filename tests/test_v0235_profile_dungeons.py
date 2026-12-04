from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
import base64,re,io
root=Path(__file__).resolve().parent.parent
assets=root/'assets/dungeons'
for f in assets.glob('*.webp'):
 im=Image.open(f);assert im.mode=='RGBA' and im.width>=650
assert len(list(assets.glob('*.webp')))==7
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
css=(root/'style.css').read_text();css=css.replace('assets/ui/login_arena.webp','data:image/webp;base64,'+base64.b64encode((root/'assets/ui/login_arena.webp').read_bytes()).decode())
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1440,'height':1000},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate('''()=>{logged='tester';accounts[logged]={displayName:'Tester'};const pr=makeProfile('BrunoCardMaster');data.profiles[logged]=pr;pr.completedIntro=true;pr.playerLevel=60;pr.playerXp=Math.floor(xpNeed(60)*.76);pr.wins=75;pr.losses=25;const heroes=ACTIVE_HEROES.slice(0,12);heroes.forEach((h,i)=>pr.heroes[h.id]={owned:true,level:STAGES[i%8].min,stage:i%8,xp:0});pr.guild={...newGuild(),founded:true,name:'Lobos da Arena',level:60,roster:heroes.slice(0,10).map(h=>h.id)};pr.squad=pr.guild.roster.slice(0,5);save();setTab('profile')}''')
 assert page.locator('.p235-card').count()==10
 assert page.locator('.p235-track').get_attribute('aria-valuenow') in ('75','76')
 assert page.locator('.p235-guild').inner_text().find('Lobos da Arena')>=0
 assert page.evaluate('''()=>{const pr=p();const actual=Array.from(document.querySelectorAll('.p235-card')).map(x=>x.dataset.id);const expected=ACTIVE_HEROES.filter(h=>pr.heroes[h.id]?.owned).sort((a,b)=>power(b,pr.heroes[b.id].stage,pr.heroes[b.id].level)-power(a,pr.heroes[a.id].stage,pr.heroes[a.id].level)||pr.heroes[b.id].level-pr.heroes[a.id].level||a.id.localeCompare(b.id)).slice(0,10).map(h=>h.id);return actual.join()===expected.join()}''')
 def embed_images():
  sources=page.locator('img[src^="assets/"]').evaluate_all('(els)=>els.map(e=>e.getAttribute("src"))')
  d={}
  for src in set(sources):
   f=root/src
   if f.is_file():
    mime={'webp':'image/webp','png':'image/png','svg':'image/svg+xml','jpg':'image/jpeg'}.get(f.suffix[1:],'image/png');d[src]='data:'+mime+';base64,'+base64.b64encode(f.read_bytes()).decode()
  page.evaluate('''async d=>{for(const i of document.querySelectorAll('img')){const src=i.getAttribute('src');if(d[src]){i.loading='eager';i.src=d[src];await i.decode();}}}''',d)
 # real file upload, compression and save
 buf=io.BytesIO();Image.open(root/'assets/heroes/ichigo_legend.webp').convert('RGB').save(buf,format='PNG')
 page.locator('#profile235-file').set_input_files({'name':'avatar.png','mimeType':'image/png','buffer':buf.getvalue()});page.locator('.p235-avatar img').wait_for()
 assert page.evaluate('''()=>validAvatar235(p().avatar235)&&JSON.parse(localStorage.getItem(STORE)).profiles.tester.avatar235===p().avatar235''')
 page.evaluate('''()=>{const saved=JSON.parse(localStorage.getItem(STORE));data=saved;render()}''');assert page.locator('.p235-avatar img').count()==1
 page.wait_for_timeout(3500);embed_images();page.screenshot(path='/mnt/data/perfil_0235_desktop.png',full_page=True)
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2');page.screenshot(path='/mnt/data/perfil_0235_mobile.png',full_page=True)
 page.locator('[data-action=profile235-remove]').click();assert page.locator('.p235-avatar img').count()==0;assert page.evaluate('!p().avatar235')
 page.evaluate('''()=>{p().avatar235='javascript:alert(1)';normalizeProfile(p());if(p().avatar235)throw Error('unsafe avatar');setTab('dungeons')}''')
 assert page.locator('.d235-card').count()==7
 assert page.locator('.d235-art img').count()==7
 embed_images();assert page.locator('.d235-art img').evaluate_all('(els)=>els.every(e=>e.naturalWidth>0)')
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2')
 page.wait_for_timeout(3500);page.set_viewport_size({'width':1440,'height':1000});page.screenshot(path='/mnt/data/dungeons_0235_desktop.png',full_page=True)
 assert not errors,errors
 print('PASS profile real top 10, avatar upload/save/reload/remove, unsafe avatar rejection, mobile overflow, seven dungeon images and desktop rendering')
 b.close()
