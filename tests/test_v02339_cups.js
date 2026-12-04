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
assert(run(`Object.keys(cupDefs23()).length===9&&cupPool23('duel').length===10`));
assert(run(`(()=>{const a=makeProfile('Cup');logged='cup';data.profiles[logged]=a;a.completedIntro=true;const ids=HEROES.filter(h=>h.anime!=='Yu-Gi-Oh!').slice(0,10).map(h=>h.id);for(const id of ids)a.heroes[id].owned=true;a.guild={...newGuild(),founded:true,roster:ids,name:'Teste'};a.squad=ids.slice(0,5);return eligible23(a,'duel')&&cupMembers23(a,'duel').length===0&&rosterPlan2325(a,'duel').ok&&entryIssues2325(a,'duel',false).length===0})()`));
for(const id of run('Object.keys(cupDefs23())'))for(const place of [1,2,3,4,5]){
 assert(run(`(()=>{const id=${JSON.stringify(id)},place=${place},a=p(),s=cupState23(a,id),before=JSON.parse(JSON.stringify(s)),gold=a.gold,pcg=pcg2331(a).total,prize=prize23(place),r={phase:'done',roster:a.guild.roster.slice(),paid:false};const expectedHeroes=r.roster.map(k=>{const x=JSON.parse(JSON.stringify(a.heroes[k]));grantXP(x,prize.hero);return x;});let expectedLv=a.playerLevel,expectedXp=a.playerXp+prize.player;while(expectedLv<200&&expectedXp>=xpNeed(expectedLv)){expectedXp-=xpNeed(expectedLv);expectedLv++;}if(expectedLv>=200)expectedXp=0;const message=awardCup23(a,id,place,r),n=cupBoxSize2339(place);if(!r.paid||a.playerLevel!==expectedLv||a.playerXp!==expectedXp||r.roster.some((k,i)=>JSON.stringify(a.heroes[k])!==JSON.stringify(expectedHeroes[i]))||a.gold-gold!==prize.gold||pcg2331(a).total-pcg!==pcgPlace2331(id,place)||s.balls.reduce((x,y)=>x+y,0)-before.balls.reduce((x,y)=>x+y,0)!==prize.balls||s.trophies-before.trophies!==(place===1?1:0))return false;for(const k of [1,3,5])if(s.universeBoxes2339[k]-before.universeBoxes2339[k]!==+(k===n))return false;const snapshot=JSON.stringify(a);if(awardCup23(a,id,place,r)||snapshot!==JSON.stringify(a))return false;if(n){const out=cupBoxDraw2339(a,id,n);if(out.length!==n||new Set(out.map(x=>x.id)).size!==n||!out.every(x=>cupPool23(id).some(h=>h.id===x.id)&&a.heroes[x.id].owned))return false;}return true})()`),`${id} ${place}`);
}
assert(run(`(()=>{const a=p(),s=cupState23(a,'duel');s.universeBoxes2339[5]=1;const b=JSON.parse(JSON.stringify(a));normalizeProfile(b);return cupState23(b,'duel').universeBoxes2339[5]===1&&kameAnswer2322('box das cups',a).text.includes('campeão 5')&&cupsView23().includes('Box extra')&&inventoryView211().includes('Boxes dos universos')&&medalCatalog2321(a).some(m=>m.id==='duel'&&m.name)})()`));
assert(run(`(()=>{const ids=['kaido','sl-antares'],rare=rareCup2339('naruto');return ids.every(id=>!dragon2339(HERO_BY_ID[id]))&&['n-madara','n-minato','n-hashirama'].every(id=>rare.has(id))&&cupWeight2339(HERO_BY_ID['y-exodia'],rareCup2339('duel'))===5&&cupWeight2339(HERO_BY_ID.kaido,rareCup2339('onepiece'))===20})()`));
assert(run(`(()=>{const a=synergy20(['kaido']),b=synergy20(['kaido','sl-antares']);if(!Object.values(a.stats).every(v=>v===0)||!Object.values(b.stats).every(v=>v===0)||HEROES.some(dragon2339))return false;const id='test-dragon',id2='test-dragon2',h={...HERO_BY_ID.kaido,id,archiveId:id,anime:'Yu-Gi-Oh!',dragon:true},h2={...h,id:id2,archiveId:id2};HERO_BY_ID[id]=h;HERO_BY_ID[id2]=h2;try{const x=synergy20([id]),y=synergy20([id,id2]);return Object.values(x.stats).every(v=>v===.03)&&JSON.stringify(x.stats)===JSON.stringify(y.stats)&&cupWeight2339(h,new Set())===12&&!dragon2339({...h,anime:'One Piece'})&&!dragon2339({anime:'Yu-Gi-Oh!',name:'Obelisco, o Atormentador'})}finally{delete HERO_BY_ID[id];delete HERO_BY_ID[id2]}})()`));
console.log('PASS 45 colocações e boxes temáticas, premiações antigas, migração, UI e Aura exclusiva');
for(const id of ['seletiva','major'])for(const place of [1,2,3,4,5]){
 assert(run(`(()=>{const id='${id}',place=${place},a=makeProfile('Multiverso');logged='multi';data.profiles[logged]=a;a.guild={...newGuild(),founded:true};const q=rewards21(a),n=multiverseSize2339(id,place),r={status:place===1?'champion':'eliminated',place2319:place},ix=({1:4,2:3,3:2,4:1,5:1})[place];const gold=a.gold,pcg=pcg2331(a).total,old=q.boxes[id];cupPlacement21(a,id,ix,r);if(q.boxes[id]-old!==Math.max(0,ix-1)||pcg2331(a).total-pcg!==pcgPlace2331(id,place)||a.gold!==gold)return false;if(n&&q.multiverse2339[id][n]!==1)return false;if(!n&&Object.values(q.multiverse2339[id]).some(Boolean))return false;const snap=JSON.stringify(a);if(cupPlacement21(a,id,ix,r)||snap!==JSON.stringify(a))return false;const restored=normalizeProfile(JSON.parse(snap));if(n){const out=multiverseDraw2339(restored,id,n);if(out.length!==n||new Set(out.map(x=>x.id)).size!==n||!out.every(x=>HERO_BY_ID[x.id]&&x.stage<=(id==='major'&&n===10?7:5)&&x.level>=STAGES[x.stage].min&&x.level<=STAGES[x.stage].max&&restored.heroes[x.id].owned)||multiverseDraw2339(restored,id,n).length)return false;}return true})()`),`${id} ${place}`);
}
assert(run(`(()=>{const a=makeProfile('Upgrade'),h=HERO_BY_ID.kaido;a.heroes[h.id]={owned:true,stage:6,level:175,xp:123};grantBonusCard2339(a,h,5,150);if(a.heroes[h.id].stage!==6||a.heroes[h.id].level!==175||a.heroes[h.id].xp!==123||a.essence[h.id]!==15)return false;a.heroes[h.id]={owned:true,stage:4,level:90,xp:123};grantBonusCard2339(a,h,4,97);if(a.heroes[h.id].level!==97||a.heroes[h.id].xp!==123)return false;grantBonusCard2339(a,h,5,120);return a.heroes[h.id].stage===5&&a.heroes[h.id].level===120&&a.heroes[h.id].xp===123})()`));
assert(run(`(()=>{const a=makeProfile('Limite');a.guild.founded=true;const q=rewards21(a);q.daily.major=5;const r={status:'champion',place2319:1};cupPlacement21(a,'major',4,r);return q.multiverse2339.major[10]===0&&q.boxes.major===0})()`));
const sim=run(`(()=>{let counts=[0,0,0,0,0,0],mins=counts.map(()=>Infinity),maxs=counts.map(()=>0);for(let i=0;i<100000;i++){const x=bonusRoll2339();counts[x.stage]++;mins[x.stage]=Math.min(mins[x.stage],x.level);maxs[x.stage]=Math.max(maxs[x.stage],x.level);}return {counts,mins,maxs}})()`);
for(let i=0;i<6;i++)assert(Math.abs(sim.counts[i]/1000-[40,25,15,10,7,3][i])<1);
assert.equal(sim.maxs[4],100);assert.equal(sim.maxs[5],150);
console.log('PASS 10 colocações Seletiva/Major, premiação cumulativa, migração, repetidas, limite diário e 100 mil sorteios de classe/nível',JSON.stringify(sim));
console.log(run(`JSON.stringify(Object.keys(cupDefs23()).map(id=>({id,rares:[...rareCup2339(id)].map(x=>HERO_BY_ID[x].name)})))`));
