/* 2027 SKY TEMPLE : 코코 도사의 천상 유리 신전 */
(()=>{const $=s=>document.querySelector(s),sec=$('#sky');if(!sec)return;
const S=SAJU,T=SAJU_TEXT,Q=SAJU_READ,SR=SAJU_REPORT,mod=S.mod,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),R=(a,b)=>a+Math.random()*(b-a);
const toast=s=>{const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),4200)};
const A=n=>{const i=new Image();i.decoding='async';return i.dataset.s=`img/sky/${n}.webp?v=1`,i},I={};['sky','heli','bay','front','door','c1','c2','c3','seat','puff'].forEach(n=>I[n]=A(n));
const road=new Image();const load=()=>{if(load.d)return;load.d=1;Object.values(I).forEach(i=>i.src=i.dataset.s);road.src='img/road.webp?v=6'};
const ok=i=>i.complete&&i.naturalWidth;

/* ── 장면 ── */
const c1=$('#sk1'),c2=$('#sk2'),V={asc:0,heli:0,fly:0,str:0,wh:0,tem:0,z:0,open:0,smoke:0,inn:0,seat:0};let on=false,t=0,last=0,puffs=[],W=0,H=0,far=[];
const N=7,GAP=2.3,Z0=3,E=Z0+N*GAP;/* 신전 정면의 위치 */
for(let i=0;i<20;i++)far.push({z:1.6+i*.95+R(0,.5),x:(i%2?1:-1)*R(4.6,9.5),k:['c1','c2','c3'][i%3],s:R(3.6,6.4),p:R(0,6)});
const fit=c=>{const q=Math.min(devicePixelRatio,W>900?1.5:1.6),g=c.getContext('2d');const w=Math.round(W*q),h=Math.round(H*q);if(c.width!==w||c.height!==h){c.width=w;c.height=h}g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,W,H);return g};
const spr=(g,i,cx,by,w,a=1,flip)=>{if(!ok(i)||a<=0)return;const h=w*i.naturalHeight/i.naturalWidth;g.globalAlpha=a;if(flip){g.save();g.translate(cx,by);g.scale(1,-1);g.drawImage(i,-w/2,-h,w,h);g.restore()}else g.drawImage(i,cx-w/2,by-h,w,h)};
/* 도로 사진 윗부분을 하늘에 녹인다 */
let rd=null;road.onload=()=>{const c=document.createElement('canvas');c.width=800;c.height=1416;const g=c.getContext('2d');g.drawImage(road,0,0,800,1416);g.globalCompositeOperation='destination-out';const q=g.createLinearGradient(0,0,0,780);q.addColorStop(0,'#000');q.addColorStop(.3,'#000c');q.addColorStop(1,'#0000');rd=c;if(W)draw(0);g.fillStyle=q;c.fade=()=>{c.fade=null;g.fillRect(0,0,800,1416)}};
const draw=dt=>{t+=dt;const g=fit(c1);
  /* 하늘 */
  if(ok(I.sky)){const k=Math.max(W/800,H*1.35/1400),w=800*k,h=1400*k;g.drawImage(I.sky,(W-w)/2,-(h-H)*(1-V.asc*.62)*.98,w,h)}else{g.fillStyle='#7a1f7a';g.fillRect(0,0,W,H)}
  /* 지상 : 노을 도로가 아래로 멀어진다 */
  if(V.asc<1&&rd){if(V.asc>0)rd.fade?.();const k=Math.max(W/1200,H/2124*1.18),w=1200*k,h=2124*k,y=H*.60-1222*k+V.asc*H*1.5;g.globalAlpha=clamp(1-(V.asc-.55)*4,0,1);g.drawImage(rd,(W-w)/2,y,w,h);g.globalAlpha=1;
    const v=V.asc*H*1.5;for(let i=0;i<7;i++){const x=((i*.37+.1+t*.004*(1+i%3))%1.3-.15)*W;spr(g,I[['c1','c2','c3'][i%3]],x,H*(-.18+.09*(i%4))+v*(.75+.1*(i%3)),Math.max(W*.55,300)*(1+i%2*.3),.92)}}
  const hy=H*(W>900?.52:.50),F=Math.min(W*.46,H*.36),cam=V.z*(E-.2);
  /* 초음속 빛줄기 */
  if(V.str>.01){g.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const a=i*2.399,sp=(t*(.55+i%5*.16)+i*.37)%1,r0=Math.pow(sp,2)*Math.hypot(W,H)*.75,L=(60+260*sp)*V.str*(W/900+.5),x=W/2+Math.cos(a)*r0,y=H*.34+Math.sin(a)*r0*.8,x2=W/2+Math.cos(a)*(r0+L),y2=H*.34+Math.sin(a)*(r0+L)*.8,q=g.createLinearGradient(x,y,x2,y2),c=['#ff2e93','#ffb15c','#c58cff','#ffd9ec'][i%4];q.addColorStop(0,c+'00');q.addColorStop(1,c);g.strokeStyle=q;g.globalAlpha=V.str*sp*.75;g.lineWidth=1+sp*4;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}g.globalCompositeOperation='source-over';g.globalAlpha=1}
  /* 신전 : 뒤에서 앞으로 */
  if(V.tem>.01){const px=z=>F/z,fy=z=>hy+1.5*px(z);
    let q=g.createRadialGradient(W/2,hy-H*.08,0,W/2,hy-H*.08,Math.max(W,H)*.6);q.addColorStop(0,'#fff3dccc');q.addColorStop(.35,'#ffb0cc66');q.addColorStop(1,'#ffb0cc00');g.globalAlpha=V.tem;g.fillStyle=q;g.fillRect(0,0,W,H);
    /* 크리스탈 바닥 */
    const zf=.62,zb=E-cam>zf?Math.max(E-cam+1,zf+4):16,fl=2.75;const poly=(x)=>{g.beginPath();g.moveTo(W/2-x*px(zb),fy(zb));g.lineTo(W/2+x*px(zb),fy(zb));g.lineTo(W/2+x*px(zf),fy(zf));g.lineTo(W/2-x*px(zf),fy(zf));g.closePath()};
    const items=far.map(f=>({z:mod(f.z-cam,19)+.7,f}));
    for(let i=0;i<N;i++){const z=Z0+i*GAP-cam;if(z>.35)items.push({z,b:1})}
    if(V.inn>.01)for(let i=0;i<5;i++)items.push({z:2.05+i*1.9,b:1,n:1});
    if(E-cam>.3)items.push({z:E-cam,d:1});
    items.push({z:17.9,floor:1});items.sort((a,b)=>b.z-a.z);
    for(const o of items){const u=px(o.z),y=fy(o.z);
      if(o.floor){q=g.createLinearGradient(0,fy(zb),0,H);q.addColorStop(0,'#fff0f8b0');q.addColorStop(.4,'#ffc3e066');q.addColorStop(1,'#d9b4ff4d');g.globalAlpha=V.tem;poly(fl);g.fillStyle=q;g.fill();g.save();poly(fl);g.clip();g.strokeStyle='#fff';g.lineWidth=1.1;for(let k=0;k<26;k++){const z=k*1.15-mod(cam,1.15)+.45;if(z<.4||z>zb)continue;g.globalAlpha=V.tem*clamp(1.2-z/13,.06,.6);g.beginPath();g.moveTo(0,fy(z));g.lineTo(W,fy(z));g.stroke()}g.globalAlpha=V.tem*.35;for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(W/2+k*.92*px(zb),fy(zb));g.lineTo(W/2+k*.92*px(zf),fy(zf));g.stroke()}g.restore();continue}
      const fade=clamp((o.z-.35)/.7,0,1)*V.tem;
      if(o.f){const f=o.f;spr(g,I[f.k],W/2+f.x*u+Math.sin(t*.3+f.p)*u*.12,y+u*(.75+.12*Math.sin(t*.6+f.p)),f.s*u,fade*clamp((19.5-o.z)/3,0,1)*.96);continue}
      if(o.b){const a=fade*(o.n?V.inn:1-V.inn),w=8.2*u;if(a<=.01)continue;const by=y+w*(23/1000);g.save();g.beginPath();g.rect(0,y,W,H);g.clip();spr(g,I.bay,W/2,y-w*(23/1000),w,a*.28,true);g.restore();spr(g,I.bay,W/2,by,w,a);g.globalCompositeOperation='screen';spr(g,I.bay,W/2,by,w,a*.7);g.globalCompositeOperation='source-over';continue}
      if(o.d){const a=fade*(1-V.inn),w=11.4*u;if(a<=.01)continue;
        q=g.createRadialGradient(W/2,y-2.6*u,0,W/2,y-2.6*u,3.4*u);q.addColorStop(0,'#fffaf0');q.addColorStop(.5,'#ffd0e4aa');q.addColorStop(1,'#ffb0d400');g.globalAlpha=a*(.35+.65*V.open);g.fillStyle=q;g.fillRect(W/2-3.4*u,y-6*u,6.8*u,6.8*u);
        const ex=1-V.open*.90,dw=1.62*u,dh=5.2*u;if(ok(I.door)){for(const s of[-1,1]){g.save();g.translate(W/2+s*dw,y);g.scale(-s*ex,1);g.globalAlpha=a;const D=I.door,cw=324/340,cy=(1060-1040)/2/1060;g.transform(1,0,0,1,0,0);for(let k=0;k<12;k++){const f=k/12,st=1+V.open*.22*f;g.drawImage(D,D.naturalWidth*((1-cw)/2+cw*f),D.naturalHeight*cy,D.naturalWidth*cw/12+1,D.naturalHeight*(1-2*cy),dw*f,-dh*(1+(st-1)*.7),dw/12+.6,dh*(1+(st-1)*1.0))}g.restore()}}
        const by=y+w*(103/1200);spr(g,I.front,W/2,by,w,a);g.globalCompositeOperation='screen';spr(g,I.front,W/2,by,w,a*.6);g.globalCompositeOperation='source-over'}}
    g.globalAlpha=1}
  /* 헬리콥터 */
  if(V.fly<1&&ok(I.heli)){const b=Math.min(W*.74,H*.62,720)*(1-.55*V.fly),k=V.heli,x=W*(.56-.10*Math.sin(k*3))+V.fly*W*.55+Math.sin(t*31)*1.2,h=b*I.heli.naturalHeight/I.heli.naturalWidth,y=(H+h*1.25)*(1-k)+(H*.40+h*.5)*k-V.fly*H*.55+Math.sin(t*2.3)*7+Math.sin(t*37)*1.1;
    if(y-h<H){g.save();g.translate(x,y-h/2);g.rotate(-.05-.10*Math.sin(k*Math.PI)-.12*V.fly);g.globalAlpha=1;g.drawImage(I.heli,-b/2,-h/2,b,h);const hx=b*(.366-.5),hyy=h*(.150-.5);
      const rot=(cx,cy,rx,ry,sp,n)=>{g.globalAlpha=.20;g.fillStyle='#fff';g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,7);g.fill();for(let i=0;i<n;i++){const an=t*sp+i*Math.PI*2/n;g.globalAlpha=.55;g.strokeStyle=i%2?'#ffd3ea':'#fff';g.lineWidth=Math.max(1.5,b*.009);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an)*rx,cy+Math.sin(an)*ry);g.stroke()}};
      rot(hx,hyy,b*.56,h*.075,41,4);rot(b*(.866-.5),h*(.40-.5),b*.035,h*.11,53,3);g.restore();g.globalAlpha=1}}
  if(V.wh>0){g.globalAlpha=V.wh;g.fillStyle='#fff1f6';g.fillRect(0,0,W,H);g.globalAlpha=1}
  /* 앞쪽 캔버스 : 연기와 내가 앉은 구름 */
  const f=fit(c2);if(V.smoke>.02&&puffs.length<(W>900?110:70)){const n=V.smoke>.5?3:1;for(let i=0;i<n;i++)if(Math.random()<V.smoke){const door=Math.random()<.45;puffs.push({x:door?W/2+R(-.16,.16)*W:R(-.1,1.1)*W,y:door?hy+R(-.05,.2)*H:H*R(.86,1.08),vx:door?R(-.16,.16)*W:R(-.05,.05)*W,vy:-R(.05,.22)*H,s:R(.35,.6)*Math.max(W,H)*.55,l:0,d:R(2.2,4),r:R(0,6),w:R(-.25,.25)})}}
  puffs=puffs.filter(p=>(p.l+=dt/p.d)<1);if(ok(I.puff))for(const p of puffs){p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;const s=p.s*(.6+p.l*1.1);f.save();f.translate(p.x,p.y);f.rotate(p.r);f.globalAlpha=Math.sin(Math.PI*Math.min(1,p.l*1.05))*.62;f.drawImage(I.puff,-s/2,-s/2,s,s);f.restore()}
  if(V.seat>.01){const w=Math.max(W*1.25,760),b=(1-V.seat)*H*.4;for(const[x,y,k,sp,i,a]of[[.08,.75,.62,.5,'c1',.95],[.95,.76,.62,.42,'c2',.95],[.5,.80,1,.6,'seat',1]])if(ok(I[i]))spr(f,I[i],W*x+Math.sin(t*sp)*10,H*y+w*k*I[i].naturalHeight/I[i].naturalWidth+b+Math.sin(t*sp*1.7+x*5)*7,w*k,a*V.seat)}
  f.globalAlpha=1};
