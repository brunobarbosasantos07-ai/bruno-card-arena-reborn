from pathlib import Path
import sys,base64,json,re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
def encoded(p):
 return 'data:image/'+('svg+xml' if p.suffix=='.svg' else p.suffix[1:])+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
css=(root/'style.css').read_text()
for p in ['assets/ui/lobby_guardian.webp','assets/ui/lobby_castle.webp','assets/ui/box_jornada.webp','assets/citadel.svg']:
 css=css.replace("url('"+p+"')","url('"+encoded(root/p)+"')")
card_map={}
for id in ['renji','sanji','neji','sango','nami','kagome','hinata','miroku','asta','noelle']:
 for n in (0,7):
  stage='comum' if n==0 else 'nemesis'
  card_map[id+':'+str(n)]=encoded(root/'assets/cards'/f'{id}_{stage}.webp')
app=(root/'app.js').read_text().replace('assets/ui/box_jornada.webp',encoded(root/'assets/ui/box_jornada.webp'))
app,num=re.subn(r'const art=\(id,stage\)=>`[^`]*`;\nconst cardArt=\(id,stage\)=>`[^`]*`;',"const art=(id,stage)=>window.__ARTS[id+':'+stage]||window.__ARTS[id+':0']||'';\nconst cardArt=(id,stage)=>window.__ARTS[id+':'+stage]||window.__ARTS[id+':0']||'';",app,count=1)
assert num==1, num
poly='''<script>
const M=new Map(),S=new Map();const makeStore=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});
Object.defineProperty(window,'localStorage',{value:makeStore(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:makeStore(S),configurable:true});
</script>'''
script="\n".join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','security.js'])
script+='<script>'+app.replace('</script>','<\\/script>')+'</script>'
html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body><div id="app"></div>'+poly+'<script>window.__ARTS='+json.dumps(card_map)+';</script>'+script+'</body></html>'
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 ctx=browser.new_context(viewport={'width':1650,'height':980},device_scale_factor=1,accept_downloads=True)
 page=ctx.new_page();errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.accept())
 page.set_content(html,wait_until='domcontentloaded',timeout=35000)
 assert page.locator('#authUser').count()==1,'login não encontrado '+str(errors)
 page.locator('[data-action=auth-switch]').click()
 page.locator('#authUser').fill('Teste141')
 page.locator('#authPass').fill('SenhaSegura141')
 page.locator('[data-action=register]').click();page.wait_for_timeout(200)
 assert page.locator('[data-action=open-starter-box]').count()==1,'box inicial ausente '+str(errors)
 page.locator('[data-action=open-starter-box]').click();page.wait_for_timeout(130)
 assert page.locator('[data-action=confirm-starters]').count()==1
 page.locator('[data-action=confirm-starters]').click();page.wait_for_timeout(140)
 assert page.locator('.reborn-lobby').count()==1, 'lobby ausente '+str(errors)
 assert page.locator('.lobby-team-card').count()==5
 assert page.locator('.lobby-gateways button').count()==5
 page.wait_for_function("document.querySelector('.lobby-feature-art img')?.naturalWidth > 0",timeout=12000)
 print('Desktop width:',page.evaluate('({body:document.body.scrollWidth,viewport:innerWidth})'))
 page.screenshot(path=str(root/'PREVIAS/BRUNO_V0141_PREVIA_LOBBY_DESKTOP.png'),full_page=True)
 page.locator('[data-action=tab][data-tab=boxes]').first.click();page.wait_for_timeout(150)
 assert page.locator('.journey-box-hall').count()==1
 page.wait_for_function("document.querySelector('.journey-box-art img')?.naturalWidth > 0",timeout=12000)
 assert page.locator('[data-action=buy-journey-box]').is_disabled()
 missing_before=page.evaluate('STARTERS.filter(h=>!p().heroes[h.id].owned).length')
 assert missing_before==5,missing_before
 page.evaluate('p().gold=1000;save();render()')
 page.locator('[data-action=buy-journey-box]').click();page.wait_for_timeout(180)
 assert page.evaluate('p().gold')==750
 assert page.evaluate('STARTERS.filter(h=>!p().heroes[h.id].owned).length')==4
 assert page.evaluate('p().journeyBoxes')==1
 assert page.evaluate("p().journeyHistory[0].received")== 'hero'
 page.screenshot(path=str(root/'PREVIAS/BRUNO_V0141_PREVIA_BOX_JORNADA_DESKTOP.png'),full_page=True)
 page.evaluate('STARTERS.forEach(h=>p().heroes[h.id].owned=true);p().gold=1000;save();render()')
 page.locator('[data-action=buy-journey-box]').click();page.wait_for_timeout(180)
 assert page.evaluate('p().journeyBoxes')==2
 assert page.evaluate('Object.values(p().essence).reduce((a,b)=>a+b,0)')==15
 assert page.evaluate('p().gold')==750
 page.locator('[data-action=tab][data-tab=security]').first.click();page.wait_for_timeout(130)
 assert page.locator('.safety-banner').count()==1
 assert page.evaluate("window.BrunoSafety.status('teste141').count")>=1
 print('LÓGICA OK: cadastro; box inicial; lobby; 5 heróis; box Gold; sem repetida; 15 fragmentos; segurança')
 page.set_viewport_size({'width':390,'height':844})
 page.locator('[data-action=tab][data-tab=home]').first.click();page.wait_for_timeout(200)
 page.screenshot(path=str(root/'PREVIAS/BRUNO_V0141_PREVIA_LOBBY_IPHONE.png'),full_page=True)
 m=page.evaluate("({viewport:innerWidth,root:document.documentElement.scrollWidth,body:document.body.scrollWidth})")
 print('Mobile home:',m)
 assert m['root']<=m['viewport']+2,m
 page.locator('[data-action=tab][data-tab=boxes]').first.click();page.wait_for_timeout(160)
 page.screenshot(path=str(root/'PREVIAS/BRUNO_V0141_PREVIA_BOX_JORNADA_IPHONE.png'),full_page=True)
 m=page.evaluate("({viewport:innerWidth,root:document.documentElement.scrollWidth,body:document.body.scrollWidth})")
 print('Mobile boxes:',m)
 assert m['root']<=m['viewport']+2,m
 assert not errors,errors
 # Corrupção da versão nova não deve esconder a cópia da versão anterior.
 migrated=page.evaluate('''() => {
   const original=localStorage.getItem(STORE);
   localStorage.setItem(IMMEDIATE_PREVIOUS_STORE, original);
   localStorage.removeItem(STORE);
   const migrated=readData();
   const oldGood=!!migrated.profiles.teste141;
   localStorage.setItem(STORE, '{json-invalido');
   const fallback=readData();
   const recovery=localStorage.getItem(STORE+'_corrupt_readonly')==='{json-invalido';
   const oldKept=localStorage.getItem(IMMEDIATE_PREVIOUS_STORE)===original;
   localStorage.setItem(STORE, original);
   return {oldGood,fallback:!!fallback.profiles.teste141,recovery,oldKept};
 }''')
 assert all(migrated.values()),migrated
 print('Migração com save corrompido:', migrated)
 print('ERROS JS: 0; layout 390px OK')
 browser.close()
