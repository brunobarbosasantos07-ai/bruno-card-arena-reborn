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
assert(run(`(()=>{let pr=fixture2325('circuit25');if(cupEligible20(pr,'blast')||!entryIssues2325(pr,'blast').some(x=>x.includes('La-Liga')))return false;const plan=rosterPlan2325(pr,'laliga');pr.guild.roster=plan.roster;normalizeLiga(pr).run=newLigaRun();save();for(let i=0;i<5;i++){startFight(null,'liga');win2325(true);reload2325();}pr=p();if(normalizeLiga(pr).championships!==1||normalizeLiga(pr).run.status!=='champion'||pr.guild.level<1)return false;fillRoster2325('blast');for(const [id,level,results,place] of [['blast',10,[true,false,true],3],['beat',20,[true,true,false],2],['seletiva',30,[true,true,true],1],['major',40,[true,true,false],2]]){pr=p();if(cupEligible20(pr,id))return false;pr.guild.level=level;pr.guild.xp=0;if(!cupEligible20(pr,id))return false;handleCompetitive20('c20-register',{id});for(const won of results){draft2325(id);win2325(won);reload2325();}pr=p();const r=compState20(pr).runs[id];if(r.place2319!==place||!r.paid21||r.status==='active'||!rewards21(pr).history.some(x=>x.id===id))return false;}return majorSilver232(p())===1&&compState20(p()).titles.seletiva===1&&!compState20(p()).titles.major;})()`));
console.log('PASS all 5 circuit tournaments: entry, 5 La-Liga matches, 4 drafts, bronze/vice qualification, Major silver, save/reload and no duplicate payouts (guild levels set for gates)');
for(const id of run('Object.keys(cupDefs23())')){
 for(const [results,place] of [[[true,true,true],1],[[true,true,false],2],[[true,false,true],3],[[true,false,false],4],[[false],5]]){
  const result=run(`(()=>{let pr=fixture2325('theme25_${id}_${place}','${id}');if(eligible23(pr,'${id}'))return 'pre';if(!fillRoster2325('${id}')||!eligible23(p(),'${id}'))return 'fill';pr=p();const g=pr.gold;registerCup23('${id}');if(!cupState23(pr,'${id}').run)return 'register';let expected=${JSON.stringify(results)};for(const won of expected){playCup23('${id}');if(ui.fight?.mode20!=='cup23'||ui.fight.foes.some(u=>!cupPool23('${id}').some(h=>h.id===u.id)))return 'rival';win2325(won);reload2325();}pr=p();const s=cupState23(pr,'${id}'),v=prize23(${place});if(s.run.place!==${place}||s.run.phase!=='done'||!s.run.paid||s.trophies!==(${place}===1?1:0)||s.balls.reduce((a,b)=>a+b,0)!==v.balls||s.balls.slice(v.max).some(Boolean)||pr.gold!==g+v.gold||s.cupUses!==1)return JSON.stringify({s,g,now:pr.gold,v});registerCup23('${id}');return cupState23(pr,'${id}').run.phase==='done'?'ok':'daily';})()`);
  assert.equal(result,'ok',`${id} placement ${place}`);run(`delete data.profiles[logged]`);
 }
 console.log('PASS '+id+' all five placements, payouts and reloads');
}
assert(run(`(()=>{let pr=fixture2325('repair25','naruto');fillRoster2325('naruto');registerCup23('naruto');playCup23('naruto');win2325(true);reload2325();pr=p();const s=cupState23(pr,'naruto'),id=s.run.id;const reserve=pr.guild.roster[9];const replacement=HEROES.find(h=>pr.heroes[h.id]?.owned&&!pr.guild.roster.includes(h.id)).id;pr.guild.roster[9]=replacement;playCup23('naruto');return ui.fight?.mode20==='cup23'&&s.run.id===id&&s.run.phase==='semi'&&s.run.roster.includes(replacement)&&!s.run.roster.includes(reserve)&&s.cupUses===1;})()`));
console.log('PASS changed roster resumes thematic Cup without consuming another entry');
for(const id of run('Object.keys(C20_CUPS)')){
 for(const [results,place] of [[[true,true,true],1],[[true,true,false],2],[[true,false,true],3],[[true,false,false],4],[[false],5]]){
  assert(run(`(()=>{let pr=fixture2325('advanced_${id}_${place}','naruto',C20_CUPS['${id}'].level);normalizeLiga(pr).championships=1;const s=compState20(pr);if(C20_CUPS['${id}'].requires)s.titles[C20_CUPS['${id}'].requires]=1;fillRoster2325('${id}');handleCompetitive20('c20-register',{id:'${id}'});const gold=pr.gold;for(const won of ${JSON.stringify(results)}){draft2325('${id}');win2325(won);reload2325();}pr=p();const run=compState20(pr).runs['${id}'],q=rewards21(pr),row=q.history.find(x=>x.id==='${id}');const ix=${place}===1?4:${place}===2?3:${place}===3?2:1;return run.place2319===${place}&&row.place===ix&&row.xp===CUP_XP21['${id}'][ix]&&pr.gold===gold+${results.filter(Boolean).length}*C20_CUPS['${id}'].gold&&(compState20(pr).titles['${id}']||0)===(${place}===1?1:0)&&('${id}'!=='major'||majorSilver232(pr)===(${place}===2?1:0));})()`),`${id} placement ${place}`);run(`delete data.profiles[logged]`);
 }
 console.log('PASS '+id+' all five placements, gold, guild XP, titles and save/reload');
}
