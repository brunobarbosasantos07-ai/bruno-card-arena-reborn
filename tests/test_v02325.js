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
old.items={lenda:3,caos:4,nemesis:5};old.rewards21={boxes:{blast:4},fragments:{blast:130},daily:{}};storage['bruno_reborn_v0211_inventario_save']=JSON.stringify({version:'0.21.1',profiles:{veterano:old}}); storage['bruno_reborn_v0210_guildas_save']=JSON.stringify({version:'0.21.0',profiles:{veterano:old}});const old21=storage['bruno_reborn_v0210_guildas_save'];
const old20=storage['bruno_reborn_v0200_competitivo_save'];
old.adventure22={day:new Date().toISOString().slice(0,10),balls:[2,1,1,1,1,1],trophies:3,wishes:2,cupUses:0,run:null,history:[]};storage["bruno_reborn_v0220_dungeons_save"]=JSON.stringify({version:"0.22.0",profiles:{veterano:old}});const old22=storage["bruno_reborn_v0220_dungeons_save"];
old.cups23={naruto:{day:new Date().toISOString().slice(0,10),balls:[1,4,0,0,0,0],trophies:2,wishes:1,cupUses:0,history:[]}};storage["bruno_reborn_v0230_cups_save"]=JSON.stringify({version:"0.23.0",profiles:{veterano:old}});const old23=storage["bruno_reborn_v0230_cups_save"];
old.rewards21.history=[{id:'major',place:3},{id:'major',place:3},{id:'blast',place:3}];storage['bruno_reborn_v0231_cups_save']=JSON.stringify({version:'0.23.1',profiles:{veterano:old}});const old231=storage['bruno_reborn_v0231_cups_save'];
old.majorSilver232=2; storage['bruno_reborn_v0232_trofeus_save']=JSON.stringify({version:'0.23.2',profiles:{veterano:old}});const old232=storage['bruno_reborn_v0232_trofeus_save'];
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root+'/box-matrix.js','utf8'),ctx,{timeout:10000});
vm.runInContext(fs.readFileSync(root+'/app.js','utf8'),ctx,{timeout:10000});
const run=s=>vm.runInContext(s,ctx,{timeout:10000});

