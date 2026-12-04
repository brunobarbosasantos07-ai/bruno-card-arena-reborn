// Public, opt-in leaderboard based on linked cloud saves; never expose private payloads or keys.
const response=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});
const hash=async token=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),x=>x.toString(16).padStart(2,'0')).join('');
const integer=(n,max=1000000000)=>Math.max(0,Math.min(max,Math.floor(Number(n)||0)));
const name=s=>String(s||'').trim().slice(0,24);
export async function onRequest({request,env}){
 if(!['GET','POST'].includes(request.method))return response({error:'Método não permitido'},405);
 const origin=request.headers.get('Origin');if(origin&&origin!==new URL(request.url).origin)return response({error:'Origem não permitida'},403);
 const db=env.BRUNO_DB;if(!db)return response({error:'Ranking ainda não configurado'},503);
 try{
  await db.prepare('CREATE TABLE IF NOT EXISTS global_presence2435 (key_hash TEXT PRIMARY KEY, seen INTEGER NOT NULL)').run();
  if(request.method==='POST'){
   const token=(request.headers.get('Authorization')||'').replace(/^Bearer /,'');
   if(!/^[a-f0-9]{64}$/.test(token))return response({error:'Conta de nuvem necessária'},401);
   const key=await hash(token),account=await db.prepare('SELECT player FROM cloud_saves WHERE key_hash=?').bind(key).first();
   if(!account)return response({error:'Sincronize a conta primeiro'},404);
   const action=new URL(request.url).searchParams.get('action');
   if(action==='leave')await db.prepare('DELETE FROM global_presence2435 WHERE key_hash=?').bind(key).run();
   else if(action==='ping')await db.prepare('INSERT INTO global_presence2435(key_hash,seen) VALUES(?,?) ON CONFLICT(key_hash) DO UPDATE SET seen=excluded.seen').bind(key,Date.now()).run();
   else return response({error:'Ação inválida'},400);
   return response({ok:true});
  }
  const cutoff=Date.now()-90000,season=new Date(Date.now()-43200000).toISOString().slice(0,7);
  const active="FROM global_presence2435 AS a JOIN cloud_saves AS s ON s.key_hash=a.key_hash WHERE a.seen>=? AND json_valid(s.payload) AND COALESCE(json_extract(s.payload,'$.isAdmin'),0)=0";
  const count=await db.prepare("SELECT COUNT(*) AS n "+active).bind(cutoff).first();
  const p=await db.prepare("SELECT s.player AS player, CAST(json_extract(s.payload,'$.playerLevel') AS INTEGER) AS level, CAST(json_extract(s.payload,'$.playerXp') AS INTEGER) AS xp "+active+" ORDER BY level DESC,xp DESC,player ASC LIMIT 10").bind(cutoff).all();
  const g=await db.prepare("SELECT s.player AS player, json_extract(s.payload,'$.guild.name') AS guild, json_extract(s.payload,'$.guild.emblem2427') AS emblem, CASE WHEN json_extract(s.payload,'$.guild.pcg.season')=? THEN CAST(json_extract(s.payload,'$.guild.pcg.points') AS INTEGER) ELSE 0 END AS points, CAST(json_extract(s.payload,'$.guild.pcg.total') AS INTEGER) AS total "+active+" AND json_extract(s.payload,'$.guild.founded')=1 ORDER BY points DESC,total DESC,player ASC LIMIT 10").bind(season,cutoff).all();
  return response({online:integer(count?.n),season,players:p.results.map(x=>({name:name(x.player),level:integer(x.level,1000),xp:integer(x.xp)})),guilds:g.results.map(x=>({name:name(x.guild),owner:name(x.player),emblem:/^[a-z0-9-]{1,50}$/.test(x.emblem||'')?x.emblem:null,points:integer(x.points)}))});
 }catch{return response({error:'Ranking temporariamente indisponível'},503);}
}
