const fs=require('fs'), vm=require('vm'), path=require('path'), assert=require('assert');
const root=path.resolve(__dirname,'..');
const cat=JSON.parse(fs.readFileSync(root+'/CATALOGO_V617.json','utf8'));
const bal=JSON.parse(fs.readFileSync(root+'/BALANCEAMENTO_116_PERSONAGENS.json','utf8'));
const storage={}, session={};const app={innerHTML:'',addEventListener:()=>{}};
const ctx={
 window:{BRUNO_V617_CATALOG:cat,BRUNO_ROSTER_BALANCE:bal,BrunoSafety:{checkpoint:()=>({ok:true}),status:()=>({count:0}),list:()=>[],makeExport:()=>({}),markExport:()=>{}},scrollTo:()=>{},addEventListener:()=>{}},
 location:{protocol:'http:',hostname:'127.0.0.1'},
 document:{getElementById:id=>id==='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[]},
 localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>{storage[k]=String(v)},removeItem:k=>delete storage[k]},
 sessionStorage:{getItem:k=>session[k]??null,setItem:(k,v)=>{session[k]=String(v)},removeItem:k=>delete session[k]},
 console,setTimeout:()=>1,clearTimeout:()=>{},confirm:()=>true,alert:()=>{},crypto:require('crypto').webcrypto,TextEncoder,TextDecoder
};

vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root+'/box-matrix.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(root+'/app.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx,{timeout:10000});
assert(run('VERSION==="0.23.28"&&HEROES.length===111&&BOSS_NPCS.length===17&&COMPLETE_ARCHIVE_IDS.size===128&&PAUSED_ARCHIVE_IDS.size===5&&STARTERS.length===10&&cupPool23("dragon").length===24'));
const roles={'d-mestre-kame':'Suporte','d-chiaotzu':'Suporte','d-bills':'Atacante','d-gogeta':'Atacante','d-kibito':'Healer','d-kaioshin-leste':'Suporte','d-son-goku':'Atacante','d-vegeta':'Atacante','d-majin-boo':'Tanque','d-tapion':'Tanque','d-cell':'Tanque','d-c17':'Tanque','d-c18':'Atacante','d-trunks':'Atacante','d-goku-black':'Assassino','d-piccolo':'Tanque','d-vegetto':'Atacante','d-whis':'Healer','d-jiren':'Tanque','d-son-gohan':'Atacante','n-jiraiya':'Atacante'};
for(const [id,role] of Object.entries(roles)){
 assert(run(`HERO_BY_ID['${id}'].role==='${role}'&&makeProfile('Novo').heroes['${id}'].owned===false`),id);
 assert(run(`cupPool23('${id.startsWith('d-')?'dragon':'naruto'}').some(h=>h.id==='${id}')`),id);
 const hashes=new Set(); for(let i=0;i<8;i++){const a=run(`art('${id}',${i})`);assert(a.endsWith('_v02326.webp')&&fs.existsSync(root+'/'+a),a); assert(run(`hasExclusiveArt(HERO_BY_ID['${id}'],${i})`)); hashes.add(require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+a)).digest('hex'));assert(fs.readFileSync(root+'/service-worker.js','utf8').includes('./'+a));}assert.equal(hashes.size,8);
}
assert(run(`(()=>{const pr=makeProfile('Teste');pr.heroes['d-son-gohan']={owned:true,stage:4,level:100,xp:20};normalizeProfile(pr);return pr.heroes['d-son-gohan'].stage===4&&pr.heroes['d-son-gohan'].level===100&&pr.heroes['d-son-gohan'].xp===20})()`));
console.log('PASS 128 active, 111 playable, 24 Dragon Ball, 168 new arts, roles, Cup, save and cache references');

assert(run(`(()=>{const u=makeUnit(HERO_BY_ID['d-kibito'],0,5,'ally'), a=makeUnit(HERO_BY_ID['d-gogeta'],0,5,'ally');a.hp=Math.round(a.max/2);a.burn=3;a.slow=2;a.marked=2;const before=a.hp;const e=genericUltimate(u,{friends:[u,a],heal:(x,n)=>{const old=x.hp;x.hp=Math.min(x.max,x.hp+Math.round(n));return x.hp-old}});return e.healing&&a.hp>before&&a.burn===0&&a.slow===0&&a.marked===0})()`));
console.log('PASS Kibito heal and cleanse');

assert(run(`HERO_BY_ID["k-tanjiro-kamado"].role==="Atacante"&&cupPool23("demon").some(h=>h.id==="k-tanjiro-kamado")`));
const seen=new Set(); for(let i=0;i<8;i++){const a=run(`art("k-tanjiro-kamado",${i})`);assert(a.endsWith("_v02327.webp")&&fs.existsSync(root+"/"+a));assert(run(`hasExclusiveArt(HERO_BY_ID["k-tanjiro-kamado"],${i})`));seen.add(require("crypto").createHash("sha256").update(fs.readFileSync(root+"/"+a)).digest("hex"));assert(fs.readFileSync(root+"/service-worker.js","utf8").includes("./"+a));} assert.equal(seen.size,8);
assert(run(`(()=>{const pr=makeProfile("Teste");delete pr.heroes["k-tanjiro-kamado"];normalizeProfile(pr);return !!pr.heroes["k-tanjiro-kamado"]&&!pr.heroes["k-tanjiro-kamado"].owned})()`));console.log("PASS Tanjiro, oito artes, Hashira Cup, migração");
assert(run(`HERO_BY_ID['k-zenitsu-agatsuma'].role==='Assassino' && HERO_BY_ID['k-zenitsu-agatsuma'].ability==='Respiração do Trovão' && cupPool23('demon').some(h=>h.id==='k-zenitsu-agatsuma')`));
const zen=new Set();for(let i=0;i<8;i++){const a=run(`art('k-zenitsu-agatsuma',${i})`);assert(a.endsWith('_v02327.webp')&&fs.existsSync(root+'/'+a));assert(run(`hasExclusiveArt(HERO_BY_ID['k-zenitsu-agatsuma'],${i})`));zen.add(require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+a)).digest('hex'));assert(fs.readFileSync(root+'/service-worker.js','utf8').includes('./'+a));}assert.equal(zen.size,8);
assert(run(`(()=>{const p=makeProfile('Teste');delete p.heroes['k-zenitsu-agatsuma'];normalizeProfile(p);return !!p.heroes['k-zenitsu-agatsuma']&&!p.heroes['k-zenitsu-agatsuma'].owned})()`));
assert(run(`BOX_MATRIX.characters.length===128&&BOX_MATRIX.characters.every(c=>c.formas.length===8)`));
for(const c of cat.characters.filter(c=>run(`COMPLETE_ARCHIVE_IDS.has(${JSON.stringify(c.id)})`))){assert.equal(new Set(Object.values(c.arts)).size,8,c.id);for(const a of Object.values(c.arts))assert(fs.existsSync(root+'/'+a),a);}
console.log('PASS Zenitsu, oito artes, Hashira Cup, migração, 1024 referências');

