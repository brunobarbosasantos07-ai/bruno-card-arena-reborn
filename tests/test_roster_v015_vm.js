const fs=require('fs'),vm=require('vm'),p=require('path').resolve(__dirname,'..')+'/';
const cat=JSON.parse(fs.readFileSync(p+'CATALOGO_V617.json'));
const bal=JSON.parse(fs.readFileSync(p+'BALANCEAMENTO_116_PERSONAGENS.json'));
const storage={};const session={};const app={innerHTML:'',addEventListener:()=>{}};
const ctx={
 window:{BRUNO_V617_CATALOG:cat,BRUNO_ROSTER_BALANCE:bal,BrunoSafety:{checkpoint:()=>({ok:true}),status:()=>({}),list:()=>[],makeExport:()=>({}),markExport:()=>{}},scrollTo:()=>{},addEventListener:()=>{}},
 location:{protocol:'http:',hostname:'127.0.0.1'},
 document:{getElementById:(id)=>id==='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[]},
 localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>{storage[k]=v},removeItem:k=>delete storage[k]},
 sessionStorage:{getItem:k=>session[k]||null,setItem:(k,v)=>session[k]=v,removeItem:k=>delete session[k]},
 Safety:{checkpoint:()=>({ok:true}),recoveryOptions:()=>[], list:()=>[],export:()=>{}},
 console, setTimeout:()=>1,clearTimeout:()=>{}, confirm:()=>true, alert:()=>{},
 crypto:require('crypto').webcrypto, TextEncoder, TextDecoder,
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(p+'app.js','utf8'),ctx,{timeout:10000});
const run=(code)=>vm.runInContext(code,ctx,{timeout:10000});
const summary=run(`({all:HEROES.length,starter:STARTERS.length,special:SPECIALS_CATALOG.length,expanded:EXPANDED_ROSTER.length,boss:BOSS_NPCS.length,archive:V617.characters.length,roleCount:Object.fromEntries(['atacante','assassino','arqueiro','healer','tanque'].map(r=>[r,HEROES.filter(h=>ROLE_ID(h.role)===r).length]))})`);
console.log('ROSTER SUMMARY',JSON.stringify(summary));
if(summary.all!==93||summary.starter!==10||summary.special!==10||summary.expanded!==73||summary.boss!==23)throw new Error('Roster counts wrong');
const unique=run(`new Set(HEROES.map(h=>h.id)).size`);
if(unique!==93)throw new Error('Duplicate id');
const validated=run(`HEROES.every(h=>h.stats&&h.loreTier>=1&&h.loreTier<=5&&h.role&&h.ability&&h.ultimate&&h.combatStyle)`);
if(!validated)throw new Error('Missing combat data');
// The 5 free starter characters are the only ones with ordinary creation flow.
run(`data.profiles.test=makeProfile('tester');logged='test';data.profiles.test.starterBox=['renji','neji','nami','hinata','noelle'];data.profiles.test.squad=data.profiles.test.starterBox.slice();for(const id of data.profiles.test.squad)data.profiles.test.heroes[id].owned=true;data.profiles.test.completedIntro=true;`);
const normal=run(`({owned:HEROES.filter(h=>p().heroes[h.id].owned).length,old:prog('renji').owned,added:prog('n-naruto-uzumaki').owned,admin:!!p().isAdmin,html:catalogView().includes('116 fichas')})`);
console.log('ORDINARY',JSON.stringify(normal));
if(normal.owned!==5||normal.added||normal.admin)throw new Error('New heroes erroneously given to normal player');
run(`ui.tab='catalog';ui.catalogMode='arquivo';render();`);
const archive=run(`({hasNaruto:!!V617_BY_ID['n-naruto-uzumaki'],hasSakura:!!V617_BY_ID['n-sakura-haruno'],hasRole:archiveDetail(V617_BY_ID['n-sakura-haruno']).includes('Healer'),hasBoss:archiveDetail(V617_BY_ID['n-madara']).includes('Chefe')})`);
console.log('CATALOG',JSON.stringify(archive));
if(!archive.hasRole||!archive.hasNaruto||!archive.hasBoss)throw new Error('archive invalid');
// admin can field all 93; the original ten elite remain playable via their own IDs.
run(`grantAdminAccess(p());ui.tab='heroes';render();`);
const adm=run(`({owned:HEROES.filter(h=>p().heroes[h.id].owned).length,stage:HEROES.every(h=>p().heroes[h.id].stage===7),level:HEROES.every(h=>p().heroes[h.id].level===200),atlas:allHeroAtlas().includes('93 heróis'),formCount:HEROES.length*8})`);
console.log('ADMIN',JSON.stringify(adm));
if(adm.owned!==93||!adm.stage||!adm.level||adm.formCount!==744)throw new Error('ADM incomplete');
// Battle with 5 new characters, all roles represented, 16-round safety cutoff.
run(`p().squad=['n-sakura-haruno','n-gaara','d-son-goku','n-sasuke-uchiha','uryu'];ui.fight=null;startFight(null);`);
const before=run(`({count:ui.fight.allies.length,enemy:ui.fight.foes.length,skills:ui.fight.allies.map(u=>u.h.ultimate),roles:ui.fight.allies.map(u=>u.h.role),foes:ui.fight.foes.map(u=>u.h.name)})`);
console.log('BATTLE SETUP',JSON.stringify(before));
for(let i=0;i<220;i++){run(`if(ui.fight?.status==='running')fightStep()`);if(run(`ui.fight?.status`)==='finished')break}
const after=run(`({status:ui.fight.status,round:ui.fight.round,logCount:ui.fight.log.length,win:p().wins,loss:p().losses,version:VERSION,stored:!!localStorage.getItem(STORE)})`);
console.log('BATTLE RESULT',JSON.stringify(after));
if(after.status!=='finished'||after.logCount<4||!after.stored)throw new Error('battle did not complete/save');
// Lore vs levels: equal rank higher lore modest difference, but 20-level advantage bigger.
const balance=run(`(()=>{const a=HERO_BY_ID['d-son-goku'],b=HERO_BY_ID['d-goten'];const lore=power(a,0,5)/power(b,0,5);const levels=power(b,0,20)/power(a,0,5);return {loreRatio:lore,levelRatio:levels}})()`);
console.log('BALANCE',JSON.stringify(balance));
if(balance.loreRatio>1.25||balance.levelRatio<=1)throw new Error('anime lore overpowering level');
const bossReady=run(`({count:ALL_FIGHTERS.length,allValid:ALL_FIGHTERS.every(h=>h.ability&&h.ultimate&&h.combatStyle&&h.stats&&h.loreTier),bossCount:Object.keys(BOSS_BY_ID).length,example:BOSS_BY_ID['n-madara']?.ultimate})`);
console.log('BOSSES',JSON.stringify(bossReady));
if(bossReady.count!==116||!bossReady.allValid||bossReady.bossCount!==23)throw new Error('Boss NPCs not combat-ready');
console.log('PASS');
