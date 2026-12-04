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


run(`render=()=>{};notify=()=>{};function fixtureAsc(name){cancelDraft20();ui.fight=null;logged=name;const a=makeProfile(name);data.profiles[name]=a;a.completedIntro=true;a.guild={...newGuild(),founded:true,name,roster:FOUNDER_IDS_2330.slice()};a.squad=a.guild.roster.slice(0,5);for(const id of a.guild.roster)a.heroes[id]={...makeHero(),owned:true,stage:5,level:150};return a;}function playAsc(won){ascDraft2332();if(!draft20)throw Error('draft');for(let i=0;i<9;i++){const d=draft20;if(!draftMove20(draftChoices20(d,d.phase==='ban'?'foe':'ally')[0]))throw Error('move');}if(ui.fight.mode20!=='ascension')throw Error('mode');(won?ui.fight.foes:ui.fight.allies).forEach(u=>u.hp=0);finishFight();const snapshot=JSON.stringify(p());finishFight();if(snapshot!==JSON.stringify(p()))throw Error('double reward');}`);
for(const [place,results] of [[1,[true,true,true]],[2,[true,true,false]],[3,[true,false,true]],[4,[true,false,false]],[5,[false]]]){assert(run(`(()=>{const a=fixtureAsc('place${place}');if(ascReady2332(a,'lenda')||!ascReady2332(a,'caos'))return false;ascRegister2332('caos');for(const won of ${JSON.stringify(results)})playAsc(won);const q=ascState2332(a);return q.run.place2319===${place}&&a.items.caos===${place===1?1:0}&&q.fragments.caos===ASC_FR2332[${place}]&&pcg2331(a).total===ASC_PC2332[${place}]+3*${results.filter(Boolean).length}&&q.uses===1;})()`));}
assert(run(`(()=>{const a=fixtureAsc('limits');const q=ascState2332(a);ascRegister2332('caos');playAsc(false);ascRegister2332('caos');if(q.uses!==1)return false;q.lastHour--;ascRegister2332('caos');playAsc(false);q.lastHour--;ascRegister2332('caos');playAsc(false);const before=pcg2331(a).total;q.lastHour--;ascRegister2332('caos');if(q.run.paid)return false;playAsc(true);playAsc(true);playAsc(true);if(a.items.caos||q.fragments.caos!==3||pcg2331(a).total!==before)return false;q.fragments.caos=10;ascExchange2332('caos');ascExchange2332('caos');if(a.items.caos!==1||q.fragments.caos!==0)return false;q.day='2000-01-01';ascState2332(a);return q.uses===0;})()`));
assert(run(`(()=>{const a=fixtureAsc('tower');towerState2319(a).floor=90;for(const n of [60,75,90]){ascTower2332(n);ascTower2332(n);}if(a.items.lenda!==1||a.items.caos!==1||a.items.nemesis!==1)return false;ascMajor2332(a);ascMajor2332(a);return a.items.caos===2&&kameAnswer2322('Como conseguir minha primeira Nêmesis?',a).tab==='events'&&eventsView2332().includes('Arena do Caos')&&inventoryView211().includes('Fragmentos da Ascensão')})()`));
console.log('PASS Arena: cinco colocações, draft, limites, treino, troca, Torre, Major, Kame e inventário');
