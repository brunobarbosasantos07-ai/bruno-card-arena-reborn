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
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root+'/box-matrix.js','utf8'),ctx,{timeout:10000});
vm.runInContext(fs.readFileSync(root+'/app.js','utf8'),ctx,{timeout:10000});
const run=s=>vm.runInContext(s,ctx,{timeout:10000});

run('logged="veterano"');
assert(run('VERSION==="0.22.0" && p().items.lenda===3 && p().items.despertar===0 && rewards21(p()).boxes.blast===4 && state22(p()).balls.length===6'));
assert(run('save()'));assert(storage['bruno_reborn_v0220_dungeons_save']);assert(storage['bruno_reborn_v0211_inventario_save']);
console.log('DB roster:',run('HEROES.filter(h=>/dragon\\s*ball/i.test(h.anime)).map(h=>h.name)'));
run(`(()=>{const pr=p();pr.completedIntro=true;pr.playerLevel=100;const db=HEROES.filter(h=>/dragon\\s*ball/i.test(h.anime)).slice(0,5),others=HEROES.filter(h=>!db.includes(h)).slice(0,5);pr.guild={...newGuild(),founded:true,level:60,roster:[...db,...others].map(h=>h.id)};pr.squad=pr.guild.roster.slice(0,5);for(const id of pr.guild.roster)pr.heroes[id]={owned:true,stage:0,level:5,xp:0};})()`);
assert(run('shenEligible22(p())'));assert(run('!busy22()'));
assert(run(`(()=>{let pr=p();const d=dungeonDefs22()[0],old=pr.items[d.id];startDungeon22(d.id);ui.fight.foes.forEach(u=>u.hp=0);finishFight();finishFight();return pr.items[d.id]===old+2&&state22(pr).dungeonUses===1;})()`));
assert(run(`(()=>{const pr=p();for(let i=0;i<2;i++){startDungeon22('despertar');ui.fight.foes.forEach(u=>u.hp=0);finishFight();}const gold=pr.gold;startDungeon22('despertar');return state22(pr).dungeonUses===3&&pr.gold===gold;})()`));
assert(run(`(()=>{const pr=p(),s=state22(pr);registerShen22();playShen22();ui.fight.foes.forEach(u=>u.hp=0);finishFight();if(s.run.phase!=='final')return false;playShen22();ui.fight.foes.forEach(u=>u.hp=0);finishFight();const gold=pr.gold;finishFight();return s.run.place===1&&s.trophies===1&&s.balls.reduce((a,b)=>a+b,0)===2&&pr.gold===gold&&s.cupUses===1;})()`));
assert(run(`(()=>{const pr=p(),s=state22(pr);s.cupUses=0;registerShen22();playShen22();ui.fight.allies.forEach(u=>u.hp=0);finishFight();if(s.run.phase!=='bronze')return false;playShen22();ui.fight.foes.forEach(u=>u.hp=0);finishFight();return s.run.place===3&&s.history[0].balls.length===1&&s.history[0].balls[0]<=3;})()`));
assert(run(`(()=>{const pr=p(),s=state22(pr);s.cupUses=0;registerShen22();playShen22();ui.fight.foes.forEach(u=>u.hp=0);finishFight();playShen22();ui.fight.allies.forEach(u=>u.hp=0);finishFight();return s.run.place===2&&s.history[0].balls.length===1&&s.history[0].balls[0]<=4;})()`));
assert(run(`(()=>{const pr=p(),s=state22(pr);s.balls=[2,1,1,1,1,1];const gold=pr.gold;wish22('gold');if(pr.gold!==gold+2000||s.balls.join(',')!=='1,0,0,0,0,0')return false;wish22('gold');return pr.gold===gold+2000;})()`));
assert(run(`(()=>{const pr=p(),s=state22(pr);s.balls=[1,1,1,1,1,1];const n=HEROES.filter(h=>pr.heroes[h.id].owned).length;wish22('legend');return HEROES.filter(h=>pr.heroes[h.id].owned).length===n+1&&HEROES.some(h=>pr.heroes[h.id].owned&&pr.heroes[h.id].stage===5&&pr.heroes[h.id].level===101);})()`));
assert(run(`(()=>{const pr=p(),s=state22(pr);s.balls=[1,1,1,1,1,1];const old=rewards21(pr).fragments.blast;wish22('fragments','blast');return rewards21(pr).fragments.blast===old+300;})()`));
assert(run('inventoryView211().includes("assets/items/despertar.svg")&&inventoryView211().includes("assets/items/ball6.svg")&&shenView22().includes("Shenlong")&&dungeonsView22().includes("Dimensão Nêmesis")'));
console.log('PASS V0.22.0: migration, dungeon cap, 1st/2nd/3rd, balls, duplicate prevention, three wishes, views');
assert(run(`(()=>{const pr=p(),s=state22(pr);s.balls=[1,1,1,1,1,1];const id=pr.guild.roster[0],n=pr.essence[id]||0;wish22('essence',id);return pr.essence[id]===n+120&&s.balls.every(x=>x===0);})()`));
assert(run(`(()=>{const pr=p(),s=state22(pr);s.balls=[1,1,1,1,1,1];pr.playerLevel=5;pr.playerXp=0;pr.guild.level=1;pr.guild.xp=0;const id=pr.guild.roster[0];pr.heroes[id]={owned:true,stage:0,level:5,xp:0};wish22('xp');return pr.playerLevel>5&&pr.guild.level>1&&pr.heroes[id].level>5&&s.balls.every(x=>x===0);})()`));
assert(run(`(()=>{const pr=p(),s=state22(pr);s.balls=[1,1,1,1,1,1];wish22('fragments','fake');return s.balls.every(x=>x===1);})()`));
console.log('PASS: XP, essences, invalid wish without consumption');
