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
 # Advanced circuit: complete roster from screen, see qualification, then start a full draft.
 page.evaluate("""()=>{clearTimeout(fightTimer);ui.fight=null;const pr=p();STARTERS.forEach(h=>pr.heroes[h.id]={...makeHero(),owned:true});setTab('tournaments')}""")
 blast=page.locator('#c20-blast');assert 'Guilda NV 10 necessário' in blast.inner_text();assert 'Conquiste o título da La-Liga' in blast.inner_text()
 blast.locator('[data-action=c20-fill-roster]').click();assert page.evaluate('p().guild.roster.length===10')
 page.evaluate("()=>{const pr=p();pr.guild.level=10;normalizeLiga(pr).championships=1;render()}")
 blast.locator('[data-action=c20-register]').click();blast.locator('[data-action=c20-cup]').click()
 for i in range(9): page.locator('[data-action=c20-move]:enabled').first.click()
 assert page.evaluate('ui.fight.mode20==="blast"&&ui.fight.bans20.length===8')
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight();setTab('tournaments')}")
 assert blast.locator('[data-action=c20-cup]').is_enabled()
 # Thematic Cup real button flows on independent test profiles.
 for cup in page.evaluate('Object.keys(cupDefs23())'):
  page.evaluate("""id=>{logged='test_'+id;accounts[logged]={displayName:'Tester'};data.profiles[logged]=makeProfile('Tester');const pr=p();pr.completedIntro=true;pr.guild={...newGuild(),name:'Aurora',founded:true,level:0,roster:[]};const ids=[...new Set([...cupPool23(id).slice(0,5).map(h=>h.id),...HEROES.map(h=>h.id)])].slice(0,11);pr.squad=ids.slice(0,5);for(const x of ids)pr.heroes[x]={...makeHero(),owned:true};ui.fight=null;ui.cup23=id;setTab('cups')}""",cup)
  assert page.locator('[data-action=v23-register]').is_disabled()
  page.locator('[data-action=c20-fill-roster]').click()
  page.locator('[data-action=v23-register]').click();page.locator('[data-action=v23-play]').click()
  assert page.evaluate('ui.fight.mode20==="cup23"&&ui.fight.foes.length===5')
  page.evaluate("()=>{clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight();setTab('cups')}")
  assert page.locator('[data-action=v23-play]').is_enabled()
  assert page.evaluate('(id)=>cupState23(p(),id).run.phase==="semi"',cup)
 assert not errors,errors
 print('PASS Chromium: La-Liga, inscrição de elenco, diagnóstico Blast, draft 9 cliques, 8 Cups inscritas e semifinal, sem erros JS')
 b.close()
