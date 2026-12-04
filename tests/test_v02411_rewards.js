const fs=require('fs'), vm=require('vm'), path=require('path'), assert=require('assert');
const root=path.resolve(__dirname,'..');
const cat=JSON.parse(fs.readFileSync(root+'/CATALOGO_V617.json','utf8'));
const bal=JSON.parse(fs.readFileSync(root+'/BALANCEAMENTO_116_PERSONAGENS.json','utf8'));
const storage={}, session={};let fail=false,checkpointFail=false,checkpoints=0;const controls={};const events={};const app={innerHTML:'',addEventListener:(name,cb)=>{events[name]=cb}};
const ctx={
 window:{BRUNO_V617_CATALOG:cat,BRUNO_ROSTER_BALANCE:bal,BrunoSafety:{checkpoint:()=>{checkpoints++;return {ok:!checkpointFail}},status:()=>({count:0}),list:()=>[],makeExport:()=>({}),markExport:()=>{}},scrollTo:()=>{},addEventListener:()=>{}},
 location:{protocol:'http:',hostname:'127.0.0.1'},
 document:{getElementById:id=>id==='app'?app:controls[id]||null,querySelector:()=>null,querySelectorAll:()=>[]},
 localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>{if(fail)throw Error("quota");storage[k]=String(v)},removeItem:k=>delete storage[k]},
 sessionStorage:{getItem:k=>session[k]??null,setItem:(k,v)=>{session[k]=String(v)},removeItem:k=>delete session[k]},
 console,setTimeout:()=>1,clearTimeout:()=>{},confirm:()=>true,alert:()=>{},crypto:require('crypto').webcrypto,TextEncoder,TextDecoder
};

vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root+'/box-matrix.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(root+'/app.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx,{timeout:10000});



const test=(label,expr)=>{assert(run(expr),label);console.log('PASS '+label)};
run(`logged='test';accounts[logged]={displayName:'Tester'};function setup2411(lv=70){const pr=data.profiles[logged]=makeProfile('Tester');pr.completedIntro=true;pr.playerLevel=lv;pr.squad=STARTERS.slice(0,5).map(h=>h.id);pr.squad.forEach(id=>pr.heroes[id]={...makeHero(),owned:true,stage:0,level:5,xp:0});ui.heroId=pr.squad[0];ui.fight=null;return pr;}`);
test('recompensas crescem com nível',`rewardScale2411({playerLevel:5},100)===100&&rewardScale2411({playerLevel:55},100)===200&&rewardScale2411({playerLevel:105},100)===300`);
test('duplicada superior equipada e antiga preservada com XP',`(()=>{const pr=setup2411(),id=pr.squad[0];pr.heroes[id].xp=123;duplicate24(pr,id,3,STAGES[3].min);return pr.heroes[id].stage===3&&copies24(pr,id)[0].xp===123&&copies24(pr,id)[0].stage===0&&copyView24(pr).includes('Vender por');})()`);
test('duplicada inferior guardada, sem venda automática',`(()=>{const pr=setup2411(),id=pr.squad[0];pr.heroes[id].stage=3;pr.heroes[id].level=STAGES[3].min;const g=pr.gold;duplicate24(pr,id,0,5);return pr.heroes[id].stage===3&&copies24(pr,id)[0].stage===0&&pr.gold===g;})()`);
test('cópia anunciada protegida',`(()=>{const pr=setup2411(),id=pr.squad[0],e=economy24(pr);e.copies[id]=[{uid:'c1',stage:5,level:150,xp:0}];e.listings.c1={id,price:100};e.serial=1;duplicate24(pr,id,1,STAGES[1].min);return pr.heroes[id].stage===1&&e.copies[id].find(c=>c.uid==='c1').stage===5;})()`);
test('perfil passa do antigo teto 200',`(()=>{const pr=setup2411(200);grantPlayerXP(xpNeed(200)+10);return pr.playerLevel===201&&pr.playerXp===10;})()`);
test('torre paga após antigo teto diário',`(()=>{const pr=setup2411(69),t=towerState2319(pr);t.floor=46;t.goldToday=1200;const g=pr.gold;const f={won:true,allies:pr.squad.map(id=>({id})),floor2319:47,round:4,gold:0,xp:0};finishTower2319(pr,f);return f.gold>0&&pr.gold-g===f.gold&&t.floor===47&&f.xp>0;})()`);
test('jornada mostra e paga mesma escala aos cinco',`(()=>{const pr=setup2411(69),g=pr.gold,m=MISSIONS[0],r=journeyReward246(m,true,pr);startFight(0);ui.fight.foes.forEach(u=>u.hp=0);finishFight();return pr.gold-g===r.gold&&ui.fight.journeyReceipt246.heroes.length===5&&ui.fight.journeyReceipt246.heroes.every(x=>x.xp===r.xp)&&ui.fight.journeyReceipt246.playerXp===r.playerXp;})()`);
test('PvP vitória rende gold e XP',`(()=>{const pr=setup2411(69),g=pr.gold;startFreePvp2343();ui.fight.foes.forEach(u=>u.hp=0);finishFight();return ui.fight.won&&ui.fight.gold>0&&pr.gold-g===ui.fight.gold&&ui.fight.xp>500;})()`);