const size=()=>{const r=c1.getBoundingClientRect();W=r.width;H=r.height};
const loop=n=>{const dt=Math.min(.05,(n-last)/1000||0);last=n;if(on&&!document.hidden&&W){draw(dt)}if(on)requestAnimationFrame(loop)};
new ResizeObserver(()=>{size();if(W)draw(0)}).observe(c1);size();
new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on)load();if(on&&!w){last=performance.now();calm?setTimeout(()=>draw(0),900):requestAnimationFrame(loop)}},{rootMargin:'60% 0px'}).observe($('.sk-stage'));

/* 입장 시퀀스 */
const cap=(s)=>{const c=$('#skcap');if(!s){c.classList.remove('on');return}c.innerHTML=s;c.classList.add('on')};
const seated=()=>{sec.classList.add('sk-on');cap('');$('#skskip').hidden=true;$('#skform').hidden=false;window.ScrollTrigger?.refresh()};
let tl=null;const ride=()=>{if(tl)return;load();sec.classList.add('sk-go');$('#skskip').hidden=false;$('.sk-stage').scrollIntoView({behavior:calm?'auto':'smooth'});
  const fin=()=>{Object.assign(V,{asc:1,heli:1,fly:1,str:0,wh:0,tem:1,z:0,open:1,smoke:0,inn:1,seat:1});gsap.set('#coco,#duo',{autoAlpha:1,y:0,scale:1});gsap.set('#skbub',{autoAlpha:1,y:0,scale:1});seated();setTimeout(()=>draw(0),500)};
  if(calm){tl=1;fin();return}
  tl=gsap.timeline({onComplete:seated});
  tl.call(()=>cap('PHASE 1<b>노을 위로, 이륙 🚁</b>'),null,.2).to(V,{heli:1,duration:2.6,ease:'power2.out'},.1).to(V,{str:1,duration:1.2},1).to(V,{asc:1,duration:4.6,ease:'power2.inOut'},.9).to(V,{fly:1,duration:1.7,ease:'power2.in'},4.1).to(V,{wh:1,duration:.7,ease:'power1.in'},5.1)
   .set(V,{tem:1},5.8).to(V,{str:.0,duration:.5},5.6).call(()=>cap('PHASE 2<b>구름 위 크리스탈 신전</b>'),null,5.9).to(V,{wh:0,duration:1.1,ease:'power1.out'},5.85).to(V,{z:.80,duration:5.2,ease:'power1.inOut'},5.8)
   .call(()=>cap('PHASE 3<b>유리문이 열린다...</b>'),null,9.9).to(V,{open:1,duration:2.2,ease:'power2.inOut'},10).to(V,{smoke:1,duration:1.2},10.4).to(V,{z:.985,duration:2.2,ease:'power2.in'},11.2).to(V,{wh:.92,duration:.8,ease:'power2.in'},12.6)
   .set(V,{inn:1,z:0},13.4).to(V,{wh:0,duration:1.5,ease:'power1.out'},13.45).to(V,{smoke:0,duration:.6},13.6).to(V,{seat:1,duration:1.8,ease:'power2.out'},13.6).call(()=>cap('PHASE 4<b>코코 도사 등장</b>'),null,13.9)
   .fromTo('#coco',{autoAlpha:0,y:40,scale:.92},{autoAlpha:1,y:0,scale:1,duration:1.8,ease:'power2.out'},14).fromTo('#duo',{autoAlpha:0,y:70,scale:.92},{autoAlpha:1,y:0,scale:1,duration:1.6,ease:'power2.out'},14.5).call(()=>cap(''),null,16).fromTo('#skbub',{autoAlpha:0,scale:.8,y:16},{autoAlpha:1,scale:1,y:0,duration:.6,ease:'back.out(1.6)'},16);
  $('#skskip').onclick=()=>{tl.kill();puffs=[];fin()}};
