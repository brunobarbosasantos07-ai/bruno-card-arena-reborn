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



const test=(label,expr)=>{assert(run(expr),label);console.log('PASS '+label)};
run(`logged='test';data.profiles[logged]=makeProfile('Tester');p().completedIntro=true;p().gold=100000;`);

test('todos os personagens têm buff de função ou assinatura',`ACTIVE_HEROES.every(h=>buffDef24({h,id:h.id})?.duration>0)`);
test('crítico real marcado, quebra de escudo e KO no mesmo ataque',`(()=>{const a=makeUnit(HERO_BY_ID['op-roronoa-zoro'],7,200,'ally'),b=makeUnit(HERO_BY_ID['n-madara'],0,5,'foe');a.actions24=4;a.stats.atk=100000000;b.hp=10;b.shield=1;const f={allies:[a],foes:[b],round:1,log:[],revived:[]};ui.fight=f;const old=Math.random;Math.random=()=>0;try{strike(a,f);}finally{Math.random=old;}return f.fx24.targets.some(t=>t.kind==='damage'&&t.critical)&&f.fx24.targets.some(t=>t.kind==='shieldBreak')&&f.fx24.targets.some(t=>t.kind==='ko')&&b.hp===0&&hpBar(b,true).includes('DERROTADO');})()`);
test('buff básico usa escala e recarga existentes',`(()=>{const h=ACTIVE_HEROES.find(h=>!Object.hasOwn(BUFFS24,h.archiveId||h.id));const u=makeUnit(h,0,5,'ally');u.actions24=4;return buffAdvance24(u,[]).activated&&u.buff24.left===2&&buffScale24(u)===.4;})()`);
