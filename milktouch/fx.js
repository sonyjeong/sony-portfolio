/* light runtime: pre-rendered 3D frames on small 2D canvases, one rAF loop, no WebGL */
(()=>{
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=innerWidth<800,R=(a,b)=>a+Math.random()*(b-a),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},pad=n=>String(n).padStart(2,'0');
const hero=$('#top'),bar=$('#bar');let mx=0,my=0;
const watch=(el,f)=>new IntersectionObserver(([e])=>f(e.isIntersecting),{rootMargin:'60px'}).observe(el);
/* frames: middle first, then outward, decoded off the main thread */
class Spin{constructor(pre,n,scale){this.n=n;this.pre=pre;this.f=[];this.s=scale;this.c=(n-1)/2}
 async load(){const o=[...Array(this.n).keys()].sort((a,b)=>Math.abs(a-this.c)-Math.abs(b-this.c)),j=[];const one=async()=>{while(o.length){const i=o.shift();try{const b=await(await fetch(`img/f/${this.pre}${pad(i)}.webp`)).blob();this.f[i]=await createImageBitmap(b,this.s<1?{resizeWidth:Math.round(this.w*this.s),resizeQuality:'high'}:{}).catch(()=>createImageBitmap(b))}catch{}}};for(let k=0;k<3;k++)j.push(one());return Promise.all(j)}
 at(v){const i=Math.round(this.c+cl(v,-1,1)*this.c);for(let d=0;d<this.n;d++){if(this.f[i-d])return[this.f[i-d],i-d];if(this.f[i+d])return[this.f[i+d],i+d]}return null}}
const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:1500}):setTimeout(f,300);

/* ---- milk carton ---- */
const cc=$('#car'),cr=$('#carR'),cx=cc.getContext('2d'),rx=cr.getContext('2d'),car=new Spin('c',21,MOB?.75:1);car.w=520;let cy=-.1,cl0=-1,heroOn=true;watch(hero,v=>heroOn=v);
const drawCar=()=>{const q=car.at(cy);if(!q||q[1]===cl0)return;cl0=q[1];if(cc.width!==q[0].width){cc.width=cr.width=q[0].width;cc.height=cr.height=q[0].height}for(const[c,x]of[[cc,cx],[cr,rx]]){x.clearRect(0,0,c.width,c.height);x.drawImage(q[0],0,0,c.width,c.height)}$('.cart').classList.add('on')};
car.load();

/* ---- drop, ripple and galaxy bleed ---- */
const veil=$('#veil'),vx=veil.getContext('2d'),skyI=$('#sky img'),mask=new Image,ring=new Image;mask.src='img/bleed.webp';ring.src='img/ring.webp';let st='idle',t0=0;
const set=s=>{st=hero.dataset.state=s;bar.classList.toggle('night',s==='sky');if(s!=='pour')veil.width=veil.height=1};
const finish=()=>{if(st!=='sky')set('sky')};
const pour=()=>{if(st!=='idle')return;if(RM||!mask.complete)return finish();const k=MOB?.7:.66;veil.width=hero.clientWidth*k;veil.height=hero.clientHeight*k;set('pour');t0=performance.now()};
const bleed=q=>{const W=veil.width,H=veil.height,x=W*.5,y=H*.79,g=sm(0,1,q),D=Math.hypot(W,H)*3.1*(g*g*.92+.02+.06*g);vx.globalCompositeOperation='source-over';vx.clearRect(0,0,W,H);vx.save();vx.translate(x,y);vx.rotate(q*.35);vx.drawImage(mask,-D/2,-D/2,D,D);vx.restore();vx.globalCompositeOperation='source-in';const a=skyI.naturalWidth,b=skyI.naturalHeight,s=Math.max(W/a,H/b);vx.drawImage(skyI,(W-a*s)/2,(H-b*s)/2,a*s,b*s);vx.globalCompositeOperation='source-over';vx.globalAlpha=cl(1.5-q*1.5);vx.save();vx.translate(x,y);vx.rotate(q*.35);vx.drawImage(ring,-D/2,-D/2,D,D);vx.restore();vx.globalAlpha=1};
const openIt=()=>{pour();window.BGM&&BGM.play()};
$('#open').onclick=$('#carton').onclick=openIt;$('#again').onclick=()=>{set('idle')};$('#skip').addEventListener('click',finish);
addEventListener('scroll',()=>{if(st==='idle'&&scrollY>innerHeight*.12)finish()},{passive:true});

