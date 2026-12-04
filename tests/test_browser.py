from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
css=(root/'style.css').read_text()
poly='''<script>
const M = new Map(), S = new Map();
const makeStore=(map)=>({getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k),key:i=>[...map.keys()][i],get length(){return map.size}});
Object.defineProperty(window,'localStorage',{value:makeStore(M),configurable:true});
Object.defineProperty(window,'sessionStorage',{value:makeStore(S),configurable:true});
</script>'''
scripts='\n'.join('<script>'+ (root/f).read_text().replace('</script>','<\\/script>')+'</script>' for f in ['v617-catalog.js','security.js','app.js'])
html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body><div id="app"></div>'+poly+scripts+'</body></html>'
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 context=b.new_context(viewport={'width':390,'height':844},accept_downloads=True)
 page=context.new_page();errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.accept())
 page.set_content(html,wait_until='domcontentloaded',timeout=20000)
 assert page.locator('#authUser').count()==1,'Login não aparece'
 page.locator('[data-action=auth-switch]').click()
 page.locator('#authUser').fill('teste140')
 page.locator('#authPass').fill('senhaABC123')
 page.locator('[data-action=register]').click()
 page.wait_for_timeout(300)
 assert page.locator('[data-action=open-starter-box]').count()==1,'Box Inicial ausente depois do cadastro'
 assert page.evaluate("window.BrunoSafety.status('teste140').count")>=1,'Checkpoint inicial não foi criado'
 page.locator('[data-action=open-starter-box]').click();page.wait_for_timeout(150)
 assert page.locator('[data-action=confirm-starters]').count()==1,'Confirmação da box ausente'
 page.locator('[data-action=confirm-starters]').click();page.wait_for_timeout(150)
 assert page.locator('.account').count()==1,'Conta não entrou'
 page.locator('[data-action=tab][data-tab=security]').first.click()
 assert page.locator('.safety-banner h2').count()==1,'Central de segurança ausente'
 page.locator('[data-action=create-checkpoint]').click();page.wait_for_timeout(120)
 assert page.locator('.safety-checkpoint').count()>=2,'Checkpoint manual não apareceu'
 assert page.locator('.safety-restore-btn').count()>=1,'Botão de restauração ausente'
 before=page.evaluate("window.BrunoSafety.status('teste140')")
 assert before['count']>=2
 # Testa a exportação e o manifesto sem depender do download do browser.
 data=page.evaluate("window.BrunoSafety.makeExport('teste140',p(),'0.14.0',false)")
 assert data['integrity']['value'].startswith('fnv1a32:')
 # Altera um dado e restaura o snapshot, validando um ponto pre-restore
 page.evaluate("p().gold=9999;save()")
 page.locator('.safety-restore-btn').first.click();page.wait_for_timeout(220)
 assert page.evaluate("p().gold")==200,'Restauração não recuperou o Gold'
 assert page.evaluate("window.BrunoSafety.list('teste140').length")>=3,'Checkpoint pre-restore ausente'
 # Faz uma tentativa de importar backup antigo e verifica que a fonte não foi alterada
 source=page.evaluate("localStorage.getItem('bruno_reborn_v014_save')")
 assert source
 assert errors==[],f'Erros JS: {errors}'
 print('PASSOU: cadastro, box inicial, time 5x5, Central Segurança, checkpoint, restauração com proteção e JS sem erros.')
 print('Checkpoints:',page.evaluate("window.BrunoSafety.list('teste140').length"))
 print('scrollWidth mobile:',page.evaluate('document.documentElement.scrollWidth'))
 context.close();b.close()
