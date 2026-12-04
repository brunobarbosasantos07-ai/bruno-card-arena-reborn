from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1280,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate("""()=>{logged='tester';accounts[logged]={displayName:'Tester'};data.profiles[logged]=makeProfile('Tester');const pr=p();pr.completedIntro=true;pr.guild={...newGuild(),name:'Aurora',founded:true,level:0,roster:STARTERS.slice(0,5).map(h=>h.id)};pr.squad=pr.guild.roster.slice();for(const id of pr.squad)pr.heroes[id]={...makeHero(),owned:true};ui.tab='liga';render()}""")
 assert page.locator('[data-tab=competitive]').count()==0
 assert page.locator('[data-action=liga-register]').is_enabled()
 page.locator('[data-action=liga-register]').click();assert page.locator('[data-action=liga-fight]').is_enabled()
 page.locator('[data-action=liga-fight]').click();assert page.locator('.combat-headline').inner_text().find('05:00')>=0
 page.locator('[data-action=speed-fight]').click();page.locator('[data-action=speed-fight]').click();assert '4×' in page.locator('[data-action=speed-fight]').inner_text()
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight=null;const pr=p();pr.guild.roster=STARTERS.map(h=>h.id);pr.guild.level=1;pr.guild.roster.forEach(id=>pr.heroes[id]={...makeHero(),owned:true});beginDraft20()}")
 for phase in ['ban','ban','pick','pick','ban','ban','pick','pick','pick']:
  assert page.evaluate('draft20.phase')==phase
  page.locator('[data-action=c20-move]:enabled').first.click()
 assert page.evaluate('ui.fight.allies.length===5&&ui.fight.bans20.length===8')
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight()}")
 assert '0 Gold' in page.locator('.battle-result').inner_text()
 page.locator('[data-action=c20-close-fight]').click();assert page.get_by_text('Encontre seu rival').is_visible()
 page.evaluate("()=>setTab('campaign')");page.locator('[data-tab=tower]').click();assert page.get_by_text('ANDAR 1',exact=True).is_visible();assert page.locator('.tower2320-foes article').count()==5;assert page.locator('.tower2320-map article').count()==15;assert page.locator('[data-action=tower-claim]:disabled').count()==6;names=page.locator('.tower2320-foes b').all_inner_texts();page.locator('[data-action=tower-start]').click();assert page.evaluate('ui.fight.foes.map(u=>u.h.name)')==names;page.locator('[data-tab=tower]').click();assert page.get_by_text('Retomar combate',exact=True).is_visible();page.get_by_text('Retomar combate',exact=True).click()
 assert 'Torre da Ascensão' in page.locator('.main-content').inner_text()
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight()}");assert page.get_by_text('Andar 1 conquistado!',exact=True).first.is_visible()
 page.locator('[data-tab=tower]').click();assert page.get_by_text('ANDAR 2',exact=True).is_visible()
 page.evaluate("()=>{ui.fight=null;setTab('tournaments')}");assert page.get_by_text('Ranking de guildas · circuito local').is_visible();assert page.locator('.prize2319').count()==5
 page.set_viewport_size({'width':390,'height':844});page.evaluate("()=>setTab('tower')");assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1')
 page.evaluate("()=>{clearTimeout(fightTimer);ui.fight=null;setTab('profile')}")
 assert page.locator('.p235-profile-actions [data-action=logout]').is_visible()
 page.on('dialog',lambda d:d.accept());page.locator('.p235-profile-actions [data-action=logout]').click();assert page.evaluate('logged')==''
 assert not errors,errors
 print('PASS Chromium: inscrição com 5, luta, velocidade 4x, nove decisões do draft, logout, sem erros JS')
 b.close()
