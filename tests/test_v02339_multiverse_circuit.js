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
// End-to-end tournament phase and payout tests using actual entry, draft and combat functions.
// Outcomes are forced through HP to keep tests deterministic; this is not a balance simulation.
run(`function fixture2325(name,universe='naruto',level=0){cancelDraft20();ui.fight=null;logged=name;const pr=makeProfile(name);data.profiles[name]=pr;pr.completedIntro=true;pr.guild={...newGuild(),name,founded:true,level,roster:[]};const themed=cupPool23(universe).slice(0,5).map(h=>h.id);const ids=[...new Set([...themed,...HEROES.map(h=>h.id)])].slice(0,11);for(const id of ids)pr.heroes[id]={...makeHero(),owned:true};pr.squad=ids.slice(0,5);return pr;}
function win2325(won){const f=ui.fight;if(!f||f.status!=='running'||f.allies.length!==5||f.foes.length!==5)throw Error('Combate inválido');(won?f.foes:f.allies).forEach(u=>u.hp=0);finishFight();const before=JSON.stringify(p());finishFight();if(JSON.stringify(p())!==before)throw Error('Pagamento duplicado');return f;}
function draft2325(id){beginDraft20(id);if(!draft20)throw Error('Draft bloqueado '+id);for(let i=0;i<9;i++){const d=draft20;if(!draftMove20(draftChoices20(d,d.phase==='ban'?'foe':'ally')[0]))throw Error('Draft inválido');}if(ui.fight.bans20.length!==8||new Set(ui.fight.allies.map(u=>u.id)).size!==5||new Set(ui.fight.foes.map(u=>u.id)).size!==5)throw Error('Draft incompleto');}
function reload2325(){cancelDraft20();ui.fight=null;data=JSON.parse(localStorage.getItem(STORE));normalizeProfile(data.profiles[logged]);}
`);
for(const id of ['seletiva','major']){
 for(const [results,place] of [[[true,true,true],1],[[true,true,false],2],[[true,false,true],3],[[true,false,false],4],[[false],5]]){
  assert(run(`(()=>{let pr=fixture2325('advanced_${id}_${place}','naruto',C20_CUPS['${id}'].level);normalizeLiga(pr).championships=1;const s=compState20(pr);if(C20_CUPS['${id}'].requires)s.titles[C20_CUPS['${id}'].requires]=1;fillRoster2325('${id}');handleCompetitive20('c20-register',{id:'${id}'});const gold=pr.gold;for(const won of ${JSON.stringify(results)}){draft2325('${id}');win2325(won);reload2325();}pr=p();const run=compState20(pr).runs['${id}'],q=rewards21(pr),row=q.history.find(x=>x.id==='${id}');const ix=${place}===1?4:${place}===2?3:${place}===3?2:1;const extra=multiverseSize2339('${id}',${place});return row.multiverse===extra&&Object.values(q.multiverse2339['${id}']).reduce((a,b)=>a+b,0)===(extra?1:0)&&(!extra||q.multiverse2339['${id}'][extra]===1)&&run.place2319===${place}&&row.place===ix&&row.pcg===pcgPlace2331('${id}',${place})&&pcg2331(pr).total===row.pcg+${results.filter(Boolean).length}*PCG_WIN2331['${id}']&&pr.gold===gold+${results.filter(Boolean).length}*C20_CUPS['${id}'].gold&&(compState20(pr).titles['${id}']||0)===(${place}===1?1:0)&&('${id}'!=='major'||majorSilver232(pr)===(${place}===2?1:0));})()`),`${id} placement ${place}`);run(`delete data.profiles[logged]`);
 }
 console.log('PASS '+id+' all five placements, gold, PCG, titles and save/reload');
}
