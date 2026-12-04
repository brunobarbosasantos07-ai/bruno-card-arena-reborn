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
run(`logged='test';accounts[logged]={displayName:'Tester'};function setup246(lv=70){const pr=data.profiles[logged]=makeProfile('Tester');pr.completedIntro=true;pr.playerLevel=lv;pr.squad=STARTERS.slice(0,5).map(h=>h.id);pr.squad.forEach((id,i)=>pr.heroes[id]={...makeHero(),owned:true,stage:i,level:STAGES[i].min,xp:0});ui.heroId=pr.squad[0];ui.fight=null;return pr;}function total246(lv,xp){let n=xp;for(let i=5;i<lv;i++)n+=xpNeed(i);return n;}function play246(i,won=true){startFight(i);const f=ui.fight;(won?f.foes:f.allies).forEach(u=>u.hp=0);finishFight();return f;}`);
for(let i=0;i<8;i++)test('fase '+(i+1)+': primeira vitória e repetição dão Gold e XP integral',`(()=>{const pr=setup246();const m=MISSIONS[${i}];pr.missions=Array.from({length:${i}},(_,j)=>j);for(let n=0;n<2;n++){const g=pr.gold,px=total246(pr.playerLevel,pr.playerXp),hx=pr.squad.map(id=>total246(pr.heroes[id].level,pr.heroes[id].xp)),cr=count21(pr.items.despertar);const f=play246(${i}),r=f.journeyReceipt246;if(!f.won||pr.gold-g!==m.gold||r.gold!==m.gold||r.playerXp!==Math.round(m.xp*.8)||total246(pr.playerLevel,pr.playerXp)-px!==r.playerXp||r.heroes.some((h,j)=>h.xp!==m.xp||total246(pr.heroes[h.id].level,pr.heroes[h.id].xp)-hx[j]!==h.xp)||count21(pr.items.despertar)-cr!==(n===0?2:0)||!arenaView().includes('XP creditado às cartas'))return false; const after=JSON.stringify(pr);finishFight();if(JSON.stringify(pr)!==after)return false;}return pr.missions.filter(x=>x===${i}).length===1;})()`);
test('derrota e empate: 25% arredondado, sem cristal ou avanço',`(()=>{for(const tie of [false,true]){const pr=setup246(),m=MISSIONS[0],g=pr.gold;startFight(0);if(tie)ui.fight.foes.forEach(u=>u.hp=0);ui.fight.allies.forEach(u=>u.hp=0);finishFight();const r=ui.fight.journeyReceipt246;if(ui.fight.won||r.gold!==15||pr.gold!==g+15||r.heroes.some(h=>h.xp!==187)||r.playerXp!==150||pr.missions.length||r.crystals!==0)return false;}return true;})()`);
test('XP de classe e perfil no teto: comprovante registra apenas XP retido',`(()=>{const pr=setup246(199);pr.playerXp=xpNeed(199)-20;const [a,b]=pr.squad;pr.heroes[a].level=20;pr.heroes[b].level=44;pr.heroes[b].xp=xpNeed(44)-12;const r=play246(0).journeyReceipt246;return r.playerXp===20&&pr.playerLevel===200&&r.heroes[0].xp===0&&r.heroes[1].xp===12&&pr.heroes[b].level===45&&arenaView().includes('teto da classe')&&arenaView().includes('XP de perfil limitado');})()`);
test('repetir fase acima do nível: sem redução, mesmo acima de cinco vitórias',`(()=>{const pr=setup246(200);pr.missions=[0];pr.dailyArenaWins=99;const g=pr.gold;for(let i=0;i<8;i++){if(play246(0).gold!==60)return false;}return pr.gold===g+480;})()`);
test('XP segue os participantes reais, inclusive os derrotados',`(()=>{const pr=setup246();startFight(0);const f=ui.fight,ids=f.allies.map(u=>u.id);const other=HEROES.find(h=>!ids.includes(h.id)).id;pr.heroes[other]={...makeHero(),owned:true};pr.squad=[other,...ids.slice(1)];f.allies[0].hp=0;f.foes.forEach(u=>u.hp=0);finishFight();return f.journeyReceipt246.heroes.length===5&&f.journeyReceipt246.heroes[0].id===ids[0]&&f.journeyReceipt246.heroes[0].xp===750&&pr.heroes[other].xp===0;})()`);
run(`setup246();startFight(0);ui.fight.foes.forEach(u=>u.hp=0);`);const before=run('JSON.stringify(p())');fail=true;run('finishFight()');fail=false;assert.equal(run('JSON.stringify(p())'),before);test('falha de gravação reverte todos os prêmios e mostra zero',`ui.fight.journeySaveFailed246&&ui.fight.journeyReceipt246.gold===0&&ui.fight.journeyReceipt246.playerXp===0&&ui.fight.journeyReceipt246.heroes.every(h=>h.xp===0)&&arenaView().includes('nenhum prêmio foi creditado')`);
test('menu e Mestre Kame anunciam valores e limites corretos',`(()=>{setup246();return campaignView().includes('25%')&&campaignView().includes('600 XP de perfil')&&kameAnswer2322('XP dos personagens na jornada',p()).text.includes('não há multiplicador de classe');})()`);
test('outros modos mantêm multiplicador por classe e prêmios PvP',`(()=>{const pr=setup246();const h=pr.heroes[pr.squad[1]],old=total246(h.level,h.xp);grantXP(h,500);if(total246(h.level,h.xp)-old!==625)return false;ui.fight=null;const g=pr.gold;startFreePvp2343();const f=ui.fight;f.foes.forEach(u=>u.hp=0);finishFight();return f.won&&f.gold===0&&f.xp===500&&pr.gold===g&&!f.journeyReceipt246;})()`);

