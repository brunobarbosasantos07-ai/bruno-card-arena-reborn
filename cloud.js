/* V0.24.11 — Sincronização opt-in por chave privada. */
(()=>{
'use strict';
const PREFIX='bruno_cloud_v1_',bridge=window.BrunoCloudBridge,panel=document.getElementById('bruno-cloud');
if(!panel)return;if(!bridge||!window.BrunoBootReady){const st=panel.querySelector('[data-cloud-status]'),dt=panel.querySelector('[data-cloud-detail]');if(st)st.textContent='Jogo não inicializado';if(dt)dt.textContent='Acesse a versão de recuperação sem apagar os dados locais.';return;}
const CLIENT_VERSION='0.30.11';
const supported=location.protocol==='https:'&&location.hostname==='bruno-card-arena-reborn.pages.dev';
const $=s=>panel.querySelector(s),status=$('[data-cloud-status]'),detail=$('[data-cloud-detail]'),buttons=$('[data-cloud-actions]');
let running=false,timer=null,conflict=null,lastUser='',message='',lastStatus='',queued=false,upgradeRequired=false;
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
function changedUser(){const u=bridge.user();if(u!==lastUser){lastUser=u;conflict=null;lastStatus='';queued=false;draw();if(u&&readMeta(u))schedule(200);}}
function schedule(delay=2500){if(!supported||upgradeRequired)return;clearTimeout(timer);timer=setTimeout(()=>{const u=bridge.user();if(!u||!readMeta(u)||conflict||!navigator.onLine)return;if(running||bridge.busy()){queued=true;return;}queued=false;run(()=>sync(u));},delay);}
async function api(token,action,body={}){if(!supported)throw Error('Use o endereço oficial.');const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),15000);try{const r=await fetch('/api/cloud',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({action,clientVersion:CLIENT_VERSION,...body}),cache:'no-store',credentials:'same-origin',signal:ctrl.signal});let data;try{data=await r.json()}catch{throw Error('Servidor da nuvem ainda não disponível.');}if(!r.ok){const e=Error(data.error||'Falha da nuvem');e.status=r.status;throw e;}if(!data.profile||!Number.isSafeInteger(data.revision))throw Error('Resposta inválida da nuvem.');return data;}finally{clearTimeout(t);}}
async function run(fn){if(running)return;running=true;draw();try{await fn();}catch(e){if(e?.status===426){upgradeRequired=true;show('Atualização obrigatória',e.message+' Seu save local está preservado.');}else if(e?.status===409){conflict=null;queued=true;show('Nuvem atualizada por outro aparelho','Uma nova revisão será consultada. Nenhum save foi sobrescrito.');}else show('Nuvem: atenção',e?.message||'Sem conexão. Seu progresso local foi mantido.');}finally{running=false;draw();if(!conflict&&!upgradeRequired)bridge.recoverGold?.();if(queued&&!conflict&&!upgradeRequired){queued=false;schedule(1200);}}}
function capture(u){if(bridge.user()!==u||bridge.busy())throw Error('Finalize a batalha, seleção ou personalização do perfil antes de sincronizar.');return bridge.snapshot();}
async function unchanged(u,snap){return bridge.user()===u&&!bridge.busy()&&JSON.stringify(bridge.snapshot())===JSON.stringify(snap);}
const comparableHash268=p=>hash(bridge.migrationComparable(p));
async function record(u,token,r,local){setMeta(u,{token,revision:r.revision,base:await hash(r.profile),baseLocal:await hash(local),baseLocalComparable:await comparableHash268(local),updated:r.updated});}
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
async function sync(u,resolve=false){const m=readMeta(u);if(!m)return;if(upgradeRequired){show('Atualização obrigatória','Atualize o jogo nos dois aparelhos antes de sincronizar. Seu save local está preservado.');return;}const s=capture(u),localHash=await hash(s),localComparable=await comparableHash268(s);let remote;try{remote=await api(m.token,'read');}catch(e){if(e.status===404&&m.revision===0&&m.base===null){remote=await api(m.token,'create',{player:u,profile:s});await record(u,m.token,remote,s);success(remote);return;}throw e;}
 if(remote.player!==u)throw Error('A chave não corresponde a esta conta.');if(!await unchanged(u,s)){schedule(1000);return;}
 const rh=await hash(remote.profile);if(localHash===rh){await record(u,m.token,remote,s);success(remote);return;}
 if(!await unchanged(u,s))return;
 // Equivalence is limited to the approved level migration and its incidental timestamp.
 if(bridge.migrationComparable(s)===bridge.migrationComparable(remote.profile)){
  if(remote.profile.levelReset266?.done){await record(u,m.token,remote,s);success(remote);return;}
  if(!await unchanged(u,s))return;const r=await api(m.token,'write',{player:u,revision:remote.revision,profile:s});await record(u,m.token,r,s);success(r);return;
 }
 // Same confirmed server revision: upload local changes, including normalized recovery data.
 const localUnchanged=!!m.base&&((m.baseLocal||m.base)===localHash||!!m.baseLocalComparable&&m.baseLocalComparable===localComparable);
 if(m.revision===remote.revision&&m.base){if(localUnchanged&&m.base===rh){success(remote);return;}if(!await unchanged(u,s))return;const r=await api(m.token,'write',{player:u,revision:m.revision,profile:s});await record(u,m.token,r,s);success(r);return;}
 if(localUnchanged){if(!await unchanged(u,s))return;if(!bridge.apply(u,remote.profile))throw Error('Não foi possível proteger ou gravar a cópia local.');await record(u,m.token,remote,bridge.snapshot());success(remote);return;}
 conflict={user:u};show('Conflito: escolha necessária','Local: '+summary(s)+' | Nuvem: '+summary(remote.profile)+'. Nenhum progresso foi substituído.');if(!resolve)return;
 const choice=prompt('Os dois aparelhos têm alterações diferentes. Não somamos moedas ou cartas automaticamente.\nLOCAL: '+summary(s)+'\nNUVEM: '+summary(remote.profile)+'\nDigite LOCAL para manter o aparelho ou NUVEM para recuperar a cópia remota. Cancelar mantém ambos.');
 if(choice===null)return;const c=choice.trim().toUpperCase();if(!['LOCAL','NUVEM'].includes(c))return;
 if(!await unchanged(u,s))throw Error('O progresso mudou. Tente novamente.');
 if(c==='LOCAL'){if(!bridge.checkpoint(u)||!bridge.checkpointRemote(u,remote.profile))throw Error('Não foi possível guardar as duas cópias. Nenhum progresso será substituído. Exporte um backup e tente novamente.');const r=await api(m.token,'write',{player:u,revision:remote.revision,profile:s});await record(u,m.token,r,s);success(r);}else{if(!bridge.apply(u,remote.profile))throw Error('Não foi possível guardar a cópia local.');await record(u,m.token,remote,bridge.snapshot());success(remote);}}

