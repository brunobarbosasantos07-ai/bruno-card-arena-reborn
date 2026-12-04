const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(__dirname+'/../arena-audio24.js','utf8')+'\nglobalThis.audio=ArenaAudio24;',ctx);const a=ctx.audio;
const sounds=['fire','lightning','ice','water','susano','shadow','ki','sand','slash','haki','quake','heal','shield','buff','impact','dragon','rasengan','kamehameha','susanoo'];
for(const k of sounds){const s=a.synth(k);assert(s.length>1000&&s.every(x=>Number.isFinite(x)&&Math.abs(x)<=1));assert(s.some(x=>Math.abs(x)>.05));}console.log('PASS 19 sons procedurais finitos e audíveis');
assert.notDeepStrictEqual(Array.from(a.synth('fire').slice(100,200)),Array.from(a.synth('lightning').slice(100,200)));console.log('PASS fogo e raio distintos');
const ev={heroId:'d-son-goku',theme:'ki',special:true,targets:[{kind:'damage'},{kind:'damage'},{kind:'heal'}]};let cues=a.cues(ev);assert(cues.filter(x=>x.kind==='kamehameha').length===1&&cues.some(x=>x.kind==='heal')&&cues.some(x=>x.kind==='buff'));assert.equal(a.cues({targets:[]}).length,0);console.log('PASS assinatura e alvos múltiplos sem duplicar impacto');
assert.equal(a.setVolume(5),1);assert.equal(a.setVolume(-1),0);assert.equal(a.setEnabled(false),false);a.play(ev);console.log('PASS limites de volume e modo mudo');