run('logged="veterano"');
assert(run('VERSION==="0.23.25"&&state22(p()).balls[0]===2&&state22(p()).trophies===3&&state22(p()).wishes===2&&p().items.lenda===3&&rewards21(p()).boxes.blast===4'));
assert(run('save()'));assert.equal(storage['bruno_reborn_v0220_dungeons_save'],old22);assert.equal(storage['bruno_reborn_v0230_cups_save'],old23);assert(storage['bruno_reborn_v0233_trofeus_artes_save']);assert.equal(storage['bruno_reborn_v0232_trofeus_save'],old232);assert.equal(storage['bruno_reborn_v0231_cups_save'],old231);assert(run('cupState23(p(),"naruto").balls[1]===4&&cupState23(p(),"naruto").trophies===2&&cupState23(p(),"inuyasha").balls.every(n=>n===0)&&cupState23(p(),"clover").balls.every(n=>n===0)'));
const ids=run('Object.keys(cupDefs23())');assert.equal(ids.length,8);
for(const id of ids){
 const setup=`(()=>{const pr=p();pr.completedIntro=true;const pool=cupPool23('${id}'),others=HEROES.filter(h=>!pool.includes(h)).slice(0,5);pr.guild={...newGuild(),founded:true,level:10,roster:[...pool.slice(0,5),...others].map(h=>h.id)};pr.squad=pr.guild.roster.slice(0,5);for(const h of HEROES)pr.heroes[h.id]={owned:pr.guild.roster.includes(h.id),stage:0,level:5,xp:0};for(const k of Object.keys(cupDefs23()))cupState23(pr,k).cupUses=0;const s=cupState23(pr,'${id}');s.balls=[0,0,0,0,0,0];s.trophies=0;s.run=null;ui.fight=null;return eligible23(pr,'${id}');})()`;
 assert(run(setup),id+' eligibility');
 for(const [place,outcomes] of [[1,[true,true,true]],[2,[true,true,false]],[3,[true,false,true]],[4,[true,false,false]],[5,[false]]]){
  assert(run(setup));run(`registerCup23('${id}')`);assert(run(`cupState23(p(),'${id}').run.bracket.teams.length===8`));
  for(const won of outcomes){run(`playCup23('${id}')`);assert(run(`ui.fight.foes.length===5&&ui.fight.foes.every(u=>cupPool23('${id}').some(h=>h.id===u.id))`));run(`ui.fight.${won?'foes':'allies'}.forEach(u=>u.hp=0);finishFight()`);}
  assert(run(`(()=>{const s=cupState23(p(),'${id}');return s.run.place===${place}&&s.trophies===${place===1?1:0}&&s.run.paid&&Object.values(s.run.bracket).slice(1).reduce((n,a)=>n+a.length,0)===8&&s.balls.reduce((a,b)=>a+b,0)===${place===1?2:place<4?1:0}&&s.history[0].balls.every(n=>n<=${place===1?6:place===2?4:place===3?3:0});})()`),id+' place '+place);
  assert(run(`(()=>{const g=p().gold;finishFight();return p().gold===g})()`));
 }
 assert(run(setup));assert(run(`(()=>{const pr=p(),s=cupState23(pr,'${id}');s.balls=[2,1,1,1,1,1];const old=pr.gold;redeemCup23('${id}','gold');return pr.gold===old+2000&&s.balls.join(',')==='1,0,0,0,0,0';})()`));
 assert(run(`(()=>{const pr=p(),s=cupState23(pr,'${id}');s.balls=[1,1,1,1,1,1];const before=HEROES.filter(h=>pr.heroes[h.id].owned).length;redeemCup23('${id}','legend');return HEROES.filter(h=>pr.heroes[h.id].owned).length===before+1&&HEROES.filter(h=>pr.heroes[h.id].stage===5).every(h=>cupPool23('${id}').includes(h))&&s.balls.every(n=>n===0);})()`));
 assert(run(`(()=>{const pr=p(),s=cupState23(pr,'${id}');s.balls=[1,1,1,1,1,1];const other=pr.guild.roster.find(h=>!cupPool23('${id}').some(x=>x.id===h));redeemCup23('${id}','essence',other);return s.balls.every(n=>n===1);})()`));
 assert(run(`(()=>{const pr=p(),s=cupState23(pr,'${id}');const h=cupMembers23(pr,'${id}')[0],n=pr.essence[h]||0;redeemCup23('${id}','essence',h);return pr.essence[h]===n+120&&s.balls.every(n=>n===0);})()`));
 console.log('PASS',id,'all placements, universe opponents, gold, legend, essences');
}
assert(run(`(()=>{const pr=p();const s=cupState23(pr,'demon');s.balls=[1,1,1,1,1,1];const n=rewards21(pr).fragments.blast;redeemCup23('demon','fragments','blast');return rewards21(pr).fragments.blast===n+300&&s.balls.every(n=>n===0);})()`));
assert(run(`(()=>{const pr=p();const s=cupState23(pr,'demon');s.balls=[1,1,1,1,1,1];pr.playerLevel=5;pr.playerXp=0;pr.guild.level=1;pr.guild.xp=0;redeemCup23('demon','xp');return pr.playerLevel>5&&pr.guild.level>1&&s.balls.every(n=>n===0);})()`));
assert(run(`(()=>{const pr=p();const s=cupState23(pr,'demon');s.cupUses=0;s.run=null;cupState23(pr,'dragon').cupUses=1;cupState23(pr,'solo').cupUses=1;registerCup23('demon');return !s.run&&s.cupUses===0;})()`));
assert(run(`(()=>{const pr=p();const s=state22(pr);s.run={id:'legacy',phase:'semi',paid:false,roster:pr.guild.roster};return cupState23(pr,'dragon').run.bracket.quarter.length===4;})()`));
assert(run('cupsView23().includes("Campeonatos")&&inventoryView211().includes("scroll-art2321.webp")&&dungeonsView22().includes("Dimensão Nêmesis")'));
for(const id of ids){for(let i=0;i<6;i++)assert(fs.existsSync(root+'/'+run(`cupArt23('${id}',${i})`)));}
console.log('PASS migration, eight collections, all five rewards, daily cap, legacy in-progress run, inventory');

