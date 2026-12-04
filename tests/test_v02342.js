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

assert.equal(run('JOURNEY_POOL_2342.length'),25);
assert(run('new Set(JOURNEY_POOL_2342.map(h=>h.id)).size===25&&JOURNEY_POOL_2342.every(h=>!restricted2330(h)&&STAGES.every((_,i)=>hasExclusiveArt(h,i)))'));
assert(run(`(()=>{const a=makeProfile('Jogador');a.gold=2000;let r=openJourney236(a);if(r.cost!==0||r.received!=='hero'||!STARTERS.some(h=>h.id===r.id))return false;r=openJourney236(a);if(r.cost!==250||r.amount!==30||a.essence[r.id]!==30)return false;const id='k-tanjiro-kamado';let prior=a.essence[id]||0;if(!focusEssence2342(a,id)||a.essence[id]!==prior+30||a.gold!==1250||!redeemEssence21(a,id)||!a.heroes[id].owned||a.heroes[id].stage!==0)return false;const snap=JSON.stringify(a);if(focusEssence2342(a,'n-madara')||JSON.stringify(a)!==snap)return false;a.gold=499;return !focusEssence2342(a,id)&&a.gold===499})()`));
assert(run(`(()=>{const a=makeProfile('Novato');a.gold=400;let r=kameAnswer2322('qual melhor caminho seguir investir na guild ou em personagem',a);if(!r.text.includes('500 Gold')||!r.text.includes('100'))return false;a.guild.founded=true;r=kameAnswer2322('devo investir na guilda ou personagens?',a);if(!r.text.includes('10 integrantes'))return false;return kameAnswer2322('como conseguir essencia de Tanjiro?',a).text.includes('500 Gold')&&kameAnswer2322('como conseguir essencia',a).text.includes('30 essências')})()`));
assert(run(`(()=>{const a=makeProfile('Foto');logged='foto';data.profiles[logged]=a;a.completedIntro=true;a.avatarCard2342={id:'n-madara',stage:7};a.coverCard2342={id:'k-tanjiro-kamado',stage:5};a.gold=999;const b=normalizeProfile(JSON.parse(JSON.stringify(a)));return b.gold===999&&profileImage2342(b,'avatar')===art('n-madara',7)&&profileImage2342(b,'cover')===art('k-tanjiro-kamado',5)&&!validCatalogPortrait2342({id:'__proto__',stage:0})&&profileView232().includes('Personalizar perfil')&&recruitmentView().includes('25 aliados')&&boxesView().includes('30 essências')})()`));
assert(run(`elementFX2342('n-madara')==='susano'&&elementFX2342('k-zenitsu-agatsuma')==='lightning'&&elementFX2342('n-gaara')==='sand'`));
console.log('PASS: 25 aliados, exclusividade, primeira box, 30 essências, resgate, Gold, Kame, perfil e temas de combate');
