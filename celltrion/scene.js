/* Original scenery drawn by code: a dark ribbed facade, rose-gold glass doors, cooling mist and a bronze bio lab. No company logo is reproduced. */
(()=>{const cv=document.getElementById('gl'),x=cv.getContext('2d'),fg=document.getElementById('fog'),fx=fg.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const C=(v,a,b)=>Math.max(a,Math.min(b,v)),E=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
let W=0,H=0,d=1,P=0,mx=0,my=0,dirty=true,g={},fc=null,fb=null,fcN=null,tile=null,TW=0,END=14.5,pan=p=>p-1;
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const lg=(c,a,b,e,f,st)=>{const G=c.createLinearGradient(a,b,e,f);st.forEach(s=>G.addColorStop(s[0],s[1]));return G},rg=(c,X,Y,r,st)=>{const G=c.createRadialGradient(X,Y,0,X,Y,r);st.forEach(s=>G.addColorStop(s[0],s[1]));return G};
const rr=(c,X,Y,w,h,r)=>{c.beginPath();c.roundRect(X,Y,w,h,r)};
/* ---------- small props ---------- */
function petal(c,L,w){c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-w,-L*.35,-w*.8,-L*.8,0,-L);c.bezierCurveTo(w*.8,-L*.8,w,-L*.35,0,0)}
function lotus(c,X,Y,s,a=1){c.save();c.translate(X,Y);c.globalAlpha*=a;for(const[n,L,w,sp,c0,c1]of[[9,1,.27,1.45,'#efa9c1','#fdeef3'],[7,.86,.26,1.05,'#ea8fae','#fbdfe8'],[5,.7,.23,.6,'#e57a9b','#fbd5e1']])for(let i=0;i<n;i++){const j=i%2?n-1-i:i;c.save();c.rotate((j/(n-1)*2-1)*sp);c.fillStyle=lg(c,0,0,0,-L*s,[[0,c1],[1,c0]]);petal(c,L*s,w*s);c.fill();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=Math.max(.6,s*.012);c.stroke();c.restore()}c.restore()}
function lineLotus(c,X,Y,s,col){c.save();c.translate(X,Y);c.strokeStyle=col;c.lineWidth=Math.max(1,s*.011);for(const[n,L,w,sp]of[[9,1,.27,1.45],[7,.84,.25,.95],[3,.68,.22,.36]])for(let i=0;i<n;i++){c.save();c.rotate((i/(n-1)*2-1)*sp);petal(c,L*s,w*s);c.stroke();c.restore()}c.restore()}
function helix(c,X,Y,w,h,col){c.save();c.strokeStyle=col;c.fillStyle=col;c.lineWidth=1.4;for(const o of[0,Math.PI]){c.beginPath();for(let i=0;i<=60;i++){const t=i/60;c.lineTo(X+Math.sin(t*9+o)*w/2,Y+t*h)}c.stroke()}for(let i=0;i<=20;i++){const t=i/20,a=Math.sin(t*9)*w/2;c.globalAlpha=.5;c.beginPath();c.moveTo(X+a,Y+t*h);c.lineTo(X-a,Y+t*h);c.stroke();c.globalAlpha=1;for(const s of[1,-1]){c.beginPath();c.arc(X+a*s,Y+t*h,2.2,0,7);c.fill()}}c.restore()}
function hexes(c,X,Y,s,col){c.save();c.strokeStyle=col;c.lineWidth=1.3;for(const[a,b]of[[0,0],[1.73,0],[.865,1.5],[2.6,1.5],[1.73,3]]){c.beginPath();for(let i=0;i<6;i++){const t=i*Math.PI/3+Math.PI/6;c.lineTo(X+(a+Math.cos(t))*s,Y+(b+Math.sin(t))*s)}c.closePath();c.stroke()}c.restore()}
/* unbranded glass: k 0 round flask, 1 cone flask, 2 ampoule, 3 dropper bottle */
function glass(c,X,B,s,k,liq){c.save();c.translate(X,B);const G=lg(c,-s*.4,0,s*.4,0,[[0,'rgba(255,255,255,.55)'],[.25,'rgba(255,255,255,.14)'],[.75,'rgba(255,255,255,.1)'],[1,'rgba(255,255,255,.5)']]);
 const body=()=>{c.beginPath();if(k===0){c.moveTo(-s*.1,-s);c.lineTo(-s*.1,-s*.66);c.arc(0,-s*.34,s*.34,-1.87,-1.27,true);c.lineTo(s*.1,-s)}else if(k===1){c.moveTo(-s*.1,-s);c.lineTo(-s*.1,-s*.66);c.lineTo(-s*.36,-s*.05);c.quadraticCurveTo(-s*.36,0,-s*.3,0);c.lineTo(s*.3,0);c.quadraticCurveTo(s*.36,0,s*.36,-s*.05);c.lineTo(s*.1,-s*.66);c.lineTo(s*.1,-s)}else if(k===2){c.moveTo(-s*.05,-s);c.lineTo(-s*.05,-s*.76);c.quadraticCurveTo(-s*.15,-s*.7,-s*.15,-s*.6);c.lineTo(-s*.15,0);c.lineTo(s*.15,0);c.lineTo(s*.15,-s*.6);c.quadraticCurveTo(s*.15,-s*.7,s*.05,-s*.76);c.lineTo(s*.05,-s)}else c.roundRect(-s*.2,-s*.66,s*.4,s*.66,s*.05);c.closePath()};
 c.save();body();c.clip();const top=k===2?-s*.55:k===3?-s*.52:-s*.42;c.fillStyle=lg(c,0,top,0,0,[[0,liq[0]],[1,liq[1]]]);c.fillRect(-s,top,s*2,-top);c.restore();body();c.fillStyle=G;c.fill();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=Math.max(.7,s*.014);c.stroke();
 if(k===3){c.fillStyle=lg(c,-s*.12,0,s*.12,0,[[0,'#a8776b'],[.4,'#f3d5cb'],[1,'#9c6b5f']]);c.fillRect(-s*.12,-s*.8,s*.24,s*.15);c.fillStyle='#fbf3f1';rr(c,-s*.06,-s*1.02,s*.12,s*.23,s*.05);c.fill()}c.restore()}
const PINK=['rgba(250,205,220,.75)','rgba(229,122,155,.9)'],AMB=['rgba(255,221,160,.7)','rgba(205,132,58,.9)'],GRN=['rgba(208,236,184,.7)','rgba(122,193,67,.8)'];
/* ---------- facade ---------- */
function geo(){const m=W<821,by=H*.9,dt=H*(m?.5:.465),dw=Math.min(W*(m?.46:.27),H*.44),cx=W*(m?.5:.565);const ww=m?W*.2:Math.min(W*.115,H*.215),gap=ww*.13,x0=cx-(ww*4+gap*3)/2;g={m,by,dt,dh:by-dt,dw,cx,L:cx-dw/2,wy:H*(m?.24:.175),wh:H*(m?.13:.185),win:[0,1,2,3].map(i=>x0+i*(ww+gap)),ww,col:m?W*.075:dw*.29,sw:m?W*.26:dw*.86}}
function skyGlass(c,now,dusk){const y=g.wy,h=g.wh,t=reduce?0:now/1000;for(const X of g.win){c.save();c.beginPath();c.rect(X,y,g.ww,h);c.clip();c.fillStyle=dusk?lg(c,0,y,0,y+h,[[0,'#ffe2b8'],[1,'#e7a08f']]):lg(c,0,y,0,y+h,[[0,'#3f83bd'],[.6,'#8fc0e2'],[1,'#d9ebf4']]);c.fillRect(X,y,g.ww,h);
  if(!dusk){const S=g.win[3]+g.ww-g.win[0]+h*4;for(let i=0;i<7;i++){const cw=h*(1.5+i%3*.45),q=((i*S/7+t*(5+i%3*2.2))%S)-h*2;c.globalAlpha=.92;c.drawImage(cloud,g.win[0]+q,y+h*(.02+(i*.37%1)*.62),cw,cw*.42)}c.globalAlpha=1}
  else{c.fillStyle='rgba(120,66,44,.35)';for(let k=0;k<4;k++)c.fillRect(X+g.ww*(.12+k*.22),y+h*.45,g.ww*.1,h*.55)}
  c.fillStyle=lg(c,X,y,X+g.ww,y+h,[[0,'rgba(255,255,255,.34)'],[.28,'rgba(255,255,255,.04)'],[.5,'rgba(255,255,255,.2)'],[.52,'rgba(255,255,255,0)'],[1,'rgba(20,40,60,.22)']]);c.fillRect(X,y,g.ww,h);c.restore()}}
function show(c,X,w,flip,dusk){const y=g.dt+g.dh*.03,h=g.dh*.97,r=Math.min(w*.32,h*.3),rad=flip?[r,4,0,0]:[4,r,0,0];
 rr(c,X,y,w,h,rad);c.fillStyle=lg(c,X,0,X+w,0,[[0,'#8d5f54'],[.12,'#f0cabd'],[.3,'#c8968a'],[.7,'#e8bfb2'],[.9,'#fbe4da'],[1,'#94655a']]);c.fill();const b=Math.max(3,w*.045),ix=X+b,iy=y+b,iw=w-b*2,ih=h-b*2.2;
 c.save();rr(c,ix,iy,iw,ih,rad.map(v=>Math.max(1,v-b)));c.clip();c.fillStyle=lg(c,ix,0,ix+iw,0,[[0,'#b98579'],[.3,'#f3d9d0'],[.62,'#fff5f0'],[1,'#c9988b']]);c.fillRect(ix,iy,iw,ih);c.fillStyle=rg(c,ix+iw*.5,iy+ih*.1,ih*.8,[[0,'rgba(255,244,224,.95)'],[1,'rgba(255,226,214,0)']]);c.fillRect(ix,iy,iw,ih);
 c.strokeStyle='rgba(160,104,90,.28)';c.lineWidth=1;for(let i=1;i<14;i++){const q=ix+iw*(.5-.5*Math.cos(i/14*Math.PI));c.beginPath();c.moveTo(q,iy);c.lineTo(q,iy+ih);c.stroke()}
 lotus(c,ix+iw*.5,iy+ih*.6,iw*.36,.95);
 for(const[px,ph,pw]of[[.22,.2,.26],[.5,.3,.32],[.79,.16,.26]]){const q=ix+iw*px,t=iy+ih*(1-ph),e=iw*pw/2;c.fillStyle=lg(c,q-e,0,q+e,0,[[0,'#cfa094'],[.35,'#fff7f3'],[1,'#b98478']]);c.fillRect(q-e,t,e*2,ih);c.beginPath();c.ellipse(q,t,e,e*.17,0,0,7);c.fillStyle='#fffaf7';c.fill();glass(c,q,t+1,ih*(px===.5?.23:.17),px===.5?3:2,PINK)}
 c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(ix+iw*.1,iy);c.lineTo(ix+iw*.34,iy);c.lineTo(ix+iw*.04,iy+ih);c.lineTo(ix-iw*.2,iy+ih);c.fill();c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.moveTo(ix+iw*.44,iy);c.lineTo(ix+iw*.52,iy);c.lineTo(ix+iw*.22,iy+ih);c.lineTo(ix+iw*.14,iy+ih);c.fill();c.restore()}
function poster(c,X,w){const y=g.dt+g.dh*.05,h=g.dh*.88,i=w*.13;c.fillStyle=lg(c,X,0,X+w,0,[[0,'#111417'],[.5,'#2a3036'],[1,'#0f1215']]);c.fillRect(X,g.dt-2,w,g.dh+2);const a=X+i,b=w-i*2;c.fillStyle='#d4a59a';c.fillRect(a-2,y-2,b+4,h+4);c.fillStyle=lg(c,0,y,0,y+h,[[0,'#fff3f6'],[.45,'#f9cfdc'],[1,'#d96a8f']]);c.fillRect(a,y,b,h);c.save();c.beginPath();c.rect(a,y,b,h);c.clip();lotus(c,a+b/2,y+h*.72,b*.62);const s=b*.23;c.beginPath();c.arc(a+b/2,y+h*.3,s,0,7);c.fillStyle=rg(c,a+b*.44,y+h*.285,s*1.2,[[0,'#fff'],[.6,'#fbd3e0'],[1,'#e57a9b']]);c.fill();
 c.textAlign='center';c.fillStyle='#7d2747';c.font=`700 ${b*.135}px Jost,sans-serif`;c.fillText('LOTUS',a+b/2,y+h*.1);c.fillText('PDRN',a+b/2,y+h*.1+b*.16);c.fillStyle='#fff';c.font=`700 ${b*.115}px "Pretendard Variable",Pretendard,"Noto Sans CJK KR",sans-serif`;c.fillText('아라연꽃',a+b/2,y+h*.86);c.fillText('특허 원료',a+b/2,y+h*.86+b*.16);c.restore();c.textAlign='left'}
function facade(c,dusk){const{by,dt,dh,dw,L,cx,wy,wh,ww,win,col,sw,m}=g,top=H*.075,R=rnd(11);
 c.save();c.beginPath();c.rect(-W*2,-H*2,W*5,H*5);c.rect(L,dt,dw,dh);win.forEach(X=>c.rect(X,wy,ww,wh));c.clip('evenodd');
 c.fillStyle=dusk?lg(c,0,0,0,top*2,[[0,'#3b3448'],[1,'#c08d8c']]):lg(c,0,0,0,top*2,[[0,'#8fbfe0'],[1,'#e8f2f6']]);c.fillRect(-W,-H,W*3,H*2);
 c.fillStyle='#181c20';c.fillRect(-W,top,W*3,by-top);
 /* folded metal ribs: lit edge, face, shadow groove */
 const u=m?7:11;for(let X=-W*.3;X<W*1.3;){const w=u*(.8+R()*1.5),l=R();c.fillStyle=lg(c,X,0,X+w,0,[[0,`rgba(${150+l*40|0},${165+l*40|0},${178+l*40|0},${.16+l*.16})`],[.22,`rgba(90,102,112,${.1+l*.1})`],[.8,'rgba(24,28,32,0)'],[1,'rgba(0,0,0,.55)']]);c.fillRect(X,top,w,by-top);X+=w}
 c.fillStyle=lg(c,0,top,0,by,[[0,dusk?'rgba(255,190,150,.12)':'rgba(190,220,240,.2)'],[.35,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.35)']]);c.fillRect(-W,top,W*3,by-top);c.fillStyle='#3a4148';c.fillRect(-W,top-4,W*3,5);
 /* first-floor canopy */
 const cb=dt-H*.032;c.fillStyle=lg(c,0,cb,0,dt,[[0,'#2c3238'],[.3,'#0f1214'],[1,'#07090a']]);c.fillRect(-W,cb,W*3,dt-cb);c.fillStyle='#d4a59a';c.fillRect(-W,dt-3,W*3,3);
 win.forEach(X=>{c.strokeStyle='#080a0c';c.lineWidth=Math.max(5,ww*.05);c.strokeRect(X,wy,ww,wh);c.strokeStyle='rgba(190,205,215,.35)';c.lineWidth=1;c.strokeRect(X-ww*.035,wy-ww*.035,ww*1.07,wh+ww*.07)});
 show(c,L-col-sw,sw,1,dusk);show(c,L+dw+col,sw,0,dusk);poster(c,L-col,col);poster(c,L+dw,col);
 /* name in plain lettering */
 const sign=(X,Y,s,al)=>{c.textAlign=al;c.textBaseline='middle';c.font=`800 ${s}px Jost,sans-serif`;try{c.letterSpacing=s*.05+'px'}catch(e){}c.shadowColor=dusk?'rgba(255,236,214,.9)':'rgba(255,255,255,.45)';c.shadowBlur=s*.5;c.fillStyle='#fff';c.fillText('CELLTRION SKINCURE',X,Y);c.shadowBlur=0;try{c.letterSpacing='0px'}catch(e){}c.textBaseline='alphabetic';c.textAlign='left'};
 if(m)sign(cx,wy-H*.035,W*.044,'center');else{sign(win[3]+ww,wy-H*.045,H*.027,'right');sign(Math.min(L+dw+col+sw,W*.982),cb+(dt-cb)*.46,H*.0165,'right')}
 /* pavement */
 c.fillStyle=lg(c,0,by,0,H,[[0,'#6b6a6c'],[.2,'#8d8b8c'],[1,'#575659']]);c.fillRect(-W,by,W*3,H);c.fillStyle='rgba(255,214,196,.28)';c.beginPath();c.moveTo(L,by);c.lineTo(L+dw,by);c.lineTo(L+dw*1.3,H*1.02);c.lineTo(L-dw*.3,H*1.02);c.fill();c.strokeStyle='rgba(30,30,34,.3)';c.lineWidth=1.2;for(let i=-14;i<15;i++){c.beginPath();c.moveTo(cx+i*W*.075,by);c.lineTo(cx+i*W*.15,H);c.stroke()}c.fillStyle='rgba(0,0,0,.45)';c.fillRect(-W,by-2,W*3,5);
 c.restore()}
function doors(c,o){const{L,dt,dw,dh,cx}=g,hw=dw/2;c.save();c.beginPath();c.rect(L,dt,dw,dh);c.clip();for(const s of[-1,1]){const X=(s<0?L:cx)+s*o*hw*.93,f=hw*.06;c.fillStyle=lg(c,X,dt,X+hw,dt+dh,[[0,'rgba(233,240,244,.42)'],[.4,'rgba(246,213,223,.2)'],[.5,'rgba(255,255,255,.36)'],[.53,'rgba(255,255,255,.1)'],[1,'rgba(212,165,154,.42)']]);c.fillRect(X,dt,hw,dh);c.strokeStyle=lg(c,X,0,X+hw,0,[[0,'#9a6b5f'],[.3,'#f4d3c8'],[.7,'#c08d81'],[1,'#8c5d52']]);c.lineWidth=f;c.strokeRect(X+f/2,dt+f/2,hw-f,dh-f);const hx=s<0?X+hw-f*2.6:X+f*1.6;c.fillStyle=lg(c,hx,0,hx+f,0,[[0,'#a5766a'],[.4,'#fff0ea'],[1,'#94655a']]);rr(c,hx,dt+dh*.36,f,dh*.3,f/2);c.fill()}c.restore();
 c.strokeStyle=lg(c,L,0,L+dw,0,[[0,'#8d5f54'],[.2,'#f6d8cd'],[.5,'#c8968a'],[.8,'#fae2d8'],[1,'#8d5f54']]);c.lineWidth=dw*.022;c.strokeRect(L,dt,dw,dh+dw*.03)}
const cloud=mk(320,136);{const c=cloud.getContext('2d'),R=rnd(5);for(let i=0;i<26;i++){const X=50+R()*220,r=20+R()*30,Y=86-Math.sin((X-50)/220*3.14)*34+R()*18;c.fillStyle=rg(c,X,Y,r,[[0,'rgba(255,255,255,.5)'],[1,'rgba(255,255,255,0)']]);c.fillRect(X-r,Y-r,r*2,r*2)}}
/* ---------- interior: bronze R&D wall + grey heritage wall, one long strip ---------- */
const FY=.74;
function makeTile(){const S=Math.max(W*.62,H*.86),h=H*FY;TW=Math.round(S*3);tile=mk(TW*d,h*d);const c=tile.getContext('2d'),R=rnd(23);c.scale(d,d);
 for(const k of[0,2]){const X=k*S;c.fillStyle=lg(c,0,0,0,h,[[0,'#5d3722'],[.45,'#8c583a'],[1,'#6d4129']]);c.fillRect(X,0,S+1,h);for(let q=X;q<X+S;q+=S/46){c.fillStyle=`rgba(${R()>.5?'255,208,168':'36,16,6'},${.03+R()*.08})`;c.fillRect(q,0,S/46,h);c.fillStyle='rgba(30,12,4,.35)';c.fillRect(q,0,1,h)}
  const n=W<821?3:4,pad=S*.06,bw=(S-pad*2)/n,y0=h*.15,rows=3,bh=(h*.75)/rows;for(let r=0;r<rows;r++)for(let i=0;i<n;i++){const a=X+pad+i*bw+bw*.05,b=y0+r*bh+bh*.05,w=bw*.9,e=bh*.88;if(k===2&&i===n-1&&r<2)continue;
   c.fillStyle='#3d2113';c.fillRect(a-3,b-3,w+6,e+6);c.fillStyle=lg(c,0,b,0,b+e,[[0,'#ffe3bd'],[.3,'#dba577'],[1,'#7c4a2e']]);c.fillRect(a,b,w,e);c.fillStyle=rg(c,a+w/2,b,w*.7,[[0,'rgba(255,246,226,.9)'],[1,'rgba(255,230,190,0)']]);c.fillRect(a,b,w,e);
   const cnt=3;for(let j=0;j<cnt;j++){const s=e*(.52+R()*.2);glass(c,a+w*(j+.5)/cnt,b+e-3,s,(i+j+r)%4,[PINK,AMB,PINK,GRN][(i*2+j+r)%4])}c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.moveTo(a,b);c.lineTo(a+w*.4,b);c.lineTo(a,b+e*.8);c.fill();c.fillStyle='#d4a59a';c.fillRect(a-3,b+e,w+6,3)}
  if(k===2){const a=X+pad+(n-1)*bw+bw*.05;c.fillStyle='rgba(255,240,230,.1)';rr(c,a,y0+bh*.05,bw*.9,bh*1.88,14);c.fill();c.strokeStyle='rgba(255,226,206,.6)';c.lineWidth=1.4;c.stroke();helix(c,a+bw*.45,y0+bh*.2,bw*.36,bh*1.58,'rgba(255,232,214,.85)')}}
 {const X=S;c.fillStyle=lg(c,X,0,X+S,h,[[0,'#a3a5a8'],[.5,'#8a8d91'],[1,'#6f7277']]);c.fillRect(X,0,S,h);for(let i=0;i<900;i++){c.fillStyle=R()>.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';c.fillRect(X+R()*S,R()*h,2+R()*5,1.5)}for(let i=0;i<4;i++){c.fillStyle=rg(c,X+S*(i+.5)/4,0,h*.75,[[0,'rgba(255,242,224,.5)'],[1,'rgba(255,240,220,0)']]);c.fillRect(X,0,S,h)}
  c.textAlign='center';c.fillStyle='#fff';c.shadowColor='rgba(20,22,26,.55)';c.shadowOffsetY=3;c.shadowBlur=7;const s=S*.082;try{c.letterSpacing=s*.09+'px'}catch(e){}c.font=`500 ${s}px Jost,sans-serif`;c.fillText('HERITAGE OF',X+S/2,h*.3);c.font=`600 ${s*1.45}px Jost,sans-serif`;c.fillText('HANSKIN',X+S/2,h*.3+s*1.55);try{c.letterSpacing='0px'}catch(e){}c.shadowColor='transparent';c.shadowOffsetY=0;c.shadowBlur=0;c.textAlign='left';
  [.17,.5,.83].forEach((q,i)=>{const w=S*.25,a=X+S*q-w/2,b=h*.52,e=h*.4;c.fillStyle=lg(c,a,b,a+w,b+e,[[0,'rgba(255,255,255,.34)'],[.5,'rgba(255,255,255,.1)'],[1,'rgba(255,255,255,.2)']]);rr(c,a,b,w,e,12);c.fill();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.4;c.stroke();const col='rgba(255,236,240,.95)';if(i===0)hexes(c,a+w*.24,b+e*.24,w*.16,col);else if(i===1)lineLotus(c,a+w/2,b+e*.8,w*.4,col);else helix(c,a+w/2,b+e*.1,w*.34,e*.8,col)})}
 for(const q of[0,S,S*2]){c.fillStyle=lg(c,q-S*.03,0,q+S*.03,0,[[0,'rgba(0,0,0,0)'],[.5,'rgba(0,0,0,.4)'],[1,'rgba(0,0,0,0)']]);c.fillRect(q-S*.03,0,S*.06,h);c.fillStyle='#d4a59a';c.fillRect(q-2,0,4,h)}
 c.fillStyle='#2b1a12';c.fillRect(0,h-H*.018,TW,H*.018);c.fillStyle='#ffd9a8';c.fillRect(0,h-H*.02,TW,2)}
const vig=()=>{const G=x.createLinearGradient(0,0,0,H);G.addColorStop(0,'rgba(24,12,8,.5)');G.addColorStop(.25,'rgba(24,12,8,0)');G.addColorStop(.75,'rgba(24,12,8,0)');G.addColorStop(1,'rgba(24,12,8,.35)');return G};
function lab(p){const fy=H*FY,S=TW/3,off=((pan(p)*S*.46+S*.5-W*.3+mx*16)%TW+TW)%TW;for(let X=-off;X<W;X+=TW)x.drawImage(tile,X,0,TW+1,fy);
 x.fillStyle='#4a2f22';x.fillRect(0,fy,W,H-fy);x.save();x.beginPath();x.rect(0,fy,W,H-fy);x.clip();x.globalAlpha=.42;x.translate(0,fy*2);x.scale(1,-1);for(let X=-off;X<W;X+=TW)x.drawImage(tile,X,0,TW+1,fy);x.restore();
 x.fillStyle=lg(x,0,fy,0,H,[[0,'rgba(60,34,22,.25)'],[1,'rgba(40,22,15,.86)']]);x.fillRect(0,fy,W,H-fy);x.strokeStyle='rgba(255,220,190,.13)';x.lineWidth=1.2;for(let i=-12;i<13;i++){const q=(off*.35)%(W*.09);x.beginPath();x.moveTo(W/2+i*W*.09-q,fy);x.lineTo(W/2+(i*W*.09-q)*2.6,H);x.stroke()}
 x.fillStyle=vig();x.fillRect(0,0,W,H)}
const cell=mk(96,96);{const c=cell.getContext('2d'),G=c.createRadialGradient(36,32,3,48,48,46);G.addColorStop(0,'rgba(255,255,255,.95)');G.addColorStop(.4,'rgba(246,200,216,.35)');G.addColorStop(.88,'rgba(240,160,186,.5)');G.addColorStop(1,'rgba(229,122,155,0)');c.fillStyle=G;c.beginPath();c.arc(48,48,46,0,7);c.fill()}
const pr=rnd(7),pts=Array.from({length:24},()=>({x:pr(),y:pr(),r:3+pr()*12,z:.3+pr()*.9,s:.3+pr()*.7,k:pr()*6.3}));
function cells(now,p){const t=reduce?0:now/1000;for(const q of pts){const X=((q.x-p*.16*q.z+Math.sin(t*.22*q.s+q.k)*.012)%1.1+1.1)%1.1-.05,Y=((q.y-t*.011*q.s)%1.1+1.1)%1.1-.05,r=q.r*q.z*(W<821?.7:1.15);x.globalAlpha=.25+.4*q.s;x.drawImage(cell,X*W-r+mx*10*q.z,Y*H-r+my*8*q.z,r*2,r*2)}x.globalAlpha=1}
/* ---------- mist: a pure function of scroll, so it breathes back when scrolling up ---------- */
/* cloud textures: layered value noise inside a soft disc, so the mist has folds and wisps instead of flat blobs */
const puff=[[255,255,255],[255,255,255],[255,226,236],[246,205,220]].map((col,q)=>{const n=176,c=mk(n,n),k=c.getContext('2d'),im=k.createImageData(n,n),R=rnd(91+q*37),G=64,v=Float32Array.from({length:G*G},R),at=(X,Y)=>{const i=Math.floor(X),j=Math.floor(Y),a=X-i,b=Y-j,u=a*a*(3-2*a),w=b*b*(3-2*b),f=(p,o)=>v[((j+o)%G+G)%G*G+((i+p)%G+G)%G];return(f(0,0)*(1-u)+f(1,0)*u)*(1-w)+(f(0,1)*(1-u)+f(1,1)*u)*w},fb=(X,Y)=>{let s=0,a=.5;for(let o=0;o<5;o++){s+=a*at(X,Y);X*=2.03;Y*=2.03;a*=.5}return s};
 for(let Y=0;Y<n;Y++)for(let X=0;X<n;X++){const u=X/n*2-1,w=Y/n*2-1,wx=fb(u*2.2+9,w*2.2+4),wy=fb(u*2.2+2,w*2.2+17),f=fb(u*2.4+wx*2.6+5,w*2.4+wy*2.6+5),e=C(1-Math.hypot(u,w)*(1.02+.35*(wx-.5)),0,1),i=(Y*n+X)*4;im.data[i]=col[0];im.data[i+1]=col[1];im.data[i+2]=col[2];im.data[i+3]=255*C((f-.3)*2.5,0,1)*e*e*(3-2*e)}k.putImageData(im,0,0);return c});
/* kind 0 jets from the door gap, 1 rolls along the floor, 2 rises in plumes */
const fr=rnd(31),FG=Array.from({length:84},(_,i)=>({s:i%2?1:-1,t:i%7<2?0:i%7<5?1:2,u:fr(),v:fr(),r:.7+fr()*.8,k:fr(),q:.75+fr()*.6,c:Math.floor(fr()*4)}));
let fogOn=false;
function fog(t,now,z,ox){const on=t>0&&t<1;if(!on){if(fogOn){fx.clearRect(0,0,fg.width,fg.height);fg.style.visibility='hidden';fogOn=false}return}if(!fogOn){fg.style.visibility='visible';fogOn=true}
 const w=fg.width,h=fg.height,q=w/W,grow=E(C(t/.34,0,1)),out=1-E(C((t-.42)/.5,0,1)),dr=C((t-.4)/.6,0,1),k=1+(z-1)*.3,cx=(g.cx+ox)*q,by=Math.min(h*1.03,(g.by+(z-1)*H*.05)*q),dw=g.dw*q*k,dh=g.dh*q*k,tm=reduce?3:now/1000;fx.clearRect(0,0,w,h);
 for(const p of FG){const L=(tm*(p.t===0?.3:.17)*p.q+p.k)%1,b=C((grow-p.u*.35)/.5,0,1);if(!b)continue;let X,Y,r,a;const sw=Math.sin(tm*.7+p.k*12);
  if(p.t===0){X=cx+p.s*dw*(.02+.34*L*p.u*b+.5*dr*p.u);Y=by-dh*(.06+1.02*L*(.45+.55*p.v))*b;r=dh*(.09+.34*L)*p.r;a=.5}
  else if(p.t===1){X=cx+p.s*dw*(.06+(.35+1.75*p.u)*Math.pow(L,.7)*b+1.1*dr*p.u);Y=by-dh*(.03+.2*L*p.v+.35*dr*p.v)+sw*dh*.02;r=dh*(.13+.36*L)*p.r;a=.72}
  else{X=cx+p.s*dw*(.1+.95*p.u*b+.9*dr*p.u)+sw*dw*.07;Y=by-dh*(.08+(.35+.75*p.v)*L*b+.4*dr*p.v);r=dh*(.15+.46*L)*p.r;a=.42}
  fx.globalAlpha=C(a*b*(g.m?.5:1.12)*Math.pow(Math.sin(L*Math.PI),.75)*out,0,1);if(fx.globalAlpha<.012)continue;fx.save();fx.translate(X,Y);fx.rotate(p.k*6.3+p.s*(L*1.5+tm*.05));fx.drawImage(puff[p.c],-r*1.25,-r*1.25,r*2.5,r*2.5);fx.restore()}fx.globalAlpha=1}
/* ---------- compose ---------- */
function size(){W=innerWidth;H=cv.clientHeight||innerHeight;d=Math.min(devicePixelRatio||1,W<821?1.5:1.25);cv.width=W*d;cv.height=H*d;fg.width=W/3.2;fg.height=H/3.2;geo();fc=fb=fcN=null;makeTile();dirty=true;prep()}
/* the facade is drawn once and then only scaled; a 2x copy keeps it crisp while the camera moves in */
const cache=(k,u)=>{const c=mk(W*d*u,H*d*u),q=c.getContext('2d');q.scale(d*u,d*u);facade(q,k);return c};let warm=0;const prep=()=>{clearTimeout(warm);warm=setTimeout(()=>{fb=fb||cache(0,2);x.drawImage(fb,0,0,1,1);dirty=true},500)};
function paint(now){x.setTransform(d,0,0,d,0,0);x.globalAlpha=1;let z=1,ox=0;
 if(P<1){const t=P,o=E(C(t/.42,0,1)),k=E(C((t-.16)/.6,0,1)),zE=Math.max(W/g.dw*1.12,H/g.dh*1.25);z=Math.pow(zE,k);ox=(W/2-g.cx)*E(C(t/.5,0,1));const ey=g.dt+g.dh*.56;
  if(k<1){const s=.56+.44*k;x.save();if(z<zE*.98){x.beginPath();const l=g.cx+ox-g.dw/2*z-2,T=ey+(g.dt-ey)*z-2;x.rect(l,T,g.dw*z+4,g.dh*z+4);x.clip()}x.translate(g.cx+ox,ey);x.scale(s,s);x.translate(-W/2,-H*.62-(ey-H*.62)*k/s);x.fillStyle='#3d2418';x.fillRect(-W,-H,W*3,H*3);lab(1);x.restore();
   x.save();x.translate(g.cx+ox,ey);x.scale(z,z);x.translate(-g.cx,-ey);skyGlass(x,now,0);x.drawImage(t===0?(fc=fc||cache(0,1)):(fb=fb||cache(0,2)),0,0,W,H);if(t<.75)x.fillStyle=rg(x,g.cx,g.dt+g.dh*.5,g.dw,[[0,`rgba(255,238,214,${.42*(1-k)})`],[1,'rgba(255,230,210,0)']]),x.fillRect(g.L,g.dt,g.dw,g.dh);doors(x,o);x.restore()}
  else lab(1);if(k>.7){x.globalAlpha=1;cells(now,1)}}
 else if(P>END){skyGlass(x,now,1);x.save();x.beginPath();x.rect(g.L-1,g.dt-1,g.dw+2,g.dh+2);x.clip();lab(1);x.fillStyle='rgba(255,226,190,.3)';x.fillRect(0,0,W,H);x.restore();fcN=fcN||cache(1,1);x.drawImage(fcN,0,0,W,H);doors(x,0)}
 else{lab(P);cells(now,P)}
 fog(P<1?P:0,now,z,ox)}
window.S3={draw(a,b,t,X,Y){const n=a+(b>a?t:0);if(n!==P||X!==mx||Y!==my)dirty=true;P=n;mx=X;my=Y},end(n){END=n},pan(f){pan=f;dirty=true}};
size();let sw=W,sh=H;addEventListener('resize',()=>{if(innerWidth===sw&&Math.abs(innerHeight-sh)<120&&innerWidth<821)return;size();sw=W;sh=H});
document.fonts&&document.fonts.load('800 20px Jost').then(()=>{fc=fb=fcN=null;makeTile();dirty=true;prep()});
let last=0;(function f(now){requestAnimationFrame(f);if(document.hidden||window.S3off||(!dirty&&(reduce||now-last<48)))return;last=now;dirty=false;paint(now)})(0);
dispatchEvent(new Event('s3'))})();
