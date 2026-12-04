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
assert(run(`HEROES.length===136&&BOSS_NPCS.length===18&&STARTERS.length===10&&Object.keys(EXCLUSIVE_ORIGIN_2330).length===10`));
assert(run(`VERSION==='0.23.39'&&HEROES.length===136&&BOSS_NPCS.length===18`));
run(`logged='tester';data.profiles[logged]=makeProfile('Tester');const pr2331=data.profiles[logged];pr2331.guild={...newGuild(),founded:true,name:'Teste',roster:HEROES.slice(0,10).map(h=>h.id)};pr2331.squad=pr2331.guild.roster.slice(0,5);pr2331.completedIntro=true;for(const id of pr2331.guild.roster)pr2331.heroes[id].owned=true;`);
assert(run(`!('level' in p().guild)&&!('xp' in p().guild)&&guildReady(p(),'laliga')&&!cupEligible20(p(),'blast')&&!cupEligible20(p(),'beat')&&ready20(p(),'training')`));
assert(run(`(()=>{const a=p();normalizeLiga(a).championships=1;if(!cupEligible20(a,'blast')||cupEligible20(a,'beat'))return false;compState20(a).titles.blast=1;if(!cupEligible20(a,'beat')||cupEligible20(a,'seletiva'))return false;compState20(a).titles.beat=1;if(!cupEligible20(a,'seletiva')||cupEligible20(a,'major'))return false;compState20(a).titles.seletiva=1;return cupEligible20(a,'major')})()`));
assert(run(`(()=>{const a=p();if(bossReady2331(a,2))return false;for(const id of a.squad){a.heroes[id].stage=1;a.heroes[id].level=21;}if(!bossReady2331(a,2)||bossReady2331(a,3))return false;for(const id of a.squad){a.heroes[id].stage=5;a.heroes[id].level=101;}a.playerLevel=100;return bossReady2331(a,6)&&!bossReady2331(a,7)&&dungeonEligible22(a,dungeonDefs22()[5])&&!dungeonEligible22(a,dungeonDefs22()[6])})()`));
assert(run(`(()=>{const a=p(),q=pcg2331(a);if(q.total!==0)return false;pcgAdd2331(a,'major');const r={status:'champion',place2319:1};cupPlacement21(a,'major',4,r);cupPlacement21(a,'major',4,r);return q.total===880&&q.points===880&&q.wins===1&&rewards21(a).boxes.major===3&&addGuildXP21(a,999)===0&&q.total===880})()`));
assert(run(`(()=>{const a=p(),q=pcg2331(a);for(let i=0;i<10;i++)cupPlacement21(a,'major',4,{status:'champion',place2319:1});if(q.total!==4080||rewards21(a).daily.major!==5)return false;q.season='2020-01';const old=q.total;pcg2331(a);return q.points===0&&q.total===old&&q.archive[0].points===4080})()`));
assert(run(`(()=>{const a=makeProfile('Legacy');a.guild={name:'Antiga',founded:true,level:50,xp:500,roster:[]};a.liga={championships:2};a.qualification2319={blast:3,beat:2};normalizeProfile(a);return !('level' in a.guild)&&!('xp' in a.guild)&&pcg2331(a).total===200&&pcg2331(a).points===0&&a.legacyQualified2331.beat&&a.legacyQualified2331.seletiva&&pcg2331(a).total===200})()`));
assert(run(`HEROES.every(h=>power(HERO_BY_ID['n-kiba-inuzuka'],7,200)>power(h,6,180))`));
assert(run(`guildView().includes('PCG histórico')&&competitiveView().includes('Ranking de guildas')&&profileView232().includes('PCG')&&dungeonsView22().includes('Legend')&&kameAnswer2322('guilda',p()).text.includes('Sem nível')`));
console.log('PASS progressão sem NV guilda, títulos, classes chefes/dungeons, PCG, limite diário, rollover, migração, telas e potencial');