$('#skgo').onclick=ride;gsap.set('#coco,#duo,#skbub',{autoAlpha:0});

/* ── 입력 ── */
const F=$('#skf'),err=(id,m)=>{const e=$('#e-'+id);e.textContent=m;const f=$('#'+id);if(f)f.setAttribute('aria-invalid',!!m);return!!m};
$('#sbirth').addEventListener('input',e=>{const v=e.target.value;if(/^\d{8}$/.test(v))e.target.value=v.replace(/(\d{4})(\d\d)(\d\d)/,'$1-$2-$3')});
$('#stime').addEventListener('input',e=>{const v=e.target.value;if(/^\d{4}$/.test(v))e.target.value=v.replace(/(\d\d)(\d\d)/,'$1:$2')});
$('#sunk').onchange=e=>{$('#stime').disabled=e.target.checked;if(e.target.checked){$('#stime').value='';err('stime','')}};
['sname','sbirth','stime','scity'].forEach(i=>$('#'+i).addEventListener('input',()=>err(i,'')));F.querySelectorAll('[name=sx]').forEach(e=>e.addEventListener('change',()=>err('sx','')));
const cityHint=()=>{const c=T.city($('#scity').value),h=$('#chint');h.textContent=c?`📍 ${c.name} 인식 완료 (경도 ${Math.abs(c.lon).toFixed(1)}° ${c.lon<0?'서':'동'})`:$('#scity').value.trim().length>1?'아직 모르는 도시야. 근처 큰 도시 이름으로 적어줘':'';return c};$('#scity').addEventListener('input',cityHint);
const read=()=>{let bad=0;const name=$('#sname').value.trim();bad|=err('sname',name?'':'이름을 알려줘야 부르지, 냥');const sx=F.querySelector('[name=sx]:checked');bad|=err('sx',sx?'':'대운 방향 계산에 필요해');
  const b=$('#sbirth').value.trim().replace(/[.\/\s년월일]+/g,'-').replace(/-$/,''),m=b.match(/^(\d{4})-?(\d{1,2})-?(\d{1,2})$/);let y,mo,d,cal=F.querySelector('[name=cal]:checked').value,note='';
  if(!m)bad|=err('sbirth','예: 20010514 또는 2001-05-14');else{[y,mo,d]=m.slice(1).map(Number);if(cal!=='s'){const K=new KoreanLunarCalendar();if(y<1900||y>2026||!K.setLunarDate(y,mo,d,cal==='l2'))bad|=err('sbirth',cal==='l2'?'그해에는 그 윤달이 없어. 음력 평달인지 확인해줘':'음력에 없는 날짜야. 다시 확인해줘');else{const s=K.getSolarCalendar();note=`음력 ${y}.${mo}.${d}${cal==='l2'?' 윤달':''}`;y=s.year;mo=s.month;d=s.day;err('sbirth','')}}
    else{const q=new Date(Date.UTC(y,mo-1,d));if(y<1900||q>new Date()||q.getUTCMonth()!==mo-1||q.getUTCDate()!==d)bad|=err('sbirth','없는 날짜야. 다시 확인해줘');else err('sbirth','')}}
  let Hh=null,Mm=null;if(!$('#sunk').checked){const q=$('#stime').value.trim().match(/^(\d{1,2}):?(\d{2})$/);if(!q||+q[1]>23||+q[2]>59)bad|=err('stime','24시간제로 적어줘. 예: 14:30 (모르면 아래 체크)');else{Hh=+q[1];Mm=+q[2];err('stime','')}}
  const c=cityHint();bad|=err('scity',c?'':'도시를 못 찾았어. 예: 대한민국 서울, 호주 케언즈, 미국 뉴욕');if(bad){F.querySelector('[aria-invalid=true]')?.focus();return null}return{name,sex:sx.value,y,m:mo,d,H:Hh,M:Mm,c,note}};

