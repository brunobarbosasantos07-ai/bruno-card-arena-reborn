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

const testB=(label,expr)=>{assert(run(expr),label);console.log('PASS '+label)};
testB('chave inicial com oito guildas, sete confrontos e bronze pendente',`(()=>{const r={bracket:newBracket23(),status:'active',results:[]};const before=JSON.stringify(r),html=bracketMarkup23(r,'major');return (html.match(/class="champ242-match /g)||[]).length===8&&html.includes('QUARTAS DE FINAL')&&html.includes('DISPUTA PELO BRONZE')&&html.includes('Consultar escalação')&&!html.includes('gold-path')&&JSON.stringify(r)===before;})()`);
testB('trajetória de campeão e pódio correto sem mudar a chave',`(()=>{const r={bracket:newBracket23(),status:'active',results:[]};for(const phase of ['quarter','semi','final'])advanceBracket23(r,true,phase);r.status='champion';const before=JSON.stringify(r),html=bracketMarkup23(r,'major');return (html.match(/class="gold-path"/g)||[]).length===3&&championshipRows242(r).final.winner==='Sua guilda'&&championshipRows242(r).bronze.winner===r.bracket.bronze[0].winner&&html.includes('place1')&&html.includes('Legend · 50')&&JSON.stringify(r)===before;})()`);
testB('derrota nas quartas não mostra caminho dourado nem pódio falso',`(()=>{const r={bracket:newBracket23(),status:'eliminated',results:[{won:false}]};advanceBracket23(r,false,'quarter');const html=bracketMarkup23(r,'major');return !html.includes('gold-path')&&html.includes('loser own-team')&&championshipRows242(r).final.winner!=='Sua guilda';})()`);
testB('semifinal perdida e bronze vencido têm colocação correta',`(()=>{const r={bracket:newBracket23(),status:'active',results:[]};advanceBracket23(r,true,'quarter');advanceBracket23(r,false,'semi');r.results=[{won:true},{won:false}];let html=bracketMarkup23(r,'beat');if(!html.includes('current-match')||championshipRows242(r).bronze.a!=='Sua guilda')return false;advanceBracket23(r,true,'bronze');r.status='eliminated';return championshipRows242(r).bronze.winner==='Sua guilda'&&bracketMarkup23(r,'beat').includes('place3');})()`);
testB('todos os formatos de oito guildas usam identidade e prêmio próprio',`(()=>{const r={bracket:newBracket23(),status:'active',results:[]};return [...Object.keys(C20_CUPS),...Object.keys(cupDefs23()),'war',...Object.keys(ASC2332).map(k=>'asc-'+k)].every(id=>{const info=championshipInfo242(id),html=bracketMarkup23(r,id);return html.includes(esc(info.name))&&html.includes(esc(info.image))&&!html.includes('undefined');});})()`);
testB('La-Liga mantém três grupos, semi e final, sem inventar chave completa',`(()=>{const r={status:'active',results:[{won:true},{won:true},{won:false}]};const html=ligaChampionship242(p(),r);return html.includes('2/3 vitórias')&&html.includes('Classificada')&&html.includes('Semifinal')&&html.includes('Grande final')&&html.includes('Consultar escalação');})()`);
testB('nome de guilda escapado; troféu novo e antigos preservados',`(()=>{const pr=p();pr.guild.name='<script>teste</script>';const html=bracketMarkup23({bracket:newBracket23(),status:'active',results:[]},'duel');return html.includes('&lt;script&gt;')&&!html.includes('<script>teste')&&tournamentImage('duel')==='assets/trophies/duel.png'&&tournamentImage('major')==='assets/trophies/major.png';})()`);
