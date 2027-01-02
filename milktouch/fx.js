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
const openIt=pour;
$('#open').onclick=$('#carton').onclick=openIt;$('#again').onclick=()=>{set('idle')};$('#skip').addEventListener('click',finish);
addEventListener('scroll',()=>{if(st==='idle'&&scrollY>innerHeight*.12)finish()},{passive:true});

/* ---- avatar: still body + gaze head + looping cloth, all pre-rendered ---- */
const AW=1094,AH=1120,bmp=async(u,w)=>{const b=await(await fetch(u)).blob();return createImageBitmap(b,w?{resizeWidth:Math.max(1,Math.round(w)),resizeQuality:'high'}:{}).catch(()=>createImageBitmap(b))};let META;const meta=()=>META||(META=fetch('img/v/m.json').then(r=>r.json()));
const AK=MOB?.62:1,pool=async(n,k,f)=>{let i=0;const one=async()=>{while(i<n){const q=i++;try{await f(q)}catch{}}};await Promise.all(Array.from({length:k},one))};
class Pose{constructor(n){this.n=n;this.h=[];this.e=[];this.s=[]}
 load(){return this.p||(this.p=(async()=>{const m=this.m=(await meta())[this.n],u=`img/v/${this.n}/`;this.b=await bmp(u+'b.webp',AK<1?AW*AK:0);const o=[5,4,6,3,7,2,8,1,9,0,10];await pool(30,4,async i=>{this.s[i]=await bmp(u+`s${pad(i)}.webp`,AK<1?m.s[2]*.75*AK:0)});this.ok=true;pool(11,3,async i=>{this.h[o[i]]=await bmp(u+`h${pad(o[i])}.webp`,AK<1?m.h[2]*AK:0);this.e[o[i]]=await bmp(u+`e${pad(o[i])}.webp`)});return this})())}
 draw(x,k,o){const m=this.m,a=(im,r)=>x.drawImage(im,r[0]*k,r[1]*k,r[2]*k,r[3]*k);x.drawImage(this.b,0,0,AW*k,AH*k);let i=5+Math.round(cl(o.yaw,-1,1)*5);if(!this.h[i])i=5;const h=this.h[i];if(h){const r=m.h;x.clearRect(r[0]*k,r[1]*k,r[2]*k,r[3]*k);a(h,r);if(o.blink&&this.e[i])a(this.e[i],m.e)}const s=this.s[o.f%30];if(s)a(s,m.s)}}
const PS={};const pose=n=>PS[n]||(PS[n]=new Pose(n));window.__pose=n=>pose(n).load();
const avs=[...document.querySelectorAll('.avhost')].map(h=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');h.append(c);const bust=h.dataset.crop==='bust',q=bust?[.24,0,.52,.52]:h.dataset.crop==='fig'?[.27,0,.67,1]:[0,0,1,1];c.width=Math.round(AW*q[2]*AK);c.height=Math.round(AH*q[3]*AK);const o={h,c,x:c.getContext('2d'),q,l:h.dataset.poses.split(','),i:0,prev:null,t:0,hold:0,on:false,bust};new IntersectionObserver(([e])=>{o.on=e.isIntersecting},{rootMargin:'300px'}).observe(h);return o});let yaw=0,bt=2.2;
const heroA=avs[0],dots=[...document.querySelectorAll('#poses button')],to=(o,i,t)=>{if(i===o.i)return;const n=pose(o.l[i]);n.load();if(!n.ok){o.want=i;return}o.prev=pose(o.l[o.i]);o.i=i;o.t=t;o.hold=t;o.want=null;if(o===heroA)dots.forEach((d,k)=>d.setAttribute('aria-pressed',k===i))};dots.forEach((d,i)=>d.onclick=()=>{heroA.want=null;const t=performance.now()/1000;to(heroA,i,t);heroA.hold=t+16});
const startAv=()=>pose('turn').load();if(document.readyState==='complete')idle(startAv);else addEventListener('load',()=>idle(startAv));
function drawAv(o,t){const p=pose(o.l[o.i]);p.load();if(!p.ok)return;if(!o.h.classList.contains('live')){o.h.classList.add('live');o.hold=t}const{x,c,q}=o,k=AK,f=RM?0:Math.floor(t*12.5),v={yaw,f,blink:bt<0};x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);const b=RM?0:Math.sin(t*1.7)*.0022,sway=RM?0:Math.sin(t*.8)*1.6*k,put=(z,a,dx)=>{x.setTransform(1,0,0,1,0,0);if(a>=1&&!dx){const H=AH*k;x.setTransform(1,0,0,1+b,-q[0]*AW*k+sway*(o.bust?.5:1),-q[1]*H-H*b);z.draw(x,k,v);return}const s=o.tmp||(o.tmp=document.createElement('canvas'));if(s.width!==Math.round(AW*k)){s.width=Math.round(AW*k);s.height=Math.round(AH*k)}const y=s.getContext('2d');y.clearRect(0,0,s.width,s.height);z.draw(y,k,v);x.globalAlpha=a;x.drawImage(s,-q[0]*AW*k+dx,-q[1]*AH*k);x.globalAlpha=1};
 const e=(t-o.t)/.7;if(o.prev&&e<1&&!RM){put(o.prev,1-sm(0,.7,e),-40*k*sm(0,1,e));put(p,sm(.25,1,e),40*k*(1-sm(0,1,e))||.01)}else{o.prev=null;put(p,1,0)}
 if(o.want!=null&&pose(o.l[o.want]).ok)to(o,o.want,t);else if(o.l.length>1&&!RM&&t-o.hold>6.4){const n=(o.i+1)%o.l.length;o.want=n;pose(o.l[n]).load();o.hold=t}}

