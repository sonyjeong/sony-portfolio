/* living sky: pastel galaxy above, neon sunset sea below, stardust and cursor glitter */
(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.getElementById('bg'),gl=c.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
const R=(a,b)=>a+Math.random()*(b-a),S=window.SKY={n:.04,to:.04,p:.74,pt:.74,mx:.5,my:.5,x:.5,y:.5};let W,H,U={};if(!gl)document.documentElement.classList.add('nogl');
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o},p=gl.createProgram();
 gl.attachShader(p,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(p,sh(35632,`precision highp float;uniform vec2 r,m;uniform float t,n,s,w;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float v(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float F(vec2 p){float a=.5,o=0.;for(int i=0;i<5;i++){o+=a*v(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return o;}
 vec3 sky(vec2 u,float hz){float e=(u.y-hz)/(1.-hz),as=r.x/r.y;vec2 p=vec2(u.x*as,u.y*1.1+s*.9)+(m-.5)*.05;
  vec2 w=vec2(F(p*1.6+t*.018),F(p*1.6+4.7-t*.014));float f=F(p*2.1+w*1.5),g=F(p*3.3-w*1.2+t*.02);
  vec3 lav=vec3(.902,.843,.949),bl=vec3(.98,.824,.882),pe=vec3(1.,.84,.76),vi=vec3(.73,.56,.9);
  vec3 day=mix(lav,bl,smoothstep(.3,.62,f));day=mix(day,pe,smoothstep(.52,.78,g)*.75);day=mix(day,vi,smoothstep(.5,.2,f)*.72);
  vec3 ni=mix(vec3(.19,.1,.3),vec3(.47,.22,.7),smoothstep(.35,.75,f));ni=mix(ni,vec3(.86,.38,.66),smoothstep(.58,.85,g)*.55);
  vec3 top=mix(day,ni,smoothstep(.1,.95,n));top+=vec3(.05,-.02,.09)*n*(1.-n)*4.*.8;
  float d=(u.x-.5)*.62*min(as,1.4)+(u.y-.66)*.95;float b=exp(-d*d*(26.+14.*w.x))*smoothstep(.22,.72,F(p*4.+w*2.));
  top+=b*mix(vec3(.2,.16,.2),vec3(.62,.42,.66),n);
  vec3 su=mix(vec3(1.,.56,.56),vec3(1.,.459,.561),n);vec3 mid=mix(vec3(.84,.58,.9),vec3(.616,.306,.867),max(n,.25));
  vec3 o=mix(su,mid,smoothstep(0.,.34,e));o=mix(o,top,smoothstep(.16,.66,e+.12*(f-.5)));
  float cl=smoothstep(.5,.8,F(vec2(p.x*1.5+t*.01,e*9.)))*smoothstep(.42,.04,e)*smoothstep(-.01,.05,e);o=mix(o,vec3(1.,.74,.7),cl*.6);
  float q=length(vec2((u.x-.5)*as,(u.y-hz-.035)));float dy=1.-smoothstep(.3,.6,n);o+=vec3(1.,.62,.42)*exp(-q*5.5)*.5;o=mix(o,vec3(1.,.93,.82),smoothstep(.098,.09,q)*.92*dy);return o;}
 void main(){vec2 u=gl_FragCoord.xy/r;float hz=mix(.2,.24,n);vec3 o;
  if(u.y>hz){o=sky(u,hz);float k=floor(u.x*r.x/r.y*52.),e=u.y-hz,x=u.x-.5,bh=(.014+.15*pow(h(vec2(k,3.)),3.)*h(vec2(k,8.))+.03*h(vec2(floor(k/3.),5.)))*smoothstep(.08,.36,abs(x))*1.25;
   if(e<bh){o=mix(mix(vec3(.5,.25,.6),vec3(.24,.11,.34),n),o,.18+e*1.6);vec2 wn=vec2(fract(u.x*r.x/r.y*260.),fract(e*230.));if(h(vec2(floor(u.x*r.x/r.y*260.),floor(e*230.)))>.88&&wn.x>.3&&wn.y>.35)o+=vec3(1.,.55,.72)*.3;}}
  else{float d=(hz-u.y)/hz;vec2 q=vec2(u.x+(v(vec2(u.x*26.,d*60./(d+.25)-t*.7))-.5)*.05*(.25+d),hz+(hz-u.y)*1.5);o=sky(q,hz)*mix(vec3(.84,.68,.9),vec3(.6,.42,.72),d);
   float l=smoothstep(.66,.95,v(vec2(u.x*r.x/r.y*16.,d*46./(d+.3)-t*.55)));o+=l*vec3(1.,.62,.72)*exp(-abs(u.x-.5)*6.)*.75;o=mix(o,vec3(.169,.098,.24),d*.42);}
  vec3 mk=mix(vec3(.985,.9,.94),vec3(.985,.965,.99),u.y)+vec3(.02,.0,.03)*(F(u*3.+t*.03)-.5)*3.;o=mix(o,mk,w*(.82+.18*u.y));o+=(h(gl_FragCoord.xy+t)-.5)*.018;gl_FragColor=vec4(o,1.);}`));
 gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');const A=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(A);gl.vertexAttribPointer(A,2,5126,false,0,0);['r','m','t','n','s','w'].forEach(k=>U[k]=gl.getUniformLocation(p,k))}
const s2=document.getElementById('dust'),f2=document.getElementById('glit2'),a=s2.getContext('2d'),b=f2.getContext('2d'),HUE=['#FF9CC4','#FFD27A','#9DEBD0','#C79BFF','#9AD5FF','#FFFFFF'];
/* pre-rendered sprites: soft opal bokeh and 4-point glint */
const spr=HUE.map(h=>{const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.16,h);g.addColorStop(.42,h+'66');g.addColorStop(1,h+'00');x.fillStyle=g;x.fillRect(0,0,64,64);return k});
const gln=HUE.map(h=>{const k=document.createElement('canvas');k.width=k.height=96;const x=k.getContext('2d');x.translate(48,48);for(let i=0;i<4;i++){x.rotate(Math.PI/2);const g=x.createLinearGradient(0,0,46,0);g.addColorStop(0,'#fff');g.addColorStop(.3,h);g.addColorStop(1,h+'00');x.fillStyle=g;x.beginPath();x.moveTo(0,-3.2);x.quadraticCurveTo(6,-.8,46,0);x.quadraticCurveTo(6,.8,0,3.2);x.fill()}x.drawImage(spr[HUE.indexOf(h)],-15,-15,30,30);return k});
window.GLINT={HUE,spr,gln};
/* soft palm silhouettes at both edges */
const palm=document.getElementById('palm');function palms(){const d=Math.min(1.5,devicePixelRatio||1),w=W+60,x=palm.getContext('2d');palm.width=w*d;palm.height=H*d;x.scale(d,d);let q=11;const R2=(a,b)=>{q=(q*16807)%2147483647;return a+q/2147483647*(b-a)};
 const one=(px,h,s,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=x.strokeStyle='#35164F';const by=H*.8,ty=by-h,lean=R2(-.06,.06)*h;x.beginPath();x.moveTo(px-5*s,by+H*.03);x.quadraticCurveTo(px-3*s,by-h*.5,px+lean-2.4*s,ty);x.lineTo(px+lean+2.4*s,ty);x.quadraticCurveTo(px+4*s,by-h*.5,px+6*s,by+H*.03);x.fill();
  for(let i=0;i<17;i++){const a=-3.5+i/16*3.9+R2(-.1,.1),l=R2(58,88)*s,ex=Math.cos(a)*l,ey=Math.sin(a)*l*.72+l*.34;const cx=Math.cos(a)*l*.55,cy=Math.sin(a)*l*.72-l*.1;for(let k=.08;k<1;k+=.055){const bx=2*(1-k)*k*cx+k*k*ex,byy=2*(1-k)*k*cy+k*k*ey,ln=(1-k*.55)*17*s*Math.sin(Math.min(1,k*3.2)*1.57);x.lineWidth=1.9*s;x.beginPath();x.moveTo(px+lean+bx,ty+byy);x.lineTo(px+lean+bx+Math.cos(a)*ln*.5-ln*.2,ty+byy+ln);x.moveTo(px+lean+bx,ty+byy);x.lineTo(px+lean+bx+Math.cos(a)*ln*.5+ln*.25,ty+byy+ln*.8);x.stroke()}x.lineWidth=2.2*s;x.beginPath();x.moveTo(px+lean,ty);x.quadraticCurveTo(px+lean+cx,ty+cy,px+lean+ex,ty+ey);x.stroke()}x.restore()};
 const m=W<800,u=H/900;one(w*.04,H*.5,1.5*u,m?.6:1.2);one(w-w*.05,H*.56,1.6*u,1.2);if(!m){one(w*.135,H*.34,1*u,.5);one(w*.2,H*.22,.66*u,.4);one(w-w*.15,H*.3,.92*u,.5);one(w-w*.215,H*.2,.6*u,.4)}}
