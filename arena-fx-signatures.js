const ArenaFX24=(()=>{
 const colors={fire:'#ff761e',lightning:'#ffe347',ice:'#55d9ff',water:'#33a6ff',susano:'#bd55ff',shadow:'#ac6bff',ki:'#56e6ff',sand:'#ffc46a',slash:'#74ff8b',haki:'#ff315a',quake:'#c4edff',heal:'#72ffa7',shield:'#54d7ff',impact:'#ffd59a'};
 const fields=new WeakMap();
 function theme(id,role,existing){id=String(id||'').toLowerCase();if(/madara|itachi/.test(id))return 'susano';if(/zenitsu|sasuke|kakashi|yoruichi/.test(id))return 'lightning';if(/sanji|ace|yamamoto|tanjiro|choi/.test(id))return 'fire';if(/brook|toshiro/.test(id))return 'ice';if(/zoro|mihawk/.test(id))return 'slash';if(/shanks|kaido/.test(id))return 'haki';if(/barba|whitebeard|newgate/.test(id))return 'quake';if(/jin-woo|aizen|shikamaru/.test(id))return 'shadow';if(/freeza/.test(id))return 'shadow';if(/goku|vegeta|gohan|broly/.test(id))return 'ki';if(existing&&colors[existing])return existing;return role==='assassino'?'slash':role==='healer'?'heal':role==='arqueiro'?'ki':'impact';}
 const signatures={'n-madara':'susanoo','op-kaido':'dragon','op-whitebeard':'quake','op-edward-newgate':'quake','n-naruto-uzumaki':'rasengan','d-son-goku':'kamehameha','op-shanks':'haki'};
 function signature(id){return signatures[String(id||'').toLowerCase()]||null;}
 function layer(host){let f=fields.get(host);if(!f){let c=document.createElement('canvas');c.className='arena-fx24';c.setAttribute('aria-hidden','true');f={c,ctx:c.getContext('2d'),shots:[],raf:0,host};fields.set(host,f);}if(f.c.parentNode!==host)host.appendChild(f.c);return f;}
 function point(host,side,index){let el=host.querySelector(`[data-fx-side="${side}"][data-fx-index="${index}"] .combat-img`);if(!el)return null;let r=el.getBoundingClientRect(),h=host.getBoundingClientRect();return {x:r.left-h.left+r.width/2,y:r.top-h.top+r.height/2};}
 function fire(host,event){if(!host||!event||!event.targets?.length)return;if(!event.silent)ArenaAudio24.play(event);const f=layer(host),a=point(host,event.side,event.index);if(!a)return;const now=performance.now();for(const t of event.targets.slice(0,25)){const b=point(host,t.side,t.index);if(!b)continue;const kind=['buff','heal','shield','shieldBreak','ko'].includes(t.kind)?t.kind:event.theme||'impact';f.shots.push({a,b,kind,element:event.theme,side:t.side,index:t.index,amount:t.amount||0,critical:!!t.critical,special:!!event.special,start:now,dur:event.special?900:650,seed:(event.seq||1)*13+t.index*19});}const sig=event.special&&signature(event.heroId);if(sig){const t=event.targets.find(t=>t.kind==='damage');const b=t&&point(host,t.side,t.index)||a;f.shots.push({a,b,kind:'signature',sig,start:now,dur:1080,seed:(event.seq||1)*13});}f.shots=f.shots.slice(-32);if(!f.raf)f.raf=requestAnimationFrame(tm=>tick(f,tm));}
 function line(ctx,a,b,col,w,alpha){ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
 function ring(ctx,x,y,r,col,alpha,w=2){ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,Math.PI*2);ctx.stroke();}
 function glow(ctx,x,y,r,col,alpha){ctx.globalAlpha=alpha;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.18,col);g.addColorStop(1,col+'00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}


 // Procedural layered VFX. Rendering only: no combat rules or rewards.
 const TAU=Math.PI*2;
 function rnd(n){const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);}
 function ellipse(c,x,y,rx,ry,angle,col,alpha,w=2){c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),angle,0,TAU);c.stroke();}
 function flame(c,x,y,w,h,angle,seed,t,alpha){
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=alpha;
  let bend=Math.sin(t*20+seed)*w*.42;
  const grad=c.createLinearGradient(0,h*.24,0,-h);grad.addColorStop(0,'#fff3a4');grad.addColorStop(.24,'#ffb82b');grad.addColorStop(.62,'#ff5018');grad.addColorStop(1,'#d9120600');
  c.fillStyle=grad;c.beginPath();c.moveTo(-w*.48,h*.18);c.bezierCurveTo(-w*.95,-h*.23,bend-w*.5,-h*.48,bend,-h);c.bezierCurveTo(bend+w*.15,-h*.5,w*.91,-h*.32,w*.43,h*.18);c.quadraticCurveTo(0,h*.42,-w*.48,h*.18);c.fill();
  c.fillStyle='#fff3b0';c.globalAlpha=alpha*.65;c.beginPath();c.moveTo(-w*.18,h*.15);c.quadraticCurveTo(-w*.28,-h*.13,bend*.35,-h*.53);c.quadraticCurveTo(w*.4,-h*.1,w*.2,h*.15);c.fill();c.restore();
 }
 function bolt(c,x,y,ang,r,seed,col,alpha,branch=true){let pts=[{x,y}];for(let j=1;j<=6;j++){let d=r*j/6,off=(rnd(seed+j*13)-.5)*r*.38*(j===6?.25:1);pts.push({x:x+Math.cos(ang)*d-Math.sin(ang)*off,y:y+Math.sin(ang)*d+Math.cos(ang)*off});}for(let j=1;j<pts.length;j++){line(c,pts[j-1],pts[j],col,6,alpha*.23);line(c,pts[j-1],pts[j],col,2.5,alpha*.95);line(c,pts[j-1],pts[j],'#fffde8',.85,alpha);}if(branch){for(let j of [2,4])bolt(c,pts[j].x,pts[j].y,ang+(j===2?1:-1)*(.65+rnd(seed+j)),r*.35,seed+j*3,col,alpha*.64,false);}}
 function shard(c,x,y,r,ang,alpha){c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=alpha;c.fillStyle='#47a7f0';c.strokeStyle='#bff8ff';c.lineWidth=.8;c.beginPath();c.moveTo(0,-r);c.lineTo(r*.32,-r*.22);c.lineTo(r*.23,r*.57);c.lineTo(-r*.23,r*.35);c.lineTo(-r*.36,-r*.18);c.closePath();c.fill();c.stroke();c.fillStyle='#e8ffff';c.beginPath();c.moveTo(0,-r);c.lineTo(r*.13,r*.22);c.lineTo(-r*.36,-r*.18);c.closePath();c.fill();c.restore();}
 function crescent(c,x,y,r,ang,col,alpha){c.save();c.translate(x,y);c.rotate(ang);c.scale(1,.58);c.globalAlpha=alpha;const g=c.createLinearGradient(-r,0,r,0);g.addColorStop(0,col+'00');g.addColorStop(.45,col);g.addColorStop(.72,'#effff4');g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(0,-r*1.25,r,0);c.quadraticCurveTo(0,-r*.63,-r,0);c.fill();c.restore();}
 function orb(c,x,y,r,col,k,seed,t,angle){
  glow(c,x,y,r*1.65,col,.62);const g=c.createRadialGradient(x-r*.19,y-r*.23,1,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.27,'#fffbe9');g.addColorStop(.56,col);g.addColorStop(.94,col+'d0');g.addColorStop(1,col+'00');c.globalAlpha=.97;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
  if(k==='fire'){for(let i=0;i<7;i++){let a=i*TAU/7+t*5;flame(c,x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7,r*.76,r*(1.1+rnd(seed+i)*.55),a+Math.PI/2,seed+i,t,.82);}}
  else if(k==='lightning'){for(let i=0;i<4;i++)bolt(c,x,y,i*TAU/4+t*7,r*(1.4+i%2*.4),seed+i+Math.floor(t*12),col,.9);}
  else if(k==='ice'){for(let i=0;i<5;i++){let a=i*TAU/5+t*2;shard(c,x+Math.cos(a)*r*.65,y+Math.sin(a)*r*.65,r*.9,a+Math.PI/2,.95);}}
  else {ellipse(c,x,y,r*1.24,r*.46,angle+t*6,col,.9,2);ellipse(c,x,y,r*1.18,r*.56,angle-t*5,'#ffffff',.6,1.5);}
 }
 function burst(c,s,v,R,col){const x=s.b.x,y=s.b.y,k=s.kind,alpha=Math.pow(1-v,.85),rad=R*(.26+v*1.12);glow(c,x,y,R*(.85+v*.38),col,.44*alpha);
  if(k==='fire'){
   // Dark smoke beneath the additive tongues and incandescent embers.
   c.save();c.globalCompositeOperation='source-over';for(let i=0;i<7;i++){let a=i*2.399+s.seed,xx=x+Math.cos(a)*rad*.55,yy=y+Math.sin(a)*rad*.42-v*22;let rr=R*(.24+v*.32);let g=c.createRadialGradient(xx,yy,0,xx,yy,rr);g.addColorStop(0,'#504038aa');g.addColorStop(1,'#201d2900');c.globalAlpha=.7*alpha*v;c.fillStyle=g;c.fillRect(xx-rr,yy-rr,2*rr,2*rr);}c.restore();
   for(let i=0;i<10;i++){let a=i*2.399+s.seed,dd=rad*(.35+rnd(s.seed+i)*.65);flame(c,x+Math.cos(a)*dd,y+Math.sin(a)*dd-v*11,R*.45*(1-v*.6),R*(.44+rnd(i+s.seed)*.7)*(1-v*.55),a+Math.PI/2,s.seed+i,v,alpha*.93);}
   for(let i=0;i<15;i++){let a=i*2.399+s.seed,d=rad*(.8+rnd(i*3+s.seed)*.65),xx=x+Math.cos(a)*d,yy=y+Math.sin(a)*d-v*21;line(c,{x:xx-Math.cos(a)*6,y:yy-Math.sin(a)*6},{x:xx,y:yy},i%3?'#ff9425':'#fff3b0',2.2,alpha);}
   ellipse(c,x,y,rad,rad*.72,.15,'#ffb040',alpha*.66,2);
  }else if(k==='lightning'){for(let i=0;i<7;i++)bolt(c,x,y,i*TAU/7+s.seed,rad*(.9+rnd(i+s.seed)*.55),s.seed+i*11+Math.floor(v*5),col,alpha);ring(c,x,y,rad*.63,'#fffbcf',alpha*.8,2);}
  else if(k==='ice'){for(let i=0;i<12;i++){let a=i*2.399+s.seed,d=rad*(.55+rnd(i+s.seed)*.65);shard(c,x+Math.cos(a)*d,y+Math.sin(a)*d,R*(.14+rnd(i*9+s.seed)*.17)*(1-v*.42),a+v*2,alpha);}ellipse(c,x,y,rad,rad*.6,0,'#c4faff',alpha*.75,2);}
  else if(k==='slash'||k==='haki'){for(let i=0;i<3;i++)crescent(c,x,y,rad*(.9+i*.2),s.seed+i*1.6+v*.6,col,alpha*.8);for(let i=0;i<6;i++)bolt(c,x,y,i*TAU/6+s.seed,rad*.8,s.seed+i,col,alpha*.6,false);}
  else if(k==='quake'||k==='sand'||k==='impact'){for(let i=0;i<6;i++){let a=i*TAU/6+s.seed;bolt(c,x,y,a,rad*.9,s.seed+i,col,alpha*.7,false);let d=rad*(.6+rnd(i+s.seed)*.6);c.globalAlpha=alpha*.8;c.fillStyle=col;c.save();c.translate(x+Math.cos(a)*d,y+Math.sin(a)*d);c.rotate(a+v*3);c.fillRect(-3,-3,6,5);c.restore();}ellipse(c,x,y,rad,rad*.48,.1,col,alpha,3);}
  else {ring(c,x,y,rad,col,alpha*.9,3);ring(c,x,y,rad*.66,'#ffffff',alpha*.5,1.5);for(let i=0;i<10;i++){let a=i*2.399+s.seed+v*.8,d=rad*(.8+rnd(i+s.seed)*.4);line(c,{x:x+Math.cos(a)*d*.65,y:y+Math.sin(a)*d*.65},{x:x+Math.cos(a)*d,y:y+Math.sin(a)*d},col,2.4,alpha);}}
 }
 function support(c,s,p,R,col){const x=s.b.x,y=s.b.y,k=s.kind,alpha=1-p;glow(c,x,y,R*1.2,col,.27*alpha);ellipse(c,x,y,R*(.55+p*.55),R*(.44+p*.37),0,col,alpha,2.5);ellipse(c,x,y+R*.48,R*.86,R*.22,0,col,alpha*.7,2);for(let i=0;i<8;i++){let a=i*TAU/8+s.seed+p*2,xx=x+Math.cos(a)*R*.62,yy=y+Math.sin(a)*R*.55-p*28;glow(c,xx,yy,3.5,col,.8*alpha);if(k==='heal'){line(c,{x:xx-3,y:yy},{x:xx+3,y:yy},'#aaffc8',1.6,alpha);line(c,{x:xx,y:yy-3},{x:xx,y:yy+3},'#aaffc8',1.6,alpha);}}if(k==='shield'||k==='buff'){c.globalAlpha=alpha*.65;c.strokeStyle=col;c.lineWidth=2;c.beginPath();for(let i=0;i<=6;i++){let a=i*TAU/6+Math.PI/6;c[i?'lineTo':'moveTo'](x+Math.cos(a)*R*.85,y+Math.sin(a)*R*.85);}c.stroke();}}

 // Character signatures use one additional effect per special, never per target.
 function shape(c,pts,fill,stroke,w=1.5){c.beginPath();pts.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}
 function signatureDraw(c,s,p,w){
  const {a,b,sig}=s,dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy),ang=Math.atan2(dy,dx),scale=w<380?.76:1,fade=Math.min(1,p*12,(1-p)*5),r=35*scale;
  const col={susanoo:'#bd55ff',dragon:'#e67cff',quake:'#c4edff',rasengan:'#63eaff',kamehameha:'#54bdff',haki:'#ff315a'}[sig];
  c.save();c.globalCompositeOperation='lighter';
  if(sig==='susanoo'){
   // Spectral armored guardian, ribs, horns, eyes and a protective ring.
   c.translate(a.x,a.y);c.scale(scale,scale);c.globalAlpha=fade*.74;glow(c,0,0,74,col,fade*.35);c.globalAlpha=fade*.76;
   shape(c,[[-49,37],[-45,-21],[-27,-38],[-19,-50],[-30,-69],[-8,-55],[0,-65],[8,-55],[30,-69],[19,-50],[27,-38],[45,-21],[49,37],[23,25],[0,39],[-23,25]],'#6b22c34d',col,2.6);
   shape(c,[[-20,-40],[0,-51],[20,-40],[17,-17],[0,-7],[-17,-17]],'#a757de6a','#eed0ff',1.6);
   for(let i=0;i<3;i++){ellipse(c,0,7+i*9,31-i*4,9,0,col,fade*.85,3);}
   line(c,{x:-14,y:-33},{x:-4,y:-30},'#fff0ff',3,fade);line(c,{x:14,y:-33},{x:4,y:-30},'#fff0ff',3,fade);
   for(let i=0;i<4;i++)bolt(c,0,0,i*TAU/4+p,48,s.seed+i,col,fade*.55,false);
  }else if(sig==='dragon'){
   let q=Math.min(1,p/.68),hx=L>8?a.x+dx*q:a.x+Math.cos(p*TAU)*r,hy=L>8?a.y+dy*q:a.y+Math.sin(p*TAU)*r*.7;
   const theta=L>8?ang:p*TAU+Math.PI/2;for(let i=15;i>=0;i--){let d=i*6*scale,x=hx-Math.cos(theta)*d+Math.sin(theta)*Math.sin(i*.55-p*9)*r*.55,y=hy-Math.sin(theta)*d-Math.cos(theta)*Math.sin(i*.55-p*9)*r*.55;glow(c,x,y,(10+8*(1-i/16))*scale,col,fade*.62);if(i%2===0)ellipse(c,x,y,9*scale,5*scale,theta,col,fade*.7,2);}
   c.translate(hx,hy);c.rotate(theta);c.scale(scale,scale);c.globalAlpha=fade;shape(c,[[-22,-8],[-32,-25],[-12,-15],[-7,-27],[1,-13],[19,-8],[28,-2],[18,4],[25,12],[7,13],[-10,7],[-24,11]],'#9b32e18c','#efc3ff',2);shape(c,[[3,-8],[12,-6],[3,-3]],'#fff2bd','#fff7df',1);line(c,{x:10,y:4},{x:25,y:3},'#f8ddff',2,fade);for(let i=0;i<3;i++)bolt(c,4,0,i*2.1,27,s.seed+i,col,fade*.65,false);
  }else if(sig==='kamehameha'){
   const q=Math.max(0,Math.min(1,(p-.2)/.28));orb(c,a.x,a.y,r*(.42+Math.min(1,p/.2)*.5),col,'ki',s.seed,p,ang);if(q>0&&L>8){let end={x:a.x+dx*q,y:a.y+dy*q};line(c,a,end,col,r*1.23,fade*.20);line(c,a,end,'#439fff',r*.78,fade*.62);line(c,a,end,'#aff7ff',r*.40,fade*.9);line(c,a,end,'#ffffff',r*.18,fade*.95);for(let i=0;i<5;i++){const t=(i*.21+p*2)%1,xx=a.x+(end.x-a.x)*t,yy=a.y+(end.y-a.y)*t;ellipse(c,xx,yy,r*.62,r*.24,ang+Math.PI/2,col,fade*.9,2);}if(q===1){glow(c,b.x,b.y,r*1.65,col,fade*.8);ring(c,b.x,b.y,r*(.6+p),col,fade,3);}}
  }else if(sig==='rasengan'){
   let q=Math.max(0,Math.min(1,(p-.15)/.48)),x=a.x+dx*q,y=a.y+dy*q;orb(c,x,y,r*.78,col,'ki',s.seed,p,ang);for(let j=0;j<5;j++){c.globalAlpha=fade*.85;c.strokeStyle=j%2?'#e5ffff':col;c.lineWidth=2.3;c.beginPath();for(let i=0;i<=32;i++){let t=i/32,theta=t*TAU*1.4+j*TAU/5+p*17,d=r*(.12+t*.92);c[i?'lineTo':'moveTo'](x+Math.cos(theta)*d,y+Math.sin(theta)*d*.76);}c.stroke();}if(q===1)for(let j=0;j<3;j++)ellipse(c,b.x,b.y,r*(.5+p+j*.3),r*(.35+p+j*.23),p*4+j,col,fade*.75,2);
  }else if(sig==='quake'){
   const x=L>8?b.x:a.x,y=L>8?b.y:a.y;const f=Math.min(1,p*2.5);glow(c,x,y,r*1.7,col,fade*.6);for(let i=0;i<7;i++)bolt(c,x,y,i*TAU/7+s.seed,r*(1+f*.7),s.seed+i*19,col,fade*.9);for(let j=0;j<3;j++)ellipse(c,x,y,r*(.7+f+j*.3),r*(.25+f*.5+j*.15),.2,col,fade*(1-j*.2),3);
  }else if(sig==='haki'){
   for(let j=0;j<3;j++){let q=(p+j*.19)%1;ellipse(c,a.x,a.y,r*(.45+q*2.4),r*(.30+q*1.55),0,col,fade*(1-q),3);}
   for(let i=0;i<6;i++)bolt(c,a.x,a.y,i*TAU/6+s.seed,r*(.6+p*2),s.seed+i*17,col,fade*.8);if(L>8)line(c,a,b,col,5,fade*.45);
  }c.restore();
 }
 function tick(f,now){f.raf=0;if(!f.host.isConnected){f.shots=[];return;}const w=f.host.clientWidth,h=f.host.clientHeight,d=Math.min(devicePixelRatio||1,1.5);if(!w||!h){f.shots=[];return;}if(f.c.width!==Math.round(w*d)||f.c.height!==Math.round(h*d)){f.c.width=Math.round(w*d);f.c.height=Math.round(h*d);}const c=f.ctx;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);f.shots=f.shots.filter(s=>now-s.start<s.dur);
 for(const s of f.shots){if(s.kind==='signature'){signatureDraw(c,s,Math.max(0,(now-s.start)/s.dur),w);continue;}if(['shieldBreak','ko'].includes(s.kind)){const p=Math.max(0,(now-s.start)/s.dur);if(p<.45)continue;const q=(p-.45)/.55,x=s.b.x,y=s.b.y,col=s.kind==='shieldBreak'?'#8ceaff':'#ffb16a';c.save();c.globalCompositeOperation='lighter';for(let j=0;j<10;j++){const angle=j*TAU/10+s.seed,rad=13+q*47,xx=x+Math.cos(angle)*rad,yy=y+Math.sin(angle)*rad;if(s.kind==='shieldBreak')shard(c,xx,yy,8*(1-q)+2,angle,1-q);else glow(c,xx,yy-q*18,5*(1-q)+1,col,1-q);}ring(c,x,y,18+q*42,col,1-q,2);c.globalCompositeOperation='source-over';c.globalAlpha=1-q;c.font='900 12px system-ui';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#090d1d';c.fillStyle=col;const label=s.kind==='shieldBreak'?'ESCUDO QUEBRADO':'DERROTADO';c.strokeText(label,x,y+22+q*12);c.fillText(label,x,y+22+q*12);c.restore();continue;}const p=Math.max(0,(now-s.start)/s.dur),k=s.kind,col=colors[k==='buff'?s.element:k]||colors.impact,R=(s.special?48:32)*(w<380?.85:1),dx=s.b.x-s.a.x,dy=s.b.y-s.a.y,angle=Math.atan2(dy,dx),supportKind=['heal','shield','buff'].includes(k);c.save();c.globalCompositeOperation='lighter';
 if(supportKind){support(c,s,p,R,col);}else if(p<.45){let q=p/.45,end={x:s.a.x+dx*q,y:s.a.y+dy*q},r=(s.special?23:15)*(w<380?.87:1);const tail={x:s.a.x+dx*Math.max(0,q-.28),y:s.a.y+dy*Math.max(0,q-.28)};
 if(k==='slash'){crescent(c,end.x,end.y,r*1.65,angle+Math.PI/2,col,.94);for(let j=1;j<=2;j++)crescent(c,end.x-Math.cos(angle)*j*9,end.y-Math.sin(angle)*j*9,r*(1.4-j*.17),angle+Math.PI/2,col,.35/j);}
 else {line(c,tail,end,col,r*.78,.30);for(let j=1;j<=5;j++){let t=j/6,xx=end.x+(tail.x-end.x)*t,yy=end.y+(tail.y-end.y)*t;if(k==='fire')flame(c,xx,yy,r*(1-t*.4),r*(1.5-t*.4),angle+Math.PI/2,s.seed+j,p,.7*(1-t));else if(k==='ice')shard(c,xx,yy,r*.56*(1-t*.55),angle,.65*(1-t));else glow(c,xx,yy,r*(1-t*.65),col,.62*(1-t));}orb(c,end.x,end.y,r,col,k,s.seed,p,angle);if(k==='ki'&&s.special){line(c,s.a,end,col,13,.35);line(c,s.a,end,'#dbfbff',4,.67);}}
 }else{const v=(p-.45)/.55;burst(c,s,v,R,col);if(s.critical){ring(c,s.b.x,s.b.y,R*(.55+v*.85),'#ffe18a',1-v,3);for(let j=0;j<6;j++){const angle=j*TAU/6+s.seed;line(c,{x:s.b.x+Math.cos(angle)*R*v,y:s.b.y+Math.sin(angle)*R*v},{x:s.b.x+Math.cos(angle)*R*(v+.45),y:s.b.y+Math.sin(angle)*R*(v+.45)},'#fff1b1',2,1-v);}}if(!s.hit){s.hit=true;const target=f.host.querySelector(`[data-fx-side="${s.side}"][data-fx-index="${s.index}"] .combat-img`);if(target?.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const dir=dx>=0?1:-1;target.animate([{transform:'translateX(0)'},{transform:`translateX(${dir*(s.special?5:3)}px)`},{transform:'translateX(0)'}],{duration:s.special?165:135,easing:'ease-out'});}}}
 c.globalCompositeOperation='source-over';if(s.amount&&p>.45){const v=(p-.45)/.55;c.globalAlpha=Math.min(1,(1-v)*2.5);c.font=`900 ${s.critical?24:s.special?22:17}px system-ui`;c.textAlign='center';c.lineWidth=4;c.strokeStyle='#091022';c.fillStyle=k==='heal'?'#89ffaf':k==='shield'?'#80e8ff':'#fff2c7';const txt=(s.critical?'CRÍTICO ':k==='heal'?'+':k==='shield'?'◆ ':'−')+Math.abs(s.amount).toLocaleString('pt-BR');c.strokeText(txt,s.b.x,s.b.y-10-v*38);c.fillText(txt,s.b.x,s.b.y-10-v*38);}c.restore();}if(f.shots.length)f.raf=requestAnimationFrame(tm=>tick(f,tm));}
 function clear(host){const f=fields.get(host);if(f){cancelAnimationFrame(f.raf);f.raf=0;f.shots=[];f.ctx.clearRect(0,0,f.c.width,f.c.height);}}
 return {fire,theme,clear,signature};})();
