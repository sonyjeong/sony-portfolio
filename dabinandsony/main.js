{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
gsap.registerPlugin(ScrollTrigger);history.scrollRestoration='manual';scrollTo(0,0);
ScrollTrigger.config({ignoreMobileResize:true});

/* ── 도로를 달리는 카메라 (WebGL) : 소실점을 향해 화면이 흘러간다 ── */
const VP=[600,1222],IW=1200,IH=2124;
const view=(w,h)=>{const a=w/h,vh=Math.min(2000,Math.max(1130/a,900)),f=a<.8?.6:.5;return{vh,vw:vh*a,f}};
const FS=`precision highp float;uniform sampler2D t;uniform vec2 r,v;uniform float f,T,sp,zm,ng;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
vec3 tx(vec2 p){vec2 u=p/vec2(1200.,2124.);u.x=1.-abs(mod(u.x,2.)-1.);return texture2D(t,vec2(u.x,clamp(u.y,0.,1.))).rgb;}
void main(){vec2 s=vec2(gl_FragCoord.x/r.x-.5,1.-gl_FragCoord.y/r.y-f);vec2 d=s*v/zm;vec2 vp=vec2(600.,1222.);
float road=smoothstep(25.,190.,d.y);float L=length(d);
float b=sp*(.012+.10*smoothstep(250.,900.,L));vec3 c=vec3(0.);float j=h(gl_FragCoord.xy);
float ph=fract(T*.35),p2=fract(ph+.5),w=abs(ph*2.-1.);
for(int i=0;i<8;i++){float k=1.-b*(float(i)+j)/8.;vec3 a=tx(vp+d*k);
 if(road>.01){vec3 q=mix(tx(vp+d*k/(1.+.32*ph)),tx(vp+d*k/(1.+.32*p2)),w);a=mix(a,q,road*min(1.,sp*2.));}c+=a;}
c/=8.;
if(d.y>14.){float z=900./d.y;float x=d.x/d.y;vec2 g=vec2(floor(x*26.),floor(z*1.3+T*9.));float n=h(g);
 float gl=step(.93,n)*smoothstep(14.,120.,d.y)*(1.-smoothstep(1.4,2.2,abs(x)));c+=vec3(1.,.42,.55)*gl*.16*sp;
 float ln=smoothstep(.045,.02,abs(x))*step(.5,fract(z*.32+T*1.8))*smoothstep(20.,160.,d.y);c+=vec3(1.,.8,.62)*ln*.42*min(1.,sp*2.);}
float fl=exp(-abs(d.y+18.)/5.)*exp(-abs(d.x)/520.)+.5*exp(-abs(d.y+18.)/26.)*exp(-abs(d.x)/170.);
c+=mix(vec3(1.,.62,.4),vec3(0.,.75,1.),ng)*fl*(.32+.1*sin(T*1.7));
float l=dot(c,vec3(.33));vec3 nt=mix(vec3(l),c,.62)*vec3(.72,.34,.92);nt=pow(nt,vec3(1.12))*.95;c=mix(c,nt,ng);
c+=(j-.5)*.035;gl_FragColor=vec4(c,1.);}`;
const roadImg=new Image();roadImg.src='img/road.webp?v=5';
const drives=[];
const drive=(cv,o)=>{const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g){cv.classList.add('flat');return}
  const mk=(y,s)=>{const x=g.createShader(y);g.shaderSource(x,s);g.compileShader(x);return x},P=g.createProgram();
  g.attachShader(P,mk(g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));g.attachShader(P,mk(g.FRAGMENT_SHADER,FS));g.linkProgram(P);
  if(!g.getProgramParameter(P,g.LINK_STATUS)){cv.classList.add('flat');return}
  g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0);
  g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
  g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,roadImg);
  const U=n=>g.getUniformLocation(P,n),u={r:U('r'),v:U('v'),f:U('f'),T:U('T'),sp:U('sp'),zm:U('zm'),ng:U('ng')};
  const d={cv,o,on:false,T:0,V:null,size(){const w=cv.clientWidth,h=cv.clientHeight,q=Math.min(devicePixelRatio,1.5)*(w>1300?.8:1);cv.width=w*q;cv.height=h*q;g.viewport(0,0,cv.width,cv.height);d.V=view(w,h);d.w=w;d.h=h},
   draw(dt){d.T+=dt*(.35+o.sp*1.1);g.uniform2f(u.r,cv.width,cv.height);g.uniform2f(u.v,d.V.vw,d.V.vh);g.uniform1f(u.f,d.V.f);g.uniform1f(u.T,d.T);g.uniform1f(u.sp,o.sp);g.uniform1f(u.zm,o.zm);g.uniform1f(u.ng,o.ng);g.drawArrays(g.TRIANGLES,0,3);o.after?.(d)}};
  d.size();new ResizeObserver(()=>{d.size();d.draw(0)}).observe(cv);new IntersectionObserver(([e])=>{d.on=e.isIntersecting}).observe(cv);drives.push(d);d.draw(0)};