assert(run('majorSilver232(p())===2'));
assert(run(`(()=>{const pr=p();pr.liga={paid:[],championships:0,run:newLigaRun()};for(const won of [true,true,true,true,false])ligaMarkResult(pr,won);if(pr.liga.championships!==0)return false;pr.liga.run=newLigaRun();for(const won of [true,true,true,true,true])ligaMarkResult(pr,won);return pr.liga.championships===1;})()`));
for(const id of ['blast','beat','seletiva','major']){
 for(const place of [1,2,3,4]){
  assert(run(`(()=>{const pr=p(),s=compState20(pr),id='${id}',place=${place};s.runs[id]={status:'active',results:Array.from({length:place===1||place===2?2:place===3?1:0},()=>({won:true}))};const initial=count21(s.titles[id]),silver=majorSilver232(pr),f={mode20:id,season:s.season,round20:s.runs[id].results.length,allies:pr.squad.map(id=>({id})),won:place===1,round:1,gold:0,xp:0};finishCompetitive20(pr,f);finishCompetitive20(pr,f);return count21(s.titles[id])===initial+(place===1?1:0)&&majorSilver232(pr)===silver+(id==='major'&&place===2?1:0);})()`),id+' place '+place);
 }
}
assert(run(`(()=>{const pr=p(),a=trophyCatalog232(pr);if(a.length!==14||a.filter(x=>x.silver).length!==1||a.find(x=>x.silver).n!==3)return false;ui.profile232='trophies';return profileView232().includes('data-trophy="major-silver"')&&!inventoryView211().includes('inv-trophies')&&!inventoryView211().includes('data-id="trophies"');})()`));
assert(run(`(()=>{const pr=p(),before=trophyCatalog232(pr).map(x=>x.n).join(',');compState20(pr,new Date('2030-01-01'));return trophyCatalog232(pr).map(x=>x.n).join(',')===before;})()`));
assert(run('save()'));assert.equal(storage['bruno_reborn_v0231_cups_save'],old231);
console.log('PASS trophies: all 13 cups, only Major silver, duplicate prevention, migration, season permanence and profile');

