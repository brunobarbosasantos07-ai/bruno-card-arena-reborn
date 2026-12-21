/* Indicador real de instalação e atualização. Nenhum acesso aos dados de conta. */
(()=>{
 'use strict';
 const VERSION='0.32.15', ASSET_CACHE='bruno-reborn-mobile-assets-v1';
 const rows=window.BRUNO_OFFLINE_ASSETS, root=new URL('./',location.href);
 const panel=document.getElementById('bruno-offline');
 const status=panel.querySelector('[data-status]'), detail=panel.querySelector('[data-detail]'), progress=panel.querySelector('progress'), download=panel.querySelector('[data-download]'), update=panel.querySelector('[data-update]'), check=panel.querySelector('[data-check]');
 const onlineButton=panel.querySelector('[data-online]');
 let remoteVersion=null,checking=false,activationTimer=null;
 const notice=document.createElement('div');notice.hidden=true;notice.setAttribute('role','status');notice.style.cssText='position:fixed;z-index:99999;left:12px;right:12px;bottom:calc(78px + env(safe-area-inset-bottom,0px));max-width:440px;margin:auto;padding:12px;border:1px solid #d9ad58;border-radius:12px;background:#111e36;color:#fff0ca;box-shadow:0 8px 28px #0009;font:14px/1.4 system-ui';const message=document.createElement('span'),action=document.createElement('button');action.type='button';action.textContent='Atualizar agora';action.style.cssText='display:block;margin-top:8px;padding:8px 14px;border-radius:8px;border:1px solid #e7bd67;background:#e7bd67;color:#151b2c;font-weight:bold;cursor:pointer';notice.append(message,action);document.body.append(notice);
 function newer(version){if(typeof version!=='string'||!/^\d+(\.\d+){2}$/.test(version))return false;const a=version.split('.').map(Number),b=VERSION.split('.').map(Number);for(let i=0;i<3;i++){if(a[i]!==b[i])return a[i]>b[i];}return false;}
 function hideUpdate(){notice.hidden=true;update.hidden=true;if(onlineButton)onlineButton.hidden=true;}
 function showUpdate(version){if(!newer(version)){hideUpdate();return;}notice.hidden=false;message.textContent='Nova atualização'+(version?' V'+version:'')+' disponível! Seu progresso será mantido.';}
 function openFresh(){location.assign(new URL('reparar.html?boot='+Date.now(),root).href);}
 function applyUpdate(){if(!newer(remoteVersion)){hideUpdate();return;}if(busy){message.textContent='Conclua o download offline antes de atualizar.';return;}if(!canReload268()){message.textContent='Finalize a batalha ou sincronização para atualizar.';return;}if(!navigator.onLine){message.textContent='Conecte-se à internet para atualizar.';return;}if(!reg?.waiting){if(newer(remoteVersion))openFresh();return;}applying=true;action.disabled=true;update.disabled=true;set('Aplicando atualização','O jogo será reaberto no mesmo endereço.');message.textContent='Aplicando atualização…';reg.waiting.postMessage({type:'BRUNO_ACTIVATE'});activationTimer=setTimeout(()=>{applying=false;action.disabled=false;update.disabled=false;message.textContent='A ativação demorou. Tente atualizar novamente.';if(newer(remoteVersion))showUpdate(remoteVersion);else hideUpdate();},20000);}
 action.addEventListener('click',applyUpdate);
 function canReload268(){return !window.BrunoCloudBridge?.busy?.()&&!window.BrunoCloud?.busySync?.()&&!busy&&!applying;}
 function offerOnline268(version){remoteVersion=version;showUpdate(version);onlineButton.hidden=false;set('Versão nova encontrada','Site: V'+version+' · aplicativo: V'+VERSION+'. Toque em Abrir versão online se Aplicar atualização não aparecer.');}
 onlineButton?.addEventListener('click',()=>{if(!canReload268())return set('Finalize a atividade','Conclua o duelo ou a sincronização antes de atualizar.');if(!navigator.onLine)return set('Sem conexão','Conecte-se para abrir a versão online.');if(!confirm('Abrir a versão online? Faça isso após salvar ou exportar seu progresso. Nenhum dado será apagado.'))return;location.assign(new URL('reparar.html?boot='+Date.now(),root).href);});
 const bytes=rows.reduce((sum,a)=>sum+a[2],0), mb=n=>(n/1e6).toFixed(1).replace('.',',')+' MB';
 const key=a=>new URL(a[0],root).href+'?bruno_sha256='+a[1];
 let reg=null,busy=false,applying=false,refreshing=false,lastFailed=0;
 function set(t,d){status.textContent=t;detail.textContent=d;}
 async function workerVersion(){const worker=navigator.serviceWorker.controller;if(!worker)return null;return new Promise(resolve=>{const ch=new MessageChannel();const timer=setTimeout(()=>{ch.port1.close();resolve(null)},1800);ch.port1.onmessage=e=>{clearTimeout(timer);ch.port1.close();resolve(e.data?.version)};worker.postMessage({type:'BRUNO_VERSION'},[ch.port2]);});}
 async function inspect(){const c=await caches.open(ASSET_CACHE),keys=new Set((await c.keys()).map(r=>r.url));let count=0,size=0;const missing=[];for(const a of rows){if(keys.has(key(a))){count++;size+=a[2]}else missing.push(a);}progress.max=bytes;progress.value=size;return {count,size,missing};}
 async function shellReady(){const c=await caches.open('bruno-reborn-mobile-shell-'+VERSION);const paths=['./','manifest.webmanifest',...['style.css','v617-catalog.js','roster-balance.js','box-matrix.js','security.js','app.js','cloud.js','offline-assets.js','offline.js','offline.css'].map(p=>p+'?v='+VERSION)];const responses=await Promise.all(paths.map(p=>c.match(new URL(p,root).href)));if(!responses.every(Boolean))return false;for(let i=2;i<paths.length;i++){if(!(await responses[i].text()).includes('BRUNO_RELEASE_0263'))return false;}return true;}
 async function checkRemote262(){if(!navigator.onLine||applying||checking)return;checking=true;try{const r=await fetch(new URL('VERSAO.json?check='+Date.now(),root),{cache:'no-store'});if(r.ok){const remote=await r.json();if(newer(remote.version))offerOnline268(remote.version);else{remoteVersion=null;hideUpdate();}}}catch{}try{await reg?.update();}catch{}finally{checking=false;}await refresh();}
 async function refresh(){if(busy||refreshing||applying)return;refreshing=true;try{
  if(reg?.waiting&&newer(remoteVersion)){showUpdate(remoteVersion);if(onlineButton)onlineButton.hidden=true;if(!window.BrunoBootReady&&navigator.onLine){applying=true;reg.waiting.postMessage({type:'BRUNO_ACTIVATE'});set('Recuperando inicialização','Atualização de arquivos do jogo, sem apagar dados.');return;}set('Atualização disponível','Toque em Aplicar atualização fora de uma batalha para sair da versão antiga. Não apague os dados do navegador.');update.hidden=false;download.hidden=true;return;}
  hideUpdate();
  if(newer(remoteVersion)){offerOnline268(remoteVersion);return;}
  if(window.BrunoBootReady&&window.BrunoGameVersion!==VERSION){set('Arquivos divergentes','Versão do jogo diferente da interface. Faça backup, toque em Verificar e aplique a atualização.');download.hidden=true;return;}
  if(await workerVersion()!==VERSION){if(reg?.waiting&&navigator.onLine&&!newer(remoteVersion)&&canReload268()){reg.waiting.postMessage({type:'BRUNO_ACTIVATE'});set('Preparando o cache','A versão da página já está atualizada. Finalizando o cache offline.');return;}set('Preparando o aplicativo','Se estiver online, aguarde a ativação ou toque em verificar.');download.hidden=true;return;}
  const i=await inspect(),shell=await shellReady();
  if(i.count===rows.length&&shell){set('Pronto para jogar offline','Todos os '+rows.length.toLocaleString('pt-BR')+' recursos e o jogo estão salvos neste aparelho. Faça backups do progresso.');download.hidden=true;}
  else {set('Offline incompleto',`${i.count.toLocaleString('pt-BR')}/${rows.length.toLocaleString('pt-BR')} recursos · ${mb(i.size)} de ${mb(bytes)}.${lastFailed?` ${lastFailed} falha(s) na última tentativa. Verifique espaço e conexão.`:''} Mantenha o app aberto para concluir.`);download.hidden=false;download.disabled=!navigator.onLine;download.textContent=i.count?'Completar download offline':'Baixar jogo para offline';}
 }catch(e){set('Não foi possível verificar','Confira o espaço disponível e tente novamente com internet.');download.hidden=false;download.disabled=!navigator.onLine;}finally{refreshing=false;}}
 async function start(){if(busy||applying||await workerVersion()!==VERSION)return;busy=true;download.disabled=true;check.disabled=true;
 try{try{await navigator.storage?.persist?.()}catch{} const before=await inspect();let done=before.count,size=before.size,failed=0,next=0;const missing=before.missing;
  const show=()=>{progress.value=size;set('Baixando para jogar offline',`${done.toLocaleString('pt-BR')}/${rows.length.toLocaleString('pt-BR')} · ${mb(size)} de ${mb(bytes)}${failed?' · '+failed+' falhas':''}. Não feche o aplicativo.`);};show();
  const cache=await caches.open(ASSET_CACHE);
  await Promise.all(Array.from({length:4},async()=>{while(next<missing.length&&navigator.onLine){const a=missing[next++];try{const r=await fetch(new URL(a[0],root),{cache:'no-store'});if(!r.ok||!(await cache.match(key(a))))throw Error('Falha de cache');done++;size+=a[2];}catch(e){failed++;}show();}}));lastFailed=failed;
 }catch(e){set('Download interrompido','Libere espaço e tente novamente. O que já foi baixado será reaproveitado.');}
 finally{busy=false;check.disabled=false;download.disabled=false;await refresh();}}
 download.addEventListener('click',start);
 update.addEventListener('click',applyUpdate);
 check.addEventListener('click',checkRemote262);
 if(!('serviceWorker'in navigator)||!window.isSecureContext||!('caches'in window)){set('Offline precisa de HTTPS','A versão por IP do computador continua disponível, mas a instalação offline exige o endereço HTTPS (ou localhost no PC).');download.hidden=true;check.hidden=true;return;}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(applying){clearTimeout(activationTimer);location.replace(new URL('./',root).href);return;}if(!newer(remoteVersion))hideUpdate();refresh();});
 (async()=>{const current=await navigator.serviceWorker.getRegistration(root.href);if(current&&current.active?.scriptURL===new URL('service-worker.js',root).href&&current.updateViaCache==='none')return current;if(current&&!navigator.onLine)return current;return navigator.serviceWorker.register('./service-worker.js',{updateViaCache:'none'});})().then(r=>{reg=r;const watch=w=>w?.addEventListener('statechange',()=>{if(['installed','activated','redundant'].includes(w.state))refresh();});r.addEventListener('updatefound',()=>watch(r.installing));watch(r.installing);refresh();if(navigator.onLine)checkRemote262();}).catch(()=>{set('Falha na instalação','Confira a conexão, o espaço livre e se o endereço usa HTTPS. Reabra para tentar de novo.');});
 window.addEventListener('online',()=>{refresh();checkRemote262();});window.addEventListener('offline',refresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!busy){refresh();if(navigator.onLine)checkRemote262();}});
 setInterval(()=>{if(!document.hidden)checkRemote262();},45000);window.addEventListener('focus',checkRemote262);
 panel.addEventListener('toggle',()=>{if(panel.open)refresh();});
})();

/* BRUNO_RELEASE_0263 */
