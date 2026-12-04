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
run(`logged='test';data.profiles[logged]=makeProfile('Tester');p().completedIntro=true;p().gold=1000000;p().gems=1000;p().playerLevel=70;`);

test('30 vinculadas resgatam nova carta e preservam excedente e universal',`(()=>{const pr=p(),id=commonPool24()[0].id;pr.heroes[id]=makeHero();pr.essence[id]=35;const n=economy24(pr).essence;return redeemEssence21(pr,id)&&pr.heroes[id].owned&&pr.heroes[id].stage===0&&pr.heroes[id].level===5&&pr.essence[id]===5&&economy24(pr).essence===n&&!redeemEssence21(pr,id);})()`);
test('carta possuída no teto recebe cópia sem mudar principal ou universal',`(()=>{const pr=p(),id=commonPool24()[0].id;pr.heroes[id]={owned:true,stage:5,level:STAGES[5].max,xp:123};pr.essence[id]=60;const before=JSON.stringify(pr.heroes[id]),n=economy24(pr).essence,c=copies24(pr,id).length;return redeemEssence21(pr,id)&&redeemEssence21(pr,id)&&!redeemEssence21(pr,id)&&pr.essence[id]===0&&JSON.stringify(pr.heroes[id])===before&&economy24(pr).essence===n&&copies24(pr,id).length===c+2&&copies24(pr,id).slice(-2).every(c=>c.stage===0&&c.level===5);})()`);
test('saldo insuficiente e exclusivos não recrutados bloqueados sem débito',`(()=>{const pr=p(),id='n-kaguya',normal=commonPool24()[1].id;pr.heroes[id]=makeHero();pr.essence[id]=60;pr.essence[normal]=29;return !redeemEssence21(pr,id)&&!redeemEssence21(pr,normal)&&pr.essence[id]===60&&pr.essence[normal]===29;})()`);
test('direitos antigos de XP de exclusivos já possuídos preservados',`(()=>{const pr=p(),id='n-kaguya';pr.heroes[id]={...makeHero(),owned:true};pr.essence[id]=30;return redeemEssence21(pr,id)&&pr.essence[id]===0&&pr.heroes[id].owned&&copies24(pr,id).length===0;})()`);
test('recrutamento e inventário exibem resgate, não conversão',`(()=>{const pr=p(),id=commonPool24()[1].id;pr.heroes[id]=makeHero();pr.essence[id]=30;ui.inventoryFilter='essence';const a=recruitment24(),b=inventoryView211();return [a,b].every(x=>x.includes('Resgatar carta')&&!x.includes('data-action="v24-legacy"')&&x.includes('data-id="'+id+'"'));})()`);
test('ação real salva resgate e não permite conversão antiga',`(()=>{const pr=p(),id=commonPool24()[1].id;pr.essence[id]=30;const n=economy24(pr).essence;ui.fight=null;handle24('v24-legacy',{id});if(pr.essence[id]!==30||economy24(pr).essence!==n)return false;handleRewards21('c21-essence',{id});return p().heroes[id].owned&&p().essence[id]===0&&JSON.parse(localStorage.getItem(STORE)).profiles[logged].heroes[id].owned;})()`);
test('universal não se confunde com saldo vinculado',`(()=>{const pr=p(),id=commonPool24()[2].id;pr.essence[id]=0;economy24(pr).essence=500;return !redeemEssence21(pr,id)&&economy24(pr).essence===500&&kameAnswer2322('como conseguir essência',pr).text.includes('resgatar carta');})()`);
