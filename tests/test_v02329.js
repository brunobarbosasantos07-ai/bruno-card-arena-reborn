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
assert(run('VERSION==="0.23.29"&&HEROES.length===111&&BOSS_NPCS.length===17&&Object.keys(ORIGINAL_POTENTIAL_2329).length===128'));
assert(run('ALL_FIGHTERS.every(h=>Object.hasOwn(ORIGINAL_POTENTIAL_2329,h.id)&&potentialFactor2329(h)>=.94&&potentialFactor2329(h)<=1.08000001)'));
assert(run('power(HERO_BY_ID["d-goku-black"],7,200)>power(HERO_BY_ID["d-son-goku"],7,200)'));
assert(run('ALL_FIGHTERS.every(h=>[0,1,2,3,4,5,6,7].every(i=>Object.values(statsFor(h,i,STAGES[i].max)).every(n=>Number.isFinite(n)&&n>0)))'));
assert(run('ALL_FIGHTERS.every(h=>STAGES.every((s,i)=>i===0||power(h,i,s.min)>power(h,i-1,STAGES[i-1].max)))'));
assert(run('HEROES.every(h=>power(HERO_BY_ID["n-kiba-inuzuka"],7,200)>power(h,6,180))'));
assert(run('characterRanking2329().length===111&&characterRanking2329("","Naruto").length===27'));
assert(run('rankingMarkup2329().includes("Top 5 por função")&&rankingMarkup2329().includes("Ranking por universo")'));
assert(run('kameAnswer2322("O que é potencial original?",makeProfile("Teste")).text.includes("0,94")'));
assert(run('kameAnswer2322("Top 10",makeProfile("Teste")).text.includes("Nêmesis NV 200")'));
assert(run('(()=>{const pr=makeProfile("Teste");pr.heroes["d-son-goku"]={owned:true,stage:7,level:200,xp:0};normalizeProfile(pr);return pr.heroes["d-son-goku"].owned&&pr.heroes["d-son-goku"].level===200})()'));
console.log('PASS potenciais, atributos, progressão, ranking, Kame e save');
console.log(run('JSON.stringify(characterRanking2329().slice(0,12).map(x=>({name:x.h.name,role:x.h.role,score:x.score,po:originalPotential2329(x.h)})))'));
console.log(run('JSON.stringify(["n-kiba-inuzuka","d-son-goku","d-goku-black","d-whis"].map(id=>({id,nemesis:power(HERO_BY_ID[id],7,200),chaos:power(HERO_BY_ID[id],6,180),legend:power(HERO_BY_ID[id],5,150)})))'));
