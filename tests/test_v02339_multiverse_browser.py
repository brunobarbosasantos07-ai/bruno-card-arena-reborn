from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(viewport={'width':390,'height':844},service_workers='block'); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate("""()=>{logged='cup';accounts[logged]={displayName:'Jogador'};data.profiles[logged]=makeProfile('Jogador');const a=p();a.completedIntro=true;a.guild={...newGuild(),founded:true,name:'Aurora',roster:FOUNDER_IDS_2330.slice()};a.squad=a.guild.roster.slice(0,5);for(const id of a.guild.roster)a.heroes[id]={...makeHero(),owned:true};ui.cup23='duel';setTab('cups')}""")
 assert page.locator('[data-action=v23-register][data-id=duel]').is_enabled()
 page.locator('[data-action=v23-register][data-id=duel]').click()
 assert page.evaluate("cupState23(p(),'duel').run.phase")=='quarter'
 page.evaluate("""()=>{const a=p(),s=cupState23(a,'duel');s.run.phase='done';awardCup23(a,'duel',1,s.run);render()}""")
 page.locator('[data-action=v23-open-box][data-id=duel][data-size="5"]').click()
 assert page.evaluate("cupState23(p(),'duel').universeBoxes2339[5]")==0
 assert page.evaluate("HEROES.filter(h=>h.anime==='Yu-Gi-Oh!'&&p().heroes[h.id].owned).length")==5
 page.evaluate("setTab('inventory')")
 assert page.get_by_role('heading',name='Boxes dos universos').is_visible()
 page.evaluate("rewards21(p()).multiverse2339.major[10]=1;render()")
 assert page.get_by_role('heading',name='Boxes Multiverso',exact=True).is_visible()
 assert page.locator('[data-action=c21-multiverse][data-id=major][data-size="10"]').is_enabled()
 page.locator('[data-action=c21-multiverse][data-id=major][data-size="10"]').click()
 assert page.evaluate('rewards21(p()).multiverse2339.major[10]')==0
 assert page.locator('[data-action=c21-multiverse][data-id=major][data-size="10"]').is_disabled()
 assert page.locator('.reward-reveal2337').is_visible()
 page.evaluate("setTab('squad')")
 assert page.get_by_role('heading',name='Aura Dracônica').is_visible()
 assert not errors,errors
 print('PASS interface mobile: entrada Duel, inscrição, box 5 por botão, box Multiverso 10, inventário, aura, sem erros JS')
 b.close()