let st=[],gs=[],mt=null,nx=2500;
function seed(){const n=W<800?150:330;st=Array.from({length:n},(_,i)=>{const d=i%5<2;const x=Math.random();return{x,y:d?.9-x*.72+R(-.11,.11)*(1+Math.random()):Math.random()*.86,r:d?R(1.2,3.6):Math.random()**3*13+2.6,p:R(0,6.3),w:R(.5,2.4),c:Math.random()*6|0,g:!d&&Math.random()<.22,z:R(.2,1),d}})}
function size(){W=innerWidth;H=innerHeight;const k=W<800?.55:.6;c.width=W*k;c.height=H*k;gl&&gl.viewport(0,0,c.width,c.height);const d=Math.min(1.5,devicePixelRatio||1);for(const[e,x]of[[s2,a],[f2,b]]){e.width=W*d;e.height=H*d;x.setTransform(d,0,0,d,0,0)}}
size();seed();palms();let lw=W;addEventListener('resize',()=>{if(innerWidth!==lw||Math.abs(innerHeight-H)>140){lw=innerWidth;size();palms()}});
let lx=0,ly=0;addEventListener('pointermove',e=>{S.mx=e.clientX/W;S.my=1-e.clientY/H;if(RM)return;const d=Math.hypot(e.clientX-lx,e.clientY-ly);if(d<7)return;lx=e.clientX;ly=e.clientY;const k=Math.min(4,1+d/16|0);for(let i=0;i<k;i++)gs.push({x:lx+R(-16,16),y:ly+R(-16,16),vx:R(-.9,.9),vy:R(-1,.7),r:Math.random()<.3?R(22,46):R(7,18),c:Math.random()*5|0,g:Math.random()<.4,l:1,q:R(.012,.026),a:R(0,1.5),z:R(.5,1.6)});if(gs.length>130)gs.splice(0,gs.length-130)},{passive:true});
let lt=0;function loop(t){requestAnimationFrame(loop);if(document.hidden||t-lt<30)return;const dt=Math.min(60,t-lt);lt=t;S.n+=(S.to-S.n)*.05;S.p+=(S.pt-S.p)*.035;palm.style.opacity=(1-S.p*1.1)*(.55+.45*S.n);palm.style.transform=`translate(${(S.x-.5)*-22}px,0)`;S.x+=(S.mx-S.x)*.05;S.y+=(S.my-S.y)*.05;const sc=scrollY/H;
 if(gl){gl.uniform2f(U.r,c.width,c.height);gl.uniform2f(U.m,S.x,S.y);gl.uniform1f(U.t,RM?8:t/1000);gl.uniform1f(U.n,S.n);gl.uniform1f(U.w,S.p);gl.uniform1f(U.s,sc*.12);gl.drawArrays(4,0,3)}
 a.clearRect(0,0,W,H);for(const p of st){let y=(p.y*H-sc*26*p.z)%(H*.95);if(y<-20)y+=H*.95;const x=((p.x*W+(p.d?t*.0035*p.z:0)+(S.x-.5)*-34*p.z)%(W+40)+W+40)%(W+40)-20,f=.5+.5*Math.sin(t*.001*p.w+p.p);a.globalAlpha=(1-S.p*.8)*(.25+.75*f)*(y>H*.72?Math.max(0,1-(y-H*.72)/(H*.1)):1);const r=p.r*(p.g?2.5+f*1.4:1.5);a.drawImage((p.g?gln:spr)[p.c],x-r,y-r,r*2,r*2)}
 if(!RM){nx-=dt;if(nx<0&&!mt){mt={x:R(.35,1.05)*W,y:R(-.02,.28)*H,l:0};nx=R(4500,9000)}if(mt){mt.l+=dt/1100;const k=mt.l,x=mt.x-k*W*.42,y=mt.y+k*W*.19,g=a.createLinearGradient(x,y,x+230,y-104);g.addColorStop(0,'#fff');g.addColorStop(.2,'#FFC2DF');g.addColorStop(.5,'#C7B0FF99');g.addColorStop(1,'#A8E8FF00');a.globalAlpha=Math.sin(Math.min(1,k)*3.14);a.strokeStyle=g;a.lineWidth=2.6;a.lineCap='round';a.beginPath();a.moveTo(x,y);a.lineTo(x+230,y-104);a.stroke();a.drawImage(gln[5],x-20,y-20,40,40);if(k>=1)mt=null}}
 b.clearRect(0,0,W,H);gs=gs.filter(p=>{p.l-=p.q*dt/30;if(p.l<=0)return 0;p.x+=p.vx*p.z;p.y+=p.vy*p.z;p.vy+=.018;p.a+=.02;const k=Math.sin(p.l*3.14),r=p.r*p.z*(.5+k*.6);b.globalAlpha=k*(p.g?1:.55);if(p.g){b.save();b.translate(p.x,p.y);b.rotate(p.a*.3);b.drawImage(gln[p.c],-r*1.5,-r*1.5,r*3,r*3);b.restore()}else b.drawImage(spr[p.c],p.x-r,p.y-r,r*2,r*2);return 1});}
requestAnimationFrame(loop);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){S.to=+e.target.dataset.sky;S.pt=+(e.target.dataset.pure||0)}}),{rootMargin:'-50% 0px -49%'});document.querySelectorAll('[data-sky]').forEach(e=>io.observe(e));
})();
