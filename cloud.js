/* V0.24.11 — Sincronização opt-in por chave privada. */
(()=>{
'use strict';
const PREFIX='bruno_cloud_v1_',bridge=window.BrunoCloudBridge,panel=document.getElementById('bruno-cloud');
if(!panel)return;if(!bridge||!window.BrunoBootReady){const st=panel.querySelector('[data-cloud-status]'),dt=panel.querySelector('[data-cloud-detail]');if(st)st.textContent='Jogo não inicializado';if(dt)dt.textContent='Acesse a versão de recuperação sem apagar os dados locais.';return;}
const supported=location.protocol==='https:'&&location.hostname==='bruno-card-arena-reborn.pages.dev';
const $=s=>panel.querySelector(s),status=$('[data-cloud-status]'),detail=$('[data-cloud-detail]'),buttons=$('[data-cloud-actions]');
let running=false,timer=null,conflict=null,lastUser='',message='', lastStatus='';
const normalizeKey=s=>String(s||'').trim().toLowerCase().replace(/[\s-]/g,'');
const readMeta=user=>{try{const m=JSON.parse(localStorage.getItem(PREFIX+user)||'null');return m&&/^[a-f0-9]{64}$/.test(m.token)?m:null}catch{return null}};
const setMeta=(user,m)=>localStorage.setItem(PREFIX+user,JSON.stringify(m));
const hash=async p=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(p)))),x=>x.toString(16).padStart(2,'0')).join('');
const summary=p=>`NV ${p.playerLevel} · ${Object.values(p.heroes||{}).filter(x=>x?.owned).length} cartas diferentes · ${p.gold} Gold · ${Number(p.economy24?.essence)||0} essências universais`;
function show(s,d){lastStatus=s;message=d||'';status.textContent=s;detail.textContent=message;}
function button(text,fn){const b=document.createElement('button');b.type='button';b.textContent=text;b.disabled=running;b.addEventListener('click',()=>run(fn));buttons.append(b);}
function draw(){const u=bridge.user(),m=u&&readMeta(u);buttons.replaceChildren();if(!supported){show('Use o site oficial','Abra bruno-card-arena-reborn.pages.dev nos dois aparelhos. O servidor local continua independente.');return;}
 if(!u){show('Conta não conectada','Entre na conta local ou digite uma nova senha no campo de login (8 caracteres) e toque em Recuperar com chave.');button('Recuperar com chave',restore);return;}
 if(bridge.admin()){show('Conta de teste','Administrador local não pode sincronizar.');return;}
 if(!m){if(!lastStatus||lastUser!==u)show('Nuvem não ativada','Ative no aparelho que tem o progresso correto, ou vincule usando a chave do outro aparelho.');button('Ativar nuvem',create);button('Vincular outro aparelho',link);return;}
 if(!lastStatus||lastUser!==u)show('Nuvem vinculada','A sincronização será verificada automaticamente.');
 button('Sincronizar agora',()=>sync(u));button('Alterar vinculação da nuvem',()=>link(true));button('Mostrar chave privada',()=>{prompt('Guarde esta chave em local seguro. Não envie a outras pessoas. Ela permite acessar seu save.',m.token);});
 if(conflict?.user===u){button('Resolver conflito',()=>sync(u,true));}
}
function changedUser(){const u=bridge.user();if(u!==lastUser){lastUser=u;conflict=null;lastStatus='';draw();if(u&&readMeta(u))schedule(200);}}
function schedule(delay=2500){if(!supported)return;clearTimeout(timer);timer=setTimeout(()=>{const u=bridge.user();if(u&&readMeta(u)&&!conflict&&!running)run(()=>sync(u));},delay);}
async function api(token,action,body={}){if(!supported)throw Error('Use o endereço oficial.');const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),15000);try{const r=await fetch('/api/cloud',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({action,...body}),cache:'no-store',credentials:'same-origin',signal:ctrl.signal});let data;try{data=await r.json()}catch{throw Error('Servidor da nuvem ainda não disponível.');}if(!r.ok){const e=Error(data.error||'Falha da nuvem');e.status=r.status;throw e;}if(!data.profile||!Number.isSafeInteger(data.revision))throw Error('Resposta inválida da nuvem.');return data;}finally{clearTimeout(t);}}
async function run(fn){if(running)return;running=true;draw();try{await fn();}catch(e){show('Nuvem: atenção',e?.message||'Sem conexão. Seu progresso local foi mantido.');}finally{running=false;draw();if(!conflict)bridge.recoverGold?.();}}
function capture(u){if(bridge.user()!==u||bridge.busy())throw Error('Finalize a batalha, seleção ou personalização do perfil antes de sincronizar.');return bridge.snapshot();}
async function unchanged(u,snap){return bridge.user()===u&&!bridge.busy()&&JSON.stringify(bridge.snapshot())===JSON.stringify(snap);}
async function record(u,token,r,base){setMeta(u,{token,revision:r.revision,base:await hash(base),updated:r.updated});}
function success(r){conflict=null;show('Sincronizado','Última versão na nuvem: '+new Date(r.updated).toLocaleString('pt-BR'));}
async function create(){const u=bridge.user(),s=capture(u);if(readMeta(u))return sync(u);if(!confirm('Ativar a nuvem usando o progresso deste aparelho? Faça isso somente no aparelho que tem seu save correto.'))return;const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
 // Persist the key first, so a lost response cannot orphan the cloud save.
 setMeta(u,{token,revision:0,base:null,updated:null});try{const r=await api(token,'create',{player:u,profile:s});await record(u,token,r,s);success(r);}catch(e){show('Ativação pendente','Chave guardada. Toque em Sincronizar agora para tentar novamente. '+e.message);throw e;}}
