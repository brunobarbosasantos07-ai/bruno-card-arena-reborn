from pathlib import Path
from playwright.sync_api import sync_playwright
import json,mimetypes,copy
root=Path(__file__).resolve().parents[1]
origin='https://bruno-card-arena-reborn.pages.dev'
saves={}
def route(r):
    url=r.request.url.split('?')[0].split(origin,1)[1]
    if url=='/api/cloud':
        key=r.request.headers.get('authorization');body=json.loads(r.request.post_data);old=saves.get(key);a=body['action'];status=200
        if a=='read':
            if old is None: status=404;result={'error':'Chave não encontrada'}
            else:result=old
        elif a=='create':
            if old is not None:status=409;result={'error':'Conflito'}
            else:result=saves[key]={'profile':body['profile'],'player':body['player'],'revision':1,'updated':'2026-12-03T00:00:00Z'}
        else:
            if old is None or body['revision']!=old['revision']:status=409;result={'error':'Conflito'}
            else:result=saves[key]={'profile':body['profile'],'player':body['player'],'revision':old['revision']+1,'updated':'2026-12-03T00:00:00Z'}
        r.fulfill(status=status,content_type='application/json',body=json.dumps(result));return
    path=root/(url.strip('/') or 'index.html')
    if path.is_file():r.fulfill(path=path,content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
    else:r.fulfill(status=404,body='missing')
def start(browser,mobile=False):
    c=browser.new_context(viewport={'width':390 if mobile else 1280,'height':844},service_workers='block');c.route(origin+'/**',route);p=c.new_page();p.goto(origin,wait_until='domcontentloaded',timeout=20000);p.wait_for_function('window.BrunoCloudBridge && window.BrunoCloud');p.locator('#bruno-cloud summary').click();return c,p
def click(p,text):p.get_by_role('button',name=text,exact=True).click()
def ready(p):p.wait_for_function("document.querySelector('[data-cloud-status]').textContent==='Sincronizado'",timeout=12000)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);c,a=start(browser)
    a.locator('[data-action="auth-switch"]').click();a.locator('#authUser').fill('CloudTester');a.locator('#authPass').fill('local-test-only');a.locator('[data-action="register"]').click();a.wait_for_function("window.BrunoCloudBridge.user()==='cloudtester'")
    a.evaluate('p().gold=321; save()');a.once('dialog',lambda d:d.accept());click(a,'Ativar nuvem');ready(a)
    token=a.evaluate("JSON.parse(localStorage.getItem('bruno_cloud_v1_cloudtester')).token")
    c2,b=start(browser,True);b.locator('#authPass').fill('local-test-second');b.on('dialog',lambda d:d.accept(token) if d.type=='prompt' else d.accept());click(b,'Recuperar com chave');ready(b);assert b.evaluate('p().gold')==321
    a.evaluate('p().gold+=80; save()');click(a,'Sincronizar agora');ready(a);click(b,'Sincronizar agora');ready(b);assert b.evaluate('p().gold')==401
    b.evaluate('p().gold+=120; save()');click(b,'Sincronizar agora');ready(b);click(a,'Sincronizar agora');ready(a);assert a.evaluate('p().gold')==521
    b.screenshot(path='/mnt/data/BRUNO_V02407_CLOUD_IPHONE.png',full_page=False);browser.close()
print('PASS Chromium: registro local real, ativação, recuperação em contexto independente, sincronização bidirecional e UI móvel com API simulada')
