// Private save vault: possession of a cryptographically random key authorizes access.
// Not a competitive/authoritative game server. No local password or account database is uploaded.
const LIMIT=1500000;
const MIN_WRITE_VERSION='0.27.0';
function supportedWriter(version){if(typeof version!=='string'||!/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(version))return false;const a=version.split('.').map(Number),b=MIN_WRITE_VERSION.split('.').map(Number);for(let i=0;i<3;i++){if(a[i]!==b[i])return a[i]>b[i];}return true;}
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store, private','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});
const keyHash=async token=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),x=>x.toString(16).padStart(2,'0')).join('');
const row=async(db,key)=>db.prepare('SELECT player, revision, payload, updated FROM cloud_saves WHERE key_hash=?').bind(key).first();
const publicRow=r=>({player:r.player,revision:r.revision,profile:JSON.parse(r.payload),updated:r.updated});
const validPlayer=s=>typeof s==='string'&&/^[a-z0-9_]{3,20}$/.test(s)&&s!=='adm'&&!Object.hasOwn(Object.prototype,s);
function validProfile(p){return p&&typeof p==='object'&&!Array.isArray(p)&&!p.isAdmin&&typeof p.name==='string'&&validPlayer(p.name.toLowerCase())&&p.heroes&&typeof p.heroes==='object'&&!Array.isArray(p.heroes)&&Array.isArray(p.squad)&&Number.isFinite(p.gold)&&Number.isFinite(p.playerLevel);}
export async function onRequest({request,env}){
 if(request.method!=='POST')return json({error:'Método não permitido'},405);
 const origin=request.headers.get('Origin');if(origin&&origin!==new URL(request.url).origin)return json({error:'Origem não permitida'},403);
 if(!env.BRUNO_DB)return json({error:'Banco ainda não configurado'},503);
 try{
  const token=(request.headers.get('Authorization')||'').replace(/^Bearer /,'');if(!/^[a-f0-9]{64}$/.test(token))return json({error:'Chave inválida'},401);
  const len=Number(request.headers.get('Content-Length')||0);if(len>LIMIT+4096)return json({error:'Save excede o limite da nuvem'},413);
  const reader=request.body?.getReader();if(!reader)return json({error:'Corpo ausente'},400);let size=0;const chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>LIMIT+4096){await reader.cancel();return json({error:'Save excede o limite da nuvem'},413);}chunks.push(value);}const bytes=new Uint8Array(size);let pos=0;for(const c of chunks){bytes.set(c,pos);pos+=c.byteLength;}
  let b;try{b=JSON.parse(new TextDecoder().decode(bytes));}catch{return json({error:'JSON inválido'},400);}
  if(!b||!['read','create','write'].includes(b.action))return json({error:'Ação inválida'},400);
  if(b.action!=='read'&&!supportedWriter(b.clientVersion))return json({error:'Atualize para V'+MIN_WRITE_VERSION+' ou superior antes de enviar seu progresso à nuvem.',minimumVersion:MIN_WRITE_VERSION},426);
  const db=env.BRUNO_DB,key=await keyHash(token),old=await row(db,key);
  if(b.action==='read')return old?json(publicRow(old)):json({error:'Chave não encontrada'},404);
  if(!validPlayer(b.player)||!validProfile(b.profile)||b.profile.name.toLowerCase()!==b.player)return json({error:'Perfil inválido'},400);
  const payload=JSON.stringify(b.profile);if(new TextEncoder().encode(payload).length>LIMIT)return json({error:'Save excede 1,5 MB; mantenha o backup local'},413);
  const updated=new Date().toISOString();
  if(b.action==='create'){
   if(old)return json({error:'Chave já existe'},409);
   const result=await db.prepare('INSERT OR IGNORE INTO cloud_saves VALUES(?,?,1,?,?)').bind(key,b.player,payload,updated).run();
   if(!result.meta.changes)return json({error:'Chave já existe'},409);
   return json({player:b.player,revision:1,profile:b.profile,updated});
  }
  if(!old||old.player!==b.player)return json({error:'Conta não encontrada'},404);
  if(!Number.isSafeInteger(b.revision)||b.revision!==old.revision)return json({error:'Conflito de versões'},409);
  if(old.payload===payload)return json(publicRow(old));
  const result=await db.prepare('UPDATE cloud_saves SET payload=?,revision=revision+1,updated=? WHERE key_hash=? AND revision=?').bind(payload,updated,key,b.revision).run();
  if(!result.meta.changes)return json({error:'Conflito de versões'},409);
  return json({player:b.player,revision:b.revision+1,profile:b.profile,updated});
 }catch{return json({error:'Serviço temporariamente indisponível; o save local continua protegido'},503);}
}
