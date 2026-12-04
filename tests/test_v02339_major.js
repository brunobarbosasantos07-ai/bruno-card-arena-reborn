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


run('render=()=>{};notify=()=>{}');
const stats=run(`(()=>{let chaos=0,nemesis=0,both=0;for(let i=0;i<100000;i++){const s=majorChampionStages2339();if(s.length!==10||s.filter(x=>x===5).length!==1||s.filter(x=>x===6).length>1||s.filter(x=>x===7).length>1||s.some(x=>x<0||x>7))throw Error('invalid pack');chaos+=s.includes(6);nemesis+=s.includes(7);both+=s.includes(6)&&s.includes(7);}return {chaos,nemesis,both}})()`);
assert(Math.abs(stats.chaos-13000)<500);assert(Math.abs(stats.nemesis-10000)<500);assert(Math.abs(stats.both-1300)<200);
assert(run(`(()=>{const a=makeProfile('Major'),q=multiverseBoxes2339(rewards21(a));q.major[10]=1;const old=randomIndex;try{randomIndex=()=>0;const out=multiverseDraw2339(a,'major',10);if(out.length!==10||new Set(out.map(x=>x.id)).size!==10||![5,6,7].every(s=>out.filter(x=>x.stage===s).length===1)||out.some(x=>a.heroes[x.id].stage!==x.stage||!a.heroes[x.id].owned||x.level!==STAGES[x.stage].min)||multiverseDraw2339(a,'major',10).length)return false;const restored=normalizeProfile(JSON.parse(JSON.stringify(a)));return out.every(x=>restored.heroes[x.id].stage===x.stage&&restored.heroes[x.id].level===x.level)&&kameAnswer2322('box major',a).text.includes('10%')&&multiverseMarkup2339(a).includes('13%');}finally{randomIndex=old}})()`));
assert(run(`(()=>{const a=makeProfile('Vice'),q=multiverseBoxes2339(rewards21(a));const old=randomIndex;try{randomIndex=n=>n-1;for(const [id,n] of [['major',5],['major',3],['seletiva',5],['seletiva',3],['seletiva',1]]){q[id][n]=1;const out=multiverseDraw2339(a,id,n);if(out.length!==n||out.some(x=>x.stage!==5||x.level!==150))return false;}return true;}finally{randomIndex=old}})()`));
console.log('PASS 100 mil pacotes campeões, ambos os jackpots, limites, save e demais posições',JSON.stringify(stats));