const art=run('trophyCatalog232(p())');assert.equal(new Set(art.map(x=>x.image)).size,13);for(const t of art){assert(t.image.startsWith('assets/trophies/'));assert(fs.existsSync(root+'/'+t.image));}
assert(run(`(()=>{const pr=p();compState20(pr).titles.major=1;ui.profile232='trophies';const html=profileView232();return html.includes('profile233-major')&&html.includes('O MAIOR TÍTULO DO CIRCUITO')&&html.indexOf('data-trophy="major"')<html.indexOf('data-trophy="major-silver"')})()`));
console.log('PASS 13 official PNG paths and Major highlight');
assert(run(`(()=>{const pr=makeProfile('Nova');for(const h of STARTERS.slice(0,5))pr.heroes[h.id].owned=true;pr.gold=0;const d=openJourney236(pr);return d.cost===0&&d.received==='hero'&&pr.heroes[d.id].owned&&pr.heroes[d.id].stage===0&&pr.heroes[d.id].level===5&&pr.journeyBoxes===1&&pr.gold===0&&!openJourney236(pr);})()`));
assert(run(`(()=>{const pr=makeProfile('Nova');pr.gold=1000;const first=openJourney236(pr);const before=Object.values(pr.heroes).filter(h=>h.owned).length;for(let i=0;i<4;i++){const d=openJourney236(pr);if(d.received!=='essence'||d.cost!==250||!STARTERS.some(h=>h.id===d.id))return false;}return pr.gold===0&&Object.values(pr.heroes).filter(h=>h.owned).length===before&&Object.values(pr.essence).reduce((a,b)=>a+b,0)===60&&pr.journeyBoxes===5;})()`));
assert(run(`(()=>{const pr=makeProfile('Essencia');const id=STARTERS[0].id;pr.essence[id]=15;if(redeemEssence21(pr,id))return false;pr.essence[id]=45;pr.recruits[id]={slot:0};if(!redeemEssence21(pr,id)||!pr.heroes[id].owned||pr.heroes[id].stage!==0||pr.heroes[id].level!==5||pr.essence[id]!==15||pr.recruits[id])return false;pr.essence[id]=30;return redeemEssence21(pr,id)&&pr.essence[id]===0&&pr.heroes[id].level>5;})()`));
assert(run(`(()=>{const pr=makeProfile('Completo');STARTERS.forEach(h=>pr.heroes[h.id].owned=true);const d=openJourney236(pr);return d.received==='essence'&&d.cost===0&&pr.essence[d.id]===15;})()`));
assert(run(`(()=>{const pr=makeProfile('Antigo');pr.journeyBoxes=2;pr.gold=250;const id=STARTERS[0].id;pr.essence[id]=30;normalizeProfile(pr);const d=openJourney236(pr);return d.received==='essence'&&d.cost===250&&pr.journeyBoxes===3&&pr.essence[id]>=30;})()`));
assert(run(`(()=>{const pr=makeProfile('Bloqueio');const id=BOSS_NPCS[0].id;pr.essence[id]=30;return !redeemEssence21(pr,id)&&pr.essence[id]===30&&!redeemEssence21(pr,'constructor');})()`));
assert(run(`(()=>{const pr=makeProfile('Tela');data.profiles.tela=pr;logged='tela';const id=STARTERS[0].id;pr.essence[id]=30;ui.inventoryFilter='essence';const html=inventoryView211();return html.includes('Recrutar personagem')&&html.includes('Ainda não recrutado')&&boxesView().includes('Abrir primeira Box grátis');})()`));
console.log('PASS journey: first free new founder, next 250 Gold, 15 essence, redemption, legacy, bosses excluded, UI');
assert(run(`(()=>{const pr=makeProfile('Guilda0');const roster=STARTERS.map(h=>h.id);roster.forEach(id=>pr.heroes[id].owned=true);pr.squad=roster.slice(0,5);pr.guild={...newGuild(),name:'Nova',founded:true,roster};normalizeProfile(pr);if(pr.guild.level!==0||!guildReady(pr,'laliga')||!ligaCanRegister(pr)||guildReady(pr,'blast'))return false;addGuildXP21(pr,499);if(pr.guild.level!==0||pr.guild.xp!==499)return false;addGuildXP21(pr,1);if(pr.guild.level!==1||pr.guild.xp!==0)return false;pr.guild.level=20;normalizeProfile(pr);return pr.guild.level===20;})()`));
assert(run(`(()=>{const pr=makeProfile('Iniciante');data.profiles.iniciante=pr;logged='iniciante';return onboardingView().includes('assets/ui/box_inicial.webp')&&boxesView().includes('assets/ui/box_inicial.webp')&&STARTERS.length===10;})()`));
assert(fs.existsSync(root+'/assets/ui/box_inicial.webp'));
console.log('PASS guild level zero, La-Liga eligibility, XP, existing guild level, new starter art and ten founders');
const restored=['n-naruto-uzumaki','n-sasuke-uchiha','n-sakura-haruno','n-gaara','n-jiraiya','n-tsunade','n-orochimaru','n-kakashi-hatake'];
assert(run('HEROES.length===89&&BOSS_NPCS.length===16&&COMPLETE_ARCHIVE_IDS.size===105&&PAUSED_ARCHIVE_IDS.size===15'));
assert(run('!V617_BY_ID["n-kyuubi"]&&!HERO_BY_ID["n-kyuubi"]&&!BOSS_BY_ID["n-kyuubi"]&&!BOSS_BY_ID["n-kaguya"]&&PAUSED_ARCHIVE_IDS.has("n-kaguya")'));
const hashes=new Set();for(const id of restored){assert(run(`HERO_BY_ID['${id}']&&cupPool23('naruto').some(h=>h.id==='${id}')`));for(let i=0;i<8;i++){const a=run(`art('${id}',${i})`);assert(a.startsWith('assets/naruto/'));assert(run(`hasExclusiveArt(HERO_BY_ID['${id}'],${i})`));assert(fs.existsSync(root+'/'+a));const hash=require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+a)).digest('hex');assert(!hashes.has(hash));hashes.add(hash);}}
assert.equal(hashes.size,64);
assert(run(`(()=>{const pr=makeProfile('Naruto');pr.heroes['n-naruto-uzumaki']={owned:true,stage:5,level:140,xp:20};normalizeProfile(pr);return pr.heroes['n-naruto-uzumaki'].stage===5&&pr.heroes['n-naruto-uzumaki'].level===140&&pr.heroes['n-naruto-uzumaki'].xp===20&&pr.heroes['n-kakashi-hatake'].owned===false;})()`));
console.log('PASS 8 restored heroes, 64 distinct images, count, Kaguya paused, Kyuubi absent, progress preserved');

const newRoles={"n-rock-lee": "Atacante", "n-kiba-inuzuka": "Tanque", "n-tenten": "Assassino", "n-maito-gai": "Tanque", "n-shisui-uchiha": "Assassino"};
for(const [id,role] of Object.entries(newRoles)){assert(run(`HERO_BY_ID['${id}'].role==='${role}'&&cupPool23('naruto').some(h=>h.id==='${id}')`));const unique=new Set();for(let i=0;i<8;i++){const a=run(`art('${id}',${i})`);assert(fs.existsSync(root+'/'+a));assert(run(`hasExclusiveArt(HERO_BY_ID['${id}'],${i})`));unique.add(require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+a)).digest('hex'));}assert.equal(unique.size,8);assert(run(`!STARTERS.some(h=>h.id==='${id}')&&makeProfile('Novo').heroes['${id}'].owned===false`));}
console.log('PASS five new heroes, roles, 40 distinct arts, Cup and starter exclusion');

