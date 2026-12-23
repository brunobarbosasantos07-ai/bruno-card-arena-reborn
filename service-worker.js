/* Bruno Reborn 0.32.25: shell atômico, recursos por hash, sem tocar nos saves. */
'use strict';
const VERSION='0.32.25';
const SHELL='bruno-reborn-mobile-shell-'+VERSION;
const ASSET_CACHE='bruno-reborn-mobile-assets-v1';
const root=new URL('./',self.location.href);
const abs=p=>new URL(p,root).href;
importScripts('./offline-assets.js?v='+VERSION);
const assets=new Map(BRUNO_OFFLINE_ASSETS.map(([path,hash,size])=>[new URL(path,root).pathname,{path,hash,size}]));
const core=['./','manifest.webmanifest',...['style.css','v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js','cloud.js','offline-assets.js','offline.js','offline.css'].map(p=>p+'?v='+VERSION)];
core.push(...Array.from({length:8},(_,i)=>'assets/ranked-hd/rank-'+i+'.svg?v='+VERSION));
core.push('assets/ranked-hd/rank-8.webp?v='+VERSION);
const assetKey=a=>abs(a.path)+'?bruno_sha256='+a.hash;
const hex=buf=>Array.from(new Uint8Array(buf),n=>n.toString(16).padStart(2,'0')).join('');
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(SHELL);
 await cache.addAll(core.map(p=>new Request(abs(p),{cache:'reload'})));
 const page=await cache.match(abs('./'));if(!page||!(await page.text()).includes('app.js?v='+VERSION))throw Error('Publicação do novo shell ainda incompleta');
 const game=await cache.match(abs('app.js?v='+VERSION));if(!game||!(await game.text()).includes("const VERSION='"+VERSION+"';"))throw Error('Código do jogo ainda não atualizado');
 for(const path of core.filter(p=>/\.(js|css)\?/.test(p))){const response=await cache.match(abs(path));if(!response||!(await response.text()).includes('BRUNO_RELEASE_0263'))throw Error('Arquivo divergente: '+path);}
 for(const path of ['cloud.js','offline.js','style.css']){const res=await cache.match(abs(path+'?v='+VERSION));if(!res||!(await res.text()).includes(VERSION))throw Error('Versão divergente: '+path);}
 const emblems=BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/guild-emblems/'));if(emblems.length!==30)throw Error('Manifesto de emblemas ainda incompleto');
 const pass=BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/pass266/'));if(pass.length!==12)throw Error('Manifesto do passe incompleto');
 const jjkPass=BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/pass-jujutsu/'));if(jjkPass.length!==6)throw Error('Artes do passe Jujutsu incompletas');
 for(const [path] of [...pass,...jjkPass,...emblems.filter(a=>a[0]==='assets/guild-emblems/passe-jujutsu.webp'||["assets/guild-emblems/arlequina-rubi.webp","assets/guild-emblems/akatsuki.webp","assets/guild-emblems/super-saiyajins.webp","assets/guild-emblems/nazarick.webp","assets/guild-emblems/chapeus-de-palha.webp","assets/guild-emblems/gotei-13.webp","assets/guild-emblems/konoha.webp","assets/guild-emblems/pleiades.webp"].includes(a[0]))]){const a=assets.get(new URL(path,root).pathname),response=await getAsset(new Request(abs(path)),a);if(!response.ok)throw Error('Arte do passe indisponível: '+path);}
 const bc280=BRUNO_OFFLINE_ASSETS.filter(a=>/^assets\/blackclover\/bc-.*_v0280\.webp$/.test(a[0]));if(bc280.length!==96)throw Error('Manifesto Black Clover incompleto');
 const jjk=BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/jjk/')||a[0].startsWith('assets/trophies273/'));if(jjk.length!==140)throw Error('Manifesto Jujutsu incompleto');
 for(const [path] of jjk.filter(a=>a[0].startsWith('assets/trophies273/')||/jjk-(gojo|sukuna)_nemesis/.test(a[0]))){const a=assets.get(new URL(path,root).pathname),response=await getAsset(new Request(abs(path)),a);if(!response.ok)throw Error('Arte de lançamento indisponível: '+path);}
 const refreshed=BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/naruto-refresh/'));
 if(refreshed.length!==6)throw Error('Manifesto Tobi/Konan incompleto');
 for(const [path] of refreshed){const a=assets.get(new URL(path,root).pathname),response=await getAsset(new Request(abs(path)),a);if(!response.ok)throw Error('Arte Tobi/Konan indisponível: '+path);}
 const exp3213=BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/expansion3213/'));if(exp3213.length!==124||new Set(exp3213.map(a=>a[0])).size!==124)throw Error('Manifesto de expansão incompleto');for(const [path] of exp3213.filter(a=>/cover\.webp$|trophy\.png$/.test(a[0]))){const a=assets.get(new URL(path,root).pathname),response=await getAsset(new Request(abs(path)),a);if(!response.ok)throw Error('Arte sazonal indisponível: '+path);}
 const arcanjo3221=BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/arcanjo/'));if(arcanjo3221.length!==2)throw Error('Artes Arcanjo incompletas');for(const [path] of arcanjo3221){const response=await getAsset(new Request(abs(path)),assets.get(new URL(path,root).pathname));if(!response.ok)throw Error('Arte Arcanjo indisponível: '+path);}
 const approved328=BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/approved328/'));
 if(approved328.length!==18||new Set(approved328.map(a=>a[0])).size!==18)throw Error('Manifesto V32.8 incompleto');
 for(const [path] of approved328){const a=assets.get(new URL(path,root).pathname),response=await getAsset(new Request(abs(path)),a);if(!response.ok)throw Error('Arte V32.8 indisponível: '+path);}
 if(!self.registration.active)await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // A versão anterior permanece até que esta esteja instalada e ativada.
 await self.clients.claim();
 // Remover somente entradas de retratos substituídos do cache de recursos, sem tocar no armazenamento de contas.
 try{const c=await caches.open(ASSET_CACHE);const allowed=new Set(BRUNO_OFFLINE_ASSETS.map(([path,hash])=>abs(path)+'?bruno_sha256='+hash));for(const r of await c.keys()){const u=new URL(r.url);if(u.origin===root.origin&&u.pathname.startsWith(root.pathname+'assets/')&&u.searchParams.has('bruno_sha256')&&!allowed.has(r.url))await c.delete(r);}}catch{}
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k!==SHELL&&(k.startsWith('bruno-reborn-mobile-shell-')||k.startsWith('bruno-reborn-anime-')||k.startsWith('bruno-reborn-heroes-'))).map(k=>caches.delete(k)));
})()));
self.addEventListener('message',e=>{
 if(e.data?.type==='BRUNO_ACTIVATE')e.waitUntil(self.skipWaiting());
 if(e.data?.type==='BRUNO_VERSION')e.ports[0]?.postMessage({version:VERSION});
});
// Apenas extensoes conhecidas, e sempre com tamanho e SHA-256 verificados.
const imageTypes={webp:'image/webp',png:'image/png',svg:'image/svg+xml'};
async function getAsset(req,a){
 const key=assetKey(a);let c=null;
 try{c=await caches.open(ASSET_CACHE);const hit=await c.match(key);if(hit)return hit;}catch(e){/* Cache indisponivel nao impede jogar online. */}
 try{
  const res=await fetch(new Request(abs(a.path),{cache:'no-cache',credentials:'same-origin'}));
  const expected=imageTypes[a.path.split('.').pop().toLowerCase()];
  if(!res.ok||!expected)throw Error('Recurso indisponível');
  const buf=await res.arrayBuffer();
  if(buf.byteLength!==a.size||hex(await crypto.subtle.digest('SHA-256',buf))!==a.hash)throw Error('Versão do recurso divergente');
  // O hash autentica o arquivo do manifesto; corrija MIME incorreto do servidor local.
  const verified=new Response(buf,{status:200,headers:{'Content-Type':expected}});
  try{if(c)await c.put(key,verified.clone());}catch(e){/* Quota cheia: exibir online, offline continua incompleto. */}
  return verified;
 }catch(e){return new Response('Recurso offline indisponível. Conecte-se e complete a instalação.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});}
}
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 if(req.mode==='navigate'&&!u.searchParams.has('boot')&&(u.pathname===root.pathname||u.pathname===new URL('index.html',root).pathname)){
  e.respondWith((async()=>{const c=await caches.open(SHELL);return await c.match(abs('./'))||fetch(req);})());return;
 }
 const a=assets.get(u.pathname);if(a){e.respondWith(getAsset(req,a));return;}
 if(core.some(p=>abs(p)===u.href)){e.respondWith((async()=>{const c=await caches.open(SHELL);return await c.match(req)||fetch(req);})());}
});
