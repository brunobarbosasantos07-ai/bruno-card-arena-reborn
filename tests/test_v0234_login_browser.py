from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit,unquote
import mimetypes
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1366,'height':768},service_workers='block'); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 import base64
 poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
 css=(root/'style.css').read_text()
 assert 'assets/ui/login_arena.webp' in css
 uri='data:image/webp;base64,'+base64.b64encode((root/'assets/ui/login_arena.webp').read_bytes()).decode()
 css=css.replace('assets/ui/login_arena.webp',uri)
 scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
 page.locator('.auth-page').wait_for();page.evaluate('''async u=>{const im=new Image();im.src=u;await im.decode();if(im.naturalWidth<1000)throw Error('invalid image')}''',uri)
 assert 'data:image/webp;base64,' in page.locator('.auth-page').evaluate('(el)=>getComputedStyle(el).backgroundImage')
 assert page.locator('.auth-submit').is_visible()
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2')
 page.screenshot(path='/mnt/data/login_0234_desktop.png')
 page.set_viewport_size({'width':390,'height':844});page.screenshot(path='/mnt/data/login_0234_mobile.png',full_page=True)
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2')
 page.locator('[data-action=auth-switch]').click();assert 'Fundar uma conta local' in page.locator('.auth-panel h2').inner_text()
 page.locator('#authUser').fill('TesteLogin234');page.locator('#authPass').fill('teste123');page.locator('[data-action=register]').click();page.wait_for_function("()=> !document.querySelector('.auth-page')")
 assert page.evaluate("localStorage.getItem('bruno_reborn_v0233_trofeus_artes_save')!==null")
 page.evaluate('''()=>{logged='';sessionStorage.removeItem(SESSION);authMode='login';render()}''');page.locator('#authUser').fill('TesteLogin234');page.locator('#authPass').fill('errado123');page.locator('[data-action=login]').click();page.wait_for_function("()=>document.getElementById('authError')?.textContent.length>0");page.locator('#authPass').fill('teste123');page.locator('[data-action=login]').click();page.wait_for_function("()=> !document.querySelector('.auth-page')")
 assert not errors,errors
 print('PASS login: local asset, desktop/mobile, register, invalid password, login, original save key')
 b.close()