/* ── 풀이 ── */
const hj=p=>S.SG[p.s]+S.BG[p.b],kr=p=>S.SK[p.s]+S.BK[p.b],jong=w=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c<11172?(c%28?1:0):-1},call=n=>{const j=jong(n);return j<0?n+',':n+(j?'아':'야')};
const sgn=v=>!Math.round(v)?'0분':(v<0?'−':'+')+Math.abs(Math.round(v))+'분',GR={비견:0,겁재:0,식신:1,상관:1,편재:2,정재:2,편관:3,정관:3,편인:4,정인:4},GN=['비겁','식상','재성','관성','인성'],NOBLE={0:[1,7],4:[1,7],6:[1,7],1:[0,8],5:[0,8],2:[11,9],3:[11,9],8:[5,3],9:[5,3],7:[6,2]},DOH=b=>[9,6,3,0][[0,1,2,3][b%4]],HONG={0:[6],1:[6],2:[2],3:[7],4:[4],5:[4],6:[10],7:[9],8:[0],9:[8]};
const build=o=>{const r=S.calc({y:o.y,m:o.m,d:o.d,H:o.H,M:o.M,tz:o.c.tz,lon:o.c.lon,sex:o.sex}),P=r.P,ds=P[2].s,me=S.SE[ds],D=T.D[ds],full=P.filter(Boolean),el=[0,0,0,0,0];full.forEach(p=>{el[S.SE[p.s]]++;el[S.BE[p.b]]++});const tot=full.length*2,pct=el.map(v=>Math.round(v/tot*1000)/10);
  const gods=[];P.forEach((p,i)=>{if(!p)return;if(i!==2)gods.push(S.god(ds,p.s));gods.push(S.god(ds,S.BM[p.b]))});const gc=[0,0,0,0,0];gods.forEach(g=>gc[GR[g]]++);
  /* 신강·신약 : 월지에 무게를 둔 억부 */
  let sup=0,all=0;P.forEach((p,i)=>{if(!p)return;const w=[(i===2?0:1),[1,3,1.5,1][i]];[S.SE[p.s],S.BE[p.b]].forEach((e,j)=>{all+=w[j];const k=mod(e-me,5);if(k===0||k===4)sup+=w[j]})});const sr=sup/all,strong=sr>=.5;
  const G=k=>mod(me+k,5);let yg,hg,why;if(strong){const c=[1,2,3].sort((a,b)=>el[G(a)]-el[G(b)]||a-b);yg=G(c[0]);hg=G(c[1]);why=`네 본래 기운인 ${T.EM[me].n} 쪽을 밀어주는 힘이 넉넉한 <b>신강(身强)</b> 쪽이라, 넘치는 힘을 밖으로 써줄 기운이 필요해.`}else{const m=[1,2,3].sort((a,b)=>gc[b]-gc[a])[0];yg=m===2?me:G(4);hg=m===2?G(4):me;why=`힘을 쓰는 자리가 많은 <b>신약(身弱)</b> 쪽이라, 너를 채우고 받쳐줄 기운이 먼저야.`}
  const mb=P[1].b;if([11,0,1].includes(mb)&&el[1]===0){hg=yg===1?hg:yg;yg=1;why+=' 게다가 추운 계절에 태어났는데 원국에 불이 안 보여서, 몸을 녹여줄 화(火)를 맨 앞에 뒀어(조후).'}else if([5,6,7].includes(mb)&&el[4]===0){hg=yg===4?hg:yg;yg=4;why+=' 게다가 더운 계절에 태어났는데 원국에 물이 안 보여서, 열을 식혀줄 수(水)를 맨 앞에 뒀어(조후).'}
  /* 2027 정미년과의 관계 */
  const rel=[];P.forEach((p,i)=>{if(!p)return;const q=T.REL[p.b];if(q)rel.push({i,...q,p})});const stem=[];P.forEach((p,i)=>{if(!p)return;if(p.s===8)stem.push([i,'정임합(丁壬合)','합']);if(p.s===9)stem.push([i,'정계충(丁癸沖)','충'])});
  const bs=P.map(p=>p&&p.b),sam=bs.includes(11)&&bs.includes(3),sam3=bs.includes(1)&&bs.includes(10),nob=NOBLE[ds].includes(7),doh=[DOH(P[0].b),DOH(P[2].b)],hasD=full.some((p,i)=>doh.includes(p.b)),hasH=full.some(p=>HONG[ds].includes(p.b)),yD=doh.includes(7),yH=HONG[ds].includes(7);
  /* 2027 월별 : 절기 기준 월주 */
  const mon=[];const start=[37].concat([...Array(11)].map((_,i)=>38+i));start.forEach((ix,i)=>{const p={s:ix%10,b:ix%12},a=S.god(ds,p.s),b=S.god(ds,S.BM[p.b]),e=[S.SE[p.s],S.BE[p.b]];let q=50;e.forEach((x,j)=>{const w=j?1.25:1;if(x===yg)q+=13*w;else if(x===hg)q+=7*w;else if(x===mod(yg+3,5))q-=7*w;else if(el[x]>=3)q-=4*w});const cl=mod(p.b-P[2].b,12)===6,h=(x,y)=>[[0,1],[11,2],[10,3],[9,4],[8,5],[7,6]].some(z=>(z[0]===x&&z[1]===y)||(z[1]===x&&z[0]===y)),hap=h(p.b,P[2].b),n=NOBLE[ds].includes(p.b);if(cl)q-=8;if(hap)q+=7;if(n)q+=8;const cr=[a,b].reduce((v,g)=>v+({정관:14,편관:8,정인:12,편인:6,식신:6,상관:4}[g]||0),0),mn=[a,b].reduce((v,g)=>v+({정재:14,편재:14,식신:9,상관:7}[g]||0),0);mon.push({m:i+1,p,a,b,q:clamp(Math.round(q),18,96),cl,hap,n,cr:q*.45+cr,mn:q*.45+mn})});
  const top=l=>[...l].sort((x,y)=>y.cr-x.cr)[0],best=[top(mon.slice(1,7)),top(mon.slice(7))],cash=mon.filter(x=>x.m>1&&(GR[x.a]===2||GR[x.b]===2)).sort((x,y)=>y.mn-x.mn)[0],low=mon.filter(x=>x.m>1&&!best.includes(x)&&x!==cash).sort((x,y)=>x.q-y.q)[0],h1=mon.slice(1,7).reduce((s,x)=>s+x.q,0)/6,h2=mon.slice(7).reduce((s,x)=>s+x.q,0)/5;
  const CW={정관:14,편관:8,정인:12,편인:6,식신:6,상관:4},cg=x=>(CW[x.a]||0)>=(CW[x.b]||0)&&CW[x.a]?x.a:CW[x.b]?x.b:x.a,now=2027.5,di=r.dw.findIndex((x,i)=>now>=x.year&&now<x.year+10),dw=di>=0?r.dw[di]:null;
  const mg=S.god(ds,S.BM[P[1].b]),mx=pct.map((v,i)=>i).sort((a,b)=>el[b]-el[a]),over=mx.filter(i=>el[i]>=3),zero=[0,1,2,3,4].filter(i=>!el[i]),N=o.name,C=call(N),L=T.LUCK[yg],yi=T.EM[yg],gA=NOBLE[ds].map(b=>S.ANI[b]+'띠').join(', ');
  const dst=r.dst?` · 서머타임 −${r.dst}분`:'',tst=o.H==null?'시간 미상':`${String(r.th).padStart(2,'0')}:${String(r.tm).padStart(2,'0')}`;
  return{o,r,P,D,el,pct,yg,hg,strong,mon,best,cash,low,L,ds,tst,dst,gA,tot,gc,mg,over,zero,why,dw,N,C,h1,h2,sgn}};

