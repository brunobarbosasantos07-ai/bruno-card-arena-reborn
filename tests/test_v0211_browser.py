from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 # Environment blocks local HTTP navigation. Use actual source and simulated stores.
 import json
 poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
 scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
 html='<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+ (root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>'
 page.set_content(html,wait_until='domcontentloaded',timeout=20000)
 assert page.locator('#authUser').count()==1,errors
 page.evaluate('''()=>{logged='tester';accounts[logged]={displayName:'Tester'};localStorage.setItem(AUTH_STORE,JSON.stringify(accounts));sessionStorage.setItem(SESSION,logged);const pr=makeProfile('Tester');data.profiles[logged]=pr;pr.completedIntro=true;normalizeLiga(pr).championships=1;pr.playerLevel=45;pr.squad=HEROES.slice(0,5).map(h=>h.id);pr.guild={...newGuild(),founded:true,name:'Guilda Teste',level:60,roster:HEROES.slice(0,10).map(h=>h.id)};for(const id of pr.guild.roster)pr.heroes[id]={owned:true,level:45,stage:1,xp:0};save();setTab('competitive')}''')
 assert page.get_by_text('Circuito',exact=False).count()>0
 assert page.locator('[data-action=c20-boss]').count()==16
 page.locator('[data-action=c20-training]').click()
 assert page.locator('.c20-card').count()==20
 assert page.evaluate('draft20.ally.length===10 && draft20.foe.length===10 && draft20.ally.every(x=>!draft20.foe.includes(x))')
 page.locator('[data-action=c20-move]:enabled').first.click()
 assert page.evaluate('draft20.bannedAlly.length===1 && draft20.bannedFoe.length===1')
 page.locator('[data-action=c20-move]:enabled').first.click()
 assert page.evaluate('draft20.phase==="pick" && draft20.bannedAlly.length===2')
 # Trigger actual timer expiration once
 page.evaluate('draft20.deadline=Date.now()-10');page.wait_for_timeout(350)
 assert page.evaluate('draft20.picksAlly.length===1')
 for _ in range(4): page.locator('[data-action=c20-move]:enabled').first.click()
 assert page.evaluate('ui.fight.allies.length===5 && ui.fight.foes.length===5 && ui.fight.allies.every(u=>!ui.fight.bans20.includes(u.id))')
 assert page.locator('.combat-unit').count()==10
 assert page.evaluate('''()=>{const f=ui.fight;clearTimeout(fightTimer);const before=JSON.stringify(p());for(let i=0;i<200&&f.status==='running';i++)fightStep();clearTimeout(fightTimer);return f.status==='finished'&&JSON.stringify(p())===before}''')
 page.locator('[data-action=tab][data-tab=competitive]').first.click()
 page.locator('[data-action=c20-register][data-id=blast]').click()
 assert page.evaluate('compState20(p()).runs.blast.status==="active"')
 # Exercise three complete tournament matches and each advanced unlock.
 result=page.evaluate('''()=>{const pr=p(),original=pr.squad.slice(),gold=pr.gold;for(const mode of ['blast','beat','seletiva','major']){if(!cupEligible20(pr,mode))throw Error('ineligible '+mode);if(mode!=='blast')handleCompetitive20('c20-register',{id:mode});for(let i=0;i<3;i++){beginDraft20(mode);for(let j=0;j<2;j++)draftMove20(draftChoices20(draft20,'foe')[0]);for(let j=0;j<5;j++)draftMove20(draftChoices20(draft20,'ally')[0]);clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight();}if(compState20(pr).titles[mode]!==1)throw Error('title '+mode)}return {same:JSON.stringify(original)===JSON.stringify(pr.squad),points:compState20(pr).points,gold:pr.gold-gold,legend:pr.items.lenda,history:compState20(pr).history.length}}''')
 assert result['same'] and result['points']==420 and result['legend']==1 and result['history']==12,result
 # Defeat four different boss events and verify single rewards, then replay first.
 result=page.evaluate('''()=>{const pr=p();for(const h of [...BOSS_NPCS.slice(0,3),BOSS_NPCS[8]]){startBoss20(h.id);clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight();}const gold=pr.gold;startBoss20(BOSS_NPCS[0].id);clearTimeout(fightTimer);ui.fight.foes.forEach(u=>u.hp=0);finishFight();const before=pr.gold;handleCompetitive20('c20-season-reward',{id:'100'});handleCompetitive20('c20-season-reward',{id:'100'});return {chaos:pr.items.caos,nemesis:pr.items.nemesis,replay:before===gold,season:pr.gold-before,points:compState20(pr).points}}''')
 assert result=={'chaos':3,'nemesis':1,'replay':True,'season':300,'points':540},result
 assert page.evaluate('JSON.parse(localStorage.getItem(STORE)).profiles.tester.competitive20.titles.major===1')
 assert page.evaluate('Object.keys(C20_CUPS).every(k=>rewards21(p()).boxes[k]===3) && rewards21(p()).boxes.chaos===3 && rewards21(p()).boxes.nemesis===1')
 page.evaluate('setTab("home")')
 page.locator('[data-action=tab][data-tab=inventory]').first.click()
 assert page.locator('.inv211-section').count()==6
 assert page.locator('.inv211-tab').count()==7
 assert page.locator('#inv-items').get_by_text('Selo da Lenda').count()==1
 assert page.locator('#inv-items').get_by_text('Núcleo do Caos').count()==1
 assert page.locator('#inv-essence .inv211-card').count()>=10
 page.locator('[data-action=inventory-filter][data-id=fragments]').click()
 assert page.locator('.inv211-section').count()==1 and page.locator('#inv-fragments').count()==1
 page.locator('[data-action=inventory-filter][data-id=all]').click()
 assert page.locator('[data-action=c21-open]:disabled').count()==7
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2'),page.evaluate('document.documentElement.scrollWidth')
 page.evaluate('''()=>{const pr=p();rewards21(pr).fragments.blast=100;render()}''')
 page.locator('[data-action=c21-exchange][data-id=blast]').click()
 assert page.evaluate('rewards21(p()).boxes.blast===4 && rewards21(p()).fragments.blast===0')
 page.evaluate("""()=>{const pr=p(),h=pr.heroes[pr.squad[0]];h.level=5;h.stage=0;pr.essence[pr.squad[0]]=30;render()}""")
 page.locator('[data-action=inventory-filter][data-id=essence]').click()
 page.locator('[data-action=c21-essence]:enabled').first.click()
 assert page.evaluate('p().essence[p().squad[0]]===0 && p().heroes[p().squad[0]].level>5')
 page.evaluate('setTab("boxes")')
 assert page.locator('[data-action=tab][data-tab=inventory]').count()>=2
 assert page.locator('[data-action=c21-exchange]').count()==0
 page.evaluate("""()=>{ui.heroId=p().squad[0];const h=prog(ui.heroId);h.level=100;h.stage=4;p().items.lenda=0;setTab('heroes');ui.preview=5;render()}""")
 assert page.get_by_text('Falta Selo da Lenda',exact=False).count()==1
 page.evaluate('p().items.lenda=1;render()')
 page.locator('[data-action=evolve]').click()
 assert page.evaluate('prog(ui.heroId).stage===5 && p().items.lenda===0')
 page.evaluate('setTab("competitive")');page.wait_for_timeout(500)
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2'),page.evaluate('document.documentElement.scrollWidth')
 for src in page.locator('img').evaluate_all('(xs)=>xs.map(x=>x.getAttribute("src"))'):
  assert (root/src).is_file(),src
 assert not errors,errors
 print('PASS: interface 390px, 20 cartas, timeout, combate real de treino, quatro copas (resultados forçados para testar fluxo), 4 chefes, recompensas únicas, persistência simulada e caminhos de imagens.')
 b.close()
