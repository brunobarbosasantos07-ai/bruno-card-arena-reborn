/* V24 — original procedural SFX; no external files or music. */
const ArenaAudio24=(()=>{
 const rate=24000, cache=new Map(); let ctx=null,bus=null,enabled=false,volume=.55,voices=new Set();
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 function synth(kind,special=false){const key=kind+':'+special;if(cache.has(key))return cache.get(key);
 const configs={fire:[.43,105,47],lightning:[.30,380,85],ice:[.38,1280,610],water:[.35,260,85],susano:[.50,130,54],shadow:[.43,145,48],ki:[.36,490,115],sand:[.28,95,48],slash:[.23,830,180],haki:[.42,105,42],quake:[.52,83,32],heal:[.47,660,990],shield:[.34,370,610],buff:[.46,330,660],impact:[.23,125,48],dragon:[.60,95,45],rasengan:[.48,430,170],kamehameha:[.60,630,95],susanoo:[.55,140,48]};
 const [duration,start,end]=configs[kind]||configs.impact, len=Math.round(rate*duration*(special?1.15:1));const out=new Float32Array(len);let seed=9371+kind.length*101,lp=0,old=0,phase=0;
 for(let i=0;i<len;i++){const t=i/rate,p=i/len;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/2147483648-1;lp+=.065*(n-lp);const hi=n-old;old=n;const hz=start*Math.pow(end/start,p);phase+=2*Math.PI*hz/rate;const tone=Math.sin(phase);const env=Math.min(1,t/.008)*Math.pow(1-p,1.8);let v;
 switch(kind){case 'fire':v=.48*lp+.25*n*(.65+.35*Math.sin(110*t))+.20*tone;break;
 case 'lightning':v=(.38*hi+.25*Math.sign(tone))*(.45+.55*Math.pow(Math.sin(85*t),2))+.12*lp;break;
 case 'ice':v=.24*hi*Math.exp(-10*t)+.28*Math.sin(phase*2.17)+.22*Math.sin(phase*3.91)+.1*tone;break;
 case 'slash':v=.42*hi*(1-p)+.24*tone+.14*Math.sin(phase*1.7);break;
 case 'heal':case 'buff':case 'shield':v=.31*tone+.19*Math.sin(phase*1.5)+.12*Math.sin(phase*2)+.08*hi*Math.exp(-12*t);break;
 case 'quake':case 'haki':case 'dragon':case 'susanoo':case 'susano':v=.47*tone+.36*lp+.16*n*(.5+.5*Math.sin(50*t));break;
 case 'water':case 'sand':v=.4*lp+.18*n+.18*tone;break;
 default:v=.35*tone+.18*Math.sin(phase*1.92)+.23*lp+.16*n*Math.exp(-12*t);}
 out[i]=clamp(v*env*(special?1:.82),-1,1);}
 cache.set(key,out);return out;}
 function cues(e){if(!e?.targets?.length)return [];const t=e.targets;const hit=t.some(x=>x.kind==='damage');const support=['heal','shield','buff'].filter(k=>t.some(x=>x.kind===k));const sig=e.special?({'n-madara':'susanoo','op-kaido':'dragon','op-whitebeard':'quake','op-edward-newgate':'quake','n-naruto-uzumaki':'rasengan','d-son-goku':'kamehameha','op-shanks':'haki'}[e.heroId]):null;const r=[];if(hit&&e.special)r.push({kind:'buff',delay:0,gain:.22,special:false});if(hit||sig)r.push({kind:sig||e.theme||'impact',delay:hit ? (e.special ? .405 : .2925) : 0,gain:e.special ? .8 : .6,special:!!e.special});for(const k of support)r.push({kind:k,delay:.035,gain:.37,special:false});return r;}
 function setVolume(v){volume=clamp(Number.isFinite(+v)?+v:.55,0,1);if(bus)bus.gain.setTargetAtTime(volume*.6,ctx.currentTime,.015);return volume;}
 function stop(){for(const v of voices){try{v.stop()}catch{}}voices.clear();}
 function setEnabled(v){enabled=!!v;if(!enabled)stop();return enabled;}
 function unlock(){try{const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C||!enabled)return false;if(!ctx){ctx=new C();bus=ctx.createGain();bus.gain.value=volume*.6;const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;bus.connect(comp);comp.connect(ctx.destination);}if(ctx.state!=='running')ctx.resume().catch(()=>{});return true;}catch{return false;}}
 function play(e){if(!enabled||!ctx||ctx.state!=='running'||volume===0)return;try{for(const q of cues(e)){if(voices.size>=8)break;const pcm=synth(q.kind,q.special),b=ctx.createBuffer(1,pcm.length,rate);b.copyToChannel(pcm,0);const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=b;g.gain.value=q.gain;src.connect(g);g.connect(bus);voices.add(src);src.onended=()=>{voices.delete(src);src.disconnect();g.disconnect();};src.start(ctx.currentTime+q.delay);}}catch{}}
 return {rate,synth,cues,setVolume,setEnabled,unlock,play,stop};
})();