const hero={sp:.25,zm:1.02,ng:1},fin={sp:.35,zm:1,ng:0,cs:1,after(d){const c=$('#car'),V=d.V,k=d.w/V.vw,s=k*(1+(fin.zm-1)*.35)*fin.cs,cx=d.w/2+(585-600)*k*fin.zm,top=d.h*V.f+(1330-1222)*k*fin.zm;
  c.style.width=672*s+'px';c.style.transform=`translate3d(${cx-336*s+(262+336-585)*s+Math.sin(d.T*1.3)*2}px,${top+Math.sin(d.T*9)*fin.sp*1.6}px,0) rotate(${Math.sin(d.T*1.3)*.25}deg)`}};
const boot=()=>{drive($('#hero-gta-bg canvas'),hero);drive($('#sunrise-gta-bg'),fin)};
roadImg.complete&&roadImg.naturalWidth?boot():roadImg.onload=boot;
let lt=0;const loop=t=>{const dt=Math.min(.05,(t-lt)/1000);lt=t;for(const d of drives)if(d.on&&!document.hidden)d.draw(dt);requestAnimationFrame(loop)};if(!calm)requestAnimationFrame(loop);

/* ── 오프닝 : 아이보리 → 조명이 꺼지고 네온이 켜진다 ── */
const main=$('main'),env=$('#env');main.inert=true;
if(!calm){gsap.to('#seal',{scale:1.035,duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut'});
  addEventListener('pointermove',e=>{if(!opened)gsap.to('.cover',{rotationY:(e.clientX/innerWidth-.5)*7,rotationX:(.5-e.clientY/innerHeight)*6,transformPerspective:1200,duration:.8})})}
const burst=(x,y,n)=>{if(calm)return;for(let i=0;i<n;i++){const d=document.createElement('i');d.className='dot';document.body.append(d);const a=R(0,6.28),v=R(50,300);
  gsap.set(d,{x,y,scale:R(.3,1.2)});gsap.to(d,{x:x+Math.cos(a)*v,y:y+Math.sin(a)*v+R(20,120),scale:0,duration:R(.9,1.8),ease:'power3.out',onComplete:()=>d.remove()})}};
let opened=false;
$('#seal').onclick=()=>{if(opened)return;opened=true;gsap.killTweensOf('#seal,.cover');const r=$('#seal').getBoundingClientRect();loadPlayer();
  const done=()=>{env.remove();$('#night').remove();document.body.classList.remove('locked');document.body.classList.add('lit');main.inert=false;start()};
  if(calm)return done();
  burst(r.x+r.width/2,r.y+r.height/2,50);
  const bright=document.createElement('i');bright.className='flash';env.append(bright);
  gsap.timeline({onComplete:done})
   .to('.tap,.ct,.rim',{opacity:0,duration:.4},0)
   .fromTo(bright,{scale:.1,opacity:1},{scale:5,opacity:0,duration:1.1,ease:'power2.out'},0)
   .to('.h1',{x:-70,y:190,rotation:-46,opacity:0,duration:1.1,ease:'power2.in'},.1).to('.h2',{x:74,y:210,rotation:52,opacity:0,duration:1.1,ease:'power2.in'},.14)
   .to('.flap',{'--dim':.93,duration:1.5,ease:'power2.in'},.45)
   .fromTo('#night',{opacity:1},{opacity:0,duration:1.5,ease:'power1.inOut'},1.5)
   .to('.flap.t',{rotationX:118,duration:1.5,ease:'power2.inOut'},.7).set('.flap.t',{autoAlpha:0},2.15)
   .to('.flap.l',{rotationY:-112,duration:1.5,ease:'power2.inOut'},1.05).to('.flap.r',{rotationY:112,duration:1.5,ease:'power2.inOut'},1.05).to('.flap.b',{rotationX:-112,duration:1.4,ease:'power2.inOut'},1.25)
   .fromTo(hero,{sp:1.6,zm:.72},{sp:.25,zm:1.02,duration:2.4,ease:'power3.out'},1.3)
   .set('.title .echo',{opacity:0},0).to('.title .echo',{keyframes:{opacity:[0,1,.15,.8,.1,1,.5,1]},duration:.9,stagger:.22,ease:'none'},2.1)
   .from('.who,.date,.mood,#act1 .hud',{opacity:0,y:24,duration:.8,stagger:.1,ease:'power3.out'},2.3)};

/* 음악 : 같은 플레이어를 위치만 바꿔서 끊기지 않게 */
const player=$('#player'),mini=$('#mini');
const loadPlayer=()=>{$('#embed').innerHTML='<iframe title="Spotify: Neon Drift - Wizhum" src="https://open.spotify.com/embed/album/79LPNTd0vh1OuPd0Acauu7?utm_source=generator&theme=0" width="100%" height="152" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>'};
mini.onclick=()=>player.classList.toggle('float');$('#pclose').onclick=()=>player.classList.remove('float');

/* 스크롤 연출 */
const start=()=>{
  ScrollTrigger.create({trigger:'.playhold',start:'bottom top',onEnter:()=>mini.classList.add('on'),onLeaveBack:()=>{mini.classList.remove('on');player.classList.remove('float')}});
  $$('.step').forEach((e,i)=>ScrollTrigger.create({trigger:e,start:'top 60%',end:'bottom 60%',onToggle:s=>{if(i===1){inSpots=s.isActive;badge()}}}));
  ScrollTrigger.create({trigger:'#act3',start:'top 20%',end:'bottom 20%',onToggle:s=>mini.classList.toggle('low',s.isActive)});
  if(calm)return;
  gsap.to(hero,{zm:1.9,sp:1.3,ease:'none',scrollTrigger:{trigger:'#act1',start:'top top',end:'bottom top',scrub:.4}});
  gsap.to('.title h1',{scale:1.5,opacity:0,ease:'none',scrollTrigger:{trigger:'.mood',start:'top 55%',end:'top -5%',scrub:true}});
  gsap.from('.bq',{scale:1.14,y:70,ease:'none',scrollTrigger:{trigger:'#gift',start:'top bottom',end:'top 5%',scrub:.5}});
  gsap.from('#card',{y:150,rotation:24.4,duration:1.3,ease:'back.out(1.2)',scrollTrigger:{trigger:'#card',start:'top 72%',onEnter:()=>petal(16)}});
  gsap.from('.cut',{y:140,rotation:-16,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.cut',start:'top 90%'}});
  $$('.promise>*,.ah>*,#act3>h2,.step h3').forEach(e=>gsap.from(e,{y:46,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 94%'}}));
  gsap.fromTo('.cam',{rotationX:14,z:-260},{rotationX:-3,z:0,ease:'none',scrollTrigger:{trigger:'#room',start:'top bottom',end:'center center',scrub:.5}});
  const n={v:0};gsap.to(n,{v:100,duration:1.8,ease:'power2.out',scrollTrigger:{trigger:'#act2',start:'top 60%'},onUpdate:()=>$('#cnt').textContent=Math.round(n.v)});
  gsap.timeline({scrollTrigger:{trigger:'#act4',start:'top top',end:'bottom bottom',scrub:.5}})
   .fromTo(fin,{zm:1,sp:.3,cs:1},{zm:1.32,sp:1.25,cs:.9,ease:'none',duration:1},0)
   .fromTo('.pt1',{y:0},{y:-14,duration:1,ease:'none'},0);
  gsap.from('.pt1 .echo,.chase',{x:-90,opacity:0,stagger:.12,duration:1,ease:'power3.out',scrollTrigger:{trigger:'#act4',start:'top 40%'}});
};
const clock=()=>{const s=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Seoul'});$$('.clock').forEach(e=>e.textContent=s);$('#kmh').textContent=String(Math.round(40+fin.sp*88+Math.sin(Date.now()/900)*3)).padStart(3,'0')};setInterval(clock,500);clock();

/* 3D 기울임 */
const tilt=e=>{if(calm)return;gsap.set(e,{transformPerspective:800});const x=gsap.quickTo(e,'rotationY',{duration:.45,ease:'power2'}),y=gsap.quickTo(e,'rotationX',{duration:.45,ease:'power2'});
  e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();x(((v.clientX-r.x)/r.width-.5)*16);y((.5-(v.clientY-r.y)/r.height)*14)});['pointerleave','pointerup','pointercancel'].forEach(n=>e.addEventListener(n,()=>{x(0);y(0)}))};

/* 꽃잎 */
const petal=n=>{if(calm)return;const b=$('#petals'),h=b.clientHeight,w=b.clientWidth;for(let i=0;i<n;i++){const p=document.createElement('i');p.className='pt';b.append(p);
  gsap.fromTo(p,{x:R(0,w),y:R(-90,-20),rotation:R(0,360),scale:R(.5,1.15),opacity:1},{y:h+R(20,130),x:'+='+R(-90,90),rotation:'+='+R(180,540),rotationX:R(200,500),duration:R(3,6),delay:R(0,1.2),ease:'sine.in',onComplete:()=>p.remove()});gsap.to(p,{opacity:0,duration:.7,delay:3.6})}};

/* 편지 : 봉투에서 앞으로 꺼내기 */
const ltr=$('#ltr'),art=ltr.querySelector('.letter');
const openL=()=>{const a=$('#card').getBoundingClientRect();petal(18);ltr.showModal();ltr.scrollTop=0;if(calm)return;const b=art.getBoundingClientRect();
  gsap.set('#card',{visibility:'hidden'});gsap.fromTo(art,{x:a.x+a.width/2-(b.x+b.width/2),y:a.y+a.height/2-(b.y+Math.min(b.height,innerHeight)/2),scale:.3,rotation:24,transformOrigin:`50% ${Math.min(b.height,innerHeight)/2}px`},{x:0,y:0,scale:1,rotation:0,duration:.9,ease:'power3.out'});
  gsap.from(art.querySelectorAll('p,h2'),{opacity:0,y:14,duration:.6,stagger:.07,delay:.35})};
$('#card').onclick=$('#pull').onclick=openL;$('#lclose').onclick=()=>ltr.close();ltr.onclick=e=>{if(e.target===ltr)ltr.close()};
ltr.addEventListener('close',()=>{gsap.set('#card',{visibility:'visible'});if(!calm)gsap.from('#card',{y:-90,duration:.8,ease:'bounce.out'})});
$('.bq').addEventListener('pointerdown',()=>petal(6));

/* 추억 : 사진 벽과 바닥, 그리고 조명 */
const N=32,wide=[4,10,23,24,25];
const tile=i=>`<button data-p="${i}" aria-label="추억 사진 ${i} 크게 보기"><img src="img/m${i}.webp?v=2" alt="" loading="lazy"><i></i></button>`;
const order=[1,18,3,14,5,20,7,23,9,2,28,12,30,8,17,10,4,19,16,6,21,11,32,15,22,13,29,24,31,25,27,26];
$('#wall').innerHTML=order.slice(0,16).map(tile).join('');$('#floor').innerHTML=order.slice(16).map(tile).join('');
const room=$('#room'),tl=$$('#room button'),beam=$('.beam'),pool=$('.pool');let L={x:0,y:0},G={x:0,y:0},held=0,ron=false,pos=[],tick=0;
const measure=()=>{const o=room.getBoundingClientRect();pos=tl.map(b=>{const r=b.getBoundingClientRect();return[r.x-o.x+r.width/2,r.y-o.y+r.height/2]})};
const aim=e=>{const r=room.getBoundingClientRect();G={x:e.clientX-r.x,y:e.clientY-r.y};held=performance.now()+1800};
room.addEventListener('pointermove',aim);room.addEventListener('pointerdown',aim);
const spot=t=>{if(!ron)return;const w=room.clientWidth,h=room.clientHeight;if(t>held)G={x:w*(.5+.4*Math.sin(t/2300)),y:h*(.46+.3*Math.sin(t/1500+1))};
  L.x+=(G.x-L.x)*.09;L.y+=(G.y-L.y)*.09;if(tick++%12===0)measure();const rad=Math.max(130,Math.min(w*.2,270));
  tl.forEach((b,i)=>{const p=pos[i],q=clamp(1.25-Math.hypot(p[0]-L.x,(p[1]-L.y)*1.1)/rad,0,1);b.lastChild.style.opacity=.76*(1-q);b.style.transform=`translateZ(${q*46}px)`;b.style.zIndex=q>.5?2:1});
  pool.style.transform=`translate(${L.x}px,${L.y}px)`;const dx=L.x-w/2,ang=Math.atan2(-dx,L.y+120)*57.3;beam.style.transform=`rotate(${ang}deg) scaleY(${Math.hypot(dx,L.y+120)/1000})`;
  if(!calm)requestAnimationFrame(spot)};
new IntersectionObserver(([e])=>{const was=ron;ron=e.isIntersecting;if(ron&&!was){if(calm)tl.forEach(b=>b.lastChild.style.opacity=.1);else requestAnimationFrame(spot)}}).observe(room);
const lb=$('#lb');let cur=1;const show=(i,d=0)=>{cur=(i+N-1)%N+1;const im=lb.querySelector('img');im.src=`img/m${cur}.webp?v=2`;im.alt=`함께한 추억 ${cur}`;lb.querySelector('p').textContent=`${cur} / ${N}`;if(!calm)gsap.fromTo(im,{x:d*90,opacity:0,scale:d?1:.8,rotation:0},{x:0,opacity:1,scale:1,duration:.4,ease:'power3.out'})};
room.onclick=e=>{const b=e.target.closest('[data-p]');if(b){lb.showModal();show(+b.dataset.p)}};
lb.querySelector('.x').onclick=()=>lb.close();lb.querySelector('.pv').onclick=()=>show(cur-1,-1);lb.querySelector('.nx').onclick=()=>show(cur+1,1);
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1,-1);if(e.key==='ArrowRight')show(cur+1,1)});
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>45)show(cur+(d<0?1:-1),d<0?1:-1)});
lb.onclick=e=>{if(e.target===lb)lb.close()};

