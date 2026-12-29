{
const A=p=>(window.__A||{})[p.split('?')[0]]||p,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
gsap.registerPlugin(ScrollTrigger);history.scrollRestoration='manual';scrollTo(0,0);
ScrollTrigger.config({ignoreMobileResize:true});

/* ── 도로를 달리는 카메라 (WebGL) : 소실점을 향해 화면이 흘러간다 ── */
const VP=[600,1222],IW=1200,IH=2124;
const view=(w,h,fx)=>{const a=w/h,vh=Math.min(2000,Math.max(1130/a,900)),f=fx?fx(h):a<.8?.6:.5;return{vh,vw:vh*a,f}};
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
const roadImg=new Image();roadImg.src=A('img/road.webp?v=6');
const drives=[];
const flat=(cv,o)=>{const b=document.createElement('div');b.className='flatbg';cv.replaceWith(b);const go=()=>{const w=b.clientWidth,h=b.clientHeight,V=view(w,h,o.f),k=w/V.vw;b.style.backgroundImage=`url(${roadImg.src})`;b.style.backgroundSize=`${1200*k}px auto`;b.style.backgroundPosition=`${w/2-600*k}px ${h*V.f-1222*k}px`;if(o.ng)b.style.filter='saturate(.75) hue-rotate(-28deg) brightness(.72)';o.after?.({w,h,V,T:0})};go();new ResizeObserver(go).observe(b)};
const drive=(cv,o)=>{const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g){flat(cv,o);return}
  const mk=(y,s)=>{const x=g.createShader(y);g.shaderSource(x,s);g.compileShader(x);return x},P=g.createProgram();
  g.attachShader(P,mk(g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));g.attachShader(P,mk(g.FRAGMENT_SHADER,FS));g.linkProgram(P);
  if(!g.getProgramParameter(P,g.LINK_STATUS)){flat(cv,o);return}
  g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0);
  g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
  g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,roadImg);
  const U=n=>g.getUniformLocation(P,n),u={r:U('r'),v:U('v'),f:U('f'),T:U('T'),sp:U('sp'),zm:U('zm'),ng:U('ng')};
  const d={cv,o,on:false,T:0,V:null,size(){const w=cv.clientWidth,h=cv.clientHeight,q=Math.min(devicePixelRatio,1.5)*(w>1300?.8:1)*(o.q||1);cv.width=w*q;cv.height=h*q;g.viewport(0,0,cv.width,cv.height);d.V=view(w,h,o.f);d.w=w;d.h=h},
   draw(dt){d.T+=dt*(.35+o.sp*1.1);g.uniform2f(u.r,cv.width,cv.height);g.uniform2f(u.v,d.V.vw,d.V.vh);g.uniform1f(u.f,d.V.f);g.uniform1f(u.T,d.T);g.uniform1f(u.sp,o.sp);g.uniform1f(u.zm,o.zm);g.uniform1f(u.ng,o.ng);g.drawArrays(g.TRIANGLES,0,3);o.after?.(d)}};
  d.size();new ResizeObserver(()=>{d.size();d.draw(0)}).observe(cv);new IntersectionObserver(([e])=>{d.on=e.isIntersecting}).observe(cv);drives.push(d);d.draw(0)};
const hero={sp:.25,zm:1.02,ng:1,f:h=>$('.hz').offsetHeight/h},fin={sp:.35,zm:1,ng:0};
const boot=()=>{drive($('#hero-gta-bg canvas'),hero);drive($('#sunrise-gta-bg'),fin);$$('.warp canvas').forEach(c=>drive(c,{sp:.2,zm:1,ng:1,q:.6,f:()=>.44}))};
roadImg.complete&&roadImg.naturalWidth?boot():roadImg.onload=boot;
let lt=0;const loop=t=>{const dt=Math.min(.05,(t-lt)/1000);lt=t;for(const d of drives)if(d.on&&!document.hidden)d.draw(dt);requestAnimationFrame(loop)};if(!calm)requestAnimationFrame(loop);

