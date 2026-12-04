from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1280,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.evaluate("""()=>{logged='visual';accounts[logged]={displayName:'Jogador'};data.profiles[logged]=makeProfile('Jogador');const pr=p();pr.completedIntro=true;pr.guild={...newGuild(),name:'Aurora',founded:true,roster:FOUNDER_IDS_2330.slice()};pr.squad=pr.guild.roster.slice(0,5);for(const id of pr.guild.roster)pr.heroes[id]={...makeHero(),owned:true,stage:2,level:50};setTab('home')}""")
 assert page.locator('.nav2336 > button svg').count()==6
 assert page.locator('.lobby-gateways svg').count()==8
 assert page.locator('.lobby-kame2337 img').get_attribute('src').endswith('kame_avatar2337.webp')
 assert 'd-son-goku_adamantite' in page.locator('.lobby-guardian').evaluate('(el)=>getComputedStyle(el).backgroundImage')
 assert page.evaluate("!visualPref2337('sound')")
 page.locator('.nav2336-more summary').click();page.locator('[data-action=visual-lite]').click();assert page.evaluate("visualPref2337('lite')&&document.documentElement.classList.contains('visual-lite2337')")
 page.locator('.nav2336-more summary').click();page.locator('[data-action=visual-sound]').click();assert page.evaluate("visualPref2337('sound')")
 page.locator('.nav2336-more summary').click();page.locator('[data-action=visual-sound]').click();assert page.evaluate("!visualPref2337('sound')")
 page.locator('.nav2336-more summary').click();page.locator('[data-action=visual-lite]').click();assert not page.evaluate("visualPref2337('lite')")
 page.locator('.lobby-kame2337 button').click();assert page.locator('.kame2322-avatar img').count()==1
 page.locator('#kame2322-input').fill('efeitos visuais');page.locator('#kame2322-form button[type=submit]').click();assert 'Som' in page.locator('.kame2322-msg.master').last.inner_text();page.locator('[data-action=kame-close]').click()
 page.evaluate("()=>{rewards21(p()).boxes.laliga=1;setTab('inventory')}")
 page.locator('[data-action=c21-open][data-id=laliga]').click();assert page.evaluate('rewards21(p()).boxes.laliga===0');assert page.locator('.reward-reveal2337 img').count()==1
 page.locator('[data-action=visual-dismiss]').click();assert not page.locator('.reward-reveal2337').count();assert page.evaluate('rewards21(p()).boxes.laliga===0')
 page.evaluate("setTab('boxes')");page.on('dialog',lambda d:d.accept());page.locator('[data-action=buy-journey-box]').click();assert page.locator('.reward-reveal2337').count()==1;assert page.evaluate('p().journeyBoxes===1');page.locator('[data-action=visual-dismiss]').click()
 page.evaluate("setTab('events')");assert page.locator('#asc-clock2337').inner_text()!='--:--';page.locator('[data-action=c20-asc-register][data-id=lenda]').click();page.locator('[data-action=c20-asc-draft]').click();assert page.locator('.draft2337').count()==1
 for i in range(9):page.locator('[data-action=c20-move]:enabled').first.click()
 assert page.locator('.team2337').count()==2;assert page.locator('.combat-unit').count()==10;assert '%' in page.locator('.hp-label').first.inner_text()
 # Actual motor produces moves while waiting, not forced outcomes.
 page.wait_for_function('ui.fight.log.length>=2',timeout=15000);assert page.locator('.combat-feed p').count()>=2
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
 page.evaluate('()=>{clearTimeout(fightTimer);ui.fight.paused=true;pauseClock2318(ui.fight);render()}')
 for tab in ['home','guild','profile','boxes','events','tournaments']:
  page.evaluate('(tab)=>setTab(tab)',tab);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),tab
 assert not errors,errors
 print('PASS SVG, Goku, Kame, som e efeitos, revelação sem novo sorteio, relógio, draft, turnos reais e seis telas mobile')
 b.close()
