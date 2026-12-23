const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const sandbox={self:{}};
vm.runInNewContext(fs.readFileSync('offline-assets.js','utf8'),sandbox);
const pass=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/pass266/'));
if(pass.length!==12)throw Error('Manifesto do passe incompleto');
for(const [path,hash,size] of pass){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte divergente: '+path);}
const jjk=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/jjk/')||a[0].startsWith('assets/trophies273/'));
if(jjk.length!==140)throw Error('Coleção Jujutsu incompleta');
for(const [path,hash,size] of jjk){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte divergente: '+path);}
const solo=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/sololeveling/'));
if(solo.length!==72)throw Error('Coleção Solo Leveling incompleta');
for(const [path,hash,size] of solo){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte divergente: '+path);}
const finral=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/blackclover/bc-finral-roulacase_'));
if(finral.length!==8)throw Error('Artes Finral incompletas');
for(const [path,hash,size] of finral){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte divergente: '+path);}
const version=JSON.parse(fs.readFileSync('VERSAO.json','utf8')).version;
for(const path of ['index.html','reparar.html','app.js','offline.js','cloud.js','service-worker.js','style.css'])if(!fs.readFileSync(path,'utf8').includes(version))throw Error('Arquivo desatualizado: '+path);
fs.mkdirSync('dist', {recursive:true});
for (const f of ['index.html','reparar.html','VERSAO.json','404.html','app.js','security.js','cloud.js','v617-catalog.js','roster-balance.js','box-matrix.js','arena-audio24.js','arena-fx-signatures.js','style.css','manifest.webmanifest','service-worker.js','offline-assets.js','offline.js','offline.css','_headers','_routes.json','assets']) fs.cpSync(f,'dist/'+f,{recursive:true});

for(const [path,hash,size] of sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/pass-jujutsu/pass-')&&a[0].endsWith('-306.webp'))){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte divergente: '+path);}

// Ace artwork integrity: fail deployment if any approved asset is missing or stale.
const ace=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>/^assets\/v617\/v410_ace_.*\.webp$/.test(a[0]));
if(ace.length!==8)throw Error('Manifesto do Ace incompleto');
for(const [path,hash,size] of ace){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte Ace divergente: '+path);}

const natal=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/event-natal/'));
if(natal.length!==80||new Set(natal.map(a=>a[0])).size!==80)throw Error('Coleção Natal incompleta');
for(const [path,hash,size] of natal){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte Natal divergente: '+path);}

const natalUI=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/natal-ui/'));
if(natalUI.length!==3)throw Error('Arte da roleta incompleta');
for(const [path,hash,size] of natalUI){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte da roleta divergente: '+path);}

const narutoRefresh326=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/naruto-refresh/'));
if(narutoRefresh326.length!==6)throw Error('Artes aprovadas de Naruto incompletas');
for(const [path,hash,size] of narutoRefresh326){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte divergente: '+path);}

// As artes aprovadas precisam estar no catálogo efetivamente usado pela galeria.
const catalog327={window:{}};vm.runInNewContext(fs.readFileSync('v617-catalog.js','utf8'),catalog327);
const approved327=[{"id":"n-tobi","stage":"comum","path":"assets/naruto-refresh/tobi-comum-v326.webp"},{"id":"n-tobi","stage":"master","path":"assets/naruto-refresh/tobi-master-v326.webp"},{"id":"n-tobi","stage":"paladino","path":"assets/naruto-refresh/tobi-paladino-v326.webp"},{"id":"n-tobi","stage":"adamantite","path":"assets/naruto-refresh/tobi-adamantite-v326.webp"},{"id":"n-tobi","stage":"legend","path":"assets/naruto-refresh/tobi-legend-v326.webp"},{"id":"n-konan","stage":"comum","path":"assets/naruto-refresh/konan-comum-v326.webp"}];
for(const {id,stage,path} of approved327){const hero=catalog327.window.BRUNO_V617_CATALOG.characters.find(h=>h.id===id);if(hero?.arts?.[stage]!==path||!fs.existsSync(path))throw Error('Arte não vinculada no catálogo: '+id+' '+stage);}

const approved328=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(a=>a[0].startsWith('assets/approved328/'));
if(approved328.length!==18||new Set(approved328.map(a=>a[0])).size!==18)throw Error('Artes V32.8 incompletas');
for(const [path,hash,size] of approved328){const bytes=fs.readFileSync(path);if(bytes.length!==size||crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Arte divergente: '+path);}
const expected328=[{"id":"n-nagato","stage":"comum","path":"assets/approved328/nagato-comum-v328.webp"},{"id":"n-nagato","stage":"elite","path":"assets/approved328/nagato-elite-v328.webp"},{"id":"n-nagato","stage":"master","path":"assets/approved328/nagato-master-v328.webp"},{"id":"n-nagato","stage":"paladino","path":"assets/approved328/nagato-paladino-v328.webp"},{"id":"n-nagato","stage":"adamantite","path":"assets/approved328/nagato-adamantite-v328.webp"},{"id":"n-nagato","stage":"legend","path":"assets/approved328/nagato-legend-v328.webp"},{"id":"n-nagato","stage":"chaos","path":"assets/approved328/nagato-chaos-v328.webp"},{"id":"n-nagato","stage":"nemesis","path":"assets/approved328/nagato-nemesis-v328.webp"},{"id":"op-nami","stage":"comum","path":"assets/approved328/nami-comum-v328.webp"},{"id":"op-nami","stage":"elite","path":"assets/approved328/nami-elite-v328.webp"},{"id":"op-nami","stage":"master","path":"assets/approved328/nami-master-v328.webp"},{"id":"op-nami","stage":"paladino","path":"assets/approved328/nami-paladino-v328.webp"},{"id":"op-nami","stage":"adamantite","path":"assets/approved328/nami-adamantite-v328.webp"},{"id":"op-nami","stage":"legend","path":"assets/approved328/nami-legend-v328.webp"},{"id":"op-nami","stage":"chaos","path":"assets/approved328/nami-chaos-v328.webp"},{"id":"op-nami","stage":"nemesis","path":"assets/approved328/nami-nemesis-v328.webp"},{"id":"n-tobi","stage":"chaos","path":"assets/approved328/tobi-chaos-v328.webp"},{"id":"n-sasori","stage":"nemesis","path":"assets/approved328/sasori-nemesis-v328.webp"}];
for(const {id,stage,path} of expected328){const hero=catalog327.window.BRUNO_V617_CATALOG.characters.find(h=>h.id===id);if(hero?.arts?.[stage]!==path)throw Error('Arte não vinculada: '+id+' '+stage);}

// Validate expansion assets before publishing.
const exp3213=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(([p])=>p.startsWith('assets/expansion3213/'));if(exp3213.length!==124)throw Error('Expansion incompleta');for(const [p,h,n] of exp3213){const b=fs.readFileSync(p);if(b.length!==n||crypto.createHash('sha256').update(b).digest('hex')!==h)throw Error('Arte inválida: '+p);}

// V0.32.19: valida os 32 retratos e seus vínculos ao catálogo, antes de publicar.
const ferias3219=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(([p])=>p.startsWith('assets/expansion3219/'));
if(ferias3219.length!==32||new Set(ferias3219.map(a=>a[0])).size!==32||new Set(ferias3219.map(a=>a[1])).size!==32)throw Error('Coleção de férias incompleta ou duplicada');
for(const [p,h,n] of ferias3219){const b=fs.readFileSync(p);if(b.length!==n||crypto.createHash('sha256').update(b).digest('hex')!==h)throw Error('Arte de férias inválida: '+p);}
for(const id of ['n-boruto','n-killer-bee','n-raikage','n-madara-jinchuriki']){const h=catalog327.window.BRUNO_V617_CATALOG.characters.find(h=>h.id===id);const stages=['comum','elite','master','paladino','adamantite','legend','chaos','nemesis'];if(!h||h.artCount!==8||stages.some((s,i)=>h.arts[s]!=='assets/expansion3219/'+id+'-'+i+'.webp'))throw Error('Artes de férias não vinculadas: '+id);}

// V0.32.21 — approved Arcanjo assets must match their offline hashes.
const arcanjo3221=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(([p])=>p.startsWith('assets/arcanjo/'));if(arcanjo3221.length!==2||new Set(arcanjo3221.map(x=>x[0])).size!==2)throw Error('Artes Arcanjo incompletas');for(const [p,h,n] of arcanjo3221){const b=fs.readFileSync(p);if(b.length!==n||crypto.createHash('sha256').update(b).digest('hex')!==h)throw Error('Arte Arcanjo divergente: '+p);}

// V0.32.24 — integridade dos novos escudos.
{const rows=sandbox.self.BRUNO_OFFLINE_ASSETS.filter(([p])=>p.startsWith('assets/guild-emblems/'));if(rows.length!==30||new Set(rows.map(x=>x[0])).size!==30)throw Error('Coleção de escudos incompleta');const fresh=["assets/guild-emblems/arlequina-rubi.webp","assets/guild-emblems/akatsuki.webp","assets/guild-emblems/super-saiyajins.webp","assets/guild-emblems/nazarick.webp","assets/guild-emblems/chapeus-de-palha.webp","assets/guild-emblems/gotei-13.webp","assets/guild-emblems/konoha.webp","assets/guild-emblems/pleiades.webp"];for(const p of fresh){const row=rows.find(x=>x[0]===p);if(!row)throw Error('Escudo ausente: '+p);const b=fs.readFileSync(p);if(b.length!==row[2]||crypto.createHash('sha256').update(b).digest('hex')!==row[1])throw Error('Escudo divergente: '+p);}}