assert(run(`(()=>{const h={owned:true,stage:5,level:120,xp:0};grantXP(h,1000);return h.xp===4500&&h.level===120})()`));
assert(run(`(()=>{const a=p(),id=a.squad[0],h=a.heroes[id];h.stage=5;h.level=120;h.xp=0;const pcg=pcg2331(a).total;trainHero2333(id);if(!trainingState2333(a).used||h.level<=120||pcg2331(a).total!==pcg)return false;const snapshot=JSON.stringify(h);trainHero2333(id);if(JSON.stringify(h)!==snapshot)return false;const old=JSON.parse(JSON.stringify(a));normalizeProfile(old);if(!trainingState2333(old).used)return false;a.training2333.day='2000-01-01';if(trainingState2333(a).used)return false;h.level=150;trainHero2333(id);if(trainingState2333(a).used)return false;return kameAnswer2322('treinamento individual',a).text.includes('3.000')&&kameAnswer2322('primeira Nêmesis',a).text.includes('três vitórias');})()`));
console.log('PASS XP por classe, treino uma vez por dia, teto, migração, Kame e PCG intacto');

assert(run(`(()=>{const a=p();a.training2333={day:new Date().toISOString().slice(0,10),used:true};for(const id of a.guild.roster){Object.assign(a.heroes[id],{owned:true,stage:5,level:120,xp:0});}const capped=a.guild.roster[0];a.heroes[capped].level=150;const excluded=HEROES.find(h=>!a.guild.roster.includes(h.id)).id;Object.assign(a.heroes[excluded],{owned:true,stage:5,level:120,xp:0});const before=JSON.stringify(a.heroes[excluded]),pcg=pcg2331(a).total,px=a.playerXp,gold=a.gold;if(guildTrainees2334(a).length!==9||trainingState2333(a).guildUsed)return false;trainGuild2334();if(!trainingState2333(a).guildUsed||!trainingState2333(a).used||a.heroes[capped].level!==150||JSON.stringify(a.heroes[excluded])!==before||pcg2331(a).total!==pcg||a.playerXp!==px||a.gold!==gold)return false;if(!a.guild.roster.slice(1).every(id=>a.heroes[id].xp===4500))return false;const snap=JSON.stringify(a.heroes);trainGuild2334();if(JSON.stringify(a.heroes)!==snap)return false;const saved=JSON.parse(JSON.stringify(a));normalizeProfile(saved);if(!trainingState2333(saved).guildUsed)return false;a.training2333.day='2000-01-01';if(trainingState2333(a).guildUsed||trainingState2333(a).used)return false;trainGuild2334();if(trainingState2333(a).used)return false;trainHero2333(a.guild.roster[1]);return trainingState2333(a).used&&trainingState2333(a).guildUsed;})()`));
assert(run(`(()=>{const a=p();a.training2333.day='2000-01-01';for(const id of a.guild.roster)a.heroes[id].level=STAGES[a.heroes[id].stage].max;trainGuild2334();return !trainingState2333(a).guildUsed&&guildView().includes('Treinamento da Guilda')&&pvpView2319(a).includes('Treinamento da Guilda')&&kameAnswer2322('treinar guilda',a).text.includes('1.000')})()`));
console.log('PASS treino coletivo, teto, exclusão de não inscritos, independência, rollover, migração, PCG, Gold e Kame');

assert(run(`(()=>{const a=makeProfile('Rota');logged='rota';data.profiles[logged]=a;const id='n-kiba-inuzuka',other='n-rock-lee';a.heroes[id].owned=true;a.heroes[other].owned=true;a.squad=[id,other];a.guild={...newGuild(),founded:true,name:'Rota',roster:[id,other]};const stock=JSON.stringify(p().items),gold=a.gold,px=a.playerXp,pcg=pcg2331(a).total;firstAscTrain2335(id);if(firstAscState2335(a).steps!==0)return false;for(let i=1;i<=7;i++){a.wins+=3;firstAscTrain2335(id);if(a.heroes[id].stage!==i||a.heroes[id].level!==Math.max(STAGES[i].min,STAGES[i-1].max)||firstAscState2335(a).steps!==i)return false;const state=JSON.stringify(a.firstAsc2335);a.wins+=3;firstAscTrain2335(id);firstAscTrain2335(other);if(JSON.stringify(a.firstAsc2335)!==state||a.heroes[other].stage!==0)return false;const restored=JSON.parse(JSON.stringify(a));normalizeProfile(restored);if(firstAscState2335(restored).steps!==i)return false;a.firstAsc2335.lastDay='2000-01-01';}firstAscTrain2335(other);return firstAscState2335(a).done&&a.heroes[other].stage===0&&JSON.stringify(a.items)===stock&&a.gold===gold&&a.playerXp===px&&pcg2331(a).total===pcg&&firstAscMarkup2335(a,id).includes('Jornada encerrada')})()`));
assert(run(`(()=>{const a=makeProfile('Antiga');const id='n-kiba-inuzuka';a.heroes[id]={owned:true,stage:7,level:181,xp:0};return firstAscState2335(a).done&&!firstAscReady2335(a,id)})()`));
console.log('PASS sete etapas, requisito de vitórias, alvo fixo, bloqueio diário, migração, estoque/Gold/XP perfil/PCG intactos, fim após Nêmesis');