// New profile and XP checks for 0.24.10.
test('perfil NV57 → 58: crédito de 2880 XP e saldo 1462, como no exemplo',`(()=>{const pr=setup246(57);pr.playerXp=1411;pr.missions=[0,1,2,3,4,5,6];const r=play246(7).journeyReceipt246;return r.playerXp===2880&&r.profileBefore.level===57&&r.profileBefore.xp===1411&&r.profileAfter.level===58&&r.profileAfter.xp===1462&&pr.playerLevel===58&&pr.playerXp===1462&&arenaView().includes('Antes: NV 57')&&arenaView().includes('Depois: NV 58')&&profileView232().includes('Última recompensa da Jornada')&&JSON.parse(localStorage.getItem(STORE)).profiles[logged].playerXp===1462;})()`);
run(`setup246();ui.tab='profile';ui.profilePicker2410=null;render();`);
controls['profile2342-character']={id:'profile2342-character',value:'n-naruto-uzumaki'};controls['profile2342-stage']={id:'profile2342-stage',value:'5'};controls['profile2410-preview']={};controls['profile2410-label']={};events.change({target:controls['profile2342-character']});events.change({target:controls['profile2342-stage']});
assert(controls['profile2410-label'].textContent.includes('Legend'));assert(controls['profile2410-preview'].src===run("art('n-naruto-uzumaki',5)"));
test('seleção e prévia permanecem após redesenho; nuvem adia download durante edição',`(()=>{render();return profileEditing2410()&&window.BrunoCloudBridge.busy()&&app.innerHTML.includes('value="n-naruto-uzumaki" selected')&&app.innerHTML.includes('value="5" selected');})()`);
// Apply through the same delegated click action used in the real UI.
async function profileTests(){
 const click=kind=>events.click({target:{closest:()=>({dataset:{action:'profile2342-pick',kind},disabled:false})}});
 await click('avatar');test('foto aplicada, saldo de XP intacto, sincronização liberada',`p().avatarCard2342.id==='n-naruto-uzumaki'&&p().avatarCard2342.stage===5&&!profileEditing2410()&&!window.BrunoCloudBridge.busy()&&profileImage2342(p(),'avatar')===art('n-naruto-uzumaki',5)&&JSON.parse(localStorage.getItem(STORE)).profiles[logged].avatarCard2342.stage===5`);
 controls['profile2342-character'].value='op-brook';controls['profile2342-stage'].value='3';events.change({target:controls['profile2342-stage']});await click('cover');test('fundo independente da foto, persistido no save',`p().coverCard2342.id==='op-brook'&&p().coverCard2342.stage===3&&p().avatarCard2342.id==='n-naruto-uzumaki'&&JSON.parse(localStorage.getItem(STORE)).profiles[logged].coverCard2342.id==='op-brook'`);
 const saved=run('JSON.stringify(p())');fail=true;controls['profile2342-character'].value='op-whitebeard';await click('avatar');fail=false;assert.equal(run('JSON.stringify(p())'),saved);console.log('PASS falha de salvamento não altera foto anterior');
 const key=run('STORE'),raw=storage[key];const other=JSON.parse(raw);other.profiles.test.gold+=123;storage[key]=JSON.stringify(other);run(`ui.profilePicker2410=null;ui.fight=null;startFight(0);ui.fight.foes.forEach(x=>x.hp=0);finishFight();`);assert.equal(storage[key],JSON.stringify(other));test('outra aba: recompensa revertida sem sobrescrever progresso mais recente',`ui.fight.journeySaveFailed246&&ui.fight.journeyReceipt246.gold===0&&ui.fight.journeyReceipt246.playerXp===0`);
}
profileTests().catch(e=>{console.error(e);process.exitCode=1});
