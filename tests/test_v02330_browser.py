from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1280,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate("""()=>{logged='warui';accounts[logged]={displayName:'Tester'};data.profiles[logged]=makeProfile('Tester');const pr=p();pr.completedIntro=true;pr.guild={...newGuild(),name:'Aurora',founded:true,level:20,roster:FOUNDER_IDS_2330.slice()};pr.squad=rollStarterBox();for(const id of pr.guild.roster)pr.heroes[id]={...makeHero(),owned:true};setTab('tournaments')}""")
 page.locator('[data-action=c20-war-register]').click();page.locator('[data-action=c20-war]').click()
 for i in range(9):page.locator('[data-action=c20-move]:enabled').first.click()
 assert page.evaluate('ui.fight.mode20==="war"&&ui.fight.bans20.length===8&&ui.fight.allies.every(u=>ui.fight.allies.filter(v=>universe2330(v.id)===universe2330(u.id)).length<=2)')
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight();setTab('tournaments')}")
 assert page.locator('[data-action=c20-war]').is_enabled()
 page.locator('#c20-eventos details').first.locator('summary').click();page.locator('#c20-eventos [data-action=c20-boss][data-tier="2"]').first.click()
 assert page.evaluate('ui.fight.mode20==="boss"&&ui.fight.bossDifficulty2330===2')
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight();p().tower2319={floor:10};rewards21(p()).boxes.laliga=1;setTab('inventory')}")
 page.locator('[data-action=c21-open][data-id=laliga]').click();assert page.evaluate('rewards21(p()).boxes.laliga===0&&boxPool21("laliga").some(id=>p().heroes[id].stage===1&&p().heroes[id].owned)')
 page.evaluate("setTab('tower')");page.locator('[data-action=tower-claim][data-tier="0"]').click();assert page.evaluate('towerState2319(p()).claimed[0]===1')
 page.set_viewport_size({'width':390,'height':844});page.evaluate("setTab('tournaments')");assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
 assert not errors,errors
 print('PASS Chromium: Guerra draft, chefe Master, Box Elite, Torre e viewport móvel')
 b.close()
