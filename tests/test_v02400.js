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
test('19 competições e quatro áreas da Loja',`duelRows2343().length===19&&duelsHub2343().split("assets/banners24/").length-1===19&&shopHub24().split("assets/banners24/").length-1===4`);
test('cinco ofertas e rotação estável',`(()=>{const pr=p(),e=rotation24(pr,1800000),a=e.offers.slice();const b=rotation24(pr,1800000).offers.slice(),c=rotation24(pr,3600000).offers.slice();return a.length===5&&a.every((x,i)=>x===b[i]&&x!==c[i]&&eligible24(HERO_BY_ID[x]));})()`);
test('Box Comum três cartas, duplicata e essência, sem exclusivos',`(()=>{const pr=p();for(const h of commonPool24())pr.heroes[h.id].owned=true;const g=pr.gold,n=economy24(pr).essence,out=openCommon24(pr);return out.length===3&&new Set(out.map(x=>x.id)).size===3&&pr.gold===g-750&&economy24(pr).essence===n+15&&out.every(x=>eligible24(HERO_BY_ID[x.id])&&copies24(pr,x.id).length===1);})()`);
test('recrutamento duplicado só essência, uma compra por rotação',`(()=>{const pr=p(),e=rotation24(pr),id=e.offers[0],n=e.essence,g=pr.gold,c=offerPrice24(pr,id,0);return buyRecruit24(pr,0,id)&&e.essence===n+5&&pr.gold===g-c&&!buyRecruit24(pr,0,id);})()`);
test('Compra de 15 essências',`(()=>{const pr=p(),n=economy24(pr).essence,g=pr.gold;return buyEssence24(pr)&&pr.gold===g-250&&economy24(pr).essence===n+15;})()`);
test('cinco partidas premiadas por dia',`(()=>{const pr=p();return [true,false,true,false,true,true].map(w=>pvpEssence24(pr,w)).join(',')==='10,5,10,5,10,0';})()`);
test('boxes temáticas e multiverso não entregam chefes de fragmentos',`(()=>{const pr=p();for(const id of Object.keys(cupDefs23())){const st=cupState23(pr,id);st.universeBoxes2339[5]=1;const out=cupBoxDraw2339(pr,id,5);if(out.length!==5||out.some(x=>HERO_BY_ID[x.id].eventExclusive))return false;}const q=multiverseBoxes2339(rewards21(pr));q.major[10]=1;const out=multiverseDraw2339(pr,'major',10);return out.length===10&&!out.some(x=>restricted2330(HERO_BY_ID[x.id]));})()`);
test('legado mantém direito de recrutamento e saldo',`(()=>{const pr=p(),id=commonPool24()[0].id;pr.essence[id]=37;normalizeProfile(pr);return pr.essence[id]===37&&economy24(pr).essence>0;})()`);
test('renderização dos menus da economia',`(()=>{for(const id of ['shop','recruit','boxes','essenceShop','trade','inventory','heroes']){setTab(id);if(!app.innerHTML||!app.innerHTML.includes('0.24.00'))return false;}return true;})()`);
test('anúncio NPC bloqueia fusão até cancelar; venda conclui',`(()=>{const pr=p(),id=Object.keys(economy24(pr).copies).find(id=>copies24(pr,id).length),c=copies24(pr,id)[0];if(!c)return false;const old=copies24(pr,id).length;handle24('v24-offer',{id,uid:c.uid});if(!economy24(pr).listings[c.uid])return false;handle24('v24-fuse',{id,uid:c.uid});if(copies24(pr,id).length!==old)return false;const g=pr.gold,v=sellValue24(HERO_BY_ID[id],c);handle24('v24-accept',{id,uid:c.uid});return copies24(pr,id).length===old-1&&pr.gold===g+v&&!economy24(pr).listings[c.uid];})()`);
test('fusão consome uma cópia e adiciona XP',`(()=>{const pr=p(),id=commonPool24()[0].id,h=pr.heroes[id];h.stage=0;h.level=5;h.xp=0;duplicate24(pr,id,0,5);const c=copies24(pr,id).at(-1),n=copies24(pr,id).length;handle24('v24-fuse',{id,uid:c.uid});return copies24(pr,id).length===n-1&&(h.level>5||h.xp>0);})()`);
test('NPC vende carta e limita o estoque na rotação',`(()=>{const pr=p(),m=market24(pr).find(x=>x.key==='card'),old=pr.gold;handle24('v24-npc',{id:'card'});if(pr.gold!==old-m.cost)return false;handle24('v24-npc',{id:'card'});return pr.gold===old-m.cost;})()`);
test('Brook ativo como assassino, PO 56, não exclusivo',`(()=>{const h=HERO_BY_ID['op-brook'];return HEROES.length===146&&h.role==='Assassino'&&originalPotential2329(h)===56&&eligible24(h)&&boxPool21('laliga').includes(h.id)&&cupPool23('onepiece').some(x=>x.id===h.id)})()`);
test('Luffy preserva ID e exclusividade, oito artes',`(()=>{const h=HERO_BY_ID['op-monkey-d-luffy'];return h.tournamentExclusive==='seletiva'&&originalPotential2329(h)===87&&Object.keys(h.sourceArts).length===8})()`);