assert(run(`(()=>{const h=HERO_BY_ID['bl-yhwach'];return h.role==='Suporte'&&h.eventExclusive&&h.ability==='The Almighty'&&originalPotential2329(h)===99&&bossTier21(h.id)==='nemesis'&&cupPool23('bleach').length===17&&!Object.values(BOX_POOLS21).flat().includes(h.id)&&TOWER_EXCLUSIVE_2320.includes(h.id)&&COMPLETE_ARCHIVE_IDS.size===136&&PAUSED_ARCHIVE_IDS.size===1&&ACTIVE_ARCHIVE_ARTS.size===1088&&Array.from({length:8},(_,i)=>art(h.id,i)).every(x=>x.includes('bl-yhwach_'))})()`));
assert(run(`(()=>{const a=makeProfile('Yhwach');delete a.heroes['bl-yhwach'];normalizeProfile(a);if(a.heroes['bl-yhwach'].owned||recruitEvent2330(a,'bl-yhwach'))return false;creditEvent2330(a,'bl-yhwach',30);return recruitEvent2330(a,'bl-yhwach')&&a.heroes['bl-yhwach'].owned&&a.heroes['bl-yhwach'].stage===0&&a.heroes['bl-yhwach'].level===5&&!recruitEvent2330(a,'bl-yhwach')})()`));
console.log('PASS Yhwach: PO, classe, artes, exclusividade, Cup e migração/resgate');

assert(run(`(()=>{const h=HERO_BY_ID['bl-kisuke'];return h.role==='Tanque'&&!h.eventExclusive&&h.combatStyle==='escudo'&&originalPotential2329(h)===88&&boxPool21('major').includes(h.id)&&cupPool23('bleach').some(x=>x.id===h.id)&&Array.from({length:8},(_,i)=>art(h.id,i)).every(x=>x.includes('bl-kisuke_'))})()`));
assert(run(`(()=>{const a=makeProfile('Kisuke');delete a.heroes['bl-kisuke'];normalizeProfile(a);return !a.heroes['bl-kisuke'].owned&&a.heroes['bl-kisuke'].stage===0})()`));
assert(run(`(()=>{const h=HERO_BY_ID['bl-kisuke'],unit={h,stats:{def:100},taunt:0},friends=[{shield:0},{shield:0}];genericUltimate(unit,{targets:[],friends});return friends.every(x=>x.shield===43)&&unit.taunt===1})()`));
console.log('PASS Kisuke: tanque, PO, escudo, pool Major, Cup, migração e oito artes');

