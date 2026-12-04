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

const buffTests=[
['14 existentes e Barba Branca preparado',`(()=>{const defs=Object.keys(BUFFS24);const matched=HEROES.filter(h=>Object.hasOwn(BUFFS24,h.archiveId||h.id));console.log(matched.map(h=>h.name).join(', '));return defs.length===15&&matched.length===14&&buffDef24({id:'op-edward-newgate'}).name==='Ruptura Sísmica';})()`],
['recarga de cinco ações, duração três, intensidade por classe',`(()=>{const u=makeUnit(HERO_BY_ID['n-madara'],0,5,'ally');for(let i=0;i<4;i++)if(buffAdvance24(u,[]).activated)return false;if(!buffAdvance24(u,[]).activated||u.buff24.left!==3||Math.abs(buffVal24(u,'guard')-.12)>1e-8)return false;buffAdvance24(u,[]);buffAdvance24(u,[]);if(u.buff24.left!==1)return false;buffAdvance24(u,[]);if(u.buff24)return false;buffAdvance24(u,[]);return buffAdvance24(u,[]).activated&&u.buff24.left===3;})()`],
['escudo de Madara reduz dano em 30% e perfuração ignora',`(()=>{const a=makeUnit(HERO_BY_ID['d-son-goku'],7,200,'foe'),b=makeUnit(HERO_BY_ID['n-madara'],7,200,'ally');b.hp=b.max=1e8;const raw=1000,base=dealDamage(a,b,raw);b.actions24=4;buffAdvance24(b,[a]);const guarded=dealDamage(a,b,raw),pierced=dealDamage(a,b,raw,{pierce:true});return Math.abs(guarded-base*.7)<=1&&pierced===base;})()`],
['regeneração real e limite de HP',`(()=>{const u=makeUnit(HERO_BY_ID['n-tsunade'],7,200,'ally');u.hp=Math.round(u.max*.5);u.actions24=4;const result=buffAdvance24(u,[]);if(result.healed!==Math.round(u.max*.08))return false;u.hp=u.max-1;return buffAdvance24(u,[]).healed===1&&u.hp===u.max;})()`],
['velocidade efetiva e ordem de turno',`(()=>{const u=makeUnit(HERO_BY_ID['k-zenitsu-agatsuma'],7,200,'ally');u.stats.spd=100;u.actions24=4;buffAdvance24(u,[]);const v={hp:100,stats:{spd:120}};return buffSpeed24(u)===135&&makeTurnOrder({allies:[u],foes:[v]})[0]===u;})()`],
['Haki em ambos lados, não acumula e expira',`(()=>{const a=makeUnit(HERO_BY_ID['op-shanks'],7,200,'foe'),b=makeUnit(HERO_BY_ID['d-son-goku'],7,200,'ally');a.actions24=4;buffAdvance24(a,[b]);debuff24(b,'atk',.05,1);if(debuffVal24(b,'atk')!==.1)return false;buffEndAction24(b);if(debuffVal24(b,'atk')!==.1)return false;buffEndAction24(b);return debuffVal24(b,'atk')===0;})()`],
['Freeza aplica redução de defesa após atingir alvo',`(()=>{const a=makeUnit(HERO_BY_ID['d-freeza'],7,200,'ally'),b=makeUnit(HERO_BY_ID['n-madara'],7,200,'foe');a.actions24=4;buffAdvance24(a,[b]);b.hp=b.max=1e8;dealDamage(a,b,1000);return debuffVal24(b,'def')===.15;})()`],
['combate real simétrico e status visível',`(()=>{const ids=['n-madara','n-tsunade','d-son-goku','op-shanks','k-zenitsu-agatsuma'];const mk=side=>ids.map(id=>{const u=makeUnit(HERO_BY_ID[id],7,200,side);u.hp=u.max=1e8;u.stats.atk=1000;return u;});const f={allies:mk('ally'),foes:mk('foe'),round:1,log:[],revived:[]};ui.fight=f;for(let i=0;i<5;i++)for(const a of [...f.allies,...f.foes])strike(a,f);return [...f.allies,...f.foes].every(u=>u.actions24===5&&u.buff24?.left>0)&&hpBar(f.allies[0],false).includes('Susanoo')&&f.log.some(x=>x.includes('ativado'))&&f.fx24.targets.length>0;})()`]
];for(const [label,expr] of buffTests)test(label,expr);