assert(run(`(()=>{const pr=p();pr.guild={...newGuild(),founded:true,level:0,roster:STARTERS.slice(0,5).map(h=>h.id)};pr.squad=pr.guild.roster.slice();for(const id of pr.squad)pr.heroes[id]={...makeHero(),owned:true};pr.playerLevel=5;const eligible=ligaCanRegister(pr);pr.guild.level=1;const eligible1=ligaCanRegister(pr);pr.guild.roster.pop();const rejected=!ligaCanRegister(pr);pr.guild.roster=pr.squad.slice();return eligible&&eligible1&&rejected&&!guildReady(pr,'blast')&&ligaView().includes('5 inscritos');})()`));
assert(run(`(()=>{const pr=p();pr.guild.roster=STARTERS.map(h=>h.id);for(const id of pr.guild.roster)pr.heroes[id]={...makeHero(),owned:true};ui.fight=null;beginDraft20();const phases=[];for(let i=0;i<9;i++){const d=draft20;phases.push(d.phase);if(!draftMove20(draftChoices20(d,d.phase==='ban'?'foe':'ally')[0]))return false;}return phases.join(',')==='ban,ban,pick,pick,ban,ban,pick,pick,pick'&&!draft20&&ui.fight.allies.length===5&&ui.fight.foes.length===5&&ui.fight.bans20.length===8;})()`));
assert(run(`(()=>{const f=ui.fight;f.round=17;f.order=makeTurnOrder(f);f.clock2318=Date.now();f.elapsed2318=0;fightStep();if(f.status!=='running')return false;ui.speed=4;const start=f.clock2318;scheduleFight();if(f.clock2318!==start)return false;f.allies.forEach(u=>u.hp=u.max);f.foes.forEach(u=>u.hp=1);f.elapsed2318=300000;fightStep();return f.status==='finished'&&f.won&&fightClock2318(f)==='00:00';})()`));
assert(run(`(()=>{const f={elapsed2318:1000,clock2318:Date.now()-500};pauseClock2318(f);return f.clock2318===null&&f.elapsed2318>=1500&&fightClock2318(f)==='04:59';})()`));
assert(run(`!sidebar().includes('data-tab="competitive"')&&!header().includes('data-tab="competitive"')&&profileView232().includes('data-action="logout"')`));
console.log('PASS Bloco 1: La-Liga 5 membros NV0/NV1, draft 4 bans/5 picks, round 17, 300s independentes da velocidade, pausa, menu e logout');
// New features on fresh profile.
run(`(()=>{logged='new2319';const pr=makeProfile('Arena2319');data.profiles[logged]=pr;pr.completedIntro=true;pr.guild={...newGuild(),name:'Arena Teste',founded:true,level:30,roster:STARTERS.map(h=>h.id)};pr.squad=pr.guild.roster.slice(0,5);pr.guild.roster.forEach(id=>pr.heroes[id]={...makeHero(),owned:true});pr.liga={championships:1,paid:[]};ui.fight=null;cancelDraft20();})()`);
assert(run(`(()=>{const pr=p(),g=pr.gold,px=pr.playerXp,lv=pr.playerLevel;beginDraft20();const name=draft20.rival2319.name;for(let i=0;i<9;i++){const d=draft20;draftMove20(draftChoices20(d,d.phase==='ban'?'foe':'ally')[0]);}const f=ui.fight;if(f.rival2319!==name)return false;f.foes.forEach(u=>u.hp=0);finishFight();const xp=pr.playerXp;finishFight();return f.gold===0&&f.xp===500&&pr.gold===g&&pr.arenaWins===1&&pr.pvp2319.wins===1&&pr.playerXp===xp&&(pr.playerXp>px||pr.playerLevel>lv);})()`));
assert(run(`(()=>{const pr=p(),g=pr.gold;for(let i=0;i<6;i++){ui.fight=null;const f={mode20:'training',won:true,allies:pr.squad.map(id=>({id})),round:1,result20:''};finishCompetitive20(pr,f);}return pr.pvp2319.wins===5&&pr.gold===g&&pr.arenaWins===7;})()`));
assert(run(`(()=>{const pr=p();const s=compState20(pr);ui.fight=null;delete s.titles.blast;delete s.titles.beat;pr.qualification2319={};if(cupEligible20(pr,'beat'))return false;handleCompetitive20('c20-register',{id:'blast'});for(const [i,won] of [true,false,true].entries()){const f={mode20:'blast',season:s.season,round20:i,won,allies:pr.squad.map(id=>({id})),round:1,gold:0,xp:0};finishCompetitive20(pr,f);if(i===1&&s.runs.blast.status!=='active')return false;}return s.runs.blast.place2319===3&&s.runs.blast.bracket.bronze.length===1&&cupEligible20(pr,'beat')&&!cupEligible20(pr,'seletiva')&&ranking2319(pr).some(t=>t.ai&&t.wins>0);})()`));
assert(run(`(()=>{const pr=p(),s=compState20(pr);handleCompetitive20('c20-register',{id:'beat'});for(const [i,won] of [true,true,false].entries())finishCompetitive20(pr,{mode20:'beat',season:s.season,round20:i,won,allies:pr.squad.map(id=>({id})),round:1,gold:0,xp:0});return s.runs.beat.place2319===2&&cupEligible20(pr,'seletiva')&&!s.titles.beat;})()`));
assert(run(`(()=>{const pr=p();ui.fight=null;const t=towerState2319(pr);t.floor=9;const g=pr.gold;startTower2319();if(ui.fight.foes.some(u=>u.stage!==0))return false;ui.fight.foes.forEach(u=>u.hp=0);finishFight();finishFight();if(t.floor!==10||pr.gold!==g+25||towerPending2319(t)[0]!==1)return false;ui.fight=null;startTower2319();ui.fight.allies.forEach(u=>u.hp=0);finishFight();return t.floor===10&&pr.gold===g+25;})()`));
assert(run(`towerTier2319(15)===0&&towerTier2319(16)===1&&towerTier2319(31)===2&&towerTier2319(46)===3&&towerTier2319(61)===4&&towerTier2319(76)===5&&towerTier2319(9999)===5&&towerRewards2319(100).scale>towerRewards2319(91).scale&&towerPending2319({floor:100}).reduce((a,b)=>a+b,0)===10`));
assert(run(`(()=>{const pr=p(),t=towerState2319(pr);t.floor=90;t.goldToday=1190;ui.fight=null;startTower2319();const g=pr.gold;ui.fight.foes.forEach(u=>u.hp=0);finishFight();return t.floor===91&&t.goldToday===1200&&pr.gold===g+10;})()`));
assert(run(`HEROES.every(h=>!['Arqueiro','Arqueira'].includes(h.role))&&HERO_BY_ID.nami.role==='Suporte'&&rollStarterBox().length===5&&prizeDetails2319('blast').includes('3º lugar')&&cupsView23().includes('Complete os seis tipos')`));
console.log('PASS PvP XP sem Gold, limite guilda, recrutamento legado; Bronze Blast e vice Beat, ranking IA, Torre andares 10/91, derrota, cap diário, Suporte e premiações');
// Bloco 3 — migração, marco por classe e bloqueio de pools não aprovados.
assert(run(`(()=>{const pr=makeProfile('Torre');pr.tower2319={floor:90,day:new Date().toISOString().slice(0,10),goldToday:300};const t=towerState2319(pr);return t.floor===90&&t.goldToday===300&&towerRemaining2320(t).join(',')==='1,2,1,2,1,2'&&t.claimed.every(x=>x===0)&&towerGrant2320(pr,5)===null&&towerRemaining2320(t)[5]===2;})()`));
assert(run(`Array.from({length:500},(_,i)=>i+1).every(n=>{const a=towerOpponents2320(n),b=towerOpponents2320(n);return a.length===5&&new Set(a.map(h=>h.id)).size===5&&a.every((h,i)=>h.id===b[i].id&&!BOSS_BY_ID[h.id]);})`));
assert(run(`(()=>{const pr=makeProfile('Teste de pool');pr.tower2319={floor:100};const id=STARTERS[0].id;const pool=TOWER_BOXES_2320.elite;pool.push(id,BOSS_NPCS[0].id,'constructor');try{if(towerPool2320(1).join()!==id)return false;const a=towerGrant2320(pr,1);if(a?.type!=='hero'||pr.heroes[id].stage!==1||pr.heroes[id].level!==21)return false;const b=towerGrant2320(pr,1);return b?.type==='essence'&&pr.essence[id]===15&&towerGrant2320(pr,1)===null&&towerRemaining2320(pr.tower2319)[1]===0;}finally{pool.length=0}})()`));
assert(run(`(()=>{const pr=makeProfile('Upgrade');pr.tower2319={floor:90};const id=STARTERS[0].id;pr.heroes[id]={...makeHero(),owned:true,stage:0,level:19};TOWER_BOXES_2320.legend.push(id);try{const a=towerGrant2320(pr,5);if(a?.type!=='upgrade'||pr.heroes[id].stage!==5||pr.heroes[id].level!==101)return false;pr.heroes[id].stage=7;pr.heroes[id].level=200;const b=towerGrant2320(pr,5);return b?.type==='essence'&&pr.heroes[id].stage===7&&pr.heroes[id].level===200;}finally{TOWER_BOXES_2320.legend.length=0}})()`));
assert(run(`(()=>{const pr=p(),t=towerState2319(pr);t.floor=29;ui.fight=null;startTower2319();const names=ui.fight.foes.map(h=>h.id).join();ui.fight.allies.forEach(u=>u.hp=0);finishFight();if(t.floor!==29||t.history[0].won)return false;ui.fight=null;startTower2319();if(ui.fight.foes.map(h=>h.id).join()!==names)return false;ui.fight.foes.forEach(u=>u.hp=0);finishFight();const h=t.history.length;finishFight();return t.floor===30&&t.history[0].won&&t.history.length===h&&towerView2319(pr).includes('Próximo prêmio: andar 40');})()`));
console.log('PASS Torre 2320: migração NV90, reservas, pool bloqueado, pool sintético, upgrade, duplicata, rival estável, histórico e prêmio único');
// Bloco 4: medalhas, migração, streak, limites de destaque e persistência.
assert(run(`(()=>{const pr=makeProfile('Medalhas');pr.battleLog=[{won:true},{won:true},{won:false},{won:true}];const s=medalState2321(pr);if(s.streak!==2||s.best!==2)return false;for(let i=0;i<23;i++)recordMedalBattle2321(pr,true);const a=medalCatalog2321(pr);if(a.length!==16||!a.find(x=>x.id==='streak25').earned||!a.find(x=>x.id==='streak10').earned)return false;recordMedalBattle2321(pr,false);return s.streak===0&&s.best===25&&medalCatalog2321(pr).find(x=>x.id==='streak25').earned;})()`));
assert(run(`(()=>{const pr=makeProfile('Coleção');const pool=cupPool23('naruto');for(const h of pool.slice(0,-1))pr.heroes[h.id].owned=true;if(medalCatalog2321(pr).find(m=>m.id==='naruto').earned)return false;pr.heroes[pool.at(-1).id].owned=true;pr.tower2319={floor:90};pr.wins=100;pr.competitive20={titles:{major:1}};let a=medalCatalog2321(pr);if(!['naruto','tower30','tower60','tower90','wins100','major'].every(id=>a.find(m=>m.id===id).earned))return false;pr.heroes[pool[0].id].owned=false;return medalCatalog2321(pr).find(m=>m.id==='naruto').earned;})()`));
assert(run(`(()=>{logged='medaltest';const pr=makeProfile('Perfil');pr.completedIntro=true;data.profiles[logged]=pr;pr.wins=100;pr.tower2319={floor:90};pr.competitive20={titles:{major:1}};pr.liga={championships:1,paid:[]};const before=pr.gold;for(const k of ['m:wins100','m:tower30','t:laliga','m:tower60','m:streak25'])toggleHighlight2321(k);if(pr.medals2321.featured.join()!=='m:wins100,m:tower30,t:laliga')return false;toggleHighlight2321('m:tower30');toggleHighlight2321('m:tower60');if(pr.medals2321.featured.join()!=='m:wins100,t:laliga,m:tower60'||pr.gold!==before)return false;ui.profile232='highlights';if(!profileView232().includes('Personalizar')&&!profileView232().includes('3/3'))return false;ui.profile232='medals';if(!profileView232().includes('Medalhas ·'))return false;save();return JSON.parse(localStorage.getItem(STORE)).profiles[logged].medals2321.featured.length===3;})()`));
for(const x of run('medalCatalog2321(p())'))assert(fs.existsSync(root+'/'+x.image));
assert(run(`Object.keys(cupDefs23()).every(id=>cupCollection23(p(),id).includes('6★'))`));
console.log('PASS Bloco 4: medalhas de universo, marcos, streak real, permanência, destaque misto, limite três, rejeição bloqueada, save, sem prêmio econômico, imagens locais');
// Assistant questions use the actual account, without writing to storage or altering the source.
run(`(()=>{const pr=p();pr.items.despertar=2;pr.squad=STARTERS.slice(0,5).map(h=>h.id);for(const id of pr.squad)pr.heroes[id].owned=true;pr.guild={...newGuild(),founded:true,name:'Fênix',level:0,roster:pr.squad.slice()};pr.playerLevel=5;})()`);
const ask=q=>run(`kameAnswer2322(${JSON.stringify(q)},p(),{}).text`);
const before=run('JSON.stringify(p())'), saved=JSON.stringify(storage);
for(const [q,patterns] of [
 ['Como evoluir uma carta Comum?',['NV 20','5 × Cristal do Despertar','2/5','Floresta Espiritual']],
 ['Qual campeonato posso jogar?',['La-Liga','guilda NV 0']],
 ['Como conseguir minha primeira Legend?',['Selo da Lenda','Portal das Lendas','NV 100']],
 ['Monte meu melhor deck',['Sinergias','poder']],
 ['Como funciona a Torre?',['1.200','Legend','listas oficiais']],
 ['Quais os prêmios da Shenlong Cup?',['550 Gold','350 Gold','220 Gold','2.000 Gold']],
 ['Como usar as seis esferas?',['Legend aleatória','2.000 Gold']],
 ['Qual o prêmio da Beat Champion?',['Top 3 da Blast','2.000 XP guilda']],
 ['Como evoluir para Nêmesis?',['Relíquia Nêmesis','Dimensão Nêmesis']],
 ['Qual melhor suporte?',['Comparação do catálogo','Suporte']],
 ['Lista de personagens de Naruto',['personagens jogáveis de Naruto','Naruto Uzumaki']],
 ['O que faz Sasuke Uchiha?',['Habilidade:','Passiva:']],
 ['Como usar essências?',['30 essências','750 XP']],
 ['Como funciona PvP?',['Zero Gold','não há multiplayer online']],
 ['Quais medalhas existem?',['Mestre Shinobi','Rei da Torre']],
 ['Qual o tempo de duelo?',['5 minutos','4×']],
 ['Qual a capital do planeta Marte?',['Ainda não encontrei']],
 ]){const answer=ask(q);for(const p of patterns)assert(answer.includes(p),q+' missing '+p+'\n'+answer);console.log('PASS Kame',q);}
