from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1280,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate("""()=>{logged='ascui';accounts[logged]={displayName:'Tester'};data.profiles[logged]=makeProfile('Tester');const pr=p();pr.completedIntro=true;pr.guild={...newGuild(),name:'Aurora',founded:true,roster:FOUNDER_IDS_2330.slice()};pr.squad=pr.guild.roster.slice(0,5);for(const id of pr.guild.roster)pr.heroes[id]={...makeHero(),owned:true,stage:5,level:150};setTab('events')}""")
 assert page.locator('#c20-ascension').is_visible()
 assert page.locator('[data-action=c20-asc-register][data-id=lenda]').is_disabled()
 page.locator('[data-action=c20-asc-register][data-id=caos]').click()
 for i in range(3):
  page.locator('[data-action=c20-asc-draft]').click()
  for j in range(9):page.locator('[data-action=c20-move]:enabled').first.click()
  assert page.evaluate('ui.fight.mode20==="ascension"&&ui.fight.bans20.length===8')
  page.evaluate("()=>{clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight()}")
  page.locator('[data-action=tab][data-tab=events]').last.click()
 assert page.evaluate('p().items.caos===1&&ascState2332(p()).titles.caos===1&&pcg2331(p()).total===39')
 assert page.locator('[data-action=c20-asc-register][data-id=caos]').is_disabled()
 page.evaluate("()=>{ascState2332(p()).fragments.nemesis=10;setTab('inventory')}")
 page.locator('[data-action=c20-asc-exchange][data-id=nemesis]').click()
 assert page.evaluate('p().items.nemesis===1&&ascState2332(p()).fragments.nemesis===0')
 page.locator('[data-action=kame-open]').click();page.locator('#kame2322-input').fill('Como conseguir minha primeira Nêmesis?');page.locator('#kame2322-form button[type=submit]').click();assert page.locator('.kame2322-msg.master').last.inner_text().find('Arena da Ascensão')>=0
 page.locator('[data-action=kame-go][data-tab=events]').last.click();assert page.locator('#c20-ascension').is_visible()
 page.evaluate("()=>{const id=p().guild.roster[0];ui.heroId=id;ui.preview=6;p().heroes[id].level=150;p().items.caos=1;setTab('heroes');ui.preview=6;render()}")
 page.locator('[data-action=evolve]:enabled').first.click()
 assert page.evaluate('p().heroes[ui.heroId].stage===6&&p().items.caos===0')
 page.evaluate("()=>{p().heroes[ui.heroId].level=180;ui.preview=7;render()}")
 page.locator('[data-action=evolve]:enabled').first.click()
 assert page.evaluate('p().heroes[ui.heroId].stage===7&&p().items.nemesis===0')
 page.locator('[data-action=train-hero-2333]:enabled').click()
 assert page.evaluate('trainingState2333(p()).used && p().heroes[ui.heroId].level>181')
 assert page.locator('[data-action=train-hero-2333]').is_disabled()
 page.set_viewport_size({'width':390,'height':844});page.evaluate("setTab('events')");assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
 assert not errors,errors
 print('PASS Chromium: Eventos, draft, três vitórias controladas, prêmio, limite horário, troca, Kame e viewport móvel')
 b.close()