for(const [id,skill] of Object.entries({'k-inosuke-hashibira':'Presas Giratórias','k-nezuko-kamado':'Sangue Explosivo'})){
assert(run(`HERO_BY_ID['${id}'].role===${JSON.stringify(id==='k-inosuke-hashibira'?'Assassino':'Suporte')}&&HERO_BY_ID['${id}'].ability===${JSON.stringify(skill)}&&cupPool23('demon').some(h=>h.id==='${id}')`));
const seen=new Set();for(let i=0;i<8;i++){const a=run(`art('${id}',${i})`);assert(a.endsWith('_v02327.webp')&&fs.existsSync(root+'/'+a));assert(run(`hasExclusiveArt(HERO_BY_ID['${id}'],${i})`));seen.add(require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+a)).digest('hex'));assert(fs.readFileSync(root+'/service-worker.js','utf8').includes('./'+a));}assert.equal(seen.size,8);
assert(run(`(()=>{const p=makeProfile('Teste');delete p.heroes['${id}'];normalizeProfile(p);return !!p.heroes['${id}']&&!p.heroes['${id}'].owned})()`));}
console.log('PASS Inosuke e Nezuko: 16 artes, funções, Hashira Cup, migração e cache');

assert(run(`BOSS_BY_ID['k-muzan'].role==='Tanque' && bossTier21('k-muzan')==='nemesis' && !HERO_BY_ID['k-muzan'] && !cupPool23('demon').some(h=>h.id==='k-muzan') && cupPool23('demon').length===16`));
assert(run(`BOSS_NPCS.filter(h=>bossTier21(h.id)==='chaos').length===8 && BOSS_NPCS.filter(h=>bossTier21(h.id)==='nemesis').length===9`));
const muzan=cat.characters.find(c=>c.id==='k-muzan');assert.equal(new Set(Object.values(muzan.arts).map(a=>require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+a)).digest('hex'))).size,8);for(const a of Object.values(muzan.arts)){assert(fs.existsSync(root+'/'+a));assert(fs.readFileSync(root+'/service-worker.js','utf8').includes('./'+a));}
console.log(run(`JSON.stringify(ALL_FIGHTERS.filter(h=>h.anime==='Demon Slayer').map(h=>({name:h.name,role:h.role,boss:h.bossOnly,ability:h.ability})))`));console.log('PASS Muzan, 8 Chaos + 9 Nemesis, 16 Hashira playable');

for(const [id,role] of Object.entries({'k-tamayo':'Healer','k-yushiro':'Healer','k-tengen-uzui':'Suporte','k-enmu':'Suporte'})){assert(run(`HERO_BY_ID['${id}'].role==='${role}'&&cupPool23('demon').some(h=>h.id==='${id}')`));assert(run(`(()=>{const p=makeProfile('Teste');delete p.heroes['${id}'];normalizeProfile(p);return !!p.heroes['${id}']&&!p.heroes['${id}'].owned})()`));}
for(const id of ['k-tamayo','k-yushiro']){const h=cat.characters.find(c=>c.id===id);assert.equal(new Set(Object.values(h.arts).map(a=>require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+a)).digest('hex'))).size,8);for(const a of Object.values(h.arts))assert(fs.readFileSync(root+'/service-worker.js','utf8').includes('./'+a));}
assert(run(`(()=>{const u=makeUnit(HERO_BY_ID['k-nezuko-kamado'],0,5,'ally'), t=makeUnit(HERO_BY_ID['k-tanjiro-kamado'],0,5,'foe');t.energy=80;genericUltimate(u,{targets:[t],friends:[u],target:t,attackBase:100,splash:()=>100});return t.slow===2&&t.marked===2&&t.energy===35})()`));
for(const id of ['k-tamayo','k-yushiro'])assert(run(`(()=>{const u=makeUnit(HERO_BY_ID['${id}'],0,5,'ally'), a=makeUnit(HERO_BY_ID['k-tanjiro-kamado'],0,5,'ally');a.hp=Math.round(a.max/2);const old=a.hp;const e=genericUltimate(u,{friends:[a,u],heal:(x,n)=>{const o=x.hp;x.hp=Math.min(x.max,x.hp+Math.round(n));return x.hp-o}});return e.healing&&a.hp>old})()`));
console.log('PASS roles and new healers, migration, Cup and cache');
console.log(run(`JSON.stringify(cupPool23('demon').reduce((a,h)=>(a[h.role]=(a[h.role]||0)+1,a),{}))`));
