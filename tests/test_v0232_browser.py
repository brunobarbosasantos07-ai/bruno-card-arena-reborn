from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit,unquote
import mimetypes
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
 scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+ (root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate('''()=>{logged='tester';accounts[logged]={displayName:'Tester'};const pr=makeProfile('Tester');data.profiles[logged]=pr;pr.completedIntro=true;pr.playerLevel=100;const db=HEROES.filter(h=>h.anime.toLowerCase().includes('dragon ball')).slice(0,5);pr.guild={...newGuild(),founded:true,name:'Guilda Teste',level:60,roster:[...db,...HEROES.filter(h=>!db.includes(h)).slice(0,5)].map(h=>h.id)};pr.squad=pr.guild.roster.slice(0,5);for(const id of pr.guild.roster)pr.heroes[id]={owned:true,level:20,stage:0,xp:0};save();setTab('inventory')}''')
 page.locator('[data-action=inventory-filter][data-id=items]').click();assert page.locator('#inv-items img.item22').count()==7
 page.locator('[data-action=inventory-filter][data-id=balls]').click();assert page.locator('#inv-balls details').count()==8
 page.locator('#inv-balls details summary').first.click();assert page.locator('#inv-balls details').first.get_attribute('open') is not None
 assert page.locator('[data-action=v23-wishes][data-id=dragon]').is_disabled()
 page.locator('[data-tab=dungeons]').first.click();assert page.locator('[data-action=v22-dungeon]').count()==7
 page.locator('[data-action=v22-dungeon][data-id=despertar]').click();page.evaluate('clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight()');assert page.evaluate('p().items.despertar===2')
 page.locator('[data-tab=cups]').first.click();assert page.locator('[data-action=v23-register]').is_enabled();page.locator('[data-action=v23-register]').click()
 for i in range(3):
  page.locator('[data-action=v23-play]').click();page.evaluate('clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight()');page.locator('[data-tab=cups]').first.click()
 assert page.evaluate('state22(p()).trophies===1')
 assert page.locator('.cup23-bracket p').count()==8
 page.locator('[data-action=v23-select][data-id=naruto]').first.click();assert page.locator('[data-action=v23-register]').is_disabled()
 for cup in ['inuyasha','clover']:
  page.locator(f'[data-action=v23-select][data-id={cup}]').first.click();assert page.locator('[data-action=v23-register]').is_disabled()
  page.evaluate('''id=>{const pr=p(),pool=cupPool23(id).slice(0,5),others=HEROES.filter(h=>!pool.includes(h)).slice(0,5);pr.guild.roster=[...pool,...others].map(h=>h.id);pr.squad=pr.guild.roster.slice(0,5);for(const h of pr.guild.roster)pr.heroes[h]={owned:true,level:20,stage:0,xp:0};for(const key of Object.keys(cupDefs23()))cupState23(pr,key).cupUses=0;render()}''',cup)
  assert page.locator('[data-action=v23-register]').is_enabled()
  page.locator('[data-action=v23-register]').click();assert page.locator('[data-action=v23-play]').is_enabled()
  for i in range(3):
   page.locator('[data-action=v23-play]').click();page.evaluate('clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight()');page.locator('[data-tab=cups]').first.click()
  assert page.evaluate('id=>cupState23(p(),id).trophies===1',cup)
 page.evaluate('state22(p()).balls=[1,1,1,1,1,1];setTab("inventory");ui.inventoryFilter="balls";render()');page.locator('[data-action=v23-wishes][data-id=dragon]').click();page.on('dialog',lambda d:d.accept());page.locator('[data-action=v23-wish][data-kind=gold]').click();assert page.evaluate('state22(p()).balls.every(n=>n===0)')
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2'),page.evaluate('document.documentElement.scrollWidth')
 page.locator('nav [data-tab=profile]').first.click();assert page.locator('[data-action=profile232-tab][data-id=trophies]').count()==2
 page.locator('[data-action=profile232-tab][data-id=trophies]').first.click();assert page.locator('#profile-trophies [data-trophy]').count()==3
 page.evaluate('p().majorSilver232=2;render()');assert page.locator('[data-trophy=major-silver]').count()==1
 assert '×2' in page.locator('[data-trophy=major-silver]').inner_text()
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2')
 page.locator('[data-tab=inventory]').first.click();assert page.locator('[data-action=inventory-filter][data-id=trophies]').count()==0
 assert page.locator('#inv-trophies').count()==0
 assert not errors,errors
 print('PASS browser: mobile layout, inventory groups, dungeons, 8-team cup, universe selection, collection redemption')
 b.close()
