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


assert(run(`(()=>{logged='hub';data.profiles[logged]=makeProfile('Jogador');const pr=p();pr.completedIntro=true;pr.squad=STARTERS.slice(0,5).map(h=>h.id);for(const id of pr.squad)pr.heroes[id].owned=true;ui.heroId=pr.squad[0];return duelRows2343().length===19&&new Set(duelRows2343().map(r=>r.id)).size===19&&duelsHub2343().match(/class="mode-banner2343"/g).length===19&&campaignHub2343().match(/class="mode-banner2343"/g).length===4&&pvpHub2343().match(/class="mode-banner2343"/g).length===3})()`));
for(const row of JSON.parse(run('JSON.stringify(duelRows2343())'))) {assert(fs.existsSync(path.join(root,row.image)),row.image);run('openDuel2343('+JSON.stringify(row.id)+')');assert(run('navGroup2343()')==='duels',row.id);}
assert(run(`(()=>{setTab('freePvp');const pr=p();if(pr.guild.founded||!squad22(pr)||ready20(pr,'training'))return false;startFreePvp2343();const f=ui.fight;if(!f?.free2343||f.allies.length!==5||f.foes.length!==5)return false;f.won=true;f.status='finished';const g=pr.gold,pcg=pcg2331(pr).total;finishCompetitive20(pr,f);return pr.gold===g&&pcg2331(pr).total===pcg&&f.xp===500&&pr.arenaWins===1&&!pr.guild.founded})()`));
assert(run(`(()=>{ui.fight=null;const pr=p();pr.guild.founded=true;pr.guild.roster=pr.squad.slice();startFreePvp2343();const f=ui.fight;f.status='finished';f.won=true;const g=JSON.stringify(pr.guild);finishCompetitive20(pr,f);return JSON.stringify(pr.guild)===g})()`));
console.log('PASS: 19 destinos, 19 artes existentes, 4 campanhas, 3 PvP; duelo sem guilda, XP, sem Gold/PCG/XP de guilda');
