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

// Tests with no rendering overhead; actual browser flows tested separately.
run('render=()=>{};notify=()=>{}');
assert(run(`HEROES.length===128&&BOSS_NPCS.length===17&&STARTERS.length===10&&Object.keys(EXCLUSIVE_ORIGIN_2330).length===7`));
assert(run(`(()=>{const ids=[...FOUNDER_IDS_2330,...Object.values(BOX_POOLS21).flat(),...Object.keys(EXCLUSIVE_ORIGIN_2330),...BOSS_NPCS.map(h=>h.id)];return ids.length===128&&new Set(ids).size===128&&ids.every(id=>HERO_BY_ID[id])&&['atacante','assassino','arqueiro','healer','tanque'].every(r=>STARTERS.filter(h=>ROLE_ID(h.role)===r).length===2)})()`));
assert(run(`(()=>{for(let i=0;i<50;i++){const ids=rollStarterBox();if(new Set(ids).size!==5||new Set(ids.map(id=>ROLE_ID(HERO_BY_ID[id].role))).size!==5)return false;}return true;})()`));
assert(run(`HEROES.every(h=>power(HERO_BY_ID['n-kiba-inuzuka'],7,200)>power(h,6,180))&&originalPotential2329(HERO_BY_ID['n-madara'])===94&&originalPotential2329(HERO_BY_ID['d-goku-black'])>originalPotential2329(HERO_BY_ID['d-son-goku'])`));
for(const h of run('HEROES.map(h=>({id:h.id,arts:STAGES.map((s,i)=>art(h.id,i))}))')){assert(h.arts.length===8&&new Set(h.arts).size===8,h.id);for(const a of h.arts)assert(fs.existsSync(root+'/'+a),a);}
console.log('PASS 128 personagens, 1024 artes, fundadores e potencial');
assert(run(`(()=>{const pr=makeProfile('Box');for(const id of Object.keys(BOX_POOLS21)){const q=rewards21(pr),pool=boxPool21(id),stage=BOX_STAGE_2330[id];q.boxes[id]=1;if(!openBox21(pr,id)||q.boxes[id]!==0||!pool.some(h=>pr.heroes[h].owned&&pr.heroes[h].stage===stage))return false;for(const h of pool){pr.heroes[h].owned=true;pr.heroes[h].stage=7;pr.heroes[h].level=200;}q.boxes[id]=1;const before=pool.reduce((n,x)=>n+(pr.essence[x]||0),0);if(!openBox21(pr,id)||pool.reduce((n,x)=>n+(pr.essence[x]||0),0)!==before+15||pool.some(x=>pr.heroes[x].stage!==7))return false;}return true;})()`));
assert(run(`(()=>{const pr=makeProfile('Tower');pr.tower2319={floor:90};for(let tier=0;tier<6;tier++){if(!towerPool2320(tier).length||towerPool2320(tier).some(id=>restricted2330(HERO_BY_ID[id])))return false;const reward=towerGrant2320(pr,tier);if(!reward||pr.heroes[reward.id].stage!==tier)return false;}const t=towerState2319(pr);if(t.claimed.some(x=>x!==1))return false;return true;})()`));
assert(run(`(()=>{const pr=makeProfile('Exclusive');return [...Object.keys(EXCLUSIVE_ORIGIN_2330),...BOSS_NPCS.map(h=>h.id)].every(id=>{pr.essence[id]=30;return !canRedeemEssence236(pr,id)&&!Object.keys(BOX_POOLS21).some(k=>boxPool21(k).includes(id))&&!Object.keys(cupDefs23()).some(k=>wishPool23(pr,k).some(h=>h.id===id))})})()`));
assert(run(`(()=>{const pr=makeProfile('Champion');for(const k of Object.keys(TOURNAMENT_EXCLUSIVE_2330)){const pool=TOURNAMENT_EXCLUSIVE_2330[k];for(let i=0;i<pool.length;i++)if(!recruitReward20(pr,k))return false;if(recruitReward20(pr,k)||!pool.every(id=>pr.heroes[id].owned&&pr.heroes[id].stage===0))return false;}return true;})()`));
assert(run(`(()=>{const pr=makeProfile('Boss');const id='n-madara';return creditBossTier2330(pr,id,2)===2&&creditBossTier2330(pr,id,2)===0&&creditBossTier2330(pr,id,4)===4&&creditBossTier2330(pr,id,3)===0&&creditBossTier2330(pr,id,6)===4&&eventFragments2330(pr,id)===10;})()`));
console.log('PASS boxes, Torre, exclusividade de torneios e eventos, fragmentos incrementais');
assert(run(`(()=>{const ids=['n-naruto-uzumaki','n-sasuke-uchiha','d-son-goku','d-vegeta','n-tenten'],sy=synergy20(ids);if(sy.stats.atk!==.06||!sy.names.includes('Laços do Destino')||!sy.names.includes('Orgulho Saiyajin'))return false;const units=['k-tanjiro-kamado','k-nezuko-kamado'].map(id=>makeUnit(HERO_BY_ID[id],0,5,'ally')),hp=units[0].max;applySynergy20(units);const changed=units[0].max;applySynergy20(units);return changed===Math.round(hp*1.03)&&units[0].max===changed;})()`));
assert(run(`(()=>{const pr=makeProfile('Old');pr.gold=543;pr.heroes.asta={owned:true,stage:4,level:93,xp:80};pr.starterBox=['renji','neji','nami','hinata','asta'];pr.completedIntro=true;pr.squad=['asta'];normalizeProfile(pr);return pr.gold===543&&pr.heroes.asta.level===93&&pr.heroes.asta.stage===4&&pr.starterBox.join()==='renji,neji,nami,hinata,asta';})()`));
console.log('PASS sinergias e preservação de save');
for(const [place,outcomes] of [[1,[true,true,true]],[2,[true,true,false]],[3,[true,false,true]],[4,[true,false,false]],[5,[false]]]){
 run(`logged='war${place}';data.profiles[logged]=makeProfile('War');const pr${place}=p();pr${place}.completedIntro=true;pr${place}.guild={...newGuild(),founded:true,level:20,roster:FOUNDER_IDS_2330.slice()};pr${place}.squad=pr${place}.guild.roster.slice(0,5);for(const id of pr${place}.guild.roster)pr${place}.heroes[id].owned=true;ui.fight=null;cancelDraft20();registerWar2330();`);
 assert(run('warState2330(p()).run?.status==="active"'));
 for(const won of outcomes){
  run('startWarDraft2330()');assert(run('draft20?.mode==="war"'));
  for(let i=0;i<9;i++){assert(run(`(()=>{const d=draft20,choices=draftChoices20(d,d.phase==='ban'?'foe':'ally');if(!choices.length)return false;return draftMove20(choices[randomIndex(choices.length)])})()`));}
  assert(run(`ui.fight.mode20==='war'&&ui.fight.bans20.length===8&&[ui.fight.allies,ui.fight.foes].every(t=>t.length===5&&new Set(t.map(u=>universe2330(u.id))).size>=3&&t.every(u=>t.filter(v=>universe2330(v.id)===universe2330(u.id)).length<=2))`));
  run(`ui.fight.${won?'foes':'allies'}.forEach(u=>u.hp=0);finishFight()`);
 }
 assert(run(`warState2330(p()).run.place2319===${place}&&warState2330(p()).titles===${place===1?1:0}`));
 assert(run(`(()=>{const pr=p(),g=pr.gold,n=warState2330(pr).titles;finishFight();registerWar2330();return pr.gold===g&&warState2330(pr).titles===n&&warState2330(pr).run.status!=='active';})()`));
 assert(run(`trophyCatalog232(p()).find(t=>t.id==='war').n===${place===1?1:0}`));
 console.log('PASS Guerra dos Universos colocação',place);
}
assert(run(`(()=>{const pr=p(),w=warState2330(pr);w.titles=2;const d=new Date((w.period+1)*14*86400000);return warState2330(pr,d).titles===2&&!pr.war2330.run})()`));
// Actual battle steps, not forced HP outcomes. A sample at equal tier, not a statistical balance guarantee.
run(`logged='natural';data.profiles[logged]=makeProfile('Natural');p().completedIntro=true;for(const id of FOUNDER_IDS_2330)p().heroes[id]={owned:true,stage:0,level:20,xp:0};p().guild={...newGuild(),founded:true,level:20,roster:FOUNDER_IDS_2330.slice()};p().squad=rollStarterBox();`);
for(let i=0;i<5;i++){
 run(`(()=>{const pr=p(),allies=pr.squad.map(id=>makeUnit(HERO_BY_ID[id],0,20,'ally')),foes=FOUNDER_IDS_2330.filter(id=>!pr.squad.includes(id)).map(id=>makeUnit(HERO_BY_ID[id],0,20,'foe'));startCompetitiveFight20('training','adaptativa',allies,foes);for(let n=0;n<1000&&ui.fight.status==='running';n++)fightStep();if(ui.fight.status==='running'){ui.fight.elapsed2318=300000;ui.fight.clock2318=null;fightStep();}})()`);
 assert(run(`ui.fight.status==='finished'&&ui.fight.allies.concat(ui.fight.foes).every(u=>Number.isFinite(u.hp)&&u.hp>=0)&&ui.fight.gold===0`));
}
console.log('PASS 5 partidas com turnos reais, sem Gold no PvP');