/* 플래너 */
const T=[['12:30 PM','점심부터 풀코스 성수·서울숲 데이트'],['02:30 PM','느긋한 늦점심·카페 & 팝업 투어']];
const C=['전체','양식/와인','일식/우동/카츠','멕시칸','한식/아시안/분식','디저트/티'];
const S=[
[1,'마야 (Maya)','감성 공간에서 즐기는 파스타, 뇨끼 & 스테이크','뚝섬역·성수역 도보권','xKzveYP3'],
[1,'서울숲포도피자 성수','서울숲 감성 아지트 피자 & 내추럴 와인','서울숲4길','GnC5oOPw'],
[1,'투파인드피터 서울성수점','코지하고 세련된 이탈리안 다이닝','성수동','GEu5DFcI'],
[1,"사델스서울 (Sadelle's Seoul)",'뉴욕 감성 올데이 브런치 & 다이닝','연무장길','FN7ZRQl1'],
[1,'카리스 성수 (Caris)','무드 있는 성수 감성 다이닝','성수동','FUiRjW08'],
[2,'호호식당 성수','따뜻한 일본 가정식, 사케동, 가츠나베 & 스테이크 정식','서울숲4길','56a4z6jM'],
[2,'사토규카츠 성수직영점','입에서 녹는 프리미엄 규카츠 다이닝','연무장길','IM4vcB16'],
[2,'화화돈 성수점','두툼하고 퀄리티 높은 프리미엄 돈카츠','성수동','FshjoPb6'],
[2,'소바마에','정갈하고 깊은 맛의 수타 소바 & 우동 다이닝','왕십리로4길','xuIs25Yx'],
[2,'고우성수','연말 밤 무드 낭낭한 프리미엄 이자카야','성수동','F3orRRnu'],
[2,'선채 성수','아늑하고 프라이빗한 무드의 일식 다이닝','성수동','x3HRC4Ic'],
[3,'갓잇 서울숲점 (GOD EAT)','파히타, 타코, 엔칠라다 & 칵테일','뚝섬역 7번출구 2분','FXKlCApj'],
[3,'갓잇 성수홀리워터점','연무장길 힙한 멕시칸 플래터','연무장길','Ge3bOcnb'],
[3,'더타코부스 NYC 성수점','뉴욕 스트릿 감성 타코 & 퀘사디아','성수동','FjbztHJN'],
[3,'타코튜즈데이 성수 본점','감성 멕시칸 타코','뚝섬역 인근','GRzcVaz7'],
[4,'담솥 성수점','스테이크·전복·가지 솥밥과 따뜻한 한상','성수동','xt5rsLjp'],
[4,'글로리칼국수 성수점','정성 가득한 만둣국, 보쌈 & 칼국수','성수동','xiL2Vozu'],
[4,'성수막국수','깔끔하고 감각적인 막국수 다이닝','성수동','GHLMt1ES'],
[4,'웅칼 성수','깊고 진한 국물의 칼국수 맛집','성수동','5yWn2zne'],
[4,'꾸아 성수본점','현지 감성 가득한 프리미엄 베트남 요리','성수동','xiv5XHZP'],
[4,'또보겠지떡볶이집 성수말랑쉼표점','즉떡 & 버터갈릭 감튀!','뚝섬역 7번출구 바로 앞','FM6k5efw'],
[5,'제이드앤워터 성수 LCDC점','고혹적이고 럭셔리한 티 & 디저트 라운지','LCDC 4층','GiajO6nZ'],
[5,'핫쵸 성수점','달콤하고 힙한 디저트 스팟','성수동','5VAPSYxJ'],
[5,'사우나미 성수','유니크한 콘셉트의 성수 핫플','성수동','FfBe7qqt']];
const F=[['Sultry Silk & Velvet','고혹적인 레드/블랙 실크 파자마 + 와인','silk'],['00s Y2K Girlie','핑크 리본/체크 파자마 + 팩 & 폴라로이드','y2k'],['Ultra Cozy Chic','극세사 수면잠옷 + 야식 & 영화 정주행','cozy']];
let sent=false,st={t:null,s:[],d:null,n:''},tab=0,inSpots=false;
try{const o=JSON.parse(localStorage.getItem('nye27'));if(o&&Array.isArray(o.s))st={t:T[o.t]?o.t:null,s:o.s.filter(i=>S[i]),d:F[o.d]?o.d:null,n:typeof o.n==='string'?o.n:''}}catch(e){}
const save=()=>{try{localStorage.setItem('nye27',JSON.stringify(st))}catch(e){}};
$('#time').innerHTML=T.map((t,i)=>`<button class="card" data-k="t" data-i="${i}"><strong>${t[0]}</strong><span>${t[1]}</span></button>`).join('');
$('#tabs').innerHTML=C.map((c,i)=>`<button data-t="${i}">${c}</button>`).join('');
$('#spots').innerHTML=S.map((s,i)=>`<div class="card" data-c="${s[0]}"><button class="pick" data-k="s" data-i="${i}"><b>${s[1]}</b><span>${s[2]}</span></button><a href="https://naver.me/${s[4]}" target="_blank" rel="noopener" aria-label="${s[1]} 지도 보기">지도 보기 ↗</a></div>`).join('');
$('#fits').innerHTML=F.map((f,i)=>`<button class="tilt" data-k="d" data-i="${i}" style="background-image:url(img/${f[2]}.webp)"><div><b>${f[0]}</b><span>${f[1]}</span></div></button>`).join('');
$$('.tilt,#time .card,.cut').forEach(tilt);
const badge=()=>{const b=$('#picked');b.hidden=!(inSpots&&st.s.length);b.textContent=`${st.s.length}곳 골랐어! 다음으로 ↓`};
$('#picked').onclick=()=>$('#t3').scrollIntoView({behavior:calm?'auto':'smooth'});
const paint=()=>{$$('[data-k]').forEach(b=>{const k=b.dataset.k,i=+b.dataset.i,v=k==='s'?st.s.includes(i):st[k]===i;b.setAttribute('aria-pressed',v);(k==='s'?b.parentNode:b).classList.toggle('on',v)});
  $$('#tabs button').forEach((b,i)=>{b.classList.toggle('on',i===tab);b.setAttribute('aria-pressed',i===tab)});$$('#spots .card').forEach(c=>c.style.display=!tab||+c.dataset.c===tab?'':'none');
  [st.t!==null&&'완료 ✓',st.s.length&&st.s.length+'곳 ✓',st.d!==null&&'완료 ✓',sent&&'완료 ✓'].forEach((v,i)=>{const a=$$('#steps a')[i];a.classList.toggle('ok',!!v);a.querySelector('span').textContent=v||['택 1','복수 선택','택 1','전송!'][i]});badge();$('.prog s').style.width=[st.t!==null,st.s.length,st.d!==null,sent].filter(Boolean).length*25+'%'};
