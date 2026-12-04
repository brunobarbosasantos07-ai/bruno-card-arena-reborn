from pathlib import Path
import base64, mimetypes
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading
root=Path(__file__).resolve().parent.parent
handler=partial(SimpleHTTPRequestHandler,directory=str(root))
server=ThreadingHTTPServer(('127.0.0.1',8832),handler)
thread=threading.Thread(target=server.serve_forever,daemon=True)
thread.start()
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  context=browser.new_context(viewport={'width':1360,'height':900},accept_downloads=True)
  page=context.new_page();errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('dialog',lambda d:d.accept())
  # Load the app in memory because this sandbox blocks even loopback HTTP in Chromium.
  css=(root/'style.css').read_text()
  scripts=['v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js']
  poly="""<script>const M=new Map(),S=new Map();const mk=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size}});Object.defineProperty(window,'localStorage',{value:mk(M),configurable:true});Object.defineProperty(window,'sessionStorage',{value:mk(S),configurable:true});</script>"""
  content='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body><div id="app"></div>'+poly+''.join('<script>'+ (root/name).read_text().replace('</script>','<\\/script>')+'</script>' for name in scripts)+'</body></html>'
  page.set_content(content,wait_until='domcontentloaded',timeout=20000)
  page.locator('[data-action=auth-switch]').click()
  page.locator('#authUser').fill('testematriz')
  page.locator('#authPass').fill('senhaDeTeste123')
  page.locator('[data-action=register]').click()
  page.locator('[data-action=open-starter-box]').click()
  page.locator('[data-action=confirm-starters]').click()
  page.locator('[data-action=tab][data-tab=catalog]').first.click()
  page.locator('[data-action=catalog-mode][data-mode=matriz]').click()
  assert page.get_by_text('116 personagens.',exact=False).count()>0
  assert page.locator('.matrix-character').count()==12,page.locator('.matrix-character').count()
  assert page.locator('.matrix-stage').count()==96
  assert not errors,errors
  # Preview images using the real local archive rather than the blocked browser network.
  paths=page.locator('img').evaluate_all("nodes=>[...new Set(nodes.map(n=>n.getAttribute('src')).filter(Boolean))]")
  mapping={}
  for rel in paths:
   imgfile=(root/rel)
   if imgfile.is_file():
    mime=mimetypes.guess_type(imgfile.name)[0] or 'image/webp'
    mapping[rel]='data:'+mime+';base64,'+base64.b64encode(imgfile.read_bytes()).decode('ascii')
  page.evaluate("map=>document.querySelectorAll('img').forEach(img=>{img.loading='eager';const raw=img.getAttribute('src');if(map[raw])img.src=map[raw]})",mapping)
  page.wait_for_timeout(220)
  assert page.evaluate('document.documentElement.scrollWidth')<=1360+2,'desktop overflow'
  page.screenshot(path=str(root/'PREVIAS/MATRIZ_BOXES_DESKTOP_V0152.png'),full_page=True)
  page.set_viewport_size({'width':390,'height':844})
  page.wait_for_timeout(150)
  assert page.evaluate('document.documentElement.scrollWidth')<=392,'mobile overflow'
  page.screenshot(path=str(root/'PREVIAS/MATRIZ_BOXES_MOBILE_V0152.png'),full_page=True)
  print('BROWSER PASS; 12 characters x8, desktop and mobile, no pageerrors')
  context.close();browser.close()
finally:
 server.shutdown()