/* ── 오프닝 : 아이보리 → 조명이 꺼지고 네온이 켜진다 ── */
const main=$('main'),env=$('#env');main.inert=true;
if(!calm){gsap.to('#seal',{scale:1.035,duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut'});
  addEventListener('pointermove',e=>{if(!opened)gsap.to('.cover',{rotationY:(e.clientX/innerWidth-.5)*7,rotationX:(.5-e.clientY/innerHeight)*6,transformPerspective:1200,duration:.8})})}
const burst=(x,y,n)=>{if(calm)return;for(let i=0;i<n;i++){const d=document.createElement('i');d.className='dot';document.body.append(d);const a=R(0,6.28),v=R(50,300);
  gsap.set(d,{x,y,scale:R(.3,1.2)});gsap.to(d,{x:x+Math.cos(a)*v,y:y+Math.sin(a)*v+R(20,120),scale:0,duration:R(.9,1.8),ease:'power3.out',onComplete:()=>d.remove()})}};
let opened=false;
$('#seal').onclick=()=>{if(opened)return;opened=true;gsap.killTweensOf('#seal,.cover');const r=$('#seal').getBoundingClientRect();
  const done=()=>{gsap.set('.title .echo',{clearProps:'opacity'});env.remove();$('#night').remove();document.body.classList.remove('locked');document.body.classList.add('lit');main.inert=false;start()};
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
   .from('#run',{opacity:0,scale:1.5,transformOrigin:'50% 70%',duration:1.6,ease:'power3.out'},1.9)
   .from('.who,.date,.mood,#act1 .hud',{opacity:0,y:24,duration:.8,stagger:.1,ease:'power3.out'},2.3)};

/* ── 턴테이블 : 톤암이 내려앉으면 레코드가 돈다 ── */
const mini=$('#mini'),tt=$('#tt'),tc=tt.firstElementChild.getContext('2d');
const AF=14,arms=Array.from({length:AF},(_,i)=>{const m=new Image();m.src=A(`img/tt/${i}.webp?v=8`);m.onload=()=>dirty=true;return m});
let play=false,arm=0,av=0,spin=0,om=0,dirty=true,an=null,bins=null;
const DC={x:.3952,y:.4689,rx:.2896,ry:.3324};
const label=(()=>{const c=document.createElement('canvas');c.width=c.height=320;const g=c.getContext('2d');const paint=()=>{g.clearRect(0,0,320,320);const q=g.createLinearGradient(0,0,320,320);q.addColorStop(0,'#ff4fa3');q.addColorStop(.5,'#c30f5e');q.addColorStop(1,'#5b0636');g.fillStyle=q;g.beginPath();g.arc(160,160,157,0,7);g.fill();g.strokeStyle='#ffe2a0';g.lineWidth=3;g.stroke();g.beginPath();g.arc(160,160,142,0,7);g.lineWidth=1.5;g.stroke();
  g.fillStyle='#fff1d6';g.textAlign='center';g.font='italic 600 46px Cormorant,serif';g.fillText('Dabin × Sony',160,104);g.font='600 25px Orbitron,sans-serif';g.fillText('NYE 2027',160,236);g.font='600 15px Orbitron,sans-serif';g.fillText('SIDE A',160,266);g.fillStyle='#e9e9ef';g.beginPath();g.arc(160,160,15,0,7);g.fill();g.fillStyle='#2b1020';g.beginPath();g.arc(160,160,6,0,7);g.fill()};paint();document.fonts?.ready.then(()=>{paint();dirty=true});return c})();
const drawT=()=>{const im=arms[Math.round(clamp(arm,0,1)*(AF-1))],W=960,H=690;if(!im.naturalWidth)return;tc.clearRect(0,0,W,H);tc.drawImage(im,0,0,W,H);
  const cx=DC.x*W,cy=DC.y*H,rx=DC.rx*W,ry=DC.ry*H;
  tc.save();tc.translate(cx,cy);tc.scale(1,ry/rx);tc.save();tc.beginPath();tc.arc(0,0,rx*.985,0,7);tc.arc(0,0,rx*.345,0,7,true);tc.clip('evenodd');tc.globalCompositeOperation='soft-light';
  if(tc.createConicGradient){for(const[k,a]of[[1,.75],[-.4,.5]]){const g=tc.createConicGradient(spin*k,0,0);[['#fff0',0],['#ff4fb0',.06],['#fff',.09],['#5ff3ff',.12],['#fff0',.2],['#fff0',.5],['#ffd76a',.55],['#fff',.58],['#b07bff',.62],['#fff0',.7],['#fff0',1]].forEach(([c,p])=>g.addColorStop(p,c));tc.globalAlpha=a*(.35+.65*Math.min(1,om/3));tc.fillStyle=g;tc.fillRect(-rx,-rx,rx*2,rx*2)}}
  tc.restore();tc.rotate(spin);const r=rx*.335;tc.drawImage(label,-r,-r,r*2,r*2);tc.restore()};
const stepT=dt=>{const g=play?1:0;av+=((g-arm)*26-av*8.5)*dt;arm=clamp(arm+av*dt,0,1);if((arm===0&&av<0)||(arm===1&&av>0))av=0;const want=play&&arm>.55?3.5:0;om+=(want-om)*Math.min(1,dt*1.7);spin+=om*dt;
  mini.firstChild.style.transform=`rotate(${spin}rad)`;if(om>.01||Math.abs(av)>.001||Math.abs(g-arm)>.002||dirty){dirty=false;drawT()}drawEq(dt)};
/* 네온 이퀄라이저 : 유튜브가 실제로 재생 중일 때만 움직이는 파형 */
const eq=$('#eq'),eg=eq.getContext('2d'),NB=22,lv=new Float32Array(NB);let et=0;
const drawEq=dt=>{const q=Math.min(devicePixelRatio,2),w=Math.round(eq.clientWidth*q),h=Math.round(eq.clientHeight*q);if(eq.width!==w||eq.height!==h){eq.width=w;eq.height=h}eg.clearRect(0,0,w,h);if(play)et+=dt;const T=et;
  for(let i=0;i<NB;i++){let v=.05;if(play&&arm>.8){const b=T*104/60,k=Math.exp(-(b%1)*4),z=Math.exp(-((b*2)%1)*5);v=.16+.5*k*Math.exp(-i/5)+.34*z*Math.exp(-Math.pow((i-14)/5,2))+.24*Math.abs(Math.sin(T*2.1+i*.9)*Math.sin(T*3.3+i*1.7))}
    lv[i]+=(v-lv[i])*Math.min(1,dt*(v>lv[i]?22:8));const bw=w/NB,bh=Math.max(3*q,lv[i]*h*.92),x=i*bw,c=eg.createLinearGradient(0,h,0,0);c.addColorStop(0,'#FF2E93');c.addColorStop(.55,'#E5C158');c.addColorStop(1,'#00F0FF');eg.fillStyle=c;for(let y=0;y<bh;y+=5*q)eg.fillRect(x+bw*.18,h-y-3.4*q,bw*.64,3.4*q)}};
const ui=m=>{tt.setAttribute('aria-pressed',play);tt.setAttribute('aria-label',play?'레코드 일시정지':'레코드 재생');mini.classList.toggle('off',!play);$('#ttmsg').textContent=m||(play?'레코드를 다시 누르면 멈춰':'레코드를 누르면 음악이 나와 ✨')};
/* 유튜브 공식 IFrame Player : 재생 중(PLAYING)일 때만 바늘이 내려오고 레코드가 돈다 */
const VID='_IwGx42YIyw';let yt=null,hintT;
const ytErr=c=>{clearTimeout(hintT);play=false;ui(c===101||c===150?'이 영상은 여기서 재생이 막혀 있어. 아래 링크로 들어줘!':'영상을 불러오지 못했어. 아래 링크로 들어줘!')};
window.onYouTubeIframeAPIReady=()=>{const p=new YT.Player('ytp',{videoId:VID,width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,controls:1,...(location.protocol.startsWith('http')?{origin:location.origin}:{})},events:{
  onReady:()=>{yt=p;p.getIframe().title='YouTube: Wizhum - Neon Drift'},
  onStateChange:e=>{const S=YT.PlayerState;if(e.data===S.ENDED){p.seekTo(0);p.playVideo();return}if(e.data===S.BUFFERING)return;const on=e.data===S.PLAYING;if(on)clearTimeout(hintT);if(on!==play){play=on;ui()}},
  onError:e=>ytErr(e.data)}})};
{const j=document.createElement('script');j.src='https://www.youtube.com/iframe_api';j.async=true;j.onerror=()=>ytErr(0);document.body.append(j)}
const toggle=()=>{if(!yt){ui('플레이어를 불러오는 중이야. 잠깐만!');return}if(play){yt.pauseVideo();return}yt.playVideo();clearTimeout(hintT);hintT=setTimeout(()=>{if(!play)ui('영상 화면을 한 번 눌러줘 ▶ 안 나오면 유튜브 앱 링크로!')},2200)};
tt.onclick=mini.onclick=toggle;ui();

/* ── 손잡고 달리는 두 사람 ── */
const RF=20,runner=(sel,dir,G,o,fade=.75)=>{const rc=$(sel),rg=rc.getContext('2d'),rims=Array.from({length:RF},(_,i)=>{const m=new Image();m.src=A(`img/${dir}/${i}.webp?v=16`);return m});
const runP=o;let rt=0,ron2=false,parts=[],lastF=-1;
const drawR=dt=>{const q=Math.min(devicePixelRatio,2),W=rc.clientWidth,H=rc.clientHeight;if(rc.width!==Math.round(W*q)||rc.height!==Math.round(H*q)){rc.width=Math.round(W*q);rc.height=Math.round(H*q)}rg.setTransform(q,0,0,q,0,0);rg.clearRect(0,0,W,H);
  rt+=dt*1.42;const f=Math.floor(rt*RF)%RF,im=rims[f];if(!im.complete||!im.naturalWidth)return;const s=1-.42*runP.p,w=W*s,h=w*im.naturalHeight/im.naturalWidth,x=(W-w)/2+Math.sin(rt*1.1)*W*.006,gy=H*G-H*.10*runP.p,y=gy-h*.955,al=1-Math.max(0,runP.p-fade)*4;
  if(al<=0)return;rg.globalAlpha=al;
  let g=rg.createRadialGradient(W/2,gy,0,W/2,gy,w*.42);g.addColorStop(0,'#12020ecc');g.addColorStop(.5,'#12020e66');g.addColorStop(1,'#12020e00');rg.save();rg.translate(0,gy);rg.scale(1,.085);rg.translate(0,-gy);rg.fillStyle=g;rg.fillRect(0,gy-w,W,w*2);rg.restore();
  const st=4,n=Math.floor(h*.62/st),ih=im.naturalHeight,iw=im.naturalWidth;rg.globalCompositeOperation='screen';for(let i=0;i<n;i++){const sy=ih*(.955-(i+1)*st/h),k=i/n;if(sy<0)break;rg.globalAlpha=al*.62*Math.pow(1-k,1.25);const dx=Math.sin(i*.55+rt*13)*(1+k*7)+Math.sin(i*1.7-rt*21)*k*4;rg.drawImage(im,0,sy,iw,ih*st/h,x+dx-k*4,gy+i*st*.92,w+k*8,st+.6)}
  for(const[c,ox]of[['#ff2e93',-.16],['#00d8ff',.16]]){g=rg.createRadialGradient(W/2+ox*w,gy+h*.05,0,W/2+ox*w,gy+h*.05,w*.24);g.addColorStop(0,c+'55');g.addColorStop(1,c+'00');rg.globalAlpha=al*(.7+.3*Math.sin(rt*12.566));rg.save();rg.translate(0,gy);rg.scale(1,.24);rg.translate(0,-gy);rg.fillStyle=g;rg.fillRect(0,gy-w*.5,W,w);rg.restore()}
  rg.globalCompositeOperation='source-over';rg.globalAlpha=al;rg.drawImage(im,x,y,w,h);
  if(f!==lastF){lastF=f;const hit={0:-.17,10:-.12,19:.17,9:.12}[f];if(hit!==undefined)for(let i=0;i<13;i++)parts.push({x:W/2+(hit+R(-.03,.03))*w,y:gy+R(-2,4),vx:R(-46,46)*s,vy:R(-95,-14)*s,l:1,r:R(.7,2.3),c:hit<0?['#ff5fae','#ffd27a'][i%2]:['#5cf0ff','#ffb3da'][i%2]});if(f%3===0)parts.push({x:W/2+R(-.44,.44)*w,y:gy-R(.2,.8)*h,vx:R(-9,9),vy:R(4,20),l:.9,r:R(.6,1.7),c:['#ffe3a0','#ff9acb','#9df6ff'][f%9/3|0]})}
  rg.globalCompositeOperation='lighter';parts=parts.filter(p=>(p.l-=dt*1.25)>0);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=70*dt*(p.l>.0?1:0);if(p.y>gy+7)p.vy*=-.35;rg.globalAlpha=al*p.l*.28;rg.fillStyle=p.c;rg.beginPath();rg.arc(p.x,p.y,p.r*3.4,0,7);rg.fill();rg.globalAlpha=al*p.l;rg.beginPath();rg.arc(p.x,p.y,p.r,0,7);rg.fill()}
  rg.globalCompositeOperation='source-over';rg.globalAlpha=1};
new IntersectionObserver(([e])=>ron2=e.isIntersecting).observe(rc);return{draw:drawR,first:rims[0],get on(){return ron2}}};
const runP={p:0},runP2={p:0},R1=runner('#run','run',.66,runP,.12),R2=runner('#run2','run2',.72,runP2);
let shop=null,buggy=null;
let pt=0;const tickR=t=>{const dt=Math.min(.05,(t-pt)/1000||0);pt=t;if(!document.hidden){if(opened){R1.on&&R1.draw(dt);R2.on&&R2.draw(dt);shop?.on&&shop.draw(dt);buggy?.on&&buggy.draw(dt)};stepT(dt)}requestAnimationFrame(tickR)};
if(calm){for(const x of[R1,R2])x.first.complete?x.draw(0):x.first.onload=()=>x.draw(0);arms[0].decode?.().then(drawT).catch(()=>{});requestAnimationFrame(tickR)}else requestAnimationFrame(tickR);