/* ── 화면 ── */
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));let cur=null;
const EC=['#4fa36c','#e8476a','#c98f3a','#8b93a8','#4a6fd0'];
const pilH=x=>`<div class="pz">${[3,2,1,0].map(i=>{const p=x.P[i],l=['연주','월주','일주','시주'][i];return p?`<div${i===2?' class="me"':''}><small>${l}</small><span style="color:${EC[S.SE[p.s]]}">${S.SG[p.s]}</span><span style="color:${EC[S.BE[p.b]]}">${S.BG[p.b]}</span><b>${kr(p)}</b><i>${i===2?'일간(나)':S.god(x.ds,p.s)} · ${S.god(x.ds,S.BM[p.b])}</i><i>${Q.un(x.ds,p.b)} · 장간 ${Q.HID[p.b].map(s=>S.SG[s]).join('')}</i></div>`:`<div class="no"><small>${l}</small><span>?</span><span>?</span><b>시간 미상</b><i>-</i></div>`}).join('')}</div><p class="tline">🕰️ ${x.o.note?x.o.note+' → ':''}양력 ${x.o.y}.${x.o.m}.${x.o.d}${x.o.H==null?'':` ${String(x.o.H).padStart(2,'0')}:${String(x.o.M).padStart(2,'0')}`} · ${esc(x.o.c.name)}${x.o.H==null?'':`<br>경도 ${sgn(x.r.ld)} · 균시차 ${sgn(x.r.eot)}${x.dst} = <b>진태양시 ${x.tst}</b>`}</p>
<div class="ohb">${x.pct.map((v,i)=>`<div><span>${T.EM[i].i} ${T.EM[i].n}</span><div class="bar2"><s style="--v:${v}%;background:${EC[i]}"></s></div><b>${v}%</b></div>`).join('')}</div>
<div class="dwl">${x.r.dw.map(d=>`<div${2027.5>=d.year&&2027.5<d.year+10?' class="now"':''}><b>${hj(d)}</b><small>${Math.round(d.age)}세</small></div>`).join('')}</div>`;
const salH=c=>c.sal.length?`<div class="sals">${c.sal.map(s=>`<div><b>${s[0]}</b><small>${s[1]}</small><p>${s[2]}</p></div>`).join('')}</div>`:'';
const relH=c=>`<div class="rels"><p class="rt">세운 <b>丁未</b>와 내 원국의 관계</p>${c.rel.length?c.rel.map(v=>`<div><span class="k k-${['합','방합'].includes(v.k)?'a':['충','형','파'].includes(v.k)?'b':'c'}">${v.k}</span><p><b>${v.n}</b>${v.t}</p></div>`).join(''):'<div><span class="k k-c">없음</span><p><b>합·충·형·파·해 없음</b>원국의 어떤 글자도 丁未와 직접 작용하지 않아</p></div>'}</div>`;
const tarH=c=>`<div class="trs">${c.cards.map((k,i)=>`<figure><div class="${k.v?'rv':''}">${TAROT.art(k.c)}</div><figcaption><small>${'①②③'[i]} ${SL[i].split('·')[0]}</small><b>${k.c.n}</b><em>${k.v?'역방향':'정방향'}</em></figcaption></figure>`).join('')}</div>`;
const lovH=c=>`<div class="mch" role="img" aria-label="2027년 월별 연애 지수">${c.lov.l.map(m=>`<div class="${m===c.lov.l1||m===c.lov.l2?'top':m===c.lov.lx?'lw':''}"><em>${m===c.lov.l1||m===c.lov.l2?'💘':m===c.lov.lx?'☁️':''}</em><s style="--v:${m.L}%"></s><b>${m.m}월</b><small>${m.L}</small></div>`).join('')}</div><p class="tline">💘 상반기·하반기 스파크 달 · ☁️ 감정 소모 주의<br>상대의 별, 배우자궁의 합충, 도화·홍염을 점수로 바꾼 값이야.</p>`;
const monH=x=>`<div class="mch" role="img" aria-label="2027년 월별 운의 흐름">${x.mon.map(m=>`<div class="${m===x.best[0]||m===x.best[1]?'top':m===x.cash?'cash':m===x.low?'lw':''}"><em>${m===x.best[0]||m===x.best[1]?'★':m===x.cash?'💰':m===x.low?'☁️':''}</em><s style="--v:${m.q}%"></s><b>${m.m}월</b><small>${kr(m.p)}</small></div>`).join('')}</div><p class="tline">★ 커리어 결정적 달 · 💰 재물 포인트 · ☁️ 쉬어가는 달<br>사주의 한 달은 절기부터 시작해. 2월은 2/4 입춘부터, 1월은 병오년의 마지막 달이야.</p>`;
const rxH=q=>`<div class="rx"><div><small>🎨 럭키 컬러</small><p>${q.c.map((n,i)=>`<span class="sw" style="background:${q.col[i]}"></span><b>${n}</b>`).join(' ')}</p></div><div><small>🎁 럭키 아이템</small><p>${q.it.join('<br>')}</p></div><div><small>🚫 피해야 할 습관</small><p>${q.bad}</p></div><div><small>🌱 매일 하면 좋은 것</small><p>${q.ha}</p></div><div class="w2"><small>📍 서울 행운 스팟</small><p><b>${q.sp[0]}</b> ${q.sp[1]}</p><p><b>${q.sp[2]}</b> ${q.sp[3]}</p></div></div>`;
const show=x=>{cur=x;$('#skrep').innerHTML=`<header><p>2027 SKY TEMPLE REPORT</p><h3>${esc(x.o.name)}의 천상 사주·타로 리포트</h3><span>${x.D.k} · ${x.D.n}</span></header>`+x.ch.map((c,i)=>`<article class="gl${c.deep?' deep':''}"><p class="cn">CHAPTER 0${i+1}</p><h4>${c.t}</h4><div class="pl">${c.tags.map(t=>`<span>${t}</span>`).join('')}</div><blockquote>${c.q.replace(x.o.name,esc(x.o.name))}</blockquote>${c.pil?pilH(x)+salH(c):''}${c.rel?relH(c):''}${c.cards?tarH(c):''}${c.lov?lovH(c):''}${c.mon?monH(x):''}${c.rx?rxH(c.rx):''}${c.b.map(([ic,h,ps])=>`<section><h5><i>${ic}</i>${h}</h5>${ps.map(p=>`<p>${p.split(x.o.name).join(esc(x.o.name))}</p>`).join('')}</section>`).join('')}</article>`).join('')+`<div class="skact"><button class="cta" id="skimg">천상 신전 VIP 사주 결과 카드 이미지 저장</button><button class="cta lt" id="skcopy">결과 텍스트 전체 복사</button><button class="ghost" id="skta">타로만 다시 뽑기</button><button class="ghost" id="skre">다른 사람 사주도 보기</button><p>입력한 생년월일시와 뽑은 카드로만 계산한 풀이야. 용신과 해석은 유파마다 달라서 재미로 즐겨줘! 입력한 정보는 이 기기에서만 계산하고 어디에도 보내거나 저장하지 않아.</p></div>`;
  $('#skrep').hidden=false;$('#skimg').onclick=e=>card(e.currentTarget);$('#skcopy').onclick=async()=>{const s=plain(x);let k=false;try{await navigator.clipboard.writeText(s);k=true}catch(e){const a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();k=document.execCommand('copy');a.remove()}toast(k?'전체 풀이를 복사했어! 붙여넣기만 하면 돼 💌':'복사가 막혀 있어. 카드 이미지로 저장해줘!')};
  $('#skta').onclick=()=>taro(x);$('#skre').onclick=()=>{F.reset();$('#stime').disabled=false;$('#chint').textContent='';$('#skrep').hidden=true;$('#sktaro').hidden=true;$('.sk-stage').scrollIntoView({behavior:calm?'auto':'smooth'});window.ScrollTrigger?.refresh()};
  const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.08});$('#skrep').querySelectorAll('.gl,.ohb,.mch').forEach(e=>io.observe(e));window.ScrollTrigger?.refresh();$('#skrep').scrollIntoView({behavior:calm?'auto':'smooth'})};
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent};
const plain=x=>[`🔮 ${x.o.name}의 2027 천상 사주·타로 리포트 (코코 도사)`,`사주팔자 : ${['연','월','일','시'].map((l,i)=>x.P[i]?`${kr(x.P[i])}${l==='시'?'시':l}(${hj(x.P[i])})`:'시주 미상').join(' ')}`,`오행 : ${x.pct.map((v,i)=>`${S.EL[i]} ${v}%`).join(' · ')}`,`타로 : ${x.K.map((k,i)=>`${'①②③'[i]} ${SR.nm(k)}`).join(' / ')}`,...x.ch.flatMap((c,i)=>['',`━━━ CHAPTER 0${i+1} ━━━`,c.t,`"${c.q}"`,...(c.sal?.length?[`신살 : ${c.sal.map(s=>`${s[0]}(${s[1]})`).join(', ')}`]:[]),...(c.rel?[`2027 丁未와의 관계 : ${c.rel.map(v=>v.n).join(', ')||'합·충·형·파·해 없음'}`]:[]),...c.b.flatMap(([ic,h,ps])=>['',`${ic} ${h}`,...ps.map(strip)]),...(c.rx?['',`🎨 ${c.rx.c.join(', ')}`,`🎁 ${c.rx.it.join(' / ')}`,`🚫 ${c.rx.bad}`,`🌱 ${c.rx.ha}`,`📍 ${c.rx.sp.join(' ')}`]:[])])].join('\n');
const orbit=(m,ms,done)=>{const orb=$('#skorb');if(calm){done();return}orb.hidden=false;document.activeElement?.blur();m.forEach((s,i)=>setTimeout(()=>$('#orbt').textContent=s,i*ms));setTimeout(()=>{orb.hidden=true;done()},m.length*ms+200)};
F.onsubmit=e=>{e.preventDefault();const o=read();if(!o)return;const b=$('#sksub');b.disabled=true;let x;try{x=build(o)}catch(er){console.error(er);b.disabled=false;toast('계산이 꼬였어 ㅠㅠ 입력을 한 번만 더 확인해줘!');return}
  $('#skrep').hidden=true;orbit(['태양의 위치를 되감는 중...',`${o.c.name}의 진태양시 맞추는 중...`,'천간지지 여덟 글자 여는 중...','78장 섞는 중... 냥'],700,()=>{b.disabled=false;taro(x)})};