$('#act3').addEventListener('click',e=>{const b=e.target.closest('[data-k]'),t=e.target.closest('[data-t]'),a=e.target.closest('#steps a');
  if(a){e.preventDefault();$(a.getAttribute('href')).scrollIntoView({behavior:calm?'auto':'smooth'})}
  if(b){const k=b.dataset.k,i=+b.dataset.i;if(k==='s')st.s=st.s.includes(i)?st.s.filter(x=>x!==i):[...st.s,i];else st[k]=i;$('#msg').textContent='';save();paint();if(!$('#pass').hidden)pass();
    if(!calm)gsap.fromTo(k==='s'?b.parentNode:b,{scale:.95},{scale:1,duration:.5,ease:'elastic.out(1,.5)'})}
  if(t){tab=+t.dataset.t;paint();if(!calm)gsap.fromTo($$('#spots .card').filter(c=>c.style.display!=='none'),{y:16,opacity:0},{y:0,opacity:1,duration:.35,stagger:.03});ScrollTrigger.refresh()}});
$('#note').value=st.n;$('#note').oninput=e=>{st.n=e.target.value;save()};paint();

const text=()=>['💌 다빈이의 NYE 파자마 파티 플랜','','📅 12/31 → 1/1 뚝섬역 소니네',`🕒 접선 시간: ${T[st.t][0]} (${T[st.t][1]})`,`🍽️ 가고 싶은 곳 ${st.s.length}곳`,...st.s.map(i=>'  · '+S[i][1]),`🛌 파자마 핏: ${F[st.d][0]}`,...(st.n.trim()?['','💬 '+st.n.trim()]:[]),'','2027년 제일 예쁘고 핫하게 입장하자!! 💋'].join('\n');
const pass=()=>{const p=$('#pass');if(st.t===null||!st.s.length||st.d===null){p.hidden=true;return}
  p.innerHTML=`<div class="ptop"><b>NYE VIP BOARDING PASS</b><div class="leg">2026<i></i>2027</div></div><dl><div><dt>탑승객</dt><dd>DABIN & SONY</dd></div><div><dt>탑승구</dt><dd>뚝섬역 소니네</dd></div><div><dt>날짜</dt><dd>12.31 → 01.01</dd></div><div><dt>접선 시간</dt><dd>${T[st.t][0]}</dd></div><div class="w"><dt>코스</dt><dd>${st.s.map(i=>S[i][1]).join('\n')}</dd></div><div class="w"><dt>파자마 핏</dt><dd>${F[st.d][0]}</dd></div><div class="w memo"><dt>다빈이의 한마디</dt><dd></dd></div></dl><div class="bar"></div>`;
  const m=p.querySelector('.memo');if(st.n.trim())m.lastChild.textContent=st.n.trim();else m.remove();p.hidden=false};
