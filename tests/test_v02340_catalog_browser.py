from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
        for viewport in [{'width':1440,'height':900},{'width':390,'height':844}]:
            page=browser.new_page(viewport=viewport,service_workers='block'); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
            from urllib.parse import urlparse,unquote
            def serve(route):
                path=root/unquote(urlparse(route.request.url).path.lstrip('/'))
                if path.is_file(): route.fulfill(path=str(path))
                else: route.abort()
            page.route('https://bruno.test/**',serve)
            poly="""<script>const M=new Map(),S=new Map();const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:store(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:store(S),configurable:true});</script>"""
            scripts=''.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js'])
            page.set_content('<html><head><base href="https://bruno.test/"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+(root/'style.css').read_text()+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>',wait_until='domcontentloaded')
            page.wait_for_function('typeof setTab === "function"')
            page.evaluate("""()=>{logged='catalogtest';accounts[logged]={displayName:'Jogador'};data.profiles[logged]=makeProfile('Jogador');p().completedIntro=true;setTab('catalog')}""")
            cards=page.locator('.catalog-grid2340 .archive-character')
            assert cards.count()==145
            assert page.evaluate('catalogEntries2340().length')==145
            assert page.evaluate('catalogEntries2340().flatMap(f=>Object.values(f.arts)).length')==1160
            assert not page.locator('.catalog-simple2340').inner_text().lower().count('bloqueado')
            assert page.locator('.catalog-modes').count()==0
            assert page.evaluate('HEROES.every(h=>!p().heroes[h.id].owned)')
            values=lambda:page.locator('.catalog-po2340 b').all_text_contents()
            strong=[int(v.split('/')[0]) for v in values()]; assert strong==sorted(strong,reverse=True)
            page.locator('#catalogSort2340').select_option('weak'); weak=[int(v.split('/')[0]) for v in values()]; assert weak==sorted(weak)
            page.locator('#archiveUniverse').select_option('yugioh'); assert cards.count()==19
            page.locator('#archiveSearch').fill('exodia'); assert cards.count()==1
            assert cards.first.inner_text().find('100/100')>=0
            cards.first.click(); detail=page.locator('#arquivo-detalhe'); assert detail.is_visible()
            assert detail.locator('.archive-evolution').count()==8
            imgs=detail.locator('img'); srcs=imgs.evaluate_all('(els)=>els.map(e=>e.getAttribute("src"))'); assert len(set(srcs))==8 and all((root/s).is_file() for s in srcs)
            for image in imgs.all():
                image.scroll_into_view_if_needed(); image.evaluate('(e)=>e.loading="eager"'); image.wait_for(); page.wait_for_function('(s)=>Array.from(document.images).some(e=>e.getAttribute("src")===s&&e.complete&&e.naturalWidth>0)',arg=image.get_attribute('src'))
            detail.get_by_role('button',name='Fechar ✕').click(); assert detail.count()==0 and cards.count()==1
            page.locator('#archiveSearch').fill('xxxxxxx'); assert cards.count()==0
            page.locator('#archiveSearch').fill(''); assert cards.count()==19
            page.locator('#archiveUniverse').select_option('todos'); assert cards.count()==145
            page.locator('#catalogSort2340').select_option('name'); assert page.evaluate('catalogFiltered2340().every((f,i,a)=>!i||a[i-1].name.localeCompare(f.name,"pt-BR")<=0)')
            allpaths=page.evaluate('catalogEntries2340().flatMap(f=>Object.values(f.arts))'); assert len(set(allpaths))==1160 and all((root/s).is_file() for s in allpaths)
            assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1')
            assert not errors,errors
            print(f'PASS {viewport["width"]}px: 145 cartas, 1160 artes distintas existentes, busca sem acento, 19 Yu-Gi-Oh!, ordem forte/fraco/A-Z, detalhe com 8 imagens carregadas, sem posse, sem erros JS')
            page.close()
        browser.close()
finally: server.shutdown()