assert.equal(run('JSON.stringify(p())'),before);assert.equal(JSON.stringify(storage),saved);
assert(run('kameDeck2322(p()).every(x=>p().heroes[x.h.id].owned)'));
assert(run('(()=>{const ctx={};kameAnswer2322("Como evoluir uma carta comum?",p(),ctx);return kameAnswer2322("E a Elite?",p(),ctx).text.includes("Elite")})()'));
console.log('PASS assistant read-only, roster and follow-up');

const changes=JSON.parse(fs.readFileSync(root+"/ARTES_ALTERADAS_V02323.json","utf8"));for(const c of changes){const i=["comum","elite","master","paladino","adamantite","legend","chaos","nemesis"].indexOf(c.classe);assert.equal(run(`art(${JSON.stringify(c.id)},${i})`),c.arquivo);assert.equal(run(`archiveImage(V617_BY_ID[${JSON.stringify(c.id)}],${i})`),c.arquivo);assert(fs.existsSync(root+"/"+c.arquivo));}console.log("PASS 56 runtime art and archive URLs");
assert(run(`(()=>{const pr=makeProfile('Expressa');const ids=HEROES.slice(0,11).map(h=>h.id);ids.forEach(id=>pr.heroes[id].owned=true);pr.squad=ids.slice(0,5);pr.guild={...newGuild(),founded:true,roster:[ids[5]]};return ligaRosterPlan2324(pr).missing.length===5&&ligaSync2324(pr)&&pr.guild.roster.length===6&&pr.guild.roster.includes(ids[5])&&ligaCanRegister(pr)&&!ready20(pr,'blast');})()`));
assert(run(`(()=>{const pr=makeProfile('Cheia');const ids=HEROES.slice(0,11).map(h=>h.id);ids.forEach(id=>pr.heroes[id].owned=true);pr.squad=ids.slice(0,5);pr.guild={...newGuild(),founded:true,roster:ids.slice(1)};return !ligaRosterPlan2324(pr).ok&&!ligaSync2324(pr)&&pr.guild.roster.length===10&&!pr.guild.roster.includes(ids[0]);})()`));
console.log('PASS sync preserves reserves; full guild protected; advanced gates unchanged');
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