/* ---- stardust (behind) and cursor glitter (front, only while it has sparks) ---- */
const HUE=['#FF9CC4','#FFD27A','#9DEBD0','#C79BFF','#9AD5FF','#FFFFFF'],dot=(h,g)=>{const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');x.translate(32,32);if(g)for(let i=0;i<4;i++){x.rotate(Math.PI/2);const q=x.createLinearGradient(0,0,30,0);q.addColorStop(0,'#fff');q.addColorStop(.35,h);q.addColorStop(1,h+'00');x.fillStyle=q;x.beginPath();x.moveTo(0,-2.4);x.quadraticCurveTo(4,-.5,30,0);x.quadraticCurveTo(4,.5,0,2.4);x.fill()}const q=x.createRadialGradient(0,0,0,0,0,g?11:31);q.addColorStop(0,'#fff');q.addColorStop(.25,h);q.addColorStop(1,h+'00');x.fillStyle=q;x.fillRect(-32,-32,64,64);return k},D=HUE.map(h=>dot(h)),G=HUE.map(h=>dot(h,1));
const sc=$('#dust'),sx=sc.getContext('2d'),gc=$('#glit2'),gx=gc.getContext('2d');let W,H,stars=[],gs=[],met=null,nx=3,gdirty=false;
const size=()=>{W=innerWidth;H=innerHeight;sc.width=W;sc.height=H;gc.width=W;gc.height=H};size();let lw=W;addEventListener('resize',()=>{if(innerWidth!==lw||Math.abs(innerHeight-H)>150){lw=innerWidth;size()}});
stars=Array.from({length:MOB?34:72},(_,i)=>{const d=i%3===0,x=Math.random();return{x,y:d?.8-x*.62+R(-.1,.1):Math.random()*.7,r:d?R(2,5):R(3,13),g:!d&&Math.random()<.45,c:Math.random()*6|0,p:R(0,6.3),w:R(.6,2)}});
let lx=0,ly=0;addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1;if(RM||e.pointerType==='touch')return;if(Math.hypot(e.clientX-lx,e.clientY-ly)<16)return;lx=e.clientX;ly=e.clientY;gs.push({x:lx+R(-12,12),y:ly+R(-12,12),vx:R(-.6,.6),vy:R(-.7,.5),r:R(6,18),g:Math.random()<.5,c:Math.random()*5|0,l:1});if(gs.length>36)gs.shift()},{passive:true});

let pt=0,sk=0;function loop(n){requestAnimationFrame(loop);if(document.hidden)return;const t=n/1000,dt=Math.min(.05,t-pt);pt=t;
 if(heroOn){if(st==='idle'){const g=RM?0:(MOB?Math.sin(t*.8)*.55:mx*.85+Math.sin(t*.7)*.12);cy+=(g-cy)*Math.min(1,dt*6);drawCar()}
  if(st==='pour'){const q=(n-t0)/1000;if(q>1.28)bleed(cl((q-1.28)/1.75));if(q>3.05)finish()}}
 const g=MOB||RM?Math.sin(t*.45)*.42*(RM?0:1):mx*.95;yaw+=(g-yaw)*Math.min(1,dt*4.5);if((bt-=dt)<-.12)bt=R(1.8,4.6);for(const o of avs)if(o.on&&(o!==heroA||st==='sky'))drawAv(o,t);
 if(!RM&&(st==='sky'||!heroOn)&&(sk^=1)){sx.clearRect(0,0,W,H);for(const p of stars){const f=.5+.5*Math.sin(t*p.w+p.p),r=p.r*(p.g?1.5+f*.8:1);sx.globalAlpha=.2+.8*f;const x=p.x*W-mx*p.r*.9,y=p.y*H-my*p.r*.6;sx.drawImage((p.g?G:D)[p.c],x-r,y-r,r*2,r*2)}
  nx-=dt*2;if(nx<0&&!met){met={x:R(.45,1),y:R(0,.22),l:0};nx=R(5,9)}if(met){met.l+=dt*1.8;const k=met.l,x=(met.x-k*.4)*W,y=met.y*H+k*W*.18,q=sx.createLinearGradient(x,y,x+200,y-90);q.addColorStop(0,'#fff');q.addColorStop(.25,'#FFC2DF');q.addColorStop(1,'#C7B0FF00');sx.globalAlpha=Math.sin(Math.min(1,k)*3.14);sx.strokeStyle=q;sx.lineWidth=2.4;sx.beginPath();sx.moveTo(x,y);sx.lineTo(x+200,y-90);sx.stroke();if(k>=1)met=null}}
 if(gs.length||gdirty){gx.clearRect(0,0,W,H);gdirty=gs.length>0;for(const p of gs){p.l-=dt*1.5;p.x+=p.vx;p.y+=p.vy;p.vy+=.02;const k=Math.sin(Math.max(0,p.l)*3.14),r=p.r*(.5+k*.7);gx.globalAlpha=k;gx.drawImage((p.g?G:D)[p.c],p.x-r,p.y-r,r*2,r*2)}gs=gs.filter(p=>p.l>0)}}
requestAnimationFrame(loop);
if(location.hash&&location.hash!=='#top')finish();window.__fx={finish,pour,avs,car,set yaw(v){mx=v}};
})();