/* ---- avatar ---- */
const hosts=[...document.querySelectorAll('.avhost')],av=new Spin('a',19,MOB?.66:1),bk=new Spin('b',19,1);av.w=640;let BX=null;const avs=hosts.map(h=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');h.append(c);const o={h,c,x:c.getContext('2d'),on:false,bust:h.dataset.crop==='bust'};watch(h,v=>o.on=v);return o});let yaw=0,bt=2.2,nod=0;
const startAv=()=>{fetch('img/f/blink.json').then(r=>r.json()).then(b=>{BX=b;bk.w=b[2];bk.load()});av.load()};if(document.readyState==='complete')idle(startAv);else addEventListener('load',()=>idle(startAv));
function drawAv(o,t){const q=av.at(yaw);if(!q)return;const im=q[0],W=im.width,H=im.height,k=W/640,sy=o.bust?H*.035:0,sh=o.bust?H*.5:H,sx=o.bust?W*.05:0,sw=o.bust?W*.84:W;if(o.c.width!==Math.round(sw)||o.c.height!==Math.round(sh)){o.c.width=Math.round(sw);o.c.height=Math.round(sh);o.h.classList.add('live')}
 const x=o.x,b=RM?0:Math.sin(t*1.7),up=b*1.9*k,hd=up+nod*2.6*k;x.clearRect(0,0,o.c.width,o.c.height);x.save();x.translate(-sx,-sy);
 const neck=H*.4,end=H*.66;x.drawImage(im,0,0,W,neck,0,-hd,W,neck+.6);const n=16,dh=(end-neck)/n;for(let i=0;i<n;i++){const u=i/n,s=1+b*.0065*Math.sin(u*Math.PI),y=neck+i*dh,l=(hd*(1-sm(0,.25,u))+up*sm(0,.25,u))*(1-sm(.35,1,u)),l2=i===n-1?0:(hd*(1-sm(0,.25,(i+1)/n))+up*sm(0,.25,(i+1)/n))*(1-sm(.35,1,(i+1)/n));x.drawImage(im,0,y,W,dh,W*.47*(1-s),y-l,W*s,dh+l-l2+.6)}x.drawImage(im,0,end,W,H-end,0,end,W,H-end);
 if(BX&&bt<0&&bk.f[q[1]])x.drawImage(bk.f[q[1]],BX[0]*k,BX[1]*k-hd,BX[2]*k,BX[3]*k);x.restore()}

/* ---- stardust (behind) and cursor glitter (front, only while it has sparks) ---- */
const HUE=['#FF9CC4','#FFD27A','#9DEBD0','#C79BFF','#9AD5FF','#FFFFFF'],dot=(h,g)=>{const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');x.translate(32,32);if(g)for(let i=0;i<4;i++){x.rotate(Math.PI/2);const q=x.createLinearGradient(0,0,30,0);q.addColorStop(0,'#fff');q.addColorStop(.35,h);q.addColorStop(1,h+'00');x.fillStyle=q;x.beginPath();x.moveTo(0,-2.4);x.quadraticCurveTo(4,-.5,30,0);x.quadraticCurveTo(4,.5,0,2.4);x.fill()}const q=x.createRadialGradient(0,0,0,0,0,g?11:31);q.addColorStop(0,'#fff');q.addColorStop(.25,h);q.addColorStop(1,h+'00');x.fillStyle=q;x.fillRect(-32,-32,64,64);return k},D=HUE.map(h=>dot(h)),G=HUE.map(h=>dot(h,1));
const sc=$('#dust'),sx=sc.getContext('2d'),gc=$('#glit2'),gx=gc.getContext('2d');let W,H,stars=[],gs=[],met=null,nx=3,gdirty=false;
const size=()=>{W=innerWidth;H=innerHeight;sc.width=W;sc.height=H;gc.width=W;gc.height=H};size();let lw=W;addEventListener('resize',()=>{if(innerWidth!==lw||Math.abs(innerHeight-H)>150){lw=innerWidth;size()}});
stars=Array.from({length:MOB?34:72},(_,i)=>{const d=i%3===0,x=Math.random();return{x,y:d?.8-x*.62+R(-.1,.1):Math.random()*.7,r:d?R(2,5):R(3,13),g:!d&&Math.random()<.45,c:Math.random()*6|0,p:R(0,6.3),w:R(.6,2)}});
let lx=0,ly=0;addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1;if(RM||e.pointerType==='touch')return;if(Math.hypot(e.clientX-lx,e.clientY-ly)<16)return;lx=e.clientX;ly=e.clientY;gs.push({x:lx+R(-12,12),y:ly+R(-12,12),vx:R(-.6,.6),vy:R(-.7,.5),r:R(6,18),g:Math.random()<.5,c:Math.random()*5|0,l:1});if(gs.length>36)gs.shift()},{passive:true});