/* 스크롤 연출 */
const start=()=>{
  ScrollTrigger.create({trigger:'.mood',start:'bottom top',onEnter:()=>mini.classList.add('on'),onLeaveBack:()=>{mini.classList.remove('on')}});
  $$('.step').forEach((e,i)=>ScrollTrigger.create({trigger:e,start:'top 60%',end:'bottom 60%',onToggle:s=>{if(s.isActive)zone=i;else if(zone===i)zone=-1;badge()}}));
  ScrollTrigger.create({trigger:'#act3',start:'top 20%',end:'bottom 20%',onToggle:s=>[mini,$('#jump')].forEach(e=>e.classList.toggle('low',s.isActive))});
  if(calm)return;
  gsap.to(hero,{zm:1.9,sp:1.3,ease:'none',scrollTrigger:{trigger:'#act1',start:'top top',end:'bottom top',scrub:.4}});
  gsap.to(runP,{p:1,ease:'none',scrollTrigger:{trigger:'#act1',start:'top top',end:'bottom 25%',scrub:.4}});
  gsap.to('.title h1',{scale:1.5,opacity:0,ease:'none',scrollTrigger:{trigger:'#act1',start:'top -8%',end:'top -55%',scrub:true}});
  ScrollTrigger.create({trigger:'#booth',start:'top 45%',once:true,onEnter:print});
  gsap.from('#bq',{scale:.86,y:90,opacity:0,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:'#stage',start:'top 70%',onEnter:()=>petal(18)}});
  const dn={v:0};gsap.to(dn,{v:851,duration:2.2,ease:'power2.out',scrollTrigger:{trigger:'#stage',start:'top 70%'},onUpdate:()=>$('#d851').textContent=Math.round(dn.v)});
  $$('.letter p').forEach(p=>gsap.from(p,{y:22,opacity:0,duration:.9,ease:'power2.out',scrollTrigger:{trigger:p,start:'top 94%'}}));
  $$('.promise>*,.ah>*,#act3>h2,.step h3').forEach(e=>gsap.from(e,{y:46,duration:.8,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 94%'}}));
  gsap.fromTo('.cam',{rotationX:16,z:-300},{rotationX:-2,z:0,ease:'none',scrollTrigger:{trigger:'#room',start:'top bottom',end:'center center',scrub:.5}});
  gsap.timeline({scrollTrigger:{trigger:'#act4',start:'top top',end:'bottom bottom',scrub:.5}})
   .fromTo(fin,{zm:1,sp:.3},{zm:1.32,sp:1.25,ease:'none',duration:1},0)
   .fromTo(runP2,{p:0},{p:.34,ease:'none',duration:1},0)
   .fromTo('.pt1',{y:0},{y:-14,duration:1,ease:'none'},0);
  gsap.from('.pt1 h2,.pt1 .echo,.met',{x:-46,stagger:.12,duration:1,ease:'power3.out',scrollTrigger:{trigger:'#act4',start:'top 40%'}});
};
const clock=()=>{const s=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Seoul'});$$('.clock').forEach(e=>e.textContent=s);$('#kmh').textContent=String(Math.round(40+fin.sp*88+Math.sin(Date.now()/900)*3)).padStart(3,'0')};setInterval(clock,500);clock();

/* 3D 기울임 */
const tilt=e=>{if(calm)return;gsap.set(e,{transformPerspective:800});const x=gsap.quickTo(e,'rotationY',{duration:.45,ease:'power2'}),y=gsap.quickTo(e,'rotationX',{duration:.45,ease:'power2'});
  e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();x(((v.clientX-r.x)/r.width-.5)*16);y((.5-(v.clientY-r.y)/r.height)*14)});['pointerleave','pointerup','pointercancel'].forEach(n=>e.addEventListener(n,()=>{x(0);y(0)}))};

/* 꽃잎 */
const petal=n=>{if(calm)return;const b=$('#petals'),h=b.clientHeight,w=b.clientWidth;for(let i=0;i<n;i++){const p=document.createElement('i');p.className='pt';b.append(p);
  gsap.fromTo(p,{x:R(0,w),y:R(-90,-20),rotation:R(0,360),scale:R(.5,1.15),opacity:1},{y:h+R(20,130),x:'+='+R(-90,90),rotation:'+='+R(180,540),rotationX:R(200,500),duration:R(3,6),delay:R(0,1.2),ease:'sine.in',onComplete:()=>p.remove()});gsap.to(p,{opacity:0,duration:.7,delay:3.6})}};

/* 포토부스 : 플래시 → 인화 → 흔들리며 현상 */
let busy=false;const print=()=>{if(calm||busy)return;busy=true;const f='#film',c=$('#lcd');gsap.killTweensOf(f);
  gsap.timeline({onComplete:()=>{busy=false;$('#print').textContent='PRINT AGAIN'}})
   .set(f,{yPercent:-102,rotation:0,filter:'brightness(.2) sepia(1) contrast(.7)'},0).call(()=>c.textContent='3',null,0).call(()=>c.textContent='2',null,.4).call(()=>c.textContent='1',null,.8).call(()=>{c.textContent='FLASH ✨'},null,1.2)
   .fromTo('#shot',{opacity:0},{opacity:.95,duration:.06,repeat:3,yoyo:true},1.2).call(()=>c.textContent='PRINTING',null,1.7)
   .to(f,{yPercent:-74,duration:.75,ease:'power1.inOut'},1.8).to(f,{yPercent:-48,duration:.75,ease:'power1.inOut'},2.65).to(f,{yPercent:-22,duration:.75,ease:'power1.inOut'},3.5).to(f,{yPercent:0,duration:.8,ease:'back.out(1.3)'},4.35)
   .to(f,{filter:'brightness(1) sepia(0) contrast(1)',duration:3.2,ease:'power1.inOut'},2.6)
   .to(f,{keyframes:{rotation:[0,2.6,-2,1.3,-.8,.4,0]},duration:3.4,ease:'sine.inOut'},4.9).call(()=>c.textContent='2026 ♥ 2027',null,5.2)};
$('#print').onclick=print;

/* 851송이 꽃다발 : 렌더링한 꽃 위로 빛이 천천히 지나간다 */
const bc=$('#bq'),bg=bc.getContext('2d'),bi=new Image();let bon=false,bp=[.35,.3];bi.src=A('img/bouquet.webp?v=9');
const drawB=t=>{const W=1160,H=1300,s=t/1000;bg.clearRect(0,0,W,H);bg.save();bg.translate(W/2,H*.95);bg.rotate(Math.sin(s*.8)*.006);bg.translate(-W/2,-H*.95);bg.drawImage(bi,0,0,W,H);bg.restore();
  bg.globalCompositeOperation='source-atop';const x=W*(bp[0]+.22*Math.sin(s*.5)),y=H*(bp[1]+.10*Math.sin(s*.73));let g=bg.createRadialGradient(x,y,0,x,y,W*.42);g.addColorStop(0,'#ffe2c03d');g.addColorStop(1,'#ffe2c000');bg.fillStyle=g;bg.fillRect(0,0,W,H);
  g=bg.createRadialGradient(W/2,H*.42,W*.30,W/2,H*.45,W*.72);g.addColorStop(0,'#14040c00');g.addColorStop(1,'#14040c8c');bg.fillStyle=g;bg.fillRect(0,0,W,H);
  bg.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const k=Math.max(0,Math.sin(s*1.3+i*2.4))**14;if(k<.02)continue;const a=W*(.2+.6*((i*.618)%1)),b=H*(.22+.34*((i*.377)%1)),r=13*k;bg.strokeStyle=`rgba(255,240,215,${k*.8})`;bg.lineWidth=1.6;bg.beginPath();bg.moveTo(a-r,b);bg.lineTo(a+r,b);bg.moveTo(a,b-r);bg.lineTo(a,b+r);bg.stroke()}bg.globalCompositeOperation='source-over'};
const loopB=t=>{if(!bon)return;drawB(t);if(!calm)requestAnimationFrame(loopB)};bi.onload=()=>drawB(0);
new IntersectionObserver(([e])=>{const w=bon;bon=e.isIntersecting;if(bon&&!w)requestAnimationFrame(loopB)}).observe(bc);
bc.addEventListener('pointermove',e=>{const r=bc.getBoundingClientRect();bp=[(e.clientX-r.x)/r.width,(e.clientY-r.y)/r.height]});bc.addEventListener('pointerdown',()=>petal(12));

/* 명예의 전당 : 벽 3줄 + 바닥 3줄에 103장 전부, 비율 그대로 */
const AR=[0.747, 0.747, 0.747, 1.336, 1.347, 1.259, 0.744, 1.34, 1.337, 0.749, 0.748, 1.339, 0.748, 0.559, 0.745, 0.748, 0.747, 1.256, 1.337, 1.336, 0.674, 0.751, 0.745, 0.747, 0.748, 1.417, 0.747, 1.331, 1.344, 1.336, 0.673, 1.334, 1.337, 1.334, 1.263, 0.628, 0.748, 1.327, 1.331, 0.75, 0.748, 0.75, 0.746, 0.747, 0.744, 1.334, 0.748, 1.342, 0.748, 0.746, 0.749, 0.756, 0.745, 0.747, 0.746, 0.751, 0.747, 0.75, 1.34, 1.337, 1.336, 1.34, 1.339, 1.337, 1.337, 1.333, 1.339, 1.33, 0.744, 0.746, 1.336, 0.745, 0.746, 0.749, 1.34, 1.335, 0.748, 0.748, 0.747, 1.344, 0.746, 0.747, 1.336, 0.754, 0.744, 1.339, 0.746, 1.344, 0.749, 0.747, 0.747, 1.336, 1.339, 0.751, 1.337, 0.747, 1.337, 0.75, 0.684, 1.047, 1.517, 0.748, 0.664];const N=AR.length;
const room=$('#room'),pan=$('#pan'),beam=$('#beam'),pool=$('.pool');
const rows=(()=>{const tot=AR.reduce((a,b)=>a+b,0)/6,o=[[],[],[],[],[],[]];let k=0,s=0;AR.forEach((a,i)=>{if(k<5&&s+a/2>tot*(k+1))k++;o[k].push(i+1);s+=a});return o})();
const rowH=r=>`<div class="rw">${r.map(i=>`<button data-p="${i}" aria-label="추억 사진 ${i} 크게 보기" style="flex:${AR[i-1]} 1 0;aspect-ratio:${AR[i-1]}"><img src="${A(`img/hall/t${i}.webp`)}" alt="" decoding="async"><i></i></button>`).join('')}</div>`;
$('#wall').innerHTML=rows.slice(0,3).map(rowH).join('');$('#floor').innerHTML=rows.slice(3).map(rowH).join('');
const tl=$$('#room button'),lq=new Float32Array(N).fill(-1);let L={x:0,y:0},G={x:0,y:0},held=0,ron=false,pos=[],tick=0,px=0,pv=0,drag=null,moved=0,idle=0,dirn=-1;
const lim=()=>Math.max(0,(pan.offsetWidth-room.clientWidth)/2+30);
const measure=()=>{const o=room.getBoundingClientRect();pos=tl.map(b=>{const r=b.getBoundingClientRect();return[r.x-o.x+r.width/2,r.y-o.y+r.height/2]})};
const aim=e=>{const r=room.getBoundingClientRect();G={x:e.clientX-r.x,y:e.clientY-r.y};held=performance.now()+2200};
room.addEventListener('pointerdown',e=>{aim(e);drag=e.clientX;moved=0;pv=0});
addEventListener('pointermove',e=>{if(drag!==null){const d=e.clientX-drag;drag=e.clientX;moved+=Math.abs(d);px+=d*1.25;pv=d*1.25;idle=performance.now()+3500}if(room.contains(e.target))aim(e)});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>drag=null));
addEventListener('scroll',()=>{if(ron)pv+=Math.sign(dirn)*.5},{passive:true});
const spot=t=>{if(!ron)return;const w=room.clientWidth,h=room.clientHeight,m=lim();
  if(drag===null){px+=pv;pv*=.94;if(t>idle){px+=dirn*(w>800?.75:.45);if(px<-m)dirn=1;if(px>m)dirn=-1}}px=clamp(px,-m,m);pan.style.transform=`translate3d(${px}px,0,0)`;
  if(t>held)G={x:w*(.5+.36*Math.sin(t/2100)),y:h*(.42+.27*Math.sin(t/1400+1))};L.x+=(G.x-L.x)*.1;L.y+=(G.y-L.y)*.1;if(tick++%5===0)measure();const rad=Math.max(135,Math.min(w*.2,280));
  tl.forEach((b,i)=>{const p=pos[i],q=p[0]<-200||p[0]>w+200?0:clamp(1.3-Math.hypot(p[0]-L.x,(p[1]-L.y)*1.1)/rad,0,1);if(Math.abs(q-lq[i])<.008)return;lq[i]=q;b.lastChild.style.opacity=.80*(1-q);b.style.transform=q>.01?`translateZ(${q*54}px)`:'none';b.style.boxShadow=q>.55?`0 0 ${q*30}px #ffd9a099,0 0 0 1px #ffe7b8`:''});
  pool.style.transform=`translate(${L.x}px,${L.y}px)`;const dx=L.x-w/2,ang=Math.atan2(-dx,L.y+120)*57.3;beam.style.transform=`rotate(${ang}deg) scaleY(${Math.hypot(dx,L.y+120)/1000})`;
  if(!calm)requestAnimationFrame(spot)};