async function link(replace=false){
 const u=bridge.user(),s=capture(u),oldRaw=localStorage.getItem(PREFIX+u),old=readMeta(u);
 if(old&&!replace)throw Error('Esta conta já está vinculada.');
 const token=normalizeKey(prompt(replace?'Cole a chave privada do aparelho com o progresso correto. A chave atual só será trocada depois da confirmação.':'Cole a chave privada gerada no outro aparelho.'));
 if(!token)return;
 if(!/^[a-f0-9]{64}$/.test(token))throw Error('Chave inválida.');
 if(old?.token===token){show('Chave já vinculada','Esta é a chave atual. Use Sincronizar agora.');return;}
 // Read only: a different key never receives the local profile during linking.
 const r=await api(token,'read');
 if(r.player!==u)throw Error('A chave pertence a outra conta. Entre com o mesmo nome de jogador da conta vinculada.');
 if(!await unchanged(u,s)||localStorage.getItem(PREFIX+u)!==oldRaw)throw Error('Seu progresso ou vínculo mudou. Tente novamente.');
 const msg=(replace?'Alterar vinculação da nuvem?':'Vincular esta conta à nuvem?')+'\nNESTE APARELHO: '+summary(s)+'\nNA NUVEM (chave informada): '+summary(r.profile)+'\nÚltimo save remoto: '+new Date(r.updated).toLocaleString('pt-BR')+'\n\nOK: recuperar o progresso da nuvem neste aparelho. O save anterior será protegido no histórico local. A nuvem antiga não será apagada. Cancelar: manter tudo como está.';
 if(!confirm(msg))return;
 if(!await unchanged(u,s)||localStorage.getItem(PREFIX+u)!==oldRaw)throw Error('Seu progresso ou vínculo mudou. Tente novamente.');
 // Save previous binding before changing it; no write to either remote save.
 if(old)localStorage.setItem('bruno_cloud_previous_v1_'+u,oldRaw);
 // A pending link with a real revision cannot create a new remote save, and a missing base
 // forces conflict resolution if interrupted before committing the normalized profile.
 const pending={token,revision:r.revision,base:null,updated:r.updated};
 setMeta(u,pending);
 let applied=false;
 try{applied=bridge.apply(u,r.profile);}catch(e){
  // The bridge may have committed before throwing; leave pending, never upload automatically.
  conflict={user:u};throw Error('Recuperação interrompida. Verifique seu progresso e resolva o conflito antes de sincronizar.');
 }
 if(!applied){
  try{if(oldRaw===null)localStorage.removeItem(PREFIX+u);else localStorage.setItem(PREFIX+u,oldRaw);}catch{conflict={user:u};throw Error('Não foi possível restaurar a vinculação anterior. Não sincronize antes de verificar o save.');}
  throw Error('Não foi possível proteger ou gravar o save local. O vínculo anterior foi mantido.');
 }
 try{await record(u,token,r,bridge.snapshot());}catch{conflict={user:u};throw Error('Progresso recuperado, mas o vínculo não foi concluído. Verifique e resolva o conflito antes de sincronizar.');}
 success(r);
}
async function restore(){if(bridge.user())return;const token=normalizeKey(prompt('Cole a chave privada da conta que deseja recuperar.'));if(!token)return;if(!/^[a-f0-9]{64}$/.test(token))throw Error('Chave inválida.');const r=await api(token,'read');if(bridge.user())return;if(bridge.exists(r.player))throw Error('Já existe uma conta local com esse nome. Entre nela e use Vincular outro aparelho.');if(!confirm('Recuperar '+r.profile.name+'?\n'+summary(r.profile)))return;const pass=document.getElementById('authPass')?.value||'';if(pass.length<8)throw Error('Use pelo menos 8 caracteres.');if(!await bridge.restore(r.player,r.profile,pass))throw Error('Não foi possível criar a conta local.');await record(r.player,token,r,bridge.snapshot());lastUser=r.player;success(r);}
async function sync(u,resolve=false){const m=readMeta(u);if(!m)return;const s=capture(u),localHash=await hash(s);let remote;try{remote=await api(m.token,'read');}catch(e){if(e.status===404&&m.revision===0&&m.base===null){remote=await api(m.token,'create',{player:u,profile:s});await record(u,m.token,remote,s);success(remote);return;}throw e;}
 if(remote.player!==u)throw Error('A chave não corresponde a esta conta.');if(!await unchanged(u,s)){schedule(1000);return;}
 const rh=await hash(remote.profile);if(localHash===rh){await record(u,m.token,remote,s);success(remote);return;}
 if(!await unchanged(u,s))return;
 if(m.revision===remote.revision&&m.base===localHash){success(remote);return;}
 if(m.revision===remote.revision&&m.base){const r=await api(m.token,'write',{player:u,revision:m.revision,profile:s});await record(u,m.token,r,s);success(r);return;}
 if(m.base&&m.base===localHash){if(!bridge.apply(u,remote.profile))throw Error('Não foi possível proteger ou gravar a cópia local.');await record(u,m.token,remote,bridge.snapshot());success(remote);return;}
 conflict={user:u};show('Conflito: escolha necessária','Local: '+summary(s)+' | Nuvem: '+summary(remote.profile)+'. Nenhum progresso foi substituído.');if(!resolve)return;
 const choice=prompt('Os dois aparelhos têm alterações diferentes. Não somamos moedas ou cartas automaticamente.\nLOCAL: '+summary(s)+'\nNUVEM: '+summary(remote.profile)+'\nDigite LOCAL para manter o aparelho ou NUVEM para recuperar a cópia remota. Cancelar mantém ambos.');
 if(choice===null)return;const c=choice.trim().toUpperCase();if(!['LOCAL','NUVEM'].includes(c))return;
 if(!await unchanged(u,s))throw Error('O progresso mudou. Tente novamente.');
 if(c==='LOCAL'){if(!bridge.checkpoint(u))throw Error('Não foi possível guardar a cópia local.');const r=await api(m.token,'write',{player:u,revision:remote.revision,profile:s});await record(u,m.token,r,s);success(r);}else{if(!bridge.apply(u,remote.profile))throw Error('Não foi possível guardar a cópia local.');await record(u,m.token,remote,bridge.snapshot());success(remote);}}

