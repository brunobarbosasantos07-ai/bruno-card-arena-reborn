// Global public ranking: explicit persistent consent; private saves remain private.
const HOUR=3600000;
const response=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});
const hash=async token=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),x=>x.toString(16).padStart(2,'0')).join('');
const integer=(n,max=1000000000)=>Math.max(0,Math.min(max,Math.floor(Number(n)||0)));
const name=s=>String(s||'').trim().slice(0,24);
const emblem=s=>/^[a-z0-9-]{1,50}$/.test(s||'')?s:null;
// Public ranking: catalog avatar or explicitly authorized gallery photo; never covers or private saves.
const catalogAvatar=(id,stage)=>typeof id==='string'&&/^[a-z0-9_-]{1,80}$/.test(id)&&Number.isInteger(stage)&&stage>=0&&stage<8?{id,stage}:null;
const galleryAvatar=src=>typeof src==='string'&&src.length<=120000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(src)?src:null;
const publicAvatar=x=>{const card=catalogAvatar(x.avatarId,x.avatarStage);return card?{avatarCard:card,avatarPhoto:null}:{avatarCard:null,avatarPhoto:galleryAvatar(x.avatarPhoto)};};
const eligible="WITH ranked AS (SELECT s.player,s.payload,s.updated,s.key_hash,ROW_NUMBER() OVER (PARTITION BY lower(s.player) ORDER BY s.updated DESC,s.key_hash ASC) AS rn FROM cloud_saves s JOIN ranking_members2438 m ON m.key_hash=s.key_hash WHERE json_valid(s.payload) AND COALESCE(json_extract(s.payload,'$.isAdmin'),0)=0 AND lower(s.player) NOT IN ('adm','__bruno_adm_demo__') AND json_extract(s.payload,'$.completedIntro')=1), eligible AS (SELECT player,payload,key_hash FROM ranked WHERE rn=1) ";
const xp="COALESCE(CAST(json_extract(payload,'$.playerXp') AS INTEGER),0)";
const level="COALESCE(CAST(json_extract(payload,'$.playerLevel') AS INTEGER),0)";
const wins="COALESCE(CAST(json_extract(payload,'$.wins') AS INTEGER),0)";
const total="COALESCE(CAST(json_extract(payload,'$.guild.pcg.total') AS INTEGER),0)";
const guildWins="COALESCE(CAST(json_extract(payload,'$.guild.pcg.totalWins') AS INTEGER),0)";
const titles="COALESCE(CAST(json_extract(payload,'$.liga.championships') AS INTEGER),0)+COALESCE(CAST(json_extract(payload,'$.war2330.titles') AS INTEGER),0)+COALESCE((SELECT SUM(CAST(value AS INTEGER)) FROM json_each(payload,'$.competitive20.titles')),0)+COALESCE(CAST(json_extract(payload,'$.adventure22.trophies') AS INTEGER),0)+COALESCE((SELECT SUM(CAST(json_extract(value,'$.trophies') AS INTEGER)) FROM json_each(payload,'$.cups23') WHERE key<>'dragon'),0)";
async function snapshot(db,force=false){
 const now=Date.now(),cached=await db.prepare('SELECT payload, generated FROM ranking_snapshot2438 WHERE id=1').first();
 if(!force&&cached&&now-Number(cached.generated)<HOUR){try{const v=JSON.parse(cached.payload);if(Array.isArray(v.ranked)&&Array.isArray(v.players)&&v.players.every(x=>Number.isFinite(x.rankPoints)&&Object.hasOwn(x,'avatarCard')&&Object.hasOwn(x,'avatarPhoto')))return v;}catch{}}
 const season=new Date(now-43200000).toISOString().slice(0,7);
 const p=await db.prepare(eligible+"SELECT player,"+level+" AS level,"+xp+" AS xp,"+wins+" AS wins,MAX(0,MIN(1000000,COALESCE(CAST(json_extract(payload,'$.ranked2442.points') AS INTEGER),0))) AS rankPoints,json_extract(payload,'$.guild.name') AS guild,json_extract(payload,'$.guild.emblem2427') AS emblem,json_extract(payload,'$.avatarCard2342.id') AS avatarId,json_extract(payload,'$.avatarCard2342.stage') AS avatarStage,CASE WHEN EXISTS(SELECT 1 FROM ranking_photo_consent274 WHERE key_hash=eligible.key_hash) THEN json_extract(payload,'$.avatar235') ELSE NULL END AS avatarPhoto FROM eligible ORDER BY level DESC,xp DESC,wins DESC,player ASC LIMIT 10").all();
 const g=await db.prepare(eligible+"SELECT player,json_extract(payload,'$.guild.name') AS guild,json_extract(payload,'$.guild.emblem2427') AS emblem,CASE WHEN json_extract(payload,'$.guild.pcg.season')=? THEN COALESCE(CAST(json_extract(payload,'$.guild.pcg.points') AS INTEGER),0) ELSE 0 END AS points,"+total+" AS total,"+guildWins+" AS wins,("+titles+") AS titles FROM eligible WHERE json_extract(payload,'$.guild.founded')=1 AND length(trim(COALESCE(json_extract(payload,'$.guild.name'),'')))>0 ORDER BY total DESC,titles DESC,wins DESC,player ASC LIMIT 10").bind(season).all();
 const rp=await db.prepare(eligible+"SELECT player,MAX(0,MIN(1000000,COALESCE(CAST(json_extract(payload,'$.ranked2442.points') AS INTEGER),0))) AS pr,COALESCE(CAST(json_extract(payload,'$.ranked2442.wins') AS INTEGER),0) AS victories FROM eligible WHERE json_type(payload,'$.ranked2442')='object' ORDER BY pr DESC,victories DESC,player ASC LIMIT 10").all();
 const value={generated:now,season,ranked:rp.results.map(x=>({name:name(x.player),points:integer(x.pr,1000000),wins:integer(x.victories,1000000)})),players:p.results.map(x=>({name:name(x.player),level:integer(x.level,1000),xp:integer(x.xp),wins:integer(x.wins),rankPoints:integer(x.rankPoints,1000000),guild:name(x.guild),emblem:emblem(x.emblem),...publicAvatar(x)})),guilds:g.results.map(x=>({name:name(x.guild),owner:name(x.player),emblem:emblem(x.emblem),points:integer(x.points),total:integer(x.total),wins:integer(x.wins),titles:integer(x.titles)}))};
 await db.prepare('INSERT INTO ranking_snapshot2438(id,payload,generated) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload,generated=excluded.generated').bind(JSON.stringify(value),now).run();
 return value;
}
export async function onRequest({request,env}){
 if(!['GET','POST'].includes(request.method))return response({error:'Método não permitido'},405);
 const origin=request.headers.get('Origin');if(origin&&origin!==new URL(request.url).origin)return response({error:'Origem não permitida'},403);
 const db=env.BRUNO_DB;if(!db)return response({error:'Banco do ranking ainda não configurado'},503);
 try{
  await db.prepare('CREATE TABLE IF NOT EXISTS ranking_members2438 (key_hash TEXT PRIMARY KEY)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS ranking_snapshot2438 (id INTEGER PRIMARY KEY, payload TEXT NOT NULL, generated INTEGER NOT NULL)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS ranking_photo_consent274 (key_hash TEXT PRIMARY KEY)').run();
  const token=(request.headers.get('Authorization')||'').replace(/^Bearer /,'');let key=null;
  if(/^[a-f0-9]{64}$/.test(token)){const candidate=await hash(token);if(await db.prepare("SELECT player FROM cloud_saves WHERE key_hash=? AND lower(player) NOT IN ('adm','__bruno_adm_demo__')").bind(candidate).first())key=candidate;}
  if(request.method==='POST'){
   if(!key)return response({error:'Sincronize sua conta na nuvem primeiro'},401);
   const action=new URL(request.url).searchParams.get('action');
   if(action==='join')await db.prepare('INSERT OR IGNORE INTO ranking_members2438(key_hash) VALUES(?)').bind(key).run();
   else if(action==='leave'){await db.prepare('DELETE FROM ranking_photo_consent274 WHERE key_hash=?').bind(key).run();await db.prepare('DELETE FROM ranking_members2438 WHERE key_hash=?').bind(key).run();}
   else if(action==='photo-on'){if(!await db.prepare('SELECT key_hash FROM ranking_members2438 WHERE key_hash=?').bind(key).first())return response({error:'Participe do ranking primeiro'},403);await db.prepare('INSERT OR IGNORE INTO ranking_photo_consent274(key_hash) VALUES(?)').bind(key).run();}
   else if(action==='photo-off')await db.prepare('DELETE FROM ranking_photo_consent274 WHERE key_hash=?').bind(key).run();
   else return response({error:'Ação inválida'},400);
   // Membership changes invalidate the public snapshot so withdrawn entries do not remain visible.
   await db.prepare('DELETE FROM ranking_snapshot2438 WHERE id=1').run();
  }
  const enrolled=key?!!(await db.prepare('SELECT key_hash FROM ranking_members2438 WHERE key_hash=?').bind(key).first()):false;
  const photoConsent=enrolled&&!!(await db.prepare('SELECT key_hash FROM ranking_photo_consent274 WHERE key_hash=?').bind(key).first());
  return response({...await snapshot(db),enrolled,linked:!!key,photoConsent});
 }catch(e){console.error('ranking2438',e?.message||'Database error');return response({error:'Não foi possível consultar o ranking global'},503);}
}