new IntersectionObserver(([e])=>{const was=ron;ron=e.isIntersecting;if(ron&&!was){if(calm)tl.forEach(b=>b.lastChild.style.opacity=.1);else requestAnimationFrame(spot)}}).observe(room);
const lb=$('#lb');let cur=1;const show=(i,d=0)=>{cur=(i+N-1)%N+1;const im=lb.querySelector('img');im.src=A(`img/hall/${cur}.webp`);im.alt=`함께한 추억 ${cur}`;lb.querySelector('p').textContent=`${cur} / ${N}`;if(!calm)gsap.fromTo(im,{x:d*90,opacity:0,scale:d?1:.8,rotation:0},{x:0,opacity:1,scale:1,duration:.4,ease:'power3.out'})};
room.onclick=e=>{if(moved>10)return;const b=e.target.closest('[data-p]');if(b){lb.showModal();show(+b.dataset.p)}};
lb.querySelector('.x').onclick=()=>lb.close();lb.querySelector('.pv').onclick=()=>show(cur-1,-1);lb.querySelector('.nx').onclick=()=>show(cur+1,1);
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1,-1);if(e.key==='ArrowRight')show(cur+1,1)});
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>45)show(cur+(d<0?1:-1),d<0?1:-1)});
lb.onclick=e=>{if(e.target===lb)lb.close()};

/* 배경 빛줄기 : 화면에 보일 때만 움직이기 */
const wio=new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)));$$('.warp').forEach(w=>wio.observe(w));

/* 플래너 */
const Q=[['13:00','브레이크 타임 제한 안 받는 점심부터 스타트 🍽️'],['15:00','커피 수혈부터 시작 ☕']];
const fmt=t=>{const[h,m]=t.split(':').map(Number);return`${h<12?'오전':'오후'} ${h%12||12}:${String(m).padStart(2,'0')}`},full=()=>`12월 31일 ${fmt(st.t)} (${st.t})`;
const C=['전체','양식/브런치/와인','일식/우동/카츠','멕시칸','한식/아시안/분식','☕ 카페/디저트'];
const S=[
[1,'마야 (Maya)','감성 공간에서 즐기는 파스타, 뇨끼 & 스테이크','뚝섬역·성수역 도보권','xKzveYP3'],
[1,'서울숲포도피자 성수','서울숲 감성 아지트 피자 & 내추럴 와인','서울숲4길','GnC5oOPw'],
[1,'투파인드피터 서울성수점','코지하고 세련된 이탈리안 다이닝','성수동','GEu5DFcI'],
[1,"사델스서울 (Sadelle's Seoul)",'뉴욕 감성 올데이 브런치 & 다이닝','연무장길','FN7ZRQl1'],
[2,'카리스 성수 (Caris)','무드 있는 일식 다이닝','성수동','FUiRjW08'],
[2,'호호식당 성수','따뜻한 일본 가정식, 사케동, 가츠나베 & 스테이크 정식','서울숲4길','56a4z6jM'],
[2,'사토규카츠 성수직영점','입에서 녹는 프리미엄 규카츠 다이닝','연무장길','IM4vcB16'],
[2,'화화돈 성수점','두툼하고 퀄리티 높은 프리미엄 돈카츠','성수동','FshjoPb6'],
[2,'소바마에','정갈하고 깊은 맛의 수타 소바 & 우동 다이닝','왕십리로4길','xuIs25Yx'],
[2,'고우성수','연말 밤 무드 낭낭한 프리미엄 이자카야','성수동','F3orRRnu'],
[4,'선채 성수','아늑하고 프라이빗한 무드의 한식·아시안 다이닝','성수동','x3HRC4Ic'],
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
[1,'제이드앤워터 성수 LCDC점','LCDC 4층의 고혹적인 브런치 & 티 라운지','LCDC 4층','GiajO6nZ'],
[2,'핫쵸 성수점','힙한 무드의 일식 스팟','성수동','5VAPSYxJ'],
[4,'사우나미 성수','유니크한 콘셉트의 성수 핫플','성수동','FfBe7qqt'],
[1,'기러기둥지 성수','트러플 크림 뇨끼 & 와인, 아늑한 오두막 무드','연무장길','GgO3ftqy',1],
['5 1','팬톤 클래식','낮엔 커피, 밤엔 와인 & 위스키 하이볼','뚝섬로9길','FuEX8325',1],
[5,'하우스오브바이닐 성수점','LP 음악 들으면서 쉬는 레트로 카페','아차산로7길 2층','G58ELsoR'],
[5,'비아트 성수','티라미수 & 바질 시트러스 아이스티','아차산로5길 2층','FiLYiAqs'],
[5,'이트앤드링크 성수','수다 떨기 좋은 넓고 조용한 카페','성수일로8길','G3hdJN0t'],
[5,'더 하우스 오브 테라로사 서울','테라로사 스페셜티 커피','성수이로24길','5g4g6SfA'],
[5,'따우전드 성수점','연무장1길 1층 카페','연무장1길','FHlNXa0v'],
[5,'도토리오븐','연무장길 디저트 카페','연무장길','5v3l8R1I'],
[5,'클래식 해례커피 성수본점','연무장길 1층 커피 스팟','연무장길','5BkV6K5h'],
[5,'베커린 성수점','1, 2층으로 된 카페','연무장5가길','xk1VLuAI'],
[5,'팀홀튼 밴프 타운 성수점','캐나다에서 온 커피 & 도넛','아차산로9길','5dhN5Nnd'],
[5,'왓어브레드 성수점','성수이로 1층 빵 & 커피','성수이로26길','xKy6lXc1']];
/* 올영 해리포터 콜라보 : 이름, 예쁜 포인트, 최저가(원, 12/29 올영 온라인몰 기준), 상품번호, 그림 */
const HP=[
['클리오 킬 커버 파운웨어 쿠션','입학통지서 쿠션이래. 기획엔 입학통지서 스패출라까지!',27000,'A000000268380','✉️'],
['클리오 뮤즈 마스터 팔레트','기숙사 네 곳 컬러 팔레트. 기획엔 기숙사 파우치 증정',27000,'A000000248345','🏰'],
['클리오 크리스탈 글램 틴트','기숙사별 틴트에 기숙사 키링까지 (기획)',12600,'A000000185265','💄'],
['클리오 크리스탈 글램 밤 베어','미니 목도리 데코링이 같이 오는 립밤 (기획)',18000,'A000000263105','🧣'],
['클리오 프리즘 하이라이터','눈 내린 호그와트 성이 모티브래 ✨',26000,'A000000218380','❄️'],
['힌스 누 글로우 화이트 쿠션','골든 스니치 참 커버 증정',27200,'A000000261630','🪽'],
['힌스 로 글로우 젤 틴트','에디션 한정 컬러 + 스니치 캡 증정',12900,'A000000202912','💋'],
['홀리카홀리카 무드 아이 팔레트','핑크핑크한 톤이라 보기만 해도 예뻐',20900,'A000001005344','🎀'],
['웨이크메이크 헬시 글로우 밤 스틱','젤리빈 키링 달린 기획이 귀여워',12800,'A000000226241','🍬'],
['투쿨포스쿨 프로타주 펜슬','골든 스니치 글리터가 같이 온대. Y2K 느낌!',9900,'A000000120656','✨'],
['어뮤즈 24/7 솔리드 퍼퓸 바','해리포터 오브제 홀더에 끼우는 고체 향수',24600,'A000000251999','🪄'],
['아뜰리에페이 코지 파자마 EDP','이름부터 우리 파티 향수 아니야? ㅋㅋ',34000,'A000000267366','🛌'],
['비욘드 클래식 핸드크림','기숙사 4종 패키지. 우린 어느 기숙사일까?',7500,'A000000142709','🧴'],
['바이오던스 리얼 딥 마스크 7+1매','마스크팩도 기숙사별로 있대',28900,'A000000221807','🌙'],
['보다나 포켓 미니 판고데기','에디션 디자인으로 나온 미니 고데기',37000,'A000000202536','🎗️'],
['딜라이트 프로젝트 저당 프레첼','간식까지 에디션으로 나왔대 ㅋㅋ',4900,'A000000257706','🥨'],
['홀리카홀리카 젤테일 트리오','초콜릿 개구리 케이스에 브러쉬까지 귀여워',4900,'A000001005367','🐸'],
['웨이크메이크 소프트 블러링 아이팔레트','젤리빈 모양 팬에 책처럼 생긴 케이스',23800,'A000000180532','🎨'],
['웨이크메이크 볼드 립 블러 틴트','뚜껑에 개구리가 앉아 있어 ㅋㅋ',16000,'A000000258196','🐸'],
['웨이크메이크 스킨 퍼펙팅 커버 쿠션','해리 생일 케이크 쿠션이래 🎂',26800,'A000000261522','🎂'],
['파넬 시카마누 세럼쿠션','밤하늘에 수달 패트로누스 퍼프',29600,'A000000190611','🦦'],
['브링그린 대나무히알루 립에센스','부엉이, 스니치, 맨드레이크 랜덤 키링',6800,'A000001009153','🦉'],
['투쿨포스쿨 바이로댕 쉐이딩','퀴디치 무늬 쉐이딩에 쿼플 케이스',12800,'A000000145650','🧹']];
/* 책장 순서 : 한 쪽에 두 개씩 (사진 있는 것만) */
const BOOK=[[0,1],[2,3],[4,6],[17,8],[18,19],[7,16],[9,22],[20,21]];
const won=n=>n.toLocaleString('ko-KR')+'원';
const F=[['Sultry Lounge & Wine','레드 와인/칵테일 한잔하며 무드 있게 딥토크 & 음악 감상','silk','Sultry Lounge'],['00s Y2K Girlie Vibe','핀터레스트 감성 인증샷, 팩 & 폴라로이드로 텐션 업','y2k','00s Y2K Girlie'],['Ultra Cozy Healing','따끈한 야식 시켜놓고 이불 속 영화/예능 정주행','cozy','Ultra Cozy'],['Vodka Home Bar','소니네 보드카 3병으로 칵테일 직접 말아 마시는 홈바 오픈 🍸','vodka','Vodka Home Bar']];
const mix=()=>st.d.map(i=>F[i][3]).join(' + ');
let sent=false,st={t:'13:00',s:[],d:[],n:'',h:[]},tab=0,zone=-1;
try{const o=JSON.parse(localStorage.getItem('nye27'));if(o&&Array.isArray(o.s))st={t:/^([01]\d|2[0-3]):[0-5]\d$/.test(o.t)?o.t:'13:00',s:o.s.filter(i=>S[i]),d:(Array.isArray(o.d)?o.d:[o.d]).filter(i=>F[i]),n:typeof o.n==='string'?o.n:'',h:(Array.isArray(o.h)?o.h:[]).filter(i=>HP[i])}}catch(e){}
const save=()=>{try{localStorage.setItem('nye27',JSON.stringify(st))}catch(e){}};
$('#quick').innerHTML=Q.map(q=>`<button data-q="${q[0]}"><b>${fmt(q[0])}</b><span>${q[1]}</span></button>`).join('');
const setT=t=>{st.t=t;save();paint();if(!$('#pass').hidden)pass()},shift=d=>{const[h,m]=st.t.split(':').map(Number),v=(h*60+m+d+1440)%1440;setT(`${String(v/60|0).padStart(2,'0')}:${String(v%60).padStart(2,'0')}`)};
$('#time').onclick=e=>{const b=e.target.closest('[data-dt]');if(b)shift(+b.dataset.dt);else if(e.target.closest('#ap'))shift(720)};
$('#quick').onclick=e=>{const b=e.target.closest('[data-q]');if(b)setT(b.dataset.q)};$('#tin').oninput=e=>{if(e.target.value)setT(e.target.value.slice(0,5))};
$('#tabs').innerHTML=C.map((c,i)=>`<button data-t="${i}">${c}</button>`).join('');
$('#spots').innerHTML=S.map((s,i)=>[s,i]).sort((a,b)=>parseInt(a[0][0])-parseInt(b[0][0])).map(([s,i])=>`<div class="card" data-c="${s[0]}"><button class="pick" data-k="s" data-i="${i}"><b>${s[1]}</b><span>${s[2]}</span>${s[5]?'<em class="rsv">📞 미리 예약하고 싶으면 소니한테 말해줘!</em>':''}</button><a href="https://naver.me/${s[4]}" target="_blank" rel="noopener" aria-label="${s[1]} 지도 보기">지도 보기 ↗</a></div>`).join('');
{const bk=$('#book'),it=i=>{const h=HP[i];return`<div class="hi"><img src="${A(`img/hp/${i}.webp?v=23`)}" alt="${h[0]}" loading="lazy" decoding="async"><div><b>${h[0]}</b><span>${h[1]}</span><em>${won(h[2])}~</em><div class="ha"><button class="wish" data-k="h" data-i="${i}" aria-label="${h[0]} 찜하기"></button><a href="https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=${h[3]}" target="_blank" rel="noopener" aria-label="${h[0]} 올리브영에서 보기">올영 ↗</a></div></div></div>`};
bk.innerHTML=`<div class="pg cover"><canvas id="shopcv"></canvas><p><b>Magical Editions</b>옆으로 획 넘겨서 구경해봐 📖</p></div>`+BOOK.map((p,n)=>`<div class="pg">${p.map(it).join('')}<small>${n+1}</small></div>`).join('')+`<div class="pg end"><p>🏰</p><p>올리브영N 성수 1층은 31일부터 <b>호그와트 신년 연회장</b>처럼 꾸며진대. 구경만 해도 재밌겠다!</p><a href="https://www.sentv.co.kr/article/view/sentv202612230088" target="_blank" rel="noopener">기사 보기 ↗</a><a href="https://www.oliveyoung.co.kr/store/search/getSearchMain.do?query=%ED%95%B4%EB%A6%AC%ED%8F%AC%ED%84%B0" target="_blank" rel="noopener">에디션 전체 구경하기 ↗</a><small>가격은 12월 29일 올영 온라인몰 최저가라서 매장이랑 다를 수 있어. 사진 출처: 올리브영 · © &amp; ™ WBEI</small></div>`;
const P=[...bk.children],two=()=>bk.clientWidth>=720;let at=0,busy=false;
const lay=()=>{const t=two();if(t)at-=at%2;bk.classList.toggle('two',t);P.forEach((p,i)=>{const on=i===at||(t&&i===at+1);gsap.set(p,{clearProps:'all'});p.classList.toggle('on',on);p.classList.toggle('R',t&&i%2===1);p.inert=!on});$('#bprev').disabled=at===0;$('#bnext').disabled=at+(t?2:1)>=P.length;$('#bnum').textContent=`${at/(t?2:1)+1} / ${Math.ceil(P.length/(t?2:1))}`};
/* 책장 넘기기 : 휴대폰은 한 쪽씩, 큰 화면은 펼친 책처럼 */
const turn=d=>{const t=two(),n=at+d*(t?2:1);if(busy||n<0||n>=P.length)return;if(calm){at=n;lay();return}busy=true;const done=()=>{at=n;busy=false;lay()},ease='power2.in',o={transformPerspective:1900};
  if(!t){const a=P[d>0?at:n],b=P[d>0?n:at];[a,b].forEach(p=>p.classList.add('on'));gsap.set(b,{zIndex:1});gsap.fromTo(a,{...o,zIndex:3,transformOrigin:'0% 50%',rotationY:d>0?0:-105,filter:d>0?'brightness(1)':'brightness(.6)'},{rotationY:d>0?-105:0,filter:d>0?'brightness(.6)':'brightness(1)',duration:.55,ease:d>0?'power2.in':'power2.out',onComplete:done})}
  else{const f=d>0?P[at+1]:P[at],g=d>0?P[n]:P[n+1],u=d>0?P[n+1]:P[n];[g,u].forEach(p=>p.classList.add('on'));gsap.set(u,{zIndex:1});gsap.set([P[at],P[at+1]],{zIndex:2});gsap.set(g,{...o,zIndex:4,transformOrigin:d>0?'100% 50%':'0% 50%',rotationY:d>0?90:-90});
    gsap.timeline({onComplete:done}).fromTo(f,{...o,zIndex:4,transformOrigin:d>0?'0% 50%':'100% 50%',rotationY:0},{rotationY:d>0?-90:90,filter:'brightness(.65)',duration:.3,ease}).fromTo(g,{filter:'brightness(.65)'},{rotationY:0,filter:'brightness(1)',duration:.34,ease:'power2.out'})}};
$('#bprev').onclick=()=>turn(-1);$('#bnext').onclick=()=>turn(1);bk.onkeydown=e=>{if(e.target===bk&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}};
let x0=null,y0=0,mv=false;bk.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;mv=false});addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>38&&Math.abs(d)>Math.abs(e.clientY-y0)*1.2){mv=true;turn(d<0?1:-1)}x0=null});addEventListener('pointercancel',()=>x0=null);bk.addEventListener('dragstart',e=>e.preventDefault());bk.addEventListener('click',e=>{if(mv){e.preventDefault();e.stopPropagation();mv=false}else if(e.target.closest('.cover'))turn(1)},true);
lay();let lw=two();new ResizeObserver(()=>{if(two()!==lw){lw=two();lay()}}).observe(bk)}
$('#fits').innerHTML=F.map((f,i)=>`<button data-k="d" data-i="${i}" style="background-image:url(${A(`img/${f[2]}.webp?v=7`)})"><div><b>${f[0]}</b><span>${f[1]}</span></div></button>`).join('');