let tt;const toast=s=>{const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),4500)};
const OK='결과가 복사됐어! 지금 바로 카톡창에 붙여넣기 해서 소니한테 보내줘 💖';
const old=()=>{const a=$('#raw');a.focus();a.select();a.setSelectionRange(0,a.value.length);try{return document.execCommand('copy')}catch(e){return false}};
const copy=async s=>{try{await navigator.clipboard.writeText(s);return true}catch(e){return old()}};
const told=ok=>{$('#sinfo').textContent=ok?'이미 복사돼 있어. 카톡창에 붙여넣기만 하면 돼!':'자동 복사가 안 됐어. 아래 글을 길게 눌러서 복사해줘!';if(ok)toast(OK)};
$('#send').onclick=async()=>{const m=[st.t===null&&['접선 시간','#t1'],!st.s.length&&['가고 싶은 곳','#t2'],st.d===null&&['파자마 핏','#t3']].filter(Boolean);
  if(m.length){$('#msg').textContent=m.map(x=>x[0]).join(', ')+'만 더 골라줘!';toast(m[0][0]+'부터 골라줘!');$(m[0][1]).scrollIntoView({behavior:calm?'auto':'smooth'});return}
  $('#msg').textContent='';sent=true;save();pass();paint();const s=text();$('#raw').value=s;$('#share').showModal();
  const c=copy(s);if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({text:s}).catch(()=>{});told(await c)};
$('#again').onclick=async()=>told(await copy($('#raw').value));
$('#share').addEventListener('close',()=>{ScrollTrigger.refresh();const p=$('#pass');p.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});if(!calm)gsap.from(p,{rotationX:-60,y:60,opacity:0,transformPerspective:900,duration:.9,ease:'back.out(1.3)'});burst(innerWidth/2,innerHeight/2,40)});
$('#sclose').onclick=()=>$('#share').close();

/* 카운트다운 (한국시간) */
const NY=Date.parse('2027-01-01T00:00:00+09:00');
const cnt=()=>{const s=Math.floor((NY-Date.now())/1e3);if(s<=0){$('#count').textContent='HAPPY NEW YEAR 2027';clearInterval(iv);return}
  $('#count').innerHTML=[[s/86400|0,'일'],[(s/3600|0)%24,'시간'],[(s/60|0)%60,'분'],[s%60,'초']].map(([v,l])=>String(v).padStart(2,'0')+`<small>${l}</small>`).join('')};
const iv=setInterval(cnt,1000);cnt();
}
