from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1280,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate("""()=>{logged='tester';accounts[logged]={displayName:'Tester'};data.profiles[logged]=makeProfile('Tester');const pr=p();pr.completedIntro=true;pr.guild={...newGuild(),name:'Aurora',founded:true,level:0,roster:[]};pr.squad=STARTERS.slice(0,5).map(h=>h.id);for(const id of pr.squad)pr.heroes[id]={...makeHero(),owned:true};ui.tab='liga';render()}""")
 assert page.locator('[data-liga-status]').inner_text().find('0/5 titulares')>=0
 assert page.locator('[data-action=liga-register]').is_enabled()
 page.locator('[data-action=liga-register]').click()
 assert page.evaluate('p().guild.roster.length===5&&guildReady(p(),"laliga")&&p().gold===200')
 assert page.locator('[data-action=liga-fight]').is_enabled()
 page.locator('[data-action=liga-fight]').click()
 assert page.evaluate('ui.fight.tournament==="liga"&&ui.fight.allies.length===5')
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight();setTab('liga')}")
 assert page.evaluate('normalizeLiga(p()).run.results.length===1')
 assert page.locator('[data-action=liga-fight]').is_enabled()
 page.evaluate("()=>{const pr=p();pr.guild.roster=pr.guild.roster.slice(0,4);render()}")
 assert page.locator('[data-liga-status]').inner_text().find('4/5 titulares')>=0
 page.locator('[data-action=liga-fight]').click()
 assert page.evaluate('p().guild.roster.length===5&&ui.fight.tournament==="liga"')
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight=null;const pr=p();pr.guild=newGuild();pr.gold=500;setTab('guild')}")
 page.locator('#guildNameInput').fill('Aurora Nova');page.on('dialog',lambda d:d.accept());page.locator('[data-action=found-guild]').click()
 assert page.evaluate('p().guild.founded&&p().guild.roster.length===5&&p().guild.level===0&&p().gold===0')
 assert not errors,errors
 print('PASS inscrição expressa, batalha real, continuidade, fundação com 5 titulares e sem erros JS')
 b.close()