// Ranking: public summary of cloud-linked, consenting players active in the last 90 seconds.
let rankingData=null,rankingError='',rankingBusy=false;
const rankKey=u=>PREFIX+'ranking_'+u;
const rankEnabled=u=>{try{return localStorage.getItem(rankKey(u))==='yes'}catch{return false}};
const rankEscape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rankingMarkup(){const u=bridge.user(),m=u&&readMeta(u),enabled=u&&rankEnabled(u),r=rankingData;const list=(items,guild)=>items?.length?'<ol>'+items.map(x=>'<li><span>'+ (guild&&x.emblem?'<img src="assets/guild-emblems/'+rankEscape(x.emblem)+'.webp" alt="">':'')+rankEscape(x.name)+(guild?'<small>'+rankEscape(x.owner)+'</small>':'')+'</span><b>'+Number(guild?x.points:x.level).toLocaleString('pt-BR')+(guild?' PCG':' NV')+'</b></li>').join('')+'</ol>':'<p>Nenhum participante online.</p>';return '<h3>🏆 Ranking global</h3><p class="rank-online2435">'+(!supported?'Disponível no site oficial.':rankingError?rankEscape(rankingError):r?r.online+' participante(s) online':'Consultando servidor…')+'</p>'+(!supported?'<a href="https://bruno-card-arena-reborn.pages.dev/">Abrir site oficial</a>':u&&!bridge.admin()?m?'<button type="button" data-rank-action="toggle" class="solid-btn muted">'+(enabled?'Sair do ranking':'Participar do ranking')+'</button>':'<p>Vincule sua conta à nuvem para participar.</p>':'')+'<h4>TOP GUILDAS · PCG MENSAL</h4>'+list(r?.guilds,true)+'<h4>TOP PLAYERS · NÍVEL</h4>'+list(r?.players,false)+'<small>Contas vinculadas e participantes online. Dados do último save sincronizado; ranking comunitário, sem validação competitiva no servidor.</small>';}
function refreshRankUI(){document.querySelectorAll('[data-global-ranking]').forEach(el=>{el.innerHTML=rankingMarkup()});}
async function rankRequest(action,token){const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),9000);try{const res=await fetch('/api/ranking'+(action?'?action='+action:''),{method:action?'POST':'GET',headers:action?{'Authorization':'Bearer '+token}:{},cache:'no-store',credentials:'same-origin',signal:ctrl.signal});if(!res.ok)throw Error('Ranking temporariamente indisponível');return await res.json();}finally{clearTimeout(t)}}
async function rankRefresh(){if(!supported||rankingBusy||document.hidden||!navigator.onLine)return;rankingBusy=true;try{const u=bridge.user(),m=u&&readMeta(u);if(m&&!bridge.admin()&&rankEnabled(u))await rankRequest('ping',m.token);rankingData=await rankRequest();rankingError='';}catch(e){rankingData=null;rankingError=e?.message==='Ranking temporariamente indisponível'?e.message:'Sem conexão com o ranking.';}finally{rankingBusy=false;refreshRankUI();}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-rank-action="toggle"]');if(!b)return;const u=bridge.user(),m=u&&readMeta(u);if(!m||bridge.admin()||rankingBusy)return;const enabled=rankEnabled(u);if(!enabled&&!confirm('Participar do ranking global? Seu nome de jogador, nível, nome e escudo da guilda e PCG mensal ficarão visíveis aos demais participantes enquanto estiver online. Nenhuma senha, chave privada, moeda ou inventário será publicado.'))return;b.disabled=true;try{if(enabled){localStorage.removeItem(rankKey(u));await rankRequest('leave',m.token);}else{await rankRequest('ping',m.token);localStorage.setItem(rankKey(u),'yes');}await rankRefresh();}catch{rankingError='Ranking temporariamente indisponível';refreshRankUI();}finally{b.disabled=false;}});
if(supported){setInterval(rankRefresh,30000);window.addEventListener('online',rankRefresh);window.addEventListener('focus',rankRefresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden)rankRefresh()});}

window.BrunoCloud={rankingMarkup,busySync:()=>running,walletReady:()=>!running&&!conflict&&lastStatus==='Sincronizado',saved:()=>{if(bridge.user()&&readMeta(bridge.user())&&!conflict){show('Alterações locais','Aguardando sincronização.');schedule();}},changedUser};
window.addEventListener('offline',()=>{if(bridge.user()&&readMeta(bridge.user())&&!conflict)show('Offline · salvo no aparelho','A sincronização será retomada ao conectar.');});window.addEventListener('online',()=>schedule(100));window.addEventListener('focus',()=>{changedUser();schedule(100);});document.addEventListener('visibilitychange',()=>{if(!document.hidden){changedUser();schedule(100);}});setInterval(()=>{changedUser();const u=bridge.user();if(u&&readMeta(u)&&!running&&!conflict&&navigator.onLine&&!bridge.busy())run(()=>sync(u));},20000);changedUser();draw();rankRefresh();
})();