const badge=()=>{const b=$('#picked'),m=zone===2;b.hidden=!((zone===1&&st.s.length)||(m&&st.d.length));document.body.classList.toggle('pk',!b.hidden);b.textContent=m?`무드 ${st.d.length}개 믹스! 다음으로 ↓`:`${st.s.length}곳 골랐어! 다음으로 ↓`};
$('#picked').onclick=()=>$(zone===2?'#t4':'#t3').scrollIntoView({behavior:calm?'auto':'smooth'});
/* 고른 무드끼리 네온 빛줄기로 연결 */
const fits=$('#fits');fits.insertAdjacentHTML('afterbegin','<svg id="link" aria-hidden="true"><defs><linearGradient id="lg" x2="1" y2="1"><stop stop-color="#FF2E93"/><stop offset=".5" stop-color="#E5C158"/><stop offset="1" stop-color="#00F0FF"/></linearGradient></defs><path class="gl"/><path class="co"/><path class="fl"/></svg>');
const beamL=()=>{const o=fits.getBoundingClientRect(),c=st.d.map(i=>{const b=fits.querySelector(`[data-i="${i}"]`);return[b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight/2]});let d='';c.forEach((p,i)=>{if(!i)d=`M${p}`;else{const a=c[i-1],k=i%2?1:-1,mx=(a[0]+p[0])/2+(Math.abs(a[0]-p[0])<5?k*46:0),my=(a[1]+p[1])/2+(Math.abs(a[1]-p[1])<5?k*46:0);d+=`Q${mx} ${my} ${p}`}});if(c.length>2)d+=`L${c[0]}`;$$('#link path').forEach(p=>p.setAttribute('d',c.length>1?d:''));$('#mix').textContent=st.d.length?`오늘 밤 무드: ${mix()}`:''};
new ResizeObserver(()=>beamL()).observe(fits);
const paint=()=>{const hm=st.t.split(':');$('#ap').textContent=+hm[0]<12?'오전':'오후';$('#hh').textContent=hm[0]%12||12;$('#mm').textContent=hm[1];if($('#tin').value!==st.t)$('#tin').value=st.t;$('#tsum').textContent=full()+'에 만나!';$$('[data-q]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q===st.t));$$('[data-k]').forEach(b=>{const k=b.dataset.k,i=+b.dataset.i,v=st[k].includes(i);b.setAttribute('aria-pressed',v);(k==='d'?b:b.parentNode).classList.toggle('on',v)});{const n=st.s.length+st.d.length+st.h.length;$$('.cnt').forEach(e=>e.textContent=n);$('#dock span').textContent=n?n+'개 ✓':'비었어';$('#dock').classList.toggle('ok',!!n)}
  $$('#tabs button').forEach((b,i)=>{b.classList.toggle('on',i===tab);b.setAttribute('aria-pressed',i===tab)});$$('#spots .card').forEach(c=>c.style.display=!tab||c.dataset.c.split(' ').includes(String(tab))?'':'none');
  [fmt(st.t),st.s.length&&st.s.length+'곳 ✓',st.d.length&&st.d.length+'개 ✓',sent&&'완료 ✓'].forEach((v,i)=>{const a=$$('#steps a')[i];a.classList.toggle('ok',!!v);a.querySelector('span').textContent=v||['택 1','복수 선택','믹스 가능','전송!'][i]});badge();beamL();$('.prog s').style.width=[1,st.s.length,st.d.length,sent].filter(Boolean).length*25+'%'};
$('#act3').addEventListener('click',e=>{const b=e.target.closest('[data-k]'),t=e.target.closest('[data-t]'),a=e.target.closest('#steps a');
  if(a){e.preventDefault();$(a.getAttribute('href')).scrollIntoView({behavior:calm?'auto':'smooth'})}
  if(b){const k=b.dataset.k,i=+b.dataset.i;st[k]=st[k].includes(i)?st[k].filter(x=>x!==i):[...st[k],i].sort((a,b)=>k==='d'?a-b:0);$('#msg').textContent='';save();paint();if(!$('#pass').hidden)pass();if(st[k].includes(i))buggy?.add(k,i,k==='h'?b.closest('.hi').firstElementChild:b);else buggy?.sync();if(k==='h'){const on=st.h.includes(i);toast(on?`찜했어 🤍 에디션 ${st.h.length}개`:'찜에서 뺐어!')}
    if(!calm)gsap.fromTo(k==='d'?b:b.parentNode,{scale:.95},{scale:1,duration:.5,ease:'elastic.out(1,.5)'})}
  if(t){tab=+t.dataset.t;paint();if(!calm)gsap.fromTo($$('#spots .card').filter(c=>c.style.display!=='none'),{y:16,opacity:0},{y:0,opacity:1,duration:.35,stagger:.03});ScrollTrigger.refresh()}});
/* ── 은색 카트 : 올영 구경하는 장면 ── */
const cartImgs=(dir,n)=>Array.from({length:n},(_,i)=>{const m=new Image();m.src=A(`img/${dir}/${i}.webp?v=21`);return m});
const fit=c=>{const q=Math.min(devicePixelRatio,2),W=c.clientWidth,H=c.clientHeight,g=c.getContext('2d');if(c.width!==Math.round(W*q)||c.height!==Math.round(H*q)){c.width=Math.round(W*q);c.height=Math.round(H*q)}g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,W,H);return[g,W,H]};
const seen=(c,o)=>{new IntersectionObserver(([e])=>o.on=e.isIntersecting,{rootMargin:'15% 0px'}).observe(c);return o};
const glow=(g,x,y,rx,ry,c)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,c);q.addColorStop(1,c.slice(0,7)+'00');g.fillStyle=q;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()};
const CN=16;
shop=(()=>{const cv=$('#shopcv'),im=cartImgs('shop',CN);let t=0,bg=null;const o={on:false,first:im[0],pop:0};
  /* 네온 매장 : 진열대 */
  const store=(W,H)=>{const c=document.createElement('canvas'),q=Math.min(devicePixelRatio,2);c.width=W*q;c.height=H*q;c.W=W;c.H=H;const g=c.getContext('2d');g.scale(q,q);let k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#2a0722');k.addColorStop(.7,'#5a1040');k.addColorStop(.72,'#2c0820');k.addColorStop(1,'#14040c');g.fillStyle=k;g.fillRect(0,0,W,H);
    let z=7;const rnd=()=>(z=(z*16807)%2147483647)/2147483647,C=['#7d1f3f','#1f5c46','#2b3f86','#d9a441','#ff7fb4','#efe2cf','#8e5bd0','#ff4f9a'];
    for(let n=0;n<4;n++){const y=H*(.17+.165*n);for(let x=6;x<W-8;){const w=8+rnd()*20,h=H*(.045+rnd()*.075),r0=Math.min(5,w/3);g.globalAlpha=.55+.35*rnd();g.fillStyle=C[rnd()*8|0];g.beginPath();g.roundRect?g.roundRect(x,y-h,w,h,r0):g.rect(x,y-h,w,h);g.fill();g.globalAlpha=.5;g.fillStyle='#fff';g.fillRect(x+2,y-h*.6,Math.max(1,w-4),1.5);if(rnd()>.5){g.fillStyle='#ffe2a0';g.fillRect(x+w*.3,y-h-5,w*.4,5)}x+=w+3+rnd()*7}
      g.globalAlpha=1;g.fillStyle='#ff2e93';g.shadowColor='#ff2e93';g.shadowBlur=18;g.fillRect(0,y,W,3);g.fillStyle='#ffd9ec';g.shadowBlur=6;g.fillRect(0,y+.8,W,1);g.shadowBlur=0}
    k=g.createLinearGradient(0,H*.72,0,H);k.addColorStop(0,'#ff2e9355');k.addColorStop(1,'#ff2e9300');g.fillStyle=k;g.fillRect(0,H*.72,W,H);k=g.createRadialGradient(W/2,H*.5,W*.1,W/2,H*.5,W*.75);k.addColorStop(0,'#14040c40');k.addColorStop(1,'#14040cc0');g.fillStyle=k;g.fillRect(0,0,W,H);return c};
  o.draw=dt=>{const[g,W,H]=fit(cv);if(!bg||bg.W!==W||bg.H!==H)bg=store(W,H);g.drawImage(bg,0,0,W,H);t+=dt;o.pop=Math.max(0,o.pop-dt*2.4);const m=im[Math.floor(t*.42*CN)%CN];if(!m.complete||!m.naturalWidth)return;
    const a=m.naturalHeight/m.naturalWidth,h=Math.min(H*.86,W*.94*a),w=h/a,x=(W-w)/2,gy=H*.95,y=gy-h*.985-Math.sin(o.pop*Math.PI)*h*.03;
    glow(g,W/2,gy,w*.6,w*.06,'#12020edd');g.save();g.translate(0,gy*2-h*.03);g.scale(1,-1);g.globalAlpha=.16;g.drawImage(m,x,y,w,h);g.restore();
    g.drawImage(m,x,y,w,h)};
  return seen(cv,o)})();
