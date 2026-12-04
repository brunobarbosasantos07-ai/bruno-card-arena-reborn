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
const old={name:'Veterano',completedIntro:true,playerLevel:42,playerXp:155,
 gold:575,gems:3,wins:6,losses:2,arenaWins:4,heroes:{},
 squad:['n-naruto-uzumaki','n-sasuke-uchiha','renji','nami','miroku'],
 guild:{name:'Fênix',founded:true,level:5,xp:189,wins:20,dailyDate:'',dailyWins:0,roster:['n-naruto-uzumaki','n-sasuke-uchiha','renji','nami','miroku','sanji','sango','kagome','asta','noelle']},
 essence:{'n-naruto-uzumaki':22,renji:8},journeyBoxes:0,journeyHistory:[],missions:[],battleLog:[],recruits:{},items:{lenda:0,caos:0,nemesis:0},arenaBonusDay:'',arenaBonusWins:0,starterBox:null,liga:{paid:[],run:{results:[{won:true,at:'2026-11-28'}],status:'active'}}};
for(const [id,stage,lv] of [['n-naruto-uzumaki',5,140],['n-sasuke-uchiha',7,200],['renji',7,200],['nami',3,75],['miroku',7,200],['sanji',0,5],['sango',0,5],['kagome',0,5],['asta',0,5],['noelle',0,5]])old.heroes[id]={stage,level:lv,xp:0,owned:true};
storage['bruno_reborn_v0161_evolucoes_guilda_save']=JSON.stringify({version:'0.16.1',profiles:{veterano:old}});
old.competitive20={season:new Date().toISOString().slice(0,7),titles:{blast:2},runs:{},claimed:{},bossWins:{},points:123,wins:4,losses:1,archive:[],history:[]};
storage['bruno_reborn_v0200_competitivo_save']=JSON.stringify({version:'0.20.0',profiles:{veterano:old}});
old.items={lenda:3,caos:4,nemesis:5};old.rewards21={boxes:{blast:4},fragments:{blast:130},daily:{}};storage['bruno_reborn_v0210_guildas_save']=JSON.stringify({version:'0.21.0',profiles:{veterano:old}});const old21=storage['bruno_reborn_v0210_guildas_save'];
const old20=storage['bruno_reborn_v0200_competitivo_save'];
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root+'/box-matrix.js','utf8'),ctx,{timeout:10000});
vm.runInContext(fs.readFileSync(root+'/app.js','utf8'),ctx,{timeout:10000});
const run=s=>vm.runInContext(s,ctx,{timeout:10000});
const sum=run('({v:VERSION,hero:HEROES.length,active:ACTIVE_HEROES.length,boss:BOSS_NPCS.length,full:COMPLETE_ARCHIVE_IDS.size,paused:PAUSED_ARCHIVE_IDS.size,mat:BOX_MATRIX.characters.length,arts:ACTIVE_ARCHIVE_ARTS.size,starter:STARTERS.length})');
assert.strictEqual(sum.v,'0.21.1');assert.strictEqual(sum.hero,76);assert.strictEqual(sum.active,76);assert.strictEqual(sum.boss,16);assert.strictEqual(sum.full,92);assert.strictEqual(sum.paused,24);assert.strictEqual(sum.mat,92);assert.strictEqual(sum.starter,10);assert.strictEqual(sum.arts,736);
assert(run('HEROES.every(h=>COMPLETE_ARCHIVE_IDS.has(h.archiveId))'));
assert(run('BOX_MATRIX.characters.every(c=>c.formas.length===8&&c.formas.every(f=>f.status==="exclusiva"&&f.arte))'));
assert(!run('HERO_BY_ID["n-naruto-uzumaki"]'));assert(!run('BOSS_BY_ID["n-kaguya"]'));
assert(!run('archiveCatalogView().includes("data-id=\\"n-naruto-uzumaki\\"")'));
assert(!run('matrixBoxesView().includes("n-naruto-uzumaki")'));
assert(run('archiveCatalogView().includes("92 personagens")'));
assert(run('matrixBoxesView().includes("736")'));
run('logged="veterano"');
const migrated=run('(()=>{const pr=p();return {level:pr.playerLevel,gold:pr.gold,guildLevel:pr.guild.level,guildXP:pr.guild.xp,oldNaruto:pr.heroes["n-naruto-uzumaki"],oldSasuke:pr.heroes["n-sasuke-uchiha"],essence:pr.essence["n-naruto-uzumaki"],squad:pr.squad,guildRoster:pr.guild.roster,parkedSquad:pr.pausedSquadV0162,parkedGuild:pr.pausedGuildRosterV0162,intro:pr.completedIntro,liga:pr.liga.run.results.length,show:myHeroesOverview().includes("miroku_nemesis.webp"),squadNo:!squadView().includes("data-id=\\"n-naruto-uzumaki\\"")};})()');
assert.strictEqual(migrated.level,42);assert.strictEqual(migrated.gold,575);assert.strictEqual(migrated.guildLevel,5);assert.strictEqual(migrated.guildXP,189);
assert.strictEqual(migrated.oldNaruto.level,140);assert.strictEqual(migrated.oldNaruto.stage,5);assert.strictEqual(migrated.oldSasuke.stage,7);assert.strictEqual(migrated.essence,22);
assert(!migrated.squad.includes('n-naruto-uzumaki'));assert(!migrated.squad.includes('n-sasuke-uchiha'));
assert(!migrated.guildRoster.includes('n-sasuke-uchiha'));assert(migrated.parkedSquad.includes('n-naruto-uzumaki'));assert(migrated.parkedGuild.includes('n-sasuke-uchiha'));
assert(migrated.intro===true);assert(migrated.liga===1);assert(migrated.show&&migrated.squadNo);
assert(!storage['bruno_reborn_v0211_inventario_save']);
assert(storage['bruno_reborn_v0161_evolucoes_guilda_save']);
// Persist only into new key, without overwriting old version.
assert(run('save()'));
assert(storage['bruno_reborn_v0211_inventario_save']);
assert.strictEqual(storage['bruno_reborn_v0200_competitivo_save'],old20);
assert(run('compState20(p()).titles.blast===2 && compState20(p()).points===123')); 
const saveNew=JSON.parse(storage['bruno_reborn_v0211_inventario_save']).profiles.veterano;
assert.strictEqual(saveNew.heroes['n-naruto-uzumaki'].stage,5);
assert.strictEqual(JSON.parse(storage['bruno_reborn_v0161_evolucoes_guilda_save']).profiles.veterano.squad[0],'n-naruto-uzumaki');
console.log('PASS V0.21.1',sum,'migração preservada, sem reset de introdução ou recompensas');
assert(run(`(()=>{const q=makeProfile('Season test');const a=compState20(q,new Date('2026-11-01T00:00:00Z'));a.points=250;a.wins=10;a.titles.blast=1;a.runs.blast={status:'champion',results:[{won:true},{won:true},{won:true}]};a.claimed['season:100']=true;const b=compState20(q,new Date('2026-12-01T00:00:00Z'));return b.points===0&&b.wins===0&&b.titles.blast===1&&!b.claimed['season:100']&&b.archive[0].points===250&&b.archive[0].champions.includes('blast')})()`));
assert(run(`synergy20(['asta','noelle']).bonus===.03 && counter20({h:{role:'Tanque'}},{h:{role:'Assassino'}})===1.08`));
assert(run(`HEROES.every(h=>STAGES.every((_,i)=>!!art(h.id,i))) && BOSS_NPCS.length===16`));
console.log('PASS: troca mensal preserva títulos, histórico e inventário; sinergia e contrajogo.');
// Lutas espelhadas com dois elencos diferentes de mesma distribuição de funções.
const sim=run(`(()=>{const roles=['atacante','assassino','arqueiro','healer','tanque'],teams=[[],[]];for(const role of roles){const pool=HEROES.filter(h=>ROLE_ID(h.role)===role);teams[0].push(pool[0]);teams[1].push(pool[1]);}let wins=0,rounds=0;compState20(p());const saved=JSON.stringify(p());for(let i=0;i<60;i++){const a=teams[i%2].map(h=>makeUnit(h,2,55,'ally')),b=teams[1-i%2].map(h=>makeUnit(h,2,55,'foe'));startCompetitiveFight20('training','adaptativa',a,b);for(let j=0;j<200&&ui.fight.status==='running';j++)fightStep();if(ui.fight.status!=='finished')throw Error('combate travado');wins+=ui.fight.won?1:0;rounds+=ui.fight.round;}return {games:60,wins,meanRounds:rounds/60,unchanged:saved===JSON.stringify(p())};})()`);
assert(sim.unchanged);console.log('Simulação exploratória de combate:',sim);
// New systems, including all positions, cap, and pending box pools.
assert(run(`(()=>{const q=makeProfile('Progress');q.guild={...newGuild(),founded:true,level:1};const expected=[500,1500,3500,6500,10000,15000,20000];if(![1,10,20,30,40,50,59].every((lv,i)=>guildXPNeed(lv)===expected[i]))return false;for(let i=1;i<59;i++)if(guildXPNeed(i)>guildXPNeed(i+1))return false;addGuildXP21(q,500);if(q.guild.level!==2||q.guild.xp!==0)return false;q.guild.level=59;q.guild.xp=19999;addGuildXP21(q,5000);return q.guild.level===60&&q.guild.xp===0&&addGuildXP21(q,5000)===0;})()`));
assert(run(`(()=>{const q=makeProfile('Rewards');q.guild={...newGuild(),founded:true,level:1};for(let i=0;i<5;i++){const r={status:i===4?'champion':'eliminated'};if(!cupPlacement21(q,'blast',i,r)||cupPlacement21(q,'blast',i,r))return false;}const b=rewards21(q);const xp=q.guild.xp,level=q.guild.level;const r={status:'champion'};cupPlacement21(q,'blast',4,r);if(q.guild.xp!==xp||q.guild.level!==level||b.boxes.blast!==6||b.fragments.blast!==40||b.daily.blast!==5)return false;b.fragments.blast=100;const prev=b.boxes.blast;if(!exchangeBox21(q,'blast')||b.boxes.blast!==prev+1||b.fragments.blast!==0||openBox21(q,'blast')||b.boxes.blast!==prev+1)return false;BOX_POOLS21.blast=['renji','renji','fake'];try{q.heroes.renji.owned=false;const first=openBox21(q,'blast');const second=openBox21(q,'blast');if(!first.includes('Recrutado')||!second.includes('15 Fragmentos')||q.essence.renji!==15)return false;q.essence.renji=30;if(!redeemEssence21(q,'renji')||q.essence.renji!==0)return false;q.heroes.renji.level=20;q.essence.renji=30;return !redeemEssence21(q,'renji')&&q.essence.renji===30;}finally{BOX_POOLS21.blast=[];}})()`));
assert(run(`(()=>{const q=makeProfile('Gate');const ids=HEROES.slice(0,10).map(h=>h.id);q.guild={...newGuild(),founded:true,roster:ids,level:9};for(const id of ids)q.heroes[id].owned=true;q.squad=ids.slice(0,5);q.playerLevel=100;normalizeLiga(q).championships=1;if(!ligaCanRegister(q)||cupEligible20(q,'blast'))return false;q.guild.level=10;if(!cupEligible20(q,'blast')||cupEligible20(q,'beat'))return false;q.guild.level=49;if(ready20(q,'boss'))return false;q.guild.level=50;if(!ready20(q,'boss')||ready20(q,'boss-nemesis'))return false;q.guild.level=60;return ready20(q,'boss-nemesis')&&BOSS_NPCS.filter(h=>bossTier21(h.id)==='chaos').length===8;})()`));
console.log('PASS V0.21.1: curva e teto 60, cinco posições, limitação diária, sem pagamento duplicado, boxes bloqueadas, resgate, duplicatas e requisitos.');

assert.strictEqual(storage['bruno_reborn_v0210_guildas_save'],old21);assert(run(`p().items.lenda===3 && p().items.caos===4 && p().items.nemesis===5 && rewards21(p()).boxes.blast===4 && rewards21(p()).fragments.blast===130`));assert(run(`inventoryView211().includes('Selo da Lenda') && inventoryView211().includes('inv-fragments') && inventoryView211().includes('inv-trophies')`));console.log('PASS: migração V0.21.0 e inventário completo.');