/* ── 타로 3장 ── */
const rnd=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n},shuf=l=>{l=[...l];for(let i=l.length-1;i;i--){const j=rnd(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
$('#sky').style.setProperty('--bk',`url("data:image/svg+xml,${encodeURIComponent(TAROT.back.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}")`);
const SL=['현재의 에너지','2027년의 핵심 변수·상대방','최종 결과 및 조언'];
const taro=x=>{const d=shuf(TAROT.deck),K=[],w=$('#sktaro'),n=innerWidth<720?13:26;let busy=false;
  w.innerHTML=`<header><p>TAROT × SAJU</p><h3>운명의 타로 3장</h3><span>${esc(x.o.name)}의 원국은 ${x.P.filter(Boolean).map(hj).join(' ')}<br>끌리는 카드를 골라줘</span></header><div class="slots">${SL.map((l,i)=>`<div class="slot" data-i="${i}"><div class="hole"><b>${'①②③'[i]}</b></div><p><small>${'①②③'[i]} ${l}</small><strong></strong><em></em></p></div>`).join('')}</div><p class="tsay" role="status">① 현재의 에너지를 떠올리면서 한 장!</p><div class="tbtn"><button class="ghost" id="tpick" type="button">코코가 대신 골라줘</button><button class="cta" id="topen" type="button" hidden>🔮 사주 × 타로 심층 리포트 열기</button></div><div class="deck" style="--n:${n}">${d.map((c,i)=>{const q=i%n-(n-1)/2;return`<button type="button" data-k="${i}" aria-label="뒤집힌 카드 ${i+1}" style="--r:${(q*(n>20?.7:1)).toFixed(2)}deg;--y:${(q*q*(n>20?.16:.26)).toFixed(1)}px"><i></i></button>`}).join('')}</div>`;
  w.hidden=false;$('#skrep').hidden=true;window.ScrollTrigger?.refresh();w.scrollIntoView({behavior:calm?'auto':'smooth'});
  if(!calm)gsap.from(w.querySelectorAll('.deck button'),{opacity:0,y:-60,duration:.5,stagger:.008,delay:.5,clearProps:'opacity,transform,translate,rotate,scale'});
  const pick=b=>{if(busy||K.length>2||b.disabled)return;busy=true;const i=K.length,c=d[+b.dataset.k],v=rnd(2)===1,k={c,v};K.push(k);const s=w.querySelector(`.slot[data-i="${i}"]`),h=s.querySelector('.hole'),f=b.getBoundingClientRect();h.insertAdjacentHTML('beforeend',`<div class="fc"><div class="fb"></div><div class="ff${v?' rv':''}">${TAROT.art(c)}<i class="holo"></i></div></div>`);b.disabled=true;b.classList.add('gone');const el=h.lastElementChild,t=h.getBoundingClientRect();
    const end=()=>{s.classList.add('done');s.querySelector('strong').textContent=c.n;s.querySelector('em').textContent=v?'역방향':'정방향';const last=K.length>2;w.querySelector('.tsay').textContent=last?'세 장 다 모였어. 이제 사주랑 겹쳐볼게, 냥!':`${'①②③'[i+1]} ${['','2027년의 변수, 그리고 그 사람을 떠올리면서 한 장!','마지막! 올해의 결말을 떠올리면서 한 장!'][i+1]}`;busy=false;if(last){$('#tpick').hidden=true;$('#topen').hidden=false;w.querySelector('.deck').classList.add('off');w.querySelectorAll('.deck button').forEach(e=>e.disabled=true)}else if(auto)setTimeout(rand,250)};
    if(calm){gsap.set(el,{rotationY:180});end();return}
    const near=t.top<0||t.bottom>innerHeight;if(near)w.querySelector('.slots').scrollIntoView({block:'start',behavior:'smooth'});
    gsap.timeline({onComplete:end}).fromTo(el,{x:f.left+f.width/2-t.left-t.width/2,y:f.top+f.height/2-t.top-t.height/2,scale:.45,rotationY:0},{x:0,y:0,scale:1.12,duration:.75,ease:'power3.inOut'}).to(el,{rotationY:180,duration:.9,ease:'back.out(1.2)'}).to(el,{scale:1,duration:.3},'-=.35').call(()=>spark(h),null,1.05)};
  let auto=false;const rand=()=>{const l=[...w.querySelectorAll('.deck button:not(:disabled)')];if(l.length&&K.length<3)pick(l[rnd(l.length)])};
  w.querySelector('.deck').onclick=e=>{const b=e.target.closest('button');if(b)pick(b)};$('#tpick').onclick=()=>{auto=true;rand()};
  $('#topen').onclick=()=>{x.K=K;try{Object.assign(x,SR.chapters(x,K))}catch(er){console.error(er);toast('리포트가 꼬였어 ㅠㅠ 한 번만 다시 눌러줘!');return}orbit(['뽑은 카드 세 장 펼치는 중...','2027 정미년이랑 부딪혀보는 중...','연애운 길게 쓰는 중... 냥'],750,()=>show(x))}};
const spark=h=>{for(let i=0;i<18;i++){const s=document.createElement('i');s.className='spk';h.append(s);const a=R(0,6.28),q=R(50,130);gsap.fromTo(s,{x:0,y:0,scale:R(.5,1.3),opacity:1},{x:Math.cos(a)*q,y:Math.sin(a)*q,opacity:0,scale:0,duration:R(.6,1.1),ease:'power2.out',onComplete:()=>s.remove()})}};

/* 결과 카드 */
const card=async b=>{const l=b.textContent;b.disabled=true;b.textContent='카드 뽑는 중... 🔮';try{const x=cur,CW=1080,ko='"Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',hz='"Songti SC","Noto Serif KR","Nanum Myeongjo",serif';const all=plain(x).slice(0,3000);
  try{await Promise.race([Promise.all([document.fonts.load(`700 34px ${ko}`,all),document.fonts.load(`800 34px ${ko}`,all),document.fonts.load(`500 30px ${ko}`,all),document.fonts.load('italic 600 80px Cormorant','SKY TEMPLE 2027')]),new Promise(r=>setTimeout(r,3500))])}catch(e){}
  const c=document.createElement('canvas');c.width=CW;c.height=2060;const g=c.getContext('2d'),im=$('#coco img');await im.decode?.().catch(()=>{});
  const k=Math.max(CW/800,2060/1400);if(ok(I.sky))g.drawImage(I.sky,(CW-800*k)/2,0,800*k,1400*k);g.textAlign='center';g.fillStyle='#fff';
  if(ok(I.bay)){g.globalAlpha=.8;g.drawImage(I.bay,110,150,860,774);g.globalAlpha=1}
  let q=g.createRadialGradient(540,560,20,540,560,330);q.addColorStop(0,'#fff6dcdd');q.addColorStop(1,'#ffd0e600');g.fillStyle=q;g.fillRect(200,230,680,680);
  if(ok(I.c1))g.drawImage(I.c1,180,690,720,344);const ih=470,iw=ih*im.naturalWidth/im.naturalHeight;g.drawImage(im,540-iw/2,350,iw,ih);if(ok(I.c2)){g.drawImage(I.c2,-160,760,620,262);g.drawImage(I.c2,640,770,620,262)}
  g.shadowColor='#7a0f55';g.shadowBlur=24;g.fillStyle='#fff';g.font='italic 600 86px Cormorant,serif';g.fillText('2027 SKY TEMPLE',540,130);g.shadowBlur=0;
  const rr=(X,Y,w,h,r)=>{g.beginPath();g.roundRect?g.roundRect(X,Y,w,h,r):g.rect(X,Y,w,h)};rr(50,960,980,1050,44);g.fillStyle='#fffafcee';g.fill();g.lineWidth=3;g.strokeStyle='#e3b65c';g.stroke();
  const tx=(s,X,Y,f,col,al='center',mw)=>{g.textAlign=al;g.font=f;g.fillStyle=col;let z=parseInt(f.match(/(\d+)px/)[1]);while(mw&&g.measureText(s).width>mw&&z>18){z--;g.font=f.replace(/\d+px/,z+'px')}g.fillText(s,X,Y)};
  tx(`${x.o.name} · ${x.D.k}(${x.D.h})`,540,1035,`800 46px ${ko}`,'#3b1230','center',880);tx(x.D.n,540,1085,`500 30px ${ko}`,'#a3185f','center',880);
  [3,2,1,0].forEach((i,n)=>{const X=175+n*243,p=x.P[i];rr(X-92,1118,184,250,24);g.fillStyle=i===2?'#ffe3ef':'#fff';g.fill();g.strokeStyle='#eac7d8';g.lineWidth=2;g.stroke();tx(['연주','월주','일주','시주'][i],X,1154,`600 24px ${ko}`,'#8c5a76');if(p){tx(S.SG[p.s],X,1236,`700 74px ${hz}`,EC[S.SE[p.s]]);tx(S.BG[p.b],X,1318,`700 74px ${hz}`,EC[S.BE[p.b]]);tx(kr(p),X,1354,`700 26px ${ko}`,'#3b1230')}else tx('미상',X,1262,`700 40px ${ko}`,'#b79aa9')});
  x.pct.forEach((v,i)=>{const X=95+i*182;tx(`${S.EL[i]} ${v}%`,X+81,1424,`700 27px ${ko}`,EC[i]);rr(X,1440,162,16,8);g.fillStyle='#f0dce6';g.fill();if(v){rr(X,1440,Math.max(16,162*v/100),16,8);g.fillStyle=EC[i];g.fill()}});
  tx(`“${x.ch[2].q}”`,540,1534,`800 38px ${ko}`,'#a3185f','center',900);
  [['연애 스파크 달',`${x.l1.m}월 · ${x.l2.m}월 (정점 ${x.pk.m}월)`],['일·재물의 달',`${x.best[0].m}·${x.best[1].m}월 / ${x.cash.m}월`],['① 현재의 에너지',SR.nm(x.K[0])],['② 2027년의 변수',SR.nm(x.K[1])],['③ 결과와 조언',SR.nm(x.K[2])],['용신 · 럭키 컬러',`${T.EM[x.yg].n} · ${x.L.c[0]}`]].forEach(([a,v],i)=>{const X=i%2?560:110,Y=1602+(i/2|0)*104;tx(a,X,Y,`600 25px ${ko}`,'#9a6a12','left');tx(v,X,Y+42,`700 33px ${ko}`,'#3b1230','left',410)});
  tx('코코 도사 인증 🐾  2027 SKY TEMPLE',540,1968,`600 26px ${ko}`,'#8c5a76');
  const bl=await new Promise(r=>c.toBlob(r,'image/png'));if(!bl)throw 0;const f=new File([bl],'sky-temple-2027.png',{type:'image/png'}),u=URL.createObjectURL(bl);$('#skcard img').src=u;$('#skcard').showModal();
  $('#skdl').onclick=async()=>{if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}const a=document.createElement('a');a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();toast('저장이 안 되면 이미지를 길게 눌러서 저장해줘!')}}catch(e){console.error(e);toast('카드가 안 만들어졌어 ㅠㅠ 한 번만 다시 눌러줘!')}b.disabled=false;b.textContent=l};
$('#skclose').onclick=()=>$('#skcard').close();$('#skcard').addEventListener('click',e=>{if(e.target===$('#skcard'))$('#skcard').close()});
window.__sky={V,build,T,plain,draw};
})();
