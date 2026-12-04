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

assert(run('VERSION==="0.23.30"&&HEROES.length===128&&BOSS_NPCS.length===17&&ALL_FIGHTERS.length===128'));
assert(run('BOSS_NPCS.every(h=>HERO_BY_ID[h.id].eventExclusive&&!HERO_BY_ID[h.id].bossOnly&&STAGES.every((s,i)=>hasExclusiveArt(HERO_BY_ID[h.id],i)))'));
assert(run('(()=>{const pr=makeProfile("Teste");const id="n-madara";pr.essence[id]=30;return !canRedeemEssence236(pr,id)&&!redeemEssence21(pr,id)&&creditEvent2330(pr,id,10)===10&&!recruitEvent2330(pr,id)&&creditEvent2330(pr,id,20)===20&&recruitEvent2330(pr,id)&&pr.heroes[id].owned&&pr.heroes[id].stage===0&&pr.heroes[id].level===5&&!recruitEvent2330(pr,id)&&eventFragments2330(pr,id)===0})()'));
assert(run('(()=>{const pr=makeProfile("Teste");BOX_POOLS21.laliga=["n-madara","renji"];return boxPool21("laliga").join()==="renji"&&wishPool23(pr,"naruto").every(h=>!h.eventExclusive)&&wishPool22(pr).every(h=>!h.eventExclusive)&&!towerPool2320(0).includes("n-madara")})()'));
assert(run('(()=>{const pr=makeProfile("Teste");creditEvent2330(pr,"n-madara",10);const copy=JSON.parse(JSON.stringify(pr));normalizeProfile(copy);return eventFragments2330(copy,"n-madara")===10&&!copy.heroes["n-madara"].owned})()'));
assert(run('kameAnswer2322("Como conseguir Madara?",makeProfile("Teste")).text.includes("30 fragmentos")'));
assert(run('(()=>{logged="teste";const pr=data.profiles.teste=makeProfile("Teste");pr.completedIntro=true;pr.guild={...newGuild(),founded:true,level:50,roster:HEROES.slice(0,10).map(h=>h.id)};pr.squad=pr.guild.roster.slice(0,5);for(const id of pr.guild.roster)pr.heroes[id].owned=true;startBoss20("n-madara");if(ui.fight?.mode20!=="boss")return false;ui.fight.foes.forEach(u=>u.hp=0);finishFight();const n=eventFragments2330(p(),"n-madara"),g=p().gold;startBoss20("n-madara");ui.fight.foes.forEach(u=>u.hp=0);finishFight();return n===10&&eventFragments2330(p(),"n-madara")===10&&p().gold===g&&eventMarkup2330(p()).includes("30 fragmentos")&&eventInventory2330(p()).includes("Madara")})()'));
assert(run('HEROES.every(h=>power(HERO_BY_ID["n-kiba-inuzuka"],7,200)>power(h,6,180))'));
console.log('PASS 17 exclusivas, artes, resgate, fontes bloqueadas, migração, recompensa mensal única, Kame, potencial');
