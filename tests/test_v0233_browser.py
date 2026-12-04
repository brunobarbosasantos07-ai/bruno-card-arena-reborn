from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit,unquote
import mimetypes, base64
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
 scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+ (root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate('''()=>{logged='tester';accounts[logged]={displayName:'Tester'};const pr=makeProfile('Tester');data.profiles[logged]=pr;pr.completedIntro=true;pr.playerLevel=100;const db=HEROES.filter(h=>h.anime.toLowerCase().includes('dragon ball')).slice(0,5);pr.guild={...newGuild(),founded:true,name:'Guilda Teste',level:60,roster:[...db,...HEROES.filter(h=>!db.includes(h)).slice(0,5)].map(h=>h.id)};pr.squad=pr.guild.roster.slice(0,5);for(const id of pr.guild.roster)pr.heroes[id]={owned:true,level:20,stage:0,xp:0};save();setTab('inventory')}''')
 page.evaluate('state22(p()).trophies=2;p().majorSilver232=1;normalizeLiga(p()).championships=3;for(const id of Object.keys(C20_CUPS))compState20(p()).titles[id]=1;for(const id of Object.keys(cupDefs23()))if(id!=="dragon")cupState23(p(),id).trophies=1;render()')
 page.locator('nav [data-tab=profile]').first.click(timeout=4000)
 page.locator('[data-action=profile232-tab][data-id=trophies]').first.click(timeout=4000)
 assert page.locator('#profile-trophies [data-trophy]').count()==14
 assert page.locator('#profile-trophies [data-trophy]').first.get_attribute('data-trophy')=='major'
 assert page.locator('[data-trophy=major] img').bounding_box()['height']>page.locator('[data-trophy=dragon] img').bounding_box()['height']
 assert 'grayscale(1)' in page.locator('[data-trophy=major-silver] img').evaluate('(el)=>getComputedStyle(el).filter')
 sources=page.locator('#profile-trophies img').evaluate_all('(els)=>els.map(e=>e.getAttribute("src"))')
 assert len(set(sources))==13
 # Inject the actual local PNG bytes to test decoding and transparency without relying on a local HTTP server.
 data={s:'data:image/png;base64,'+base64.b64encode((root/s).read_bytes()).decode() for s in set(sources)}
 page.evaluate('''async data=>{for(const el of document.querySelectorAll('#profile-trophies img')){el.src=data[el.getAttribute('src')];await el.decode();if(el.naturalWidth!==1254||el.naturalHeight!==1254)throw Error('invalid dimensions')}}''',data)
 assert page.locator('#profile-trophies img').evaluate_all('(els)=>els.every(el=>el.complete&&el.naturalWidth>0)')
 assert '×2' in page.locator('[data-trophy=dragon]').inner_text()
 assert page.locator('[data-trophy=major-silver]').count()==1
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2')
 page.locator('[data-tab=cups]').first.click(timeout=4000)
 assert page.locator('.cup233-trophy').count()==8
 assert page.locator('.cup233-trophy').evaluate_all('(els)=>els.every(el=>el.getAttribute("src").startsWith("assets/trophies/"))')
 page.locator('[data-tab=inventory]').first.click(timeout=4000)
 assert page.locator('[data-action=inventory-filter][data-id=trophies]').count()==0
 assert page.locator('#inv-trophies').count()==0
 assert not errors,errors
 print('PASS browser: profile access, trophy counts, mobile layout, inventory without trophy tab')
 b.close()
