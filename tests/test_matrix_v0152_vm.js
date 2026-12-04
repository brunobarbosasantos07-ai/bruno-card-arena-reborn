const fs=require('fs'),vm=require('vm'),p=require('path').resolve(__dirname,'..')+'/';
const cat=JSON.parse(fs.readFileSync(p+'CATALOGO_V617.json'));
const bal=JSON.parse(fs.readFileSync(p+'BALANCEAMENTO_116_PERSONAGENS.json'));
const mat=JSON.parse(fs.readFileSync(p+'MATRIZ_116x8_BOXES.json'));
const storage={};const app={innerHTML:'',addEventListener:()=>{}};
const ctx={window:{BRUNO_V617_CATALOG:cat,BRUNO_ROSTER_BALANCE:bal,BrunoSafety:{checkpoint:()=>({ok:true}),status:()=>({}),list:()=>[],makeExport:()=>({}),markExport:()=>{}},scrollTo:()=>{},addEventListener:()=>{}},location:{protocol:'http:',hostname:'127.0.0.1'},document:{getElementById:(id)=>id==='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[]},localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v},sessionStorage:{getItem:()=>null,setItem:()=>{}},console,setTimeout:()=>1,clearTimeout:()=>{},confirm:()=>true,alert:()=>{},crypto:require('crypto').webcrypto,TextEncoder,TextDecoder};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(p+'box-matrix.js','utf8'),ctx,{timeout:10000});
vm.runInContext(fs.readFileSync(p+'app.js','utf8'),ctx,{timeout:10000});
const run=code=>vm.runInContext(code,ctx,{timeout:10000});
if(mat.personagens.length!==116||mat.resumo.status.exclusiva!==833||mat.resumo.status.repetida!==36||mat.resumo.status.sem_arte!==59)throw Error('Matrix counts inconsistent');
if(mat.personagens.filter(x=>x.chefe).length!==23)throw Error('boss count');
if(mat.personagens.some(x=>x.formas.length!==8))throw Error('stage count');
run("data.profiles.teste140=makeProfile('teste140');logged='teste140';data.profiles.teste140.completedIntro=true;data.profiles.teste140.starterBox=['renji','neji','nami','hinata','noelle'];data.profiles.teste140.squad=['renji','neji','nami','hinata','noelle'];ui.tab='catalog';ui.catalogMode='matriz';render();");
const values=run("({isView:matrixBoxesView().includes('MATRIZ DE RECOMPENSAS'),visible:matrixBoxesView().includes('Naruto'),stats:matrixBoxesView().includes('833'),characters:BOX_MATRIX.characters.length,boxes:BOX_MATRIX.characters.filter(x=>x.origemId==='blast').length})");
if(!values.isView||!values.stats||values.characters!==116)throw Error('UI data invalid '+JSON.stringify(values));
run("ui.matrixOrigin='boss';ui.matrixStatus='repetida';ui.matrixPage=0;render();")
if(!run("matrixBoxesView().includes('Chefe')"))throw Error('filter');
console.log('PASS',JSON.stringify(values), 'hero count',run('HEROES.length'),'Gold',run('p().gold'));
