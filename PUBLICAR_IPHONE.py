"""Publica arquivos do jogo e API, sem dados locais ou credenciais."""
import json, os, shutil, subprocess, tempfile, secrets, urllib.request, urllib.error
from pathlib import Path
ROOT=Path(__file__).resolve().parent
CONFIG=Path.home()/'.bruno-reborn-pages.json'
PROJECT='bruno-card-arena-reborn'
DB='bruno-arena-cloud'
CORE=('index.html','app.js','security.js','cloud.js','v617-catalog.js','roster-balance.js','box-matrix.js','arena-audio24.js','arena-fx-signatures.js','style.css','manifest.webmanifest','service-worker.js','offline-assets.js','offline.js','offline.css','_headers','_routes.json','404.html')
def run(npx,*args,cwd=ROOT):
    subprocess.run([npx,'--yes','wrangler@4',*args],cwd=cwd,shell=(os.name=='nt'),check=True)
def main():
    print('V0.24.11 - Cloud piloto. Leia TUTORIAL_NUVEM_V02411.txt antes de publicar.\nMantenha seus backups. Nao apague dados do navegador.')
    npx=shutil.which('npx.cmd' if os.name=='nt' else 'npx')
    if not npx:
        print('Instale Node.js LTS em https://nodejs.org/'); return 1
    name=input(f'Nome do projeto Pages [{PROJECT}]: ').strip().lower() or PROJECT
    if name!=PROJECT:
        print('Esta versao sincroniza apenas no endereco oficial. Publicacao cancelada.');return 1
    if input('Este projeto ainda nao existe na sua conta Cloudflare? (S/N): ').strip().lower()!='n':
        print('Use o projeto existente. Publicacao cancelada.');return 1
    if input('Publicar ou atualizar este mesmo projeto? (S/N): ').strip().lower()!='s':return 0
    if input('Ja criou o D1 bruno-arena-cloud e vinculou BRUNO_DB em Production? (S/N): ').strip().lower()!='s':
        print('Configure o banco seguindo o tutorial. Nada publicado.');return 1
    try:
        # Existing production D1 is preserved; no schema execution on update.
        with tempfile.TemporaryDirectory(prefix='bruno-cloud-') as tmp:
            base=Path(tmp);dest=base/'dist';dest.mkdir()
            for f in CORE:shutil.copy2(ROOT/f,dest/f)
            shutil.copytree(ROOT/'assets',dest/'assets')
            shutil.copytree(ROOT/'functions',base/'functions')
            run(npx,'pages','deploy','dist','--project-name',name,'--branch','main',cwd=base)
        CONFIG.write_text(json.dumps({'project':name}),encoding='utf-8')
        print('Publicacao enviada. Verificando API de nuvem sem enviar nenhum save...')
        req=urllib.request.Request(f'https://{PROJECT}.pages.dev/api/cloud',data=b'{"action":"read"}',headers={'Content-Type':'application/json','Authorization':'Bearer '+secrets.token_hex(32)},method='POST')
        try:
            with urllib.request.urlopen(req,timeout=20) as res: print('Resposta inesperada da API:',res.status)
        except urllib.error.HTTPError as e:
            if e.code==404:
                try:
                    if json.loads(e.read()).get('error')=='Chave não encontrada':
                        print('API e banco acessiveis. Teste com conta ficticia antes de vincular saves reais.');return 0
                except Exception:pass
            print('API ainda nao confirmada. HTTP',e.code,'Confira o binding BRUNO_DB em Production e a publicacao. Nenhum save foi enviado neste teste.');return 2
        except OSError as e:print('Nao foi possivel confirmar a API:',e);return 2
        return 2
    except (subprocess.CalledProcessError,OSError) as e:
        print('Etapa nao concluida:',e,'\nConfira login, D1 e projeto. Nenhum save local foi enviado pelo publicador.');return 1
if __name__=='__main__':raise SystemExit(main())
