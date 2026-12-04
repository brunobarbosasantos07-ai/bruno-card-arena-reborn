from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(viewport={'width':390,'height':844},service_workers='block'); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate("""()=>{logged='visual';accounts[logged]={displayName:'Jogador'};data.profiles[logged]=makeProfile('Jogador');const pr=p();pr.completedIntro=true;pr.guild={...newGuild(),name:'Aurora',founded:true,roster:FOUNDER_IDS_2330.slice()};pr.squad=pr.guild.roster.slice(0,5);for(const id of pr.guild.roster)pr.heroes[id]={...makeHero(),owned:true,stage:2,level:50};setTab('home')}""")
 for width in [320,390,768,1440]:
  page.set_viewport_size({'width':width,'height':900});page.evaluate("setTab('home')")
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),width
  assert page.locator('.lobby2336-journey').is_visible();assert page.locator('.lobby2336-pcg').is_visible()
  for tab in ['home','heroes','guild','arena','tournaments','events']:
   assert page.locator(f'.nav2336 > button[data-tab={tab}]').is_visible(),tab
  for tab in ['profile','catalog','squad','recruit','campaign','liga','cups','dungeons','boxes','inventory','tower','security']:
   page.locator('.nav2336-more summary').click(); assert page.locator('.nav2336-dropdown').is_visible()
   page.locator(f'.nav2336-dropdown [data-tab={tab}]').click(); assert page.evaluate('ui.tab')==tab,tab
   assert not page.locator('.nav2336-dropdown').is_visible();page.evaluate("setTab('home')")
  page.locator('.lobby2336-journey button').click();assert page.evaluate('ui.tab')=='heroes'
  page.evaluate("setTab('home')");page.locator('.lobby2336-pcg button').click();assert page.evaluate('ui.tab')=='guild'
 page.evaluate("setTab('home')");page.locator('[data-action=kame-open]').click();page.locator('#kame2322-input').fill('Como funciona o novo menu?');page.locator('#kame2322-form button[type=submit]').click();assert 'menu Mais' in page.locator('.kame2322-msg.master').last.inner_text()
 assert not errors,errors
 print('PASS 4 larguras, 12 destinos do menu Mais, 6 atalhos principais, Jornada, Guilda e Mestre Kame')
 b.close()