// V0.24.38: persistent Top 10, never dependent on online presence.
const RANK_CACHE2438='bruno_rank_public_v2438',RANK_HOUR2438=3600000;
let rankingData=null,rankingError='',rankingBusy=false,rankUser2438='',rankEnrolled2438=false,rankLinked2438=false,rankPhotoConsent274=false,lastRankFetch2438=0;
try{const r=JSON.parse(localStorage.getItem(RANK_CACHE2438)||'null');if(r&&Array.isArray(r.players)&&Array.isArray(r.guilds))rankingData=r;}catch{}
const rankEscape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rankNum=n=>Math.max(0,Math.floor(Number(n)||0)).toLocaleString('pt-BR');
const rankBadge=x=>/^[a-z0-9-]{1,50}$/.test(x.emblem||'')?'<img src="assets/guild-emblems/'+rankEscape(x.emblem)+'.webp" alt="">':'<span class="rank-shield2438">♜</span>';
const rankPlayerAvatar274=x=>{const card=bridge.rankingAvatar?.(x.avatarCard),photo=typeof x.avatarPhoto==='string'&&x.avatarPhoto.length<=120000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(x.avatarPhoto)?x.avatarPhoto:'';const src=card||photo;return src?'<img class="rank-player-avatar274" src="'+rankEscape(src)+'" alt="Foto de perfil" loading="lazy" decoding="async">':'<span class="rank-player-avatar274 rank-player-placeholder274" aria-label="Sem foto de perfil">'+rankEscape(Array.from(String(x.name||'?'))[0].toUpperCase())+'</span>';};
const rankNames2447=['Comum','Elite','Master','Paladino','Adamantite','Legend','Chaos','Nêmesis','Suprema'],rankBounds2447=[0,200,450,800,1200,1700,2300,3000,4500];
const tier2447=points=>rankBounds2447.reduce((n,b,j)=>Number(points)>=b?j:n,0);
const tierImg2447=i=>'<img class="rank-icon2447" src="assets/ranked-hd/rank-'+i+(i===8?'.webp':'.svg')+'?v=0.30.11" alt="">';
const tierLine2447=points=>{const i=tier2447(points);return '<small class="rank-tier2447">'+tierImg2447(i)+rankNames2447[i]+' · '+rankNum(points)+' PR</small>';};
function rankedItems2447(r){
 if(!Array.isArray(r?.ranked))return '<p>Top Ranked ainda não confirmado pelo servidor. Consulte novamente após a publicação.</p>';
 if(!r.ranked.length)return '<p>Nenhum participante da Ranked sincronizado ainda.</p>';
 return '<ol class="rank-list2438">'+r.ranked.slice(0,10).map((x,i)=>{const t=tier2447(x.points);return '<li class="rank-place2438"><span class="rank-number2438">'+(i+1)+'º</span><span class="rank-identity2438">'+tierImg2447(t)+'<span><strong>'+rankEscape(x.name)+'</strong><small>'+rankNames2447[t]+' · '+rankNum(x.wins)+' vitórias</small></span></span><b class="rank-score2438">'+rankNum(x.points)+' PR</b></li>';}).join('')+'</ol>';
}
function rankingMarkup(mode='summary'){
 const u=bridge.user(),m=u&&readMeta(u),r=rankingData,full=mode==='full'||mode==='ranked',enrolled=rankUser2438===u&&rankEnrolled2438;
 const items=(rows,guild)=>{if(!rows?.length)return '<p class="rank-empty2438">'+(r?'Nenhuma conta participante nesta classificação.':rankingError?'Aguardando conexão com o servidor.':'Carregando classificação…')+'</p>';return '<ol class="rank-list2438">'+rows.slice(0,full?10:3).map((x,i)=>'<li class="rank-place2438 rank-position-'+(i+1)+'"><span class="rank-number2438">'+(i===0?'🔥':i===1?'🥈':i===2?'🥉':'')+(i+1)+'º</span><span class="rank-identity2438">'+(!guild&&full?rankPlayerAvatar274(x):rankBadge(x))+'<span><strong>'+rankEscape(x.name)+'</strong><small>'+rankEscape(guild?'Líder: '+x.owner:x.guild||'Sem clã')+'</small>'+(full?'<small>'+(guild?rankNum(x.titles)+' títulos · '+rankNum(x.points)+' PCG no mês':rankNum(x.xp)+' XP · '+rankNum(x.wins)+' vitórias')+'</small>':'')+(!guild&&x.rankPoints!=null?tierLine2447(x.rankPoints):'')+'</span></span><b class="rank-score2438">'+(guild?rankNum(x.total)+' PCG':'NV '+rankNum(x.level))+'</b></li>').join('')+'</ol>'};
 const stamp=r?.generated?'Atualizado: '+new Date(r.generated).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}):'';
 const state=!supported?'Disponível no site oficial.':rankingError?(r?'Última classificação salva · conexão indisponível':rankingError):r?stamp:'Consultando servidor…';
 const join=full&&u&&!bridge.admin()&&supported?(m?'<button type="button" data-rank-action="toggle" class="solid-btn '+(enrolled?'muted':'gold')+'">'+(enrolled?'Sair do ranking':'Participar do ranking global')+'</button>':'<p>Vincule sua conta em Bruno Arena Cloud para participar.</p>'):'';
 const photoControl=mode==='full'&&u&&m&&enrolled?'<button type="button" data-rank-action="photo" class="solid-btn muted">'+(rankPhotoConsent274?'Ocultar foto pessoal do Top Players':'Permitir foto pessoal no Top Players')+'</button>':'';
 if(mode==='ranked'){return '<div class="global-ranking2435 rank-full2447"><h3>🏆 Top 10 Ranked global</h3><p>'+rankEscape(state)+'</p>'+join+rankedItems2447(r)+'<p><small>Contas reais inscritas no ranking público, conforme saves sincronizados. Atualização por hora; partidas contra IA.</small></p><button type="button" data-rank-action="refresh" class="solid-btn muted">Consultar classificação</button></div>';}
 return '<h3>🏆 '+(full?'Ranking global · Top 10':'Ranking global')+'</h3><p class="rank-online2435">'+rankEscape(state)+'</p>'+join+'<div class="ranking-grid2438"><section><h4>TOP '+(full?'10':'3')+' CLÃS · PCG TOTAL</h4>'+items(r?.guilds,true)+'</section><section><h4>TOP '+(full?'10':'3')+' PLAYERS · NÍVEL</h4>' +items(r?.players,false)+photoControl+'</section>'+(full?'<section class="rank-full2447"><h4>TOP 10 RANKED · PATENTES E PR</h4>'+rankedItems2447(r)+'</section>':'')+'</div>'+(full?'<p><small>Contas reais vinculadas à nuvem e inscritas no ranking, inclusive offline. Atualização por hora conforme o progresso sincronizado. Jogadores: nível, XP e vitórias; clãs: PCG total, títulos e vitórias. Sem IAs ou contas administrativas.</small></p><button type="button" data-rank-action="refresh" class="solid-btn muted">Consultar classificação</button>':'<button class="solid-btn gold" data-action="tab" data-tab="ranking">Ver ranking completo</button>');
}
function refreshRankUI(){document.querySelectorAll('[data-global-ranking]').forEach(el=>{el.innerHTML=rankingMarkup(el.dataset.globalRanking||'summary')});}
async function rankRequest(action,token){const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),10000);try{const res=await fetch('/api/ranking'+(action?'?action='+action:''),{method:action?'POST':'GET',headers:token?{'Authorization':'Bearer '+token}:{},cache:'no-store',credentials:'same-origin',signal:ctrl.signal});if(!res.ok)throw Error(res.status===404?'Rota do ranking não publicada':res.status===401?'Sincronize a conta na nuvem antes de participar':'Servidor do ranking indisponível');const r=await res.json();if(!Array.isArray(r.players)||!Array.isArray(r.guilds))throw Error('Resposta do ranking inválida');return r;}finally{clearTimeout(t)}}
function acceptRank2438(r,u){rankUser2438=u;rankEnrolled2438=!!r.enrolled;rankLinked2438=!!r.linked;rankPhotoConsent274=!!r.photoConsent;rankingData={generated:r.generated,season:r.season,players:r.players,guilds:r.guilds,ranked:Array.isArray(r.ranked)?r.ranked:null};rankingError='';lastRankFetch2438=Date.now();try{localStorage.setItem(RANK_CACHE2438,JSON.stringify({...rankingData,players:rankingData.players.map(({avatarPhoto,...x})=>x)}));}catch{}}
async function rankRefresh(force=false){if(!supported||rankingBusy||document.hidden||!navigator.onLine)return;const u=bridge.user()||'';if(!force&&u===rankUser2438&&Date.now()-lastRankFetch2438<RANK_HOUR2438)return;rankingBusy=true;try{const m=u&&readMeta(u);const r=await rankRequest(null,m?.token);if((bridge.user()||'')===u)acceptRank2438(r,u);}catch(e){rankingError=e?.message==='Failed to fetch'?'Sem conexão com o ranking.':String(e?.message||'Servidor do ranking indisponível');lastRankFetch2438=Date.now()-RANK_HOUR2438+60000;rankUser2438=u;rankEnrolled2438=false;}finally{rankingBusy=false;refreshRankUI();}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-rank-action]');if(!b||rankingBusy)return;if(b.dataset.rankAction==='refresh'){await rankRefresh(true);return;}if(b.dataset.rankAction==='photo'){const u=bridge.user(),m=u&&readMeta(u);if(!m||bridge.admin()||rankUser2438!==u||!rankEnrolled2438)return;if(!rankPhotoConsent274&&!confirm('Autorizar a publicação da sua foto pessoal atual e das futuras fotos de perfil da galeria no Top 10 Players? Você pode revogar esta autorização aqui. Não são publicados fundo do perfil, senhas ou saves.'))return;rankingBusy=true;b.disabled=true;try{const r=await rankRequest(rankPhotoConsent274?'photo-off':'photo-on',m.token);if(bridge.user()===u)acceptRank2438(r,u);}catch(e){rankingError=String(e?.message||'Servidor do ranking indisponível');}finally{rankingBusy=false;b.disabled=false;refreshRankUI();}return;}if(b.dataset.rankAction!=='toggle')return;const u=bridge.user(),m=u&&readMeta(u);if(!m||bridge.admin())return;const enrolled=rankUser2438===u&&rankEnrolled2438;if(!enrolled&&!confirm('Participar do Top 10 global mesmo quando estiver offline? Seu nome no jogo, nível, XP, vitórias, clã, escudo, avatar do catálogo, PCG, pontos da Ranked e vitórias rankeadas poderão aparecer na classificação pública. Senhas, chaves e inventário não são publicados.'))return;rankingBusy=true;b.disabled=true;try{const r=await rankRequest(enrolled?'leave':'join',m.token);if(bridge.user()===u)acceptRank2438(r,u);}catch(e){rankingError=String(e?.message||'Servidor do ranking indisponível');}finally{rankingBusy=false;b.disabled=false;refreshRankUI();}});
if(supported){setInterval(()=>rankRefresh(),60000);window.addEventListener('online',()=>rankRefresh(true));window.addEventListener('focus',()=>rankRefresh());document.addEventListener('visibilitychange',()=>{if(!document.hidden)rankRefresh()});}

window.BrunoCloud={rankingMarkup,busySync:()=>running,walletReady:()=>!running&&!conflict&&!upgradeRequired&&lastStatus==='Sincronizado',saved:()=>{if(bridge.user()&&readMeta(bridge.user())&&!conflict){show('Alterações locais','Aguardando sincronização.');schedule();}},changedUser};
window.addEventListener('offline',()=>{if(bridge.user()&&readMeta(bridge.user())&&!conflict)show('Offline · salvo no aparelho','A sincronização será retomada ao conectar.');});window.addEventListener('online',()=>schedule(100));window.addEventListener('focus',()=>{changedUser();schedule(100);});document.addEventListener('visibilitychange',()=>{if(!document.hidden){changedUser();schedule(100);}});setInterval(()=>{changedUser();const u=bridge.user();if(u&&readMeta(u)&&!running&&!conflict&&!upgradeRequired&&navigator.onLine&&!bridge.busy()){queued=false;run(()=>sync(u));}},20000);changedUser();draw();rankRefresh();
})();

/* BRUNO_RELEASE_0263 */
