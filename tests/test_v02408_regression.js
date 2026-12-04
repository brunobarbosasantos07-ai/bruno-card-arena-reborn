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
test('149 personagens, Brook PO 56 e Barba Branca PO 94',`HEROES.length===149&&originalPotential2329(HERO_BY_ID['op-brook'])===56&&originalPotential2329(HERO_BY_ID['op-whitebeard'])===94&&buffDef24({id:'op-whitebeard'}).name==='Ruptura Sísmica'`);
test('79 elegíveis, nenhum de evento, competição, Yu-Gi-Oh ou Ghoul',`commonPool24().length===79&&commonPool24().every(h=>!restricted2330(h)&&!['yugioh','tokyoghoul'].includes(V617_BY_ID[h.archiveId||h.id].universe))&&eligible24(HERO_BY_ID['op-brook'])&&!eligible24(HERO_BY_ID['op-whitebeard'])&&!eligible24(HERO_BY_ID['n-hashirama'])&&!eligible24(HERO_BY_ID['d-whis'])`);
test('20 competições, seis boxes, menus compactos',`duelRows2343().length===20&&boxes24().split('data-action="v24-box"').length===7&&!campaignHub2343().includes('Primeira Nêmesis')&&!shopHub24().includes('mode-art2343')`);
test('seis classes, três IDs únicos, níveis, saldo e moeda',`(()=>{const pr=p();for(let t=0;t<6;t++){const g=pr.gold,d=pr.gems,out=openCommon24(pr,t);if(out.length!==3||new Set(out.map(x=>x.id)).size!==3||out.some(x=>x.stage!==t||x.level<STAGES[t].min||x.level>STAGES[t].max||!eligible24(HERO_BY_ID[x.id]))||pr.gold!==g-(t===5?0:SHOP_PRICE24[t])||pr.gems!==d-(t===5?SHOP_PRICE24[t]:0))return false;}return true;})()`);
test('nível de perfil e saldo bloqueiam compra e não debitam',`(()=>{const pr=p(),lv=pr.playerLevel,g=pr.gold,d=pr.gems;pr.playerLevel=5;const ok=openCommon24(pr,1).length===0&&openCommon24(pr,6).length===0&&pr.gold===g&&pr.gems===d;pr.playerLevel=lv;return ok;})()`);
test('duplicata em box mantém cópia independente e essência',`(()=>{const pr=p();for(const h of commonPool24())pr.heroes[h.id].owned=true;const n=economy24(pr).essence,out=openCommon24(pr);return out.length===3&&economy24(pr).essence===n+15&&out.every(x=>copies24(pr,x.id).some(c=>c.stage===0&&c.level===x.level));})()`);
test('recrutamento rotativo, cinco ofertas, troca e compra única',`(()=>{const pr=p(),e=rotation24(pr,Date.now()),a=e.offers.slice(),id=a[0],n=e.essence,g=pr.gold,c=offerPrice24(pr,id,0);return a.length===5&&a.every(x=>eligible24(HERO_BY_ID[x]))&&a.join()===rotation24(pr).offers.join()&&buyRecruit24(pr,0,id)&&!buyRecruit24(pr,0,id)&&e.essence===n+5&&pr.gold===g-c&&rotation24(pr,Date.now()+1800000).offers.every((x,i)=>x!==a[i]);})()`);
test('essência 15 por 250 e PvP premiado',`(()=>{const pr=p(),n=economy24(pr).essence,g=pr.gold;return buyEssence24(pr)&&pr.gold===g-250&&economy24(pr).essence===n+15&&pvpEssence24(pr,true)===10&&pvpEssence24(pr,false)===5;})()`);
test('fragmentos antigos migram 1:1 uma única vez',`(()=>{const pr=makeProfile('Legado');pr.events2330={fragments:{'n-madara':12,'n-obito':13}};normalizeProfile(pr);return eventFragments2330(pr)===25&&eventFragments2330(pr)===25;})()`);
test('vitórias repetidas geram fragmentos sem teto de mês',`(()=>{const pr=p(),n=eventFragments2330(pr);return creditBossTier2330(pr,'n-madara',2)===5&&creditBossTier2330(pr,'n-madara',2)===5&&creditBossTier2330(pr,'n-madara',7)===30&&eventFragments2330(pr)===n+40;})()`);
test('fragmento universal resgata qualquer exclusivo, não comuns',`(()=>{const pr=p();creditEvent2330(pr,null,200);const n=eventFragments2330(pr);return recruitEvent2330(pr,'op-whitebeard')&&pr.heroes['op-whitebeard'].owned&&eventFragments2330(pr)===n-120&&!recruitEvent2330(pr,'op-whitebeard')&&!recruitEvent2330(pr,'op-brook');})()`);
test('pódio de todas as dez Cups: classe e universo corretos',`(()=>{const pr=p();for(const id of Object.keys(cupDefs23()))for(const place of [1,2,3]){const out=podium24(pr,id,place);if(!out||!cupPool23(id).some(h=>h.id===out.id)||out.stage>(place===1?5:place===2?4:3)||(place<3&&out.stage!==6-place))return false;}return true;})()`);
test('Major todos os personagens, Seletiva só competitivos, classes <= Legend',`(()=>{const pr=p();for(let i=0;i<100;i++){const a=podium24(pr,'major',1),b=podium24(pr,'seletiva',1);if(a.stage!==5||b.stage!==5||!eligibleBox24(HERO_BY_ID[b.id],'competitive'))return false;}return HEROES.every(h=>eligibleBox24(h,'major'));})()`);
test('vouchers Chaos/Nêmesis antigos migram para Legend sem remover cartas obtidas',`(()=>{const pr=makeProfile('Legado'),q=rewards21(pr);q.boxes.chaos=2;q.boxes.nemesis=3;q.fragments.chaos=45;pr.heroes['n-madara']={owned:true,stage:7,level:200,xp:0};normalizeProfile(pr);return q.boxes.major===5&&q.fragments.major===45&&q.boxes.chaos===0&&q.boxes.nemesis===0&&pr.heroes['n-madara'].stage===7&&boxPool21('chaos').length===0&&boxPool21('nemesis').length===0;})()`);
test('todos os menus renderizam no VM e Kame dá regras atuais',`(()=>{for(const id of ['home','shop','recruit','boxes','essenceShop','trade','inventory','heroes','duels','campaignHub','pvp','bossDetail','catalog','cups','tower']){setTab(id);if(!app.innerHTML||!app.innerHTML.includes('0.24.08'))return false;}return kameAnswer2322('como conseguir essência',p()).text.includes('250 Gold')&&kameAnswer2322('como conseguir fragmentos',p()).text.includes('NV30');})()`);
test('todos os personagens 8 artes existentes e únicas',`HEROES.every(h=>STAGES.every((s,i)=>hasExclusiveArt(h,i)))`);
const crypto=require('crypto');const manifest=JSON.parse(fs.readFileSync(root+'/box-matrix.js','utf8').split('=',2)[1].trim().replace(/;$/,''));for(const h of manifest.characters){const hashes=h.formas.map(f=>crypto.createHash('sha256').update(fs.readFileSync(root+'/'+f.arte)).digest('hex'));assert.equal(new Set(hashes).size,8,h.nome);}console.log('PASS 1192 artes da matriz, caminhos e SHA-256 distintos por personagem');
