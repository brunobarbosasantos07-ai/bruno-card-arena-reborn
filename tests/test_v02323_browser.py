from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re
root=Path(__file__).resolve().parent.parent
changes=json.loads((root/'ARTES_ALTERADAS_V02323.json').read_text()); matrix=json.loads((root/'MATRIZ_105x8_ATIVA.json').read_text()); ids=[p['id'] for p in matrix['personagens'] if p['nome'] in {c['personagem'] for c in changes}]; expected={c['arquivo'] for c in changes}
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1440,'height':1000},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate('''ids=>{logged='tester';accounts[logged]={displayName:'Tester'};data.profiles[logged]=makeProfile('Revisão Naruto');for(const id of ids){p().heroes[id]={owned:true,stage:1,level:30,xp:0}}document.body.innerHTML='<main style="padding:16px"><h1>Revisão Naruto · V0.23.23</h1>'+ids.map(id=>archiveDetail(V617_BY_ID[id])).join('')+'</main>'}''',ids)
 paths=page.locator('.archive-art-frame img').evaluate_all('(els)=>els.map(e=>e.getAttribute("src"))');assert len(paths)==56 and expected<=set(paths)
 # Validate actual runtime image selection for both catalog and owned heroes.
 arts=page.evaluate('''ids=>ids.flatMap(id=>STAGES.map((s,i)=>art(id,i)))''',ids);assert arts==paths
 page.route('http://game.test/**',lambda r:r.fulfill(status=200,body=(root/r.request.url.split('http://game.test/')[1]).read_bytes(),content_type='image/webp'))
 page.evaluate('''async()=>{for(const i of document.querySelectorAll('.archive-art-frame img')){i.loading='eager';i.src='http://game.test/'+i.getAttribute('src');await i.decode();}}''')
 assert page.locator('.archive-art-frame img').evaluate_all('(els)=>els.every(e=>e.naturalWidth>0&&getComputedStyle(e).objectFit==="contain")')
 assert page.locator('.archive-art-frame img').evaluate_all('(els)=>els.filter(e=>e.src.includes("_v02323.webp")).every(e=>e.naturalWidth>340&&e.naturalHeight>490)')
 page.locator('.archive-detail').nth(ids.index('n-naruto-uzumaki')).screenshot(path='/mnt/data/NARUTO_NO_JOGO_V02323.png')
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=390')
 # Render Meus Heróis for each requested evolution and verify the selected portrait URL.
 for c in changes:
  id=next(p['id'] for p in matrix['personagens'] if p['nome']==c['personagem']); stage=['comum','elite','master','paladino','adamantite','legend','chaos','nemesis'].index(c['classe'])
  if not page.evaluate("id=>!!HERO_BY_ID[id]",id):continue # reserved bosses are not in Meus Heróis
  url=page.evaluate('''([id,i])=>{ui.heroId=id;ui.preview=i;const wrapper=document.createElement('div');wrapper.innerHTML=heroView();return wrapper.querySelector('.hero-main-portrait').getAttribute('src')}''',[id,stage]);assert url==c['arquivo'],(id,stage,url)
 assert not errors,errors
 print('PASS: 56 imagens, 56 URLs inéditas no catálogo e Meus Heróis, proporção original, sem deformação, celular sem overflow')
 b.close()