assert(run(`(()=>{const h=HERO_BY_ID['bl-yoruichi'];return h.role==='Assassino'&&!h.eventExclusive&&h.combatStyle==='execucao'&&originalPotential2329(h)===86&&boxPool21('seletiva').includes(h.id)&&cupPool23('bleach').some(x=>x.id===h.id)&&Array.from({length:8},(_,i)=>art(h.id,i)).every(x=>x.includes('bl-yoruichi_'))})()`));
assert(run(`(()=>{const a=makeProfile('Yoruichi');delete a.heroes['bl-yoruichi'];normalizeProfile(a);return !a.heroes['bl-yoruichi'].owned&&a.heroes['bl-yoruichi'].stage===0})()`));
assert(run(`(()=>{const h=HERO_BY_ID['bl-yoruichi'],unit={h},weak={hp:30,max:100},strong={hp:80,max:100};let hit;genericUltimate(unit,{targets:[strong,weak],attackBase:100,splash:(t,d,ignore)=>{hit={t,d,ignore};return d}});return hit.t===weak&&Math.abs(hit.d-245)<.01&&hit.ignore})()`));
console.log('PASS Yoruichi: assassino, PO, execução, Seletiva, Cup, migração e oito artes');

assert(run(`(()=>{const a=HERO_BY_ID['bl-yamamoto'],b=HERO_BY_ID['bl-unohana'];return a.role==='Atacante'&&b.role==='Healer'&&originalPotential2329(a)===94&&originalPotential2329(b)===89&&boxPool21('major').includes(a.id)&&boxPool21('beat').includes(b.id)&&[a,b].every(h=>Array.from({length:8},(_,i)=>art(h.id,i)).every(x=>x.includes(h.id+'_')))})()`));
assert(run(`(()=>{const h=HERO_BY_ID['bl-yamamoto'];let count=0;genericUltimate({h},{targets:[1,2,3,4,5],attackBase:100,splash:(t,d)=>{count++;return d}});return count===4})()`));
assert(run(`(()=>{const h=HERO_BY_ID['bl-unohana'],friends=[{shield:0},{shield:0}];let n=0;const effect=genericUltimate({h,stats:{hp:1000,atk:100,def:100}},{friends,heal:(f,d)=>{n++;return d}});return n===2&&effect.healing&&friends.every(x=>x.shield===12)})()`));
assert(run(`(()=>{const a=makeProfile('Bleach');for(const id of ['bl-yamamoto','bl-unohana'])delete a.heroes[id];normalizeProfile(a);return ['bl-yamamoto','bl-unohana'].every(id=>!a.heroes[id].owned&&a.heroes[id].stage===0)})()`));
assert(run(`HERO_BY_ID['bl-byakuya'].role==='Assassino'&&HERO_BY_ID['bl-ulquiorra'].role==='Atacante'&&HERO_BY_ID['bl-toshiro'].role==='Tanque'`));
console.log('PASS Yamamoto, Unohana, habilidades, pools, migração e funções.');
console.log(run(`JSON.stringify(cupPool23('bleach').map(h=>({name:h.name,role:h.role,po:originalPotential2329(h)})))`));

assert(run(`(()=>{const ids=['y-mago-tempo','y-mago-caos','y-exodia'];const a=makeProfile('Duel');return ids.every((id,i)=>{const h=HERO_BY_ID[id];delete a.heroes[id];normalizeProfile(a);return h.role===['Suporte','Atacante','Tanque'][i]&&originalPotential2329(h)===[52,87,100][i]&&h.tournamentExclusive==='duel'&&!h.eventExclusive&&!a.heroes[id].owned&&TOWER_EXCLUSIVE_2320.includes(id)&&!Object.values(BOX_POOLS21).flat().includes(id)&&!canRedeemEssence236(a,id)&&!recruitEvent2330(a,id)&&Array.from({length:8},(_,j)=>art(id,j)).every(p=>p.includes(id+'_'))})&&recruitReward20(a,'duel')===''})()`));
assert(run(`HEROES.filter(h=>h.anime==='Yu-Gi-Oh!').length===10`));
assert(run(`(()=>{const h=HERO_BY_ID['y-mago-tempo'],target={energy:70};genericUltimate({h},{target,attackBase:100,splash:(t,d)=>d});return target.energy===25&&target.slow===2&&target.marked===2})()`));
assert(run(`['y-mago-caos','y-exodia'].every(id=>{let n=0;genericUltimate({h:HERO_BY_ID[id]},{targets:[1,2,3,4,5],attackBase:100,splash:(t,d)=>{n++;return d}});return n===4})`));
console.log('PASS Yu-Gi-Oh: 24 artes, funções, potencial, habilidades, reserva Cup e migração');
