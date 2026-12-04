from pathlib import Path
from playwright.sync_api import sync_playwright
import base64
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1440,'height':1000},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 ids=['n-maito-gai', 'n-kiba-inuzuka', 'n-tenten', 'n-konan', 'n-tobi', 'n-pain', 'n-naruto-uzumaki', 'n-sasuke-uchiha', 'n-neji', 'n-kisame']
 page.evaluate('''ids=>{logged='tester';accounts[logged]={displayName:'Tester'};data.profiles[logged]=makeProfile('Revisão Naruto');document.body.innerHTML='<main style="padding:16px"><h1>Revisão Naruto · Hinata e enquadramento</h1>'+ids.map(id=>archiveDetail(V617_BY_ID[id])).join('')+'</main>'}''',ids)
 paths=page.locator('.archive-art-frame img').evaluate_all('(els)=>els.map(e=>e.getAttribute("src"))');assert len(paths)==80
 # Keep src attribute unchanged for CSS selection, serve local assets by route.
 import mimetypes
 page.route('http://game.test/**',lambda r:r.fulfill(status=200,body=(root/r.request.url.split('http://game.test/')[1]).read_bytes(),content_type='image/webp'))
 # document has no base URL; add one then reset images to resolved HTTP URL (suffix selectors remain intact)
 page.evaluate('''async()=>{for(const i of document.querySelectorAll('.archive-art-frame img')){i.loading='eager';i.src='http://game.test/'+i.getAttribute('src');await i.decode();}}''')
 assert page.locator('.archive-art-frame img').evaluate_all('(els)=>els.every((e,i)=>e.naturalWidth>0&&getComputedStyle(e).objectFit==="contain")')
 page.locator('.archive-detail').nth(1).screenshot(path='/mnt/data/KIBA_NO_JOGO_V02314.png')
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=390')
 assert page.locator('.archive-art-frame img').evaluate_all('(els)=>els.slice(8,16).every(e=>e.naturalWidth===810&&e.naturalHeight===1080)')
 assert page.evaluate("""()=>{let d=document.createElement('div');d.className='atlas-stage';d.innerHTML='<img>';document.body.append(d);return getComputedStyle(d.firstChild).objectFit==='contain'}""")
 assert not errors,errors
 print('PASS: 80 arts decoded; 80 fit contain; mobile no horizontal overflow; no JS errors')
 b.close()
