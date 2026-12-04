from pathlib import Path
from playwright.sync_api import sync_playwright
import base64
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1440,'height':1000},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate('''()=>{logged='tester';accounts[logged]={displayName:'Tester'};const pr=makeProfile('Teste Naruto');data.profiles[logged]=pr;pr.completedIntro=true;const restored=HEROES.filter(h=>Object.values(h.sourceArts||{}).some(a=>a.startsWith('assets/naruto/')));restored.forEach(h=>pr.heroes[h.id]={owned:true,level:200,stage:7,xp:0});pr.squad=restored.slice(0,5).map(h=>h.id);ui.heroId='n-shisui-uchiha';ui.preview=7;setTab('heroes')}''')
 # Render the actual official cards, verifying all eight individual paths for each restored hero.
 for id in ['n-shisui-uchiha','n-maito-gai','n-kiba-inuzuka','n-tenten']:
  cards=page.evaluate('''id=>STAGES.map((_,i)=>universeCard(HERO_BY_ID[id],{stage:i}))''',id)
  assert len(cards)==8 and all('assets/naruto/' in c and 'Arte pendente' not in c for c in cards)
 page.evaluate('''()=>{document.body.innerHTML='<main style="padding:24px"><h1>Naruto · Oito evoluções</h1><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">'+['n-shisui-uchiha','n-maito-gai','n-kiba-inuzuka','n-tenten'].flatMap((id,j)=>(j===0?[0,1,2]:[5,6,7]).map(i=>universeCard(HERO_BY_ID[id],{stage:i}))).join('')+'</div></main>'}''')
 d={str(f.relative_to(root)):'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets/naruto').glob('*.webp')}
 page.evaluate('''async d=>{for(const i of document.querySelectorAll('img')){i.loading='eager';i.src=d[i.getAttribute('src')];await i.decode();}}''',d)
 assert page.locator('img').count()==12 and page.locator('img').evaluate_all('(els)=>els.every(e=>e.naturalWidth>0&&getComputedStyle(e).objectFit==="cover")')
 page.screenshot(path='/mnt/data/NARUTO_CARTAS_V02311.png',full_page=True)
 assert not errors,errors
 print('PASS official card markup for all 32 stages, twelve images decoded, no stretching (object-fit cover), Chromium memory render')
 b.close()
