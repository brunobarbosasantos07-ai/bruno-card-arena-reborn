/* Bruno Card Arena Reborn — Segurança local V0.14.0.
 * ATENÇÃO: checkpoints ficam no MESMO navegador. Exporte JSON para backup fora do aparelho.
 */
'use strict';
window.BrunoSafety = (() => {
  const KEY='bruno_reborn_v014_local_checkpoints';
  const EXPORT_KEY='bruno_reborn_v014_export_attempts';
  const MAX_PER_USER=7;
  const MAX_TOTAL=35;
  const INTERVAL=5*60*1000;
  const safeRead=(key,fallback)=>{try{const x=JSON.parse(localStorage.getItem(key)||'null');return x===null?fallback:x}catch{return fallback}};
  const snapshots=()=>{const a=safeRead(KEY,[]);return Array.isArray(a)?a:[]};
  const status=user=>{const events=safeRead(EXPORT_KEY,{});const entries=list(user);return {count:entries.length,latest:entries[0]?.createdAt||null,lastExportAttempt:events[user]||null,storage:'Somente neste navegador',cloud:false}};
  const list=user=>snapshots().filter(x=>x && x.user===user && x.profile && x.id).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  const summary=pr=>({level:pr.playerLevel||5,heroes:Object.values(pr.heroes||{}).filter(x=>x.owned).length,gold:pr.gold||0,missions:Array.isArray(pr.missions)?pr.missions.length:0});
  const shortHash=source=>{ // FNV1a32 é uma checagem de integridade, NÃO uma assinatura criptográfica.
    let h=0x811c9dc5;
    for(let i=0;i<source.length;i++){h^=source.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}
    return 'fnv1a32:'+h.toString(16).padStart(8,'0');
  };
  const checksum=pr=>shortHash(JSON.stringify(pr));
  function checkpoint(user,profile,reason='automático',force=false){
    if(!user||!profile||typeof profile!=='object')return {ok:false};
    const all=snapshots(),mine=list(user);
    if(!force && mine.length && Date.now()-new Date(mine[0].createdAt).getTime()<INTERVAL)return {ok:true,skipped:true};
    const copy=JSON.parse(JSON.stringify(profile));
    const signature=checksum(copy);
    if(mine[0]?.signature===signature && !force)return {ok:true,skipped:true};
    const entry={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9),user,reason,createdAt:new Date().toISOString(),profile:copy,signature,summary:summary(copy)};
    const others=all.filter(x=>x?.user!==user);
    const updated=[entry,...mine].slice(0,MAX_PER_USER).concat(others).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,MAX_TOTAL);
    try{localStorage.setItem(KEY,JSON.stringify(updated));return {ok:true,entry}}catch(err){return {ok:false,error:err?.message||'Espaço insuficiente'}}
  }
  function get(user,id){const e=list(user).find(x=>x.id===id);if(!e)return null;return checksum(e.profile)===e.signature?e:null}
  function remove(user,id){const before=snapshots(),after=before.filter(x=>!(x?.user===user&&x.id===id));if(after.length===before.length)return false;localStorage.setItem(KEY,JSON.stringify(after));return true}
  function markExport(user){const events=safeRead(EXPORT_KEY,{});events[user]=new Date().toISOString();try{localStorage.setItem(EXPORT_KEY,JSON.stringify(events))}catch{}}
  const makeExport=(user,profile,version,admin)=>({app:'BRUNO_REBORN_V14',schema:3,version,exportedAt:new Date().toISOString(),player:user,isAdmin:!!admin,integrity:{type:'FNV-1a 32-bit',value:checksum(profile),note:'Verificação de corrupção acidental; não é autenticação.'},profile:JSON.parse(JSON.stringify(profile))});
  function inspectImport(v){
    if(!v || typeof v!=='object' || !v.profile || typeof v.profile!=='object')throw Error('Arquivo sem perfil válido.');
    if(!Array.isArray(v.profile.squad)||!v.profile.heroes||typeof v.profile.heroes!=='object')throw Error('O arquivo não contém esquadrão e personagens válidos.');
    if(v.app==='BRUNO_REBORN_V14'&&v.schema===3){if(!v.integrity?.value||checksum(v.profile)!==v.integrity.value)throw Error('Integridade do arquivo falhou. Faça download de outro backup.');}
    else if(!(['BRUNO_REBORN_V09','BRUNO_REBORN_V10'].includes(v.app)&&v.schema===2))throw Error('Versão de backup incompatível.');
    return summary(v.profile);
  }
  return {status,list,checkpoint,get,remove,markExport,makeExport,inspectImport,checksum,summary};
})();

/* BRUNO_RELEASE_0263 */