/* ── 스크롤을 따라다니는 카트 : 다빈이를 태우고 소니가 민다. 고를 때마다 카트에 쏙 담긴다 ── */
buggy=(()=>{const el=$('#buggy'),cv=el.firstElementChild,im=cartImgs('ride',CN),WH=[[.657,.93,.026],[.86,.905,.024],[.484,.905,.022]];let t=0,hop=0,pile=[];const o={on:false};
  const pic=(k,i)=>{if(k!=='h'||!BOOK.flat().includes(i))return{e:k==='s'?'🍽️':k==='d'?'🥂':HP[i][4]};const m=new Image();m.src=A(`img/hp/${i}.webp?v=23`);return{m}};
  o.sync=()=>{const w=[...st.s.map(i=>['s',i]),...st.d.map(i=>['d',i]),...st.h.map(i=>['h',i])];pile=pile.filter(p=>w.some(([k,i])=>p.id===k+i));w.forEach(([k,i])=>{if(!pile.some(p=>p.id===k+i))pile.push({id:k+i,...pic(k,i),y:0,v:0,w:0})})};
  /* 누른 자리에서 카트까지 날아가서 떨어진다 */
  o.add=(k,i,from)=>{o.sync();const p=pile.find(q=>q.id===k+i);if(!p||calm||!o.on)return;const a=from.getBoundingClientRect(),b=cv.getBoundingClientRect(),f=document.createElement(p.m?'img':'i');f.className='fly';if(p.m)f.src=p.m.src;else f.textContent=p.e;document.body.append(f);p.w=1;p.y=-1;
    const X=b.x+b.width*.70,Y=b.y+b.height*.30;gsap.set(f,{x:a.x+a.width/2-32,y:a.y+a.height/2-32});gsap.timeline({onComplete:()=>{f.remove();p.w=0;p.y=-.20;p.v=0;hop=1}}).to(f,{x:X-32,duration:.7,ease:'power1.inOut'},0).to(f,{y:Math.min(a.y,Y)-90,duration:.34,ease:'power2.out'},0).to(f,{y:Y-32,duration:.36,ease:'power2.in'},.34).to(f,{scale:.42,rotation:300,duration:.7,ease:'power1.in'},0)};
  o.draw=dt=>{const[g,W,H]=fit(cv);hop=Math.max(0,hop-dt*1.7);t+=dt*(1+hop*1.3);const m=im[Math.floor(t*1.35*CN)%CN];if(!m.complete||!m.naturalWidth)return;const w=W*.80,h=w*m.naturalHeight/m.naturalWidth,x=W-w-2,y=H-h-3-Math.abs(Math.sin(hop*9))*hop*h*.05;
    glow(g,x+w*.55,y+h*.97,w*.5,w*.06,'#12020ecc');g.globalCompositeOperation='lighter';
    [[.657,.93,1.2],[.484,.905,.8],[.46,.60,.7],[.42,.42,.6]].forEach(([a,b,k],i)=>{const X=x+a*w,Y=y+b*h,q=g.createLinearGradient(X,0,0,0);q.addColorStop(0,'#ff4fa8');q.addColorStop(1,'#ff2e9300');const wv=Math.sin(t*9+i*2)*h*.012;[[k*w*.055,.22],[k*w*.02,.9]].forEach(([lw,al],n)=>{g.globalAlpha=al*(.7+.3*hop);g.strokeStyle=q;g.lineWidth=lw*(1+hop*.6);g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X-w*.35,Y+wv,0,Y+(i<2?h*.02:-h*.02)+wv*2);g.stroke()})});
    g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(m,x,y,w,h);
    /* 카트 안에 쌓이는 것들 (최근 7개) + 앞쪽 철망 */
    const L=pile.filter(p=>!p.w).slice(-7),z=w*.135;L.forEach((p,n)=>{if(p.y<0){p.v+=dt*2.2;p.y=Math.min(0,p.y+p.v*dt)}const c=n%4,rw=n/4|0,px=x+w*(.535+.092*c+(rw?.045:0)),py=y+h*(.635-.095*rw+p.y);g.save();g.translate(px,py);g.rotate(((n*37)%5-2)*.10);if(p.m&&p.m.complete&&p.m.naturalWidth){const s=Math.min(p.m.naturalWidth,p.m.naturalHeight);g.fillStyle='#fff';g.fillRect(-z/2-1.2,-z/2-1.2,z+2.4,z+2.4);g.drawImage(p.m,(p.m.naturalWidth-s)/2,(p.m.naturalHeight-s)/2,s,s,-z/2,-z/2,z,z)}else if(p.e){g.font=`${z*.95}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(p.e,0,0)}g.restore()});
    if(L.length){g.strokeStyle='#e4dcefb0';g.lineWidth=Math.max(.6,w*.0045);g.beginPath();for(let n=0;n<=11;n++){const q=x+w*(.47+.036*n);g.moveTo(q,y+h*.53);g.lineTo(q+w*.003,y+h*(.70+(n<6?.004:0)))}for(const b of[.575,.64]){g.moveTo(x+w*.47,y+h*b);g.lineTo(x+w*.885,y+h*b)}g.stroke()}
    g.globalCompositeOperation='lighter';WH.forEach(([a,b,r0],i)=>{const an=t*26+i;g.strokeStyle='#ff6bb8';g.lineWidth=w*.009;g.beginPath();g.arc(x+a*w,y+b*h,r0*w*1.1,an,an+2.4);g.stroke()});g.globalCompositeOperation='source-over'};
  /* 처음엔 'Plan our night' 옆에 크게 있다가, 스크롤하면 위에 남는 메뉴바 안으로 쏙 들어간다 */
  const bar=$('#steps'),dk=$('#dock');let pp=-1;const place=()=>{const w=bar.clientWidth,big=innerWidth>=900,bw=big?Math.min(330,w*.31):214,r=.87,dw=big?Math.min(118,dk.offsetWidth*.56):74,top=bar.getBoundingClientRect().top-10;let p=clamp(1-top/(big?300:240),0,1);p=p*p*(3-2*p);
    const x0=big?w-bw-6:(w-bw)/2+10,y0=-bw*r+7,x1=dk.offsetLeft+(big?dk.offsetWidth*.5-dw+4:(dk.offsetWidth-dw)/2-4),y1=big?-7:-2,k=1+(dw/bw-1)*p;el.style.width=bw+'px';el.style.height=bw*r+'px';el.style.transform=`translate(${x0+(x1-x0)*p}px,${y0+(y1-y0)*p}px) scale(${k})`;el.classList.toggle('in',p>.92);if(pp>=0&&Math.abs(p-pp)>.002)hop=Math.max(hop,.35);pp=p};
  new IntersectionObserver(([e])=>{o.on=e.isIntersecting;document.body.classList.toggle('bg-on',o.on);if(o.on){place();o.draw(0)}},{rootMargin:'0px 0px -12% 0px'}).observe($('#act3'));addEventListener('scroll',()=>o.on&&place(),{passive:true});new ResizeObserver(place).observe(bar);place();im[0].onload=()=>o.on&&o.draw(0);o.sync();return o})();
$('#note').value=st.n;$('#note').oninput=e=>{st.n=e.target.value;save()};paint();

const text=()=>['💌 다빈이의 NYE 파자마 파티 플랜','','📅 12/31 → 1/1 뚝섬역 소니네',`🕒 접선 시간: ${full()}`,...(st.s.length?[`🍽️ 가고 싶은 곳 ${st.s.length}곳`,...st.s.map(i=>'  · '+S[i][1])]:[]),...(st.d.length?[`🥂 파티 무드: ${mix()}`]:[]),...(st.h.length?[`🏰 해리포터 콜라보 찜 ${st.h.length}개`,...st.h.map(i=>`  · ${HP[i][0]} (${won(HP[i][2])}~)`)]:[]),...(st.n.trim()?['','💬 '+st.n.trim()]:[]),'','2027년 제일 예쁘고 핫하게 입장하자!! 💋'].join('\n');
const pass=()=>{const p=$('#pass');if(!st.s.length||!st.d.length){p.hidden=true;return}
  p.innerHTML=`<div class="ptop"><b>NYE VIP BOARDING PASS</b><div class="leg">2026<i></i>2027</div></div><dl><div><dt>탑승객</dt><dd>DABIN & SONY</dd></div><div><dt>탑승구</dt><dd>뚝섬역 소니네</dd></div><div><dt>날짜</dt><dd>12.31 → 01.01</dd></div><div><dt>접선 시간</dt><dd>${full()}</dd></div><div class="w"><dt>코스</dt><dd>${st.s.map(i=>S[i][1]).join('\n')}</dd></div><div class="w"><dt>파티 무드</dt><dd>${mix()}</dd></div>${st.h.length?`<div class="w"><dt>해리포터 콜라보 찜</dt><dd>${st.h.map(i=>HP[i][0]).join('\n')}</dd></div>`:''}<div class="w memo"><dt>다빈이의 한마디</dt><dd></dd></div></dl><div class="bar"></div><button class="cta psave" type="button">탑승권 이미지로 저장 🎫</button>`;
  const m=p.querySelector('.memo');if(st.n.trim())m.lastChild.textContent=st.n.trim();else m.remove();p.hidden=false};
/* 탑승권을 이미지(PNG)로 그려서 저장 */
const pimg=u=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=u});
const drawPass=async()=>{const W=1080,P=72,ko='Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',all=text()+full()+'탑승객구날짜해리포터콜라보찜접선시간코스파티무드다빈이의한마디뚝섬역소니네';
  const [bg,girls]=await Promise.all([pimg(A('img/road.webp?v=6')),pimg(A('img/run2/4.webp?v=16'))]);
  await Promise.all([['800 60px Syne','NYE'],['600 60px Orbitron','2027'],['700 40px Pretendard',all],['600 30px Pretendard',all]].map(f=>document.fonts.load(...f).catch(()=>{})));
  const c=document.createElement('canvas'),g=c.getContext('2d'),F=(w,z,f)=>g.font=`${w} ${z}px ${f}`;
  const wrap=(t,w)=>{const o=[];for(const para of t.split('\n')){let l='';for(const k of para.match(/\S+\s*|\s+/g)||['']){if(g.measureText((l+k).trimEnd()).width<=w){l+=k;continue}if(l.trim()){o.push(l.trimEnd());l=''}if(g.measureText(k.trimEnd()).width<=w)l=k;else for(const ch of k){if(g.measureText(l+ch).width>w){o.push(l);l=''}l+=ch}}o.push(l.trimEnd())}return o};
  F(700,40,ko);const rows=[['코스',wrap(st.s.map(i=>S[i][1]).join('\n'),W-P*2)],['파티 무드',wrap(mix(),W-P*2)]];if(st.h.length)rows.push(['해리포터 콜라보 찜',wrap(st.h.map(i=>HP[i][0]).join('\n'),W-P*2)]);if(st.n.trim())rows.push(['다빈이의 한마디',wrap(st.n.trim(),W-P*2)]);
  const HH=760,top=HH+70,H=top+300+rows.reduce((a,x)=>a+62+x[1].length*56+38,0)+190;c.width=W;c.height=H;
  g.beginPath();g.roundRect?g.roundRect(6,6,W-12,H-12,56):g.rect(6,6,W-12,H-12);g.save();g.clip();
  let q=g.createLinearGradient(0,HH,0,H);q.addColorStop(0,'#2b0a20');q.addColorStop(1,'#16040e');g.fillStyle=q;g.fillRect(0,0,W,H);
  g.drawImage(bg,0,690,1200,1200*HH/W,0,0,W,HH);const gw=700,gh=gw*girls.naturalHeight/girls.naturalWidth;g.drawImage(girls,(W-gw)/2,HH-gh-20,gw,gh);
  q=g.createLinearGradient(0,0,0,HH);q.addColorStop(0,'#2a0632cc');q.addColorStop(.32,'#2a063200');q.addColorStop(.72,'#2b0a2000');q.addColorStop(1,'#2b0a20');g.fillStyle=q;g.fillRect(0,0,W,HH);
  g.textBaseline='alphabetic';g.fillStyle='#fff';g.shadowColor='#ff2e93';g.shadowBlur=26;let z=66;do F(800,z--,'Syne,sans-serif');while(g.measureText('NYE VIP BOARDING PASS').width>W-P*2);g.fillText('NYE VIP BOARDING PASS',P,130);
  F(600,84,'Orbitron,sans-serif');g.fillText('2026',P,HH-14);g.textAlign='right';g.fillText('2027',W-P,HH-14);g.textAlign='left';g.shadowBlur=0;
  g.strokeStyle='#e5c158';g.lineWidth=7;g.setLineDash([7,11]);g.beginPath();g.moveTo(P+300,HH-44);g.lineTo(W-P-292,HH-44);g.stroke();g.setLineDash([]);
  const cell=(k,v,x,y)=>{F(600,28,ko);g.fillStyle='#e5c158';g.fillText(k,x,y);F(700,40,ko);g.fillStyle='#fff6f0';(Array.isArray(v)?v:[v]).forEach((l,n)=>g.fillText(l,x,y+56+n*56))};
  let y=top+10;cell('탑승객','DABIN & SONY',P,y);cell('탑승구','뚝섬역 소니네',W/2+20,y);y+=140;cell('날짜','12.31 → 01.01',P,y);cell('접선 시간',fmt(st.t),W/2+20,y);y+=140;
  for(const[k,v]of rows){cell(k,v,P,y);y+=62+v.length*56+38}
  g.fillStyle='#e5c158';let x=P,n=0;const B=[4,9,3,14,5,3,11,6];while(x<W-P){const w=B[n%8];g.fillRect(x,H-160,Math.min(w,W-P-x),92);x+=w+B[(n*3+2)%8]*.8+3;n++}
  g.restore();q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'#ff2e93');q.addColorStop(.5,'#e5c158');q.addColorStop(1,'#00f0ff');g.strokeStyle=q;g.lineWidth=6;g.stroke();
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('blob')),'image/png'))};
let pfile=null,purl='';const psave=async b=>{const l=b.textContent;b.disabled=true;b.textContent='탑승권 뽑는 중... 🎫';try{const bl=await drawPass();pfile=new File([bl],'dabin-sony-nye-2027.png',{type:'image/png'});if(purl)URL.revokeObjectURL(purl);purl=URL.createObjectURL(bl);const m=$('#tick img');m.src=purl;await m.decode?.().catch(()=>{});if($('#share').open)$('#share').close();$('#tick').showModal();$('#tick').scrollTop=0}catch(e){toast('이미지를 못 만들었어 ㅠㅠ 탑승권을 캡처해줘!')}b.disabled=false;b.textContent=l};
document.addEventListener('click',e=>{const b=e.target.closest('.psave');if(b)psave(b)});
const keep=async(f,u)=>{if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();toast('저장이 안 되면 탑승권을 길게 눌러서 저장해줘!')};
$('#tsave').onclick=()=>keep(pfile,purl);
/* 확정된 예약 내역 : 아이콘을 누르면 탑승권이 뜬다 (저장용 파일은 열 때 미리 받아둔다) */
{const d=$('#resv');let f=null,u='';$$('.resv').forEach(b=>b.onclick=async()=>{d.showModal();d.scrollTop=0;if(!calm)gsap.fromTo('#resv img',{rotationX:-55,y:50,opacity:0,transformPerspective:1000},{rotationX:0,y:0,opacity:1,duration:.8,ease:'back.out(1.3)'});if(!f)try{const r=await fetch(A('img/pass.png?v=26'));if(!r.ok)throw 0;const bl=await r.blob();f=new File([bl],'dabin-sony-nye-2027.png',{type:'image/png'});u=URL.createObjectURL(bl)}catch(e){}});
$('#rsave').onclick=()=>f?keep(f,u):toast('탑승권을 길게 눌러서 저장해줘!');$('#rclose').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})}
$('#tclose').onclick=()=>$('#tick').close();
let toT;const toast=s=>{const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(toT);toT=setTimeout(()=>t.classList.remove('on'),4500)};
const OK='결과가 복사됐어! 지금 바로 카톡창에 붙여넣기 해서 소니한테 보내줘 💖';
const old=()=>{const a=$('#raw');a.focus();a.select();a.setSelectionRange(0,a.value.length);try{return document.execCommand('copy')}catch(e){return false}};
const copy=async s=>{try{await navigator.clipboard.writeText(s);return true}catch(e){return old()}};
/* 소니 메일로 전송 (FormSubmit). 실패하면 카톡 붙여넣기로 안내 */
let why='';const mail=async sub=>{const k=new AbortController(),t=setTimeout(()=>k.abort(),12000);try{const r=await fetch('https://formsubmit.co/ajax/sonyjsunny@gmail.com',{method:'POST',signal:k.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:sub||'💌 다빈이의 NYE 파자마 파티 플랜 도착!',_template:'box',_captcha:'false','접선 시간':full(),'가고 싶은 곳':st.s.map(i=>S[i][1]).join(', ')||'(없음)','파티 무드':mix()||'(없음)','해리포터 콜라보 찜':st.h.map(i=>`${HP[i][0]} (${won(HP[i][2])}~)`).join(', ')||'(없음)','다빈이의 한마디':st.n.trim()||'(없음)'})});const x=await r.text();why=r.status+' '+x.slice(0,300);const d=JSON.parse(x);return r.ok&&String(d.success)==='true'}catch(e){why+=' / '+e.name+': '+e.message;return false}finally{clearTimeout(t)}};
const told=ok=>{$('#sinfo').textContent=ok?'이미 복사돼 있어. 카톡창에 붙여넣기만 하면 돼!':'자동 복사가 안 됐어. 아래 글을 길게 눌러서 복사해줘!';if(ok)toast(OK)};
$('#send').onclick=async()=>{const m=[!st.s.length&&['가고 싶은 곳','#t2'],!st.d.length&&['파티 무드','#t3']].filter(Boolean);
  if(m.length){$('#msg').textContent=m.map(x=>x[0]).join(', ')+'만 더 골라줘!';toast(m[0][0]+'부터 골라줘!');$(m[0][1]).scrollIntoView({behavior:calm?'auto':'smooth'});return}
  $('#msg').textContent='';sent=true;save();pass();paint();const s=text();$('#raw').value=s;const c=copy(s),btn=$('#send'),lab=btn.textContent;btn.disabled=true;btn.textContent='소니한테 보내는 중... 💌';
  const ok=await mail();btn.disabled=false;btn.textContent=lab;const cp=await c;$('#share h3').textContent=ok?'소니한테 도착했어 💖':'소니한테 보내줘 💖';$('#share').showModal();
  if(ok){$('#sinfo').textContent='메일로 바로 보냈어! 이제 아무것도 안 해도 돼. 카톡으로도 보내고 싶으면 아래 글을 붙여넣어줘.';toast('소니한테 전송 완료! 31일에 만나 💖')}
  else{told(cp);$('#sinfo').textContent='메일 전송이 안 됐어 ㅠㅠ '+$('#sinfo').textContent+(location.search.includes('test')?' ['+why+']':'')}};
$('#again').onclick=async()=>told(await copy($('#raw').value));
$('#share').addEventListener('close',()=>{ScrollTrigger.refresh();const p=$('#pass');p.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});if(!calm)gsap.from(p,{rotationX:-60,y:60,opacity:0,transformPerspective:900,duration:.9,ease:'back.out(1.3)'});burst(innerWidth/2,innerHeight/2,40)});
$('#sclose').onclick=()=>$('#share').close();

/* 플로팅 장바구니 : 지금까지 고른 것 전부 확인 */
const ck=$('#cart'),row=(k,i,n,p)=>`<li><span>${n}${p?`<em>${p}</em>`:''}</span><button data-x="${k}" data-i="${i}" aria-label="${n} 빼기">✕</button></li>`,grp=(t,l,go)=>`<section><h4>${t}</h4>${l.length?`<ul>${l.join('')}</ul>`:`<p>아직 비어 있어! <button class="go" data-go="${go}">고르러 가기</button></p>`}</section>`;
const bag=()=>{$('#cbody').innerHTML=`<section><h4>🕒 접선 시간</h4><ul><li><span>${full()}</span><button class="go" data-go="#t1">바꾸기</button></li></ul></section>`+grp(`🍽️ 코스 / 맛집 ${st.s.length}곳`,st.s.map(i=>row('s',i,S[i][1])),'#t2')+grp(`🏰 해리포터 콜라보 찜 ${st.h.length}개`,st.h.map(i=>row('h',i,HP[i][0],won(HP[i][2])+'~')),'#shop')+grp(`🥂 파티 무드 ${st.d.length}개`,st.d.map(i=>row('d',i,F[i][3])),'#t3')+(st.n.trim()?'<section><h4>💬 한마디</h4><p id="cnote"></p></section>':'');if(st.n.trim())$('#cnote').textContent=st.n.trim();$('#csend').disabled=!(st.h.length+st.s.length+st.d.length)};
const openBag=()=>{$('#cmsg').textContent='';bag();ck.showModal();ck.scrollTop=0;if(!calm)gsap.fromTo(ck,{y:60,opacity:0},{y:0,opacity:1,duration:.4,ease:'power3.out',clearProps:'transform,opacity'})};
$$('.bagbtn').forEach(b=>b.onclick=openBag);$('#cclose').onclick=()=>ck.close();ck.addEventListener('click',e=>{if(e.target===ck)return ck.close();const x=e.target.closest('[data-x]'),g=e.target.closest('[data-go]');if(x){const k=x.dataset.x;st[k]=st[k].filter(v=>v!==+x.dataset.i);save();paint();buggy?.sync();if(!$('#pass').hidden)pass();bag();$('#cmsg').textContent=''}if(g){ck.close();$(g.dataset.go).scrollIntoView({behavior:calm?'auto':'smooth'})}});
$('#csend').onclick=async()=>{const b=$('#csend'),l=b.textContent,s=text();$('#raw').value=s;const c=copy(s);b.disabled=true;b.textContent='소니한테 보내는 중... 💌';const ok=await mail('🛒 다빈이가 고른 내역 도착!'),cp=await c;b.disabled=false;b.textContent=l;
  if(ok){$('#cmsg').textContent='소니한테 도착했어 💖 31일에 만나!';burst(innerWidth/2,innerHeight/2,40)}else if(cp)$('#cmsg').textContent='메일 전송이 안 됐어 ㅠㅠ 대신 내용을 복사해뒀으니까 카톡창에 붙여넣어줘!';else{ck.close();told(false);$('#sinfo').textContent='메일 전송이 안 됐어 ㅠㅠ '+$('#sinfo').textContent;$('#share').showModal()}};

/* 바로가기 */
const jp=$('#jump'),jo=v=>{jp.classList.toggle('open',v);$('#jbtn').setAttribute('aria-expanded',v)};$('#jbtn').onclick=()=>jo(!jp.classList.contains('open'));
jp.querySelectorAll('a').forEach(a=>{const t=$(a.getAttribute('href'));a.onclick=e=>{e.preventDefault();if(innerWidth<900)jo(false);t.scrollIntoView({behavior:calm?'auto':'smooth'})}});
/* 지금 보는 곳에 불 켜기 + 폰에서는 첫 화면에서만 펼쳐두고, 내리면 '메뉴' 버튼으로 접기 */
let jauto=true;const jnow=()=>{let k=0;const L=[...jp.querySelectorAll('a')];L.forEach((a,i)=>{if($(a.getAttribute('href')).getBoundingClientRect().top<innerHeight*.45)k=i});L.forEach((a,i)=>a.classList.toggle('now',i===k));const top=scrollY<120;if(top!==jauto){jauto=top;jo(top)}};
jo(true);addEventListener('scroll',jnow,{passive:true});jnow();
document.addEventListener('click',e=>{if(!e.target.closest('#jump')&&scrollY>=120)jo(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')jo(false)});

/* 카운트다운 (한국시간) */
const NY=Date.parse('2027-01-01T00:00:00+09:00');
const cnt=()=>{const s=Math.floor((NY-Date.now())/1e3);if(s<=0){$('#count').textContent='HAPPY NEW YEAR 2027';clearInterval(iv);return}
  $('#count').innerHTML=[[s/86400|0,'일'],[(s/3600|0)%24,'시간'],[(s/60|0)%60,'분'],[s%60,'초']].map(([v,l])=>String(v).padStart(2,'0')+`<small>${l}</small>`).join('')};
const iv=setInterval(cnt,1000);cnt();
}