let pt=0,sk=0;function loop(n){requestAnimationFrame(loop);if(document.hidden)return;const t=n/1000,dt=Math.min(.05,t-pt);pt=t;
 if(heroOn){if(st==='idle'){const g=RM?0:(MOB?Math.sin(t*.8)*.55:mx*.85+Math.sin(t*.7)*.12);cy+=(g-cy)*Math.min(1,dt*6);drawCar()}
  if(st==='pour'){const q=(n-t0)/1000;if(q>1.28)bleed(cl((q-1.28)/1.75));if(q>3.05)finish()}}
 const g=MOB||RM?Math.sin(t*.45)*.42*(RM?0:1):mx*.95;yaw+=(g-yaw)*Math.min(1,dt*4.5);nod+=(my-nod)*Math.min(1,dt*4);if((bt-=dt)<-.12)bt=R(1.8,4.6);for(const o of avs)if(o.on&&(o.bust||st==='sky'))drawAv(o,t);
 if(!RM&&(st==='sky'||!heroOn)&&(sk^=1)){sx.clearRect(0,0,W,H);for(const p of stars){const f=.5+.5*Math.sin(t*p.w+p.p),r=p.r*(p.g?1.5+f*.8:1);sx.globalAlpha=.2+.8*f;const x=p.x*W-mx*p.r*.9,y=p.y*H-my*p.r*.6;sx.drawImage((p.g?G:D)[p.c],x-r,y-r,r*2,r*2)}
  nx-=dt*2;if(nx<0&&!met){met={x:R(.45,1),y:R(0,.22),l:0};nx=R(5,9)}if(met){met.l+=dt*1.8;const k=met.l,x=(met.x-k*.4)*W,y=met.y*H+k*W*.18,q=sx.createLinearGradient(x,y,x+200,y-90);q.addColorStop(0,'#fff');q.addColorStop(.25,'#FFC2DF');q.addColorStop(1,'#C7B0FF00');sx.globalAlpha=Math.sin(Math.min(1,k)*3.14);sx.strokeStyle=q;sx.lineWidth=2.4;sx.beginPath();sx.moveTo(x,y);sx.lineTo(x+200,y-90);sx.stroke();if(k>=1)met=null}}
 if(gs.length||gdirty){gx.clearRect(0,0,W,H);gdirty=gs.length>0;for(const p of gs){p.l-=dt*1.5;p.x+=p.vx;p.y+=p.vy;p.vy+=.02;const k=Math.sin(Math.max(0,p.l)*3.14),r=p.r*(.5+k*.7);gx.globalAlpha=k;gx.drawImage((p.g?G:D)[p.c],p.x-r,p.y-r,r*2,r*2)}gs=gs.filter(p=>p.l>0)}}
requestAnimationFrame(loop);
if(location.hash&&location.hash!=='#top')finish();window.__fx={finish,pour,avs,av,car,set yaw(v){mx=v}};
})();
