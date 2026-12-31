/* 2027 SKY TEMPLE : 코코 도사의 천상 유리 신전 */
(()=>{const $=s=>document.querySelector(s),sec=$('#sky');if(!sec)return;
const S=SAJU,T=SAJU_TEXT,mod=S.mod,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),R=(a,b)=>a+Math.random()*(b-a);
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
  const fin=()=>{Object.assign(V,{asc:1,heli:1,fly:1,str:0,wh:0,tem:1,z:0,open:1,smoke:0,inn:1,seat:1});gsap.set('#coco',{autoAlpha:1,y:0,scale:1});gsap.set('#skbub',{autoAlpha:1,y:0,scale:1});seated();setTimeout(()=>draw(0),500)};
  if(calm){tl=1;fin();return}
  tl=gsap.timeline({onComplete:seated});
  tl.call(()=>cap('PHASE 1<b>노을 위로, 이륙 🚁</b>'),null,.2).to(V,{heli:1,duration:2.6,ease:'power2.out'},.1).to(V,{str:1,duration:1.2},1).to(V,{asc:1,duration:4.6,ease:'power2.inOut'},.9).to(V,{fly:1,duration:1.7,ease:'power2.in'},4.1).to(V,{wh:1,duration:.7,ease:'power1.in'},5.1)
   .set(V,{tem:1},5.8).to(V,{str:.0,duration:.5},5.6).call(()=>cap('PHASE 2<b>구름 위 크리스탈 신전</b>'),null,5.9).to(V,{wh:0,duration:1.1,ease:'power1.out'},5.85).to(V,{z:.80,duration:5.2,ease:'power1.inOut'},5.8)
   .call(()=>cap('PHASE 3<b>유리문이 열린다...</b>'),null,9.9).to(V,{open:1,duration:2.2,ease:'power2.inOut'},10).to(V,{smoke:1,duration:1.2},10.4).to(V,{z:.985,duration:2.2,ease:'power2.in'},11.2).to(V,{wh:.92,duration:.8,ease:'power2.in'},12.6)
   .set(V,{inn:1,z:0},13.4).to(V,{wh:0,duration:1.5,ease:'power1.out'},13.45).to(V,{smoke:0,duration:.6},13.6).to(V,{seat:1,duration:1.8,ease:'power2.out'},13.6).call(()=>cap('PHASE 4<b>코코 도사 등장</b>'),null,13.9)
   .fromTo('#coco',{autoAlpha:0,y:40,scale:.92},{autoAlpha:1,y:0,scale:1,duration:1.8,ease:'power2.out'},14).call(()=>cap(''),null,16).fromTo('#skbub',{autoAlpha:0,scale:.8,y:16},{autoAlpha:1,scale:1,y:0,duration:.6,ease:'back.out(1.6)'},16);
  $('#skskip').onclick=()=>{tl.kill();puffs=[];fin()}};
$('#skgo').onclick=ride;gsap.set('#coco,#skbub',{autoAlpha:0});

/* ── 입력 ── */
const F=$('#skf'),err=(id,m)=>{const e=$('#e-'+id);e.textContent=m;const f=$('#'+id);if(f)f.setAttribute('aria-invalid',!!m);return!!m};
$('#sbirth').addEventListener('input',e=>{const v=e.target.value;if(/^\d{8}$/.test(v))e.target.value=v.replace(/(\d{4})(\d\d)(\d\d)/,'$1-$2-$3')});
$('#stime').addEventListener('input',e=>{const v=e.target.value;if(/^\d{4}$/.test(v))e.target.value=v.replace(/(\d\d)(\d\d)/,'$1:$2')});
$('#sunk').onchange=e=>{$('#stime').disabled=e.target.checked;if(e.target.checked){$('#stime').value='';err('stime','')}};
['sname','sbirth','stime','scity'].forEach(i=>$('#'+i).addEventListener('input',()=>err(i,'')));F.querySelectorAll('[name=sx]').forEach(e=>e.addEventListener('change',()=>err('sx','')));
const cityHint=()=>{const c=T.city($('#scity').value),h=$('#chint');h.textContent=c?`📍 ${c.name} 인식 완료 (경도 ${Math.abs(c.lon).toFixed(1)}° ${c.lon<0?'서':'동'})`:$('#scity').value.trim().length>1?'아직 모르는 도시야. 근처 큰 도시 이름으로 적어줘':'';return c};$('#scity').addEventListener('input',cityHint);
const read=()=>{let bad=0;const name=$('#sname').value.trim();bad|=err('sname',name?'':'이름을 알려줘야 부르지, 냥');const sx=F.querySelector('[name=sx]:checked');bad|=err('sx',sx?'':'대운 방향 계산에 필요해');
  const b=$('#sbirth').value.trim().replace(/[.\/\s년월일]+/g,'-').replace(/-$/,''),m=b.match(/^(\d{4})-?(\d{1,2})-?(\d{1,2})$/);let y,mo,d,cal=F.querySelector('[name=cal]:checked').value,note='';
  if(!m)bad|=err('sbirth','예: 20010514 또는 2001-05-14');else{[y,mo,d]=m.slice(1).map(Number);if(cal!=='s'){const K=new KoreanLunarCalendar();if(y<1920||y>2026||!K.setLunarDate(y,mo,d,cal==='l2'))bad|=err('sbirth',cal==='l2'?'그해에는 그 윤달이 없어. 음력 평달인지 확인해줘':'음력에 없는 날짜야. 다시 확인해줘');else{const s=K.getSolarCalendar();note=`음력 ${y}.${mo}.${d}${cal==='l2'?' 윤달':''}`;y=s.year;mo=s.month;d=s.day;err('sbirth','')}}
    else{const q=new Date(Date.UTC(y,mo-1,d));if(y<1920||q>new Date()||q.getUTCMonth()!==mo-1||q.getUTCDate()!==d)bad|=err('sbirth','없는 날짜야. 다시 확인해줘');else err('sbirth','')}}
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
  const mon=[];const start=[37].concat([...Array(11)].map((_,i)=>38+i));start.forEach((ix,i)=>{const p={s:ix%10,b:ix%12},a=S.god(ds,p.s),b=S.god(ds,S.BM[p.b]),e=[S.SE[p.s],S.BE[p.b]];let q=50;e.forEach((x,j)=>{const w=j?1.25:1;if(x===yg)q+=13*w;else if(x===hg)q+=7*w;else if(x===mod(yg+3,5))q-=7*w;else if(el[x]>=3)q-=4*w});const cl=mod(p.b-P[2].b,12)===6,h=(x,y)=>[[0,1],[11,2],[10,3],[9,4],[8,5],[7,6]].some(z=>(z[0]===x&&z[1]===y)||(z[1]===x&&z[0]===y)),hap=h(p.b,P[2].b),n=NOBLE[ds].includes(p.b);if(cl)q-=8;if(hap)q+=7;if(n)q+=8;const cr=[a,b].reduce((v,g)=>v+({정관:14,편관:8,정인:12,편인:6,식신:6,상관:4}[g]||0),0),mn=[a,b].reduce((v,g)=>v+({정재:14,편재:14,식신:9,상관:7}[g]||0),0);mon.push({m:i+1,p,a,b,q:clamp(Math.round(q),18,96),cl,hap,n,cr:q+cr,mn:q+mn})});
  const top=l=>[...l].sort((x,y)=>y.cr-x.cr)[0],best=[top(mon.slice(1,7)),top(mon.slice(7))],cash=[...mon].filter(x=>x.m>1&&!best.includes(x)).sort((x,y)=>y.mn-x.mn)[0],low=mon.filter(x=>x.m>1&&!best.includes(x)).sort((x,y)=>x.q-y.q)[0],h1=mon.slice(1,7).reduce((s,x)=>s+x.q,0)/6,h2=mon.slice(7).reduce((s,x)=>s+x.q,0)/5;
  const CW={정관:14,편관:8,정인:12,편인:6,식신:6,상관:4},cg=x=>(CW[x.a]||0)>=(CW[x.b]||0)&&CW[x.a]?x.a:CW[x.b]?x.b:x.a,now=2027.5,di=r.dw.findIndex((x,i)=>now>=x.year&&now<x.year+10),dw=di>=0?r.dw[di]:null;
  const mg=S.god(ds,S.BM[P[1].b]),mx=pct.map((v,i)=>i).sort((a,b)=>el[b]-el[a]),over=mx.filter(i=>el[i]>=3),zero=[0,1,2,3,4].filter(i=>!el[i]),N=o.name,C=call(N),L=T.LUCK[yg],yi=T.EM[yg],gA=NOBLE[ds].map(b=>S.ANI[b]+'띠').join(', ');
  const dst=r.dst?` · 서머타임 −${r.dst}분`:'',tst=o.H==null?'시간 미상':`${String(r.th).padStart(2,'0')}:${String(r.tm).padStart(2,'0')}`;
  const ch=[];const mt=x=>`${x.m}월 ${kr(x.p)}월`;
  /* 01 */
  ch.push({t:'명식 원국 & 진태양시 정밀 스캔',tags:[`${D.k} ${D.h}`,D.w,strong?'신강':'신약',`용신 ${yi.n}`],q:`${C} 넌 ${D.n}${jong(D.n)===1?'이':''}야.`,pil:1,b:[
   ['⏱️','네가 태어난 진짜 시간',[o.H==null?`시계 시간을 모른다고 했으니 시주(時柱)는 비워두고 <b>여섯 글자</b>로 읽었어. 나머지 풀이엔 문제없지만 시지에 담기는 미래 계획 쪽은 말을 아낄게.${r.near<1440?' 그리고 넌 절기가 바뀌는 날 근처에 태어나서, 시간에 따라 월주나 연주가 달라질 수도 있어. 시간을 알게 되면 꼭 다시 와.':''}`:`${o.c.name} 하늘의 해를 기준으로 다시 맞췄어. <b>경도 보정 ${sgn(r.ld)}</b>, 태양의 걸음걸이 차이인 <b>균시차 ${sgn(r.eot)}</b>${r.dst?`, 그때 쓰던 <b>서머타임 −${r.dst}분</b>`:''}까지 더하니, 시계로 ${String(o.H).padStart(2,'0')}:${String(o.M).padStart(2,'0')}이던 순간이 진태양시로는 <em>${tst}</em>이야. 그래서 네 시주는 <b>${kr(P[3])}시(${hj(P[3])})</b>가 돼.${r.late?' 밤 11시를 넘긴 자시라 전통 방식대로 다음 날 일주로 봤어.':r.dayShift<0?' 보정하면서 날짜가 하루 앞으로 당겨졌어.':r.dayShift>0?' 보정하면서 날짜가 하루 뒤로 넘어갔어.':''}${r.near<30?' 절기가 바뀌는 순간과 30분도 차이가 안 나게 태어났으니, 몇 분 차이로 월주가 달라질 수 있다는 건 기억해둬.':''}`]],
   ['🪞',`일간 ${D.k}(${D.h}) : 타고난 본질`,D.nat],
   ['🧰','세상에서 꺼내 쓰는 도구',[`태어난 달의 기운은 <b>${mg}(${GN[GR[mg]]})</b>이야. 사회에 나가면 넌 <b>${T.MG[mg]}</b>으로 승부하는 사람이라는 뜻이지. 원국 전체로 보면 비겁 ${gc[0]}, 식상 ${gc[1]}, 재성 ${gc[2]}, 관성 ${gc[3]}, 인성 ${gc[4]}로 놓여 있어. ${gc[mx[0]]!==undefined?`가장 진하게 깔린 건 <b>${GN[gc.indexOf(Math.max(...gc))]}</b>, 그래서 ${['남이 시키는 대로는 절대 못 살아.','가만히 있으면 병나고, 뭔가 만들고 말해야 숨이 트여.','현실 감각이 빠르고 결과가 눈에 보여야 신이 나.','책임감이 강해서 맡은 일은 어떻게든 해내.','생각이 깊고 배우는 속도가 빨라.'][gc.indexOf(Math.max(...gc))]}`:''}`]],
   ['⚖️','오행 밸런스 해설',[`${over.length?over.map(i=>`<b>${T.EM[i].n} ${pct[i]}%</b>로 꽉 찼어. ${T.EM[i].over}`).join(' '):`어느 하나가 심하게 넘치지 않는, 꽤 고른 원국이야. 제일 진한 건 <b>${T.EM[mx[0]].n} ${pct[mx[0]]}%</b>, ${T.EM[mx[0]].ok}이 네 기본값이야.`}`,`${zero.length?`반대로 <b>${zero.map(i=>T.EM[i].n).join(', ')}</b>는 원국에 안 보여. ${zero.map(i=>T.EM[i].zero).join(' ')} 없는 기운은 결핍이 아니라, 살면서 <em>의식적으로 채울수록 운이 커지는 자리</em>야.`:'다섯 기운이 다 들어 있는 원국이야. 어디에 갖다 놔도 적응하는 대신, 하나로 승부를 봐야 할 때 망설일 수 있어. 결정의 순간엔 용신을 떠올려.'}`,`${why} 그래서 네 <b>용신은 ${yi.n}</b>, 거드는 희신은 ${T.EM[hg].n}로 잡았어.`]],
   ['🛤️','지금 걷고 있는 10년',[dw?`2027년의 넌 <b>${kr(dw)}(${hj(dw)}) 대운</b>, 만 ${dw.age.toFixed(0)}세쯤부터 시작된 10년 길 위에 있어. 천간은 ${S.god(ds,dw.s)}, 지지는 ${S.god(ds,S.BM[dw.b])}. ${[S.SE[dw.s],S.BE[dw.b]].includes(yg)?'<em>용신이 대운에 들어와 있어서</em> 바탕에 깔린 바람이 등을 밀어주는 시기야.':'바람이 정면은 아니어도, 이 시기에 익힌 건 다음 10년의 밑천이 돼.'}`:`아직 첫 대운이 열리기 전이라 태어난 달의 기운을 그대로 쓰고 있어.`,`대운은 <b>${r.fw?'순행(順行)':'역행(逆行)'}</b>으로 흐르고, 만 ${r.st.toFixed(1)}세에 처음 바뀌었어.`]]]});
  /* 02 */
  const relT=[];stem.forEach(([i,n,g])=>{if(i!==2)relT.push(`<b>${['연간','월간','일간','시간'][i]}의 ${n}</b>. ${g==='합'?'2027년의 불과 네 물이 손을 잡아서, 마음이 끌리는 제안이나 사람이 그 자리로 들어와.':'불과 물이 부딪히면서 미뤄둔 결정을 더는 못 미루게 만들어. 뜨겁지만 시원해지는 과정이야.'}`)});rel.forEach(x=>relT.push(`<b>${T.POS[x.i]}의 ${S.BK[x.p.b]}(${S.BG[x.p.b]})와 미(未)가 만나 ${x.t}</b>. ${x.x}`));
  if(sam)relT.push('그리고 네 원국엔 해(亥)와 묘(卯)가 다 있어. 여기에 미(未)가 오면 <em>해묘미 삼합(亥卯未 三合)</em>이 완성돼. 흩어져 있던 목(木) 기운이 하나로 뭉쳐서, 올해는 작은 시작도 크게 자라.');if(sam3)relT.push('축(丑)과 술(戌)이 다 있는데 미(未)까지 들어와서 <em>축술미 삼형(丑戌未 三刑)</em>이 완성돼. 겁먹을 거 없어. 계약서, 규칙, 약속을 꼼꼼히 챙기는 사람에겐 구조를 새로 짜는 힘으로 바뀌어.');
  if(!relT.length)relT.push('네 원국의 지지는 미(未)와 크게 합하지도 부딪히지도 않아. 요란한 사건보다 <b>네가 무엇을 선택하느냐가 그대로 결과가 되는</b> 조용하고 정직한 해야. 사실 이런 해가 제일 무서워. 핑계 댈 데가 없거든.');
  const good=[1,2].includes(yg)||[1,2].includes(hg);
  ch.push({t:'2027 정미년(丁未年)과의 거대한 화학작용',tags:[`丁 ${S.god(ds,3)}`,`未 ${S.god(ds,5)}`,...(nob?['천을귀인의 해']:[]),...[...new Set([...rel.map(x=>x.t.split('(')[0]),...stem.map(x=>x[1].split('(')[0])])].slice(0,3)],q:`2027년은 ${D.q}야.`,b:[
   ['🐏','붉은 양이 데려온 두 개의 별',D.yr],['🧪','합·충·형으로 보는 화학반응',relT],
   ['🌡️','네 용신과 정미년의 온도',[good?`정미년은 불(火)과 흙(土)의 해야. 네게 필요한 기운에 그 불과 흙이 걸려 있어서, <b>세상이 돌아가는 방향과 네가 필요한 방향이 겹치는</b> 반가운 해지. 기다리는 쪽보다 먼저 손 드는 쪽이 훨씬 유리해.`:`정미년은 불(火)과 흙(土)의 해인데 네게 먼저 필요한 건 ${yi.n}야. 세상은 뜨겁게 달리는데 네 몸은 다른 걸 원할 수 있다는 뜻이지. 그래서 올해는 <b>속도를 따라잡기보다 네 용신을 매일 조금씩 채우는 사람</b>이 끝에 웃어.`,`${nob?'그리고 미(未)는 네 일간의 <em>천을귀인(天乙貴人)</em>이야. 막다른 골목에서 의외의 사람이 문을 열어주는 별이지. 도움을 요청하는 걸 부끄러워하지 마.':`네 천을귀인은 ${NOBLE[ds].map(b=>`${S.BK[b]}(${S.BG[b]})`).join(', ')}라서 올해 글자에 직접 뜨진 않아. 대신 그 글자가 들어오는 달에 도움의 손길이 와.`}`]],
   ['🗝️','올해 판도가 바뀌는 지점',[`정리하면 이거야. 2026년까지의 네가 준비하고 견디는 쪽이었다면, 2027년엔 <b>${['내 이름으로 서는 것','보여주고 내놓는 것','손에 쥐는 결과를 만드는 것','자리를 얻고 책임을 지는 것','배우고 인정받는 것'][GR[S.god(ds,3)]]}</b>이 중심으로 들어와. 사주에서 새해는 1월 1일이 아니라 <b>2월 4일 입춘</b>부터야. 1월은 병오년의 마지막 달이니까, 새 판을 짜는 준비 기간으로 써.`]]]});
  /* 03 */
  const lv=n=>n===0?0:n<=2?1:2;const off=[['직장과 소속을 뜻하는 관성(官星)이 원국에 안 보여. 조직에 못 맞는다는 게 아니라, <b>직함보다 하는 일의 재미로 움직이는 사람</b>이라는 뜻이야. 회사 이름만 보고 고르면 금방 시들어. 역할을 보고 골라.','관성이 적당히 놓여 있어. 규칙 안에서 신뢰를 쌓을 줄 알고, 필요하면 목소리도 낼 줄 아는 <b>균형 잡힌 조직형</b>이야. 맡기면 해낸다는 평판이 네 제일 큰 자산이야.','관성이 진해. 책임감이 강해서 어디서든 핵심이 되지만, <b>안 맡아도 될 짐까지 지고 있을 확률</b>이 높아. 합격만큼 중요한 건 오래 버틸 수 있는 곳인지야.'],['재성(財星)이 원국에 안 보이는데, 이건 돈복이 없다는 말이 아니야. <b>돈을 좇을 때보다 실력과 이름을 쌓을 때 돈이 따라오는</b> 구조라는 거지. 돈이 들어오면 자동으로 새지 않게 칸막이부터 만들어.','재성이 안정적으로 자리 잡고 있어. 들어온 걸 굴릴 줄 아는 감각이 있으니, <b>작은 돈의 흐름을 기록하는 습관</b>만 붙이면 손에 남는 게 확 달라져.','재성이 넉넉해서 기회와 돈 냄새를 잘 맡아. 그만큼 나갈 곳도 많다는 뜻이야. <b>들어오는 구멍보다 나가는 구멍을 먼저 세어봐.</b>'],['식상(食傷)이 안 보여서, 실력은 있는데 티를 안 내. 면접에서 "잘 모르겠지만 열심히 하겠습니다"로 끝내지 마. <b>네가 한 일을 숫자와 장면으로 말하는 연습</b>이 그대로 합격률이 돼.','식상이 적당해서 필요한 순간에 필요한 말을 할 줄 알아. <b>준비한 답변에 네 이야기를 한 조각 섞으면</b> 상대가 고개를 들어.','식상이 강해서 아이디어와 말이 넘쳐. 매력적인데 산만해 보일 수 있으니, <b>결론부터 한 문장, 이유는 두 개</b>로 끊어 말하는 게 필살기야.']];
  ch.push({t:'2027 커리어·취뽀·재물운',tags:[`결정적 달 ${best[0].m}월·${best[1].m}월`,`재물 ${cash.m}월`,h2>h1+1.5?'하반기 강세':h1>h2+1.5?'상반기 강세':'상·하반기 고른 흐름'],q:`${best[0].m}월과 ${best[1].m}월, 문이 크게 열리는 두 번을 놓치지 마.`,mon:1,b:[
   ['💼','관성·식상으로 보는 일의 그릇',[off[0][lv(gc[3])],off[2][lv(gc[1])],D.car]],['💰','재성으로 보는 돈의 그릇',[off[1][lv(gc[2])]]],
   ['📈','상반기와 하반기의 흐름',[`<b>2~7월 (입춘~미월)</b> : ${h1>=h2?'시동이 빨리 걸려. 완벽하게 준비하고 나서 움직이려 하지 말고, 지원하고 부딪히면서 고쳐가는 게 맞아.':'씨 뿌리는 구간이야. 결과가 늦다고 네 실력을 의심하지 마. 이때 고쳐 쓴 자소서와 쌓은 연습이 하반기에 이자까지 붙어서 돌아와.'} 이 안에서 제일 센 달은 <em>${mt(best[0])}</em>이야.`,`<b>8월~다음 해 1월 (신월~축월)</b> : ${h2>=h1?'가을 바람과 함께 흐름이 네 쪽으로 돌아. 큰 자리, 큰 제안은 이쪽에 걸어볼 만해.':'속도를 줄이고 다지는 구간이야. 상반기에 연 문 안에서 자리를 잡고 신뢰를 쌓는 게 이득이야.'} 이 안에서 제일 센 달은 <em>${mt(best[1])}</em>이야.`]],
   ['🎯','월별 결정적 타이밍',[`<b>${mt(best[0])}</b> (${best[0].a}·${best[0].b}) : ${T.GM[cg(best[0])]}${best[0].n?' 귀인까지 들어오는 달이라 추천이나 소개를 꼭 받아봐.':''}`,`<b>${mt(best[1])}</b> (${best[1].a}·${best[1].b}) : ${T.GM[cg(best[1])]}`,`<b>${mt(cash)}</b> (${cash.a}·${cash.b}) : 재물 포인트. ${T.GM[GR[cash.a]===2||GR[cash.a]===1?cash.a:cash.b]}`,`<b>${mt(low)}</b> (${low.a}·${low.b}) : 쉬어가는 달. 새로 벌이기보다 정리하고 충전해. 큰 결정은 한 달만 미뤄도 늦지 않아.`]],
   ['⚔️','합격과 재물을 끌어당기는 실전 전략',[`첫째, 2월 입춘 전까지 자소서와 포트폴리오의 <b>기본 버전 하나를 완성</b>해. 문이 열린 다음에 신발 찾으면 늦어. 둘째, 지원한 곳을 표로 적고 떨어진 이유를 추측 말고 한 줄로 기록해. <b>거절은 네 가치가 아니라 핏에 대한 정보</b>야. 셋째, 들어오는 돈은 받는 날 바로 쓸 돈, 지킬 돈, 놀 돈 세 칸으로 나눠.`,`그리고 이건 도사가 아니라 고양이로서 하는 말인데, 사주는 날씨 예보지 합격 통지서가 아니야. <em>비 온다고 해도 우산 들고 나가는 사람이 결국 도착해</em>, 냥.`]]]});
  /* 04 */
  const db=P[2].b,r7=T.REL[db];ch.push({t:'2027 연애·대인관계·귀인운',tags:[`배우자궁 ${S.BK[db]}(${S.BG[db]})`,...(hasD?['도화 보유']:[]),...(hasH?['홍염 보유']:[]),...(yD||yH?['매력 상승의 해']:[]),`귀인 ${gA}`],q:r7&&r7.g==='합'?'문은 이미 열려 있어. 들어오는 사람을 잘 보기만 해.':r7&&r7.g==='충'?'흔들리는 건 끝이 아니라, 진짜만 남는 과정이야.':'널 애쓰게 하는 사람 말고, 널 너답게 하는 사람.',b:[
   ['💘','일지로 보는 네 마음의 방',[`네 배우자궁은 <b>${S.BK[db]}(${S.BG[db]})</b>, ${S.ANI[db]}의 자리야. ${T.JI[db]}`,D.lov]],
   ['✨','도화와 홍염, 타고난 끌림',[hasD||hasH?`원국에 ${hasD?`<b>도화(${[...new Set(doh)].filter(b=>full.some(p=>p.b===b)).map(b=>S.BG[b]).join('·')})</b>`:''}${hasD&&hasH?'와 ':''}${hasH?`<b>홍염(${HONG[ds].map(b=>S.BG[b]).join('·')})</b>`:''}이 있어. 가만히 있어도 시선이 붙는 타입이라, 친절을 호감으로 오해받은 적 한두 번이 아닐걸? 매력은 네 무기지만 선은 네가 그어야 해.`:'도화와 홍염이 원국에 드러나 있진 않아. 그래서 첫눈에 확 타오르기보다 <b>볼수록 빠지는 볼매형</b>이야. 이런 사람이 원래 제일 오래 사랑받아.',yD||yH?'게다가 2027년의 미(未)가 네게 끌림의 기운으로 작용해. 새로운 모임이나 소개 자리는 웬만하면 나가봐. 단, 외로워서 고르는 건 반칙이야.':`2027년의 인연은 우연한 불꽃보다 <b>일, 배움, 취미처럼 반복해서 마주치는 자리</b>에서 와. 처음엔 그냥 편한 사람이었는데 어느 날 달라 보일 거야.`]],
   ['🫂','올해 다가올 인연과 기존 관계',[r7?`일지가 올해의 미(未)와 <b>${r7.t}</b>를 이뤄. ${{합:'가까운 사람과 약속이 깊어지거나, 혼자라면 마음이 통하는 인연이 스르르 들어오는 흐름이야.',충:'가까운 관계에서 묵은 얘기가 올라올 수 있어. 피하지 말고 한 번 제대로 꺼내면, 오히려 더 단단해져.',형:'서로를 고치려 들면 피곤해져. "왜 그래" 대신 "어떻게 하면 편해?"로 물어봐.',원진:'좋아서 더 서운한 해야. 짐작하지 말고 물어보는 습관이 관계를 살려.',복음:'너와 닮은 사람이 다가와. 편하지만 단점까지 닮았다는 거, 웃으면서 인정하면 잘 가.'}[r7.g]}`:`일지는 올해의 미(未)와 부딪히지 않아서 관계의 바탕이 잔잔해. 큰 파도가 없을 때 <b>평소에 못 한 고마움을 말로 해두는 것</b>, 그게 올해 관계운의 핵심이야.`,`친구 관계도 마찬가지야. 새해 첫날을 파자마 입고 같이 맞아주는 사람이 옆에 있다면, 넌 이미 상위 1퍼센트야. <em>연애운보다 먼저 확인해야 할 운이 바로 그거야.</em>`]],
   ['🪽','널 도와줄 귀인',[`천을귀인으로 보면 네 귀인은 <b>${gA}</b>, 또는 그 기운을 닮은 사람이야. ${{0:'머리 회전이 빠르고 정보를 툭 던져주는 사람',1:'말수는 적어도 끝까지 책임져 주는 사람',2:'겁 없이 등을 떠밀어 주는 사람',3:'다정하고 센스 있게 연결해 주는 사람',5:'차분하게 핵심만 짚어주는 사람',6:'에너지 넘치고 솔직하게 말해주는 사람',7:'밥부터 먹이고 얘기 들어주는 사람',8:'재치 있게 우회로를 알려주는 사람',9:'깐깐하지만 디테일을 봐주는 사람',11:'품이 넓고 계산 없이 도와주는 사람'}[NOBLE[ds][0]]}을 떠올려봐. 지금 스친 얼굴, 아마 맞아.`,`달로 보면 <b>${mon.filter(x=>x.n).map(x=>x.m+'월').join(', ')||'가을'}</b>에 귀인의 문이 열려. 먼저 안부 한 줄 보내. 귀인은 기다리는 게 아니라 <em>인사하는 사람한테 붙는 거</em>야.`]]]});
  /* 05 */
  ch.push({t:'코코 도사의 천상 개운 처방전',tags:[`용신 ${yi.n}`,`럭키 컬러 ${L.c[0]}`,`희신 ${T.EM[hg].n}`],q:`네게 필요한 건 ${yi.i} ${yi.ok}이야.`,rx:{c:L.c,col:L.col,it:L.it,bad:L.bad,ha:L.ha,sp:L.sp},b:[
   ['💊','처방 이유',[`네 원국에서 <b>${yi.n}</b>는 ${pct[yg]}%야. 용신은 부족한 걸 억지로 메우는 약이 아니라 <b>네가 가진 걸 제대로 굴러가게 하는 윤활유</b>에 가까워. 그래서 큰돈 들일 필요 없이, 매일 눈에 보이고 손에 닿는 자리에 조금씩 두는 게 제일 잘 들어.`,`컬러는 옷 전체가 아니어도 돼. 립, 네일, 폰 배경처럼 하루에 열 번 넘게 보는 곳에 써. 그리고 <b>면접이나 중요한 약속이 있는 날</b>엔 처방 아이템 하나를 꼭 지니고 가. 효과는 도사가 아니라 "나 준비됐어"라고 느끼는 네 마음이 내는 거지만, 그게 제일 세거든.`]],
   ['🐾','코코의 마지막 한마디',[`${C} 운명은 유리 신전 같은 거야. 투명해서 다 보일 것 같지만, 결국 <em>어느 문을 열고 들어갈지는 네 발이 정해.</em> 2027년의 넌 생각보다 훨씬 준비돼 있어. 이제 구름에서 내려가서 맛있는 거 먹어. 새해 복은 떡국 먹은 사람한테 먼저 간다, 냥 🍾`]]]});
  return{o,r,P,D,el,pct,yg,hg,strong,mon,best,cash,low,ch,L,ds,tst,dst,gA,tot}};

/* ── 화면 ── */
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));let cur=null;
const EC=['#4fa36c','#e8476a','#c98f3a','#8b93a8','#4a6fd0'];
const pilH=x=>`<div class="pz">${[3,2,1,0].map(i=>{const p=x.P[i],l=['연주','월주','일주','시주'][i];return p?`<div${i===2?' class="me"':''}><small>${l}</small><span style="color:${EC[S.SE[p.s]]}">${S.SG[p.s]}</span><span style="color:${EC[S.BE[p.b]]}">${S.BG[p.b]}</span><b>${kr(p)}</b><i>${i===2?'나':S.god(x.ds,p.s)} · ${S.god(x.ds,S.BM[p.b])}</i></div>`:`<div class="no"><small>${l}</small><span>?</span><span>?</span><b>시간 미상</b><i>-</i></div>`}).join('')}</div><p class="tline">🕰️ ${x.o.note?x.o.note+' → ':''}양력 ${x.o.y}.${x.o.m}.${x.o.d}${x.o.H==null?'':` ${String(x.o.H).padStart(2,'0')}:${String(x.o.M).padStart(2,'0')}`} · ${esc(x.o.c.name)}${x.o.H==null?'':`<br>경도 ${sgn(x.r.ld)} · 균시차 ${sgn(x.r.eot)}${x.dst} = <b>진태양시 ${x.tst}</b>`}</p>
<div class="ohb">${x.pct.map((v,i)=>`<div><span>${T.EM[i].i} ${T.EM[i].n}</span><div class="bar2"><s style="--v:${v}%;background:${EC[i]}"></s></div><b>${v}%</b></div>`).join('')}</div>
<div class="dwl">${x.r.dw.map(d=>`<div${2027.5>=d.year&&2027.5<d.year+10?' class="now"':''}><b>${hj(d)}</b><small>${Math.round(d.age)}세</small></div>`).join('')}</div>`;
const monH=x=>`<div class="mch" role="img" aria-label="2027년 월별 운의 흐름">${x.mon.map(m=>`<div class="${m===x.best[0]||m===x.best[1]?'top':m===x.cash?'cash':m===x.low?'low':''}"><em>${m===x.best[0]||m===x.best[1]?'★':m===x.cash?'💰':m===x.low?'☁️':''}</em><s style="--v:${m.q}%"></s><b>${m.m}월</b><small>${kr(m.p)}</small></div>`).join('')}</div><p class="tline">★ 커리어 결정적 달 · 💰 재물 포인트 · ☁️ 쉬어가는 달<br>사주의 한 달은 절기부터 시작해. 2월은 2/4 입춘부터, 1월은 병오년의 마지막 달이야.</p>`;
const rxH=q=>`<div class="rx"><div><small>🎨 럭키 컬러</small><p>${q.c.map((n,i)=>`<span class="sw" style="background:${q.col[i]}"></span><b>${n}</b>`).join(' ')}</p></div><div><small>🎁 럭키 아이템</small><p>${q.it.join('<br>')}</p></div><div><small>🚫 피해야 할 습관</small><p>${q.bad}</p></div><div><small>🌱 매일 하면 좋은 것</small><p>${q.ha}</p></div><div class="w2"><small>📍 서울 행운 스팟</small><p><b>${q.sp[0]}</b> ${q.sp[1]}</p><p><b>${q.sp[2]}</b> ${q.sp[3]}</p></div></div>`;
const show=x=>{cur=x;$('#skrep').innerHTML=`<header><p>2027 SKY TEMPLE REPORT</p><h3>${esc(x.o.name)}의 천상 사주 리포트</h3><span>${x.D.k} · ${x.D.n}</span></header>`+x.ch.map((c,i)=>`<article class="gl"><p class="cn">CHAPTER 0${i+1}</p><h4>${c.t}</h4><div class="pl">${c.tags.map(t=>`<span>${t}</span>`).join('')}</div><blockquote>${c.q.replace(x.o.name,esc(x.o.name))}</blockquote>${c.pil?pilH(x):''}${c.mon?monH(x):''}${c.rx?rxH(c.rx):''}${c.b.map(([ic,h,ps])=>`<section><h5><i>${ic}</i>${h}</h5>${ps.map(p=>`<p>${p.split(x.o.name).join(esc(x.o.name))}</p>`).join('')}</section>`).join('')}</article>`).join('')+`<div class="skact"><button class="cta" id="skimg">천상 신전 VIP 사주 결과 카드 이미지 저장</button><button class="cta lt" id="skcopy">결과 텍스트 전체 복사</button><button class="ghost" id="skre">다른 사람 사주도 보기</button><p>풀이는 명리학 기준에 코코의 드립을 섞은 거야. 재미로 즐겨줘! 입력한 정보는 이 기기에서만 계산하고 어디에도 보내거나 저장하지 않아.</p></div>`;
  $('#skrep').hidden=false;$('#skimg').onclick=e=>card(e.currentTarget);$('#skcopy').onclick=async()=>{const s=plain(x);let k=false;try{await navigator.clipboard.writeText(s);k=true}catch(e){const a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();k=document.execCommand('copy');a.remove()}toast(k?'전체 풀이를 복사했어! 붙여넣기만 하면 돼 💌':'복사가 막혀 있어. 카드 이미지로 저장해줘!')};
  $('#skre').onclick=()=>{F.reset();$('#stime').disabled=false;$('#chint').textContent='';$('#skrep').hidden=true;$('.sk-stage').scrollIntoView({behavior:calm?'auto':'smooth'});window.ScrollTrigger?.refresh()};
  const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.08});$('#skrep').querySelectorAll('.gl,.ohb,.mch').forEach(e=>io.observe(e));window.ScrollTrigger?.refresh();$('#skrep').scrollIntoView({behavior:calm?'auto':'smooth'})};
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent};
const plain=x=>[`🔮 ${x.o.name}의 2027 천상 사주 리포트 (코코 도사)`,`사주팔자 : ${['연','월','일','시'].map((l,i)=>x.P[i]?`${kr(x.P[i])}${l==='시'?'시':l}(${hj(x.P[i])})`:'시주 미상').join(' ')}`,`오행 : ${x.pct.map((v,i)=>`${S.EL[i]} ${v}%`).join(' · ')}`,...x.ch.flatMap((c,i)=>['',`━━━ CHAPTER 0${i+1} ━━━`,c.t,`"${c.q}"`,...c.b.flatMap(([ic,h,ps])=>['',`${ic} ${h}`,...ps.map(strip)]),...(c.rx?['',`🎨 ${c.rx.c.join(', ')}`,`🎁 ${c.rx.it.join(' / ')}`,`🚫 ${c.rx.bad}`,`🌱 ${c.rx.ha}`,`📍 ${c.rx.sp.join(' ')}`]:[])])].join('\n');
F.onsubmit=e=>{e.preventDefault();const o=read();if(!o)return;const b=$('#sksub'),orb=$('#skorb');b.disabled=true;let x;try{x=build(o)}catch(er){console.error(er);b.disabled=false;toast('계산이 꼬였어 ㅠㅠ 입력을 한 번만 더 확인해줘!');return}
  if(calm){b.disabled=false;show(x);return}orb.hidden=false;document.activeElement.blur();const m=['태양의 위치를 되감는 중...',`${o.c.name}의 진태양시 맞추는 중...`,'천간지지 여덟 글자 여는 중...','2027 정미년이랑 부딪혀보는 중...','코코가 한숨 쉬고 쓰는 중... 냥'];m.forEach((s,i)=>setTimeout(()=>$('#orbt').textContent=s,i*720));setTimeout(()=>{orb.hidden=true;b.disabled=false;show(x)},3800)};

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
  tx(`“${x.ch[1].q}”`,540,1534,`800 38px ${ko}`,'#a3185f','center',900);
  [['커리어 결정적 달',`${x.best[0].m}월 · ${x.best[1].m}월`],['재물 포인트',`${x.cash.m}월`],['용신',`${T.EM[x.yg].i} ${T.EM[x.yg].n}`],['럭키 컬러',x.L.c.join(' · ')],['귀인',x.gA],['행운 스팟',x.L.sp[0].replace(/^\S+\s/,'')]].forEach(([a,v],i)=>{const X=i%2?560:110,Y=1602+(i/2|0)*104;tx(a,X,Y,`600 25px ${ko}`,'#9a6a12','left');tx(v,X,Y+42,`700 33px ${ko}`,'#3b1230','left',410)});
  tx('코코 도사 인증 🐾  Dabin × Sony NYE 2027',540,1968,`600 26px ${ko}`,'#8c5a76');
  const bl=await new Promise(r=>c.toBlob(r,'image/png'));if(!bl)throw 0;const f=new File([bl],'sky-temple-2027.png',{type:'image/png'}),u=URL.createObjectURL(bl);$('#skcard img').src=u;$('#skcard').showModal();
  $('#skdl').onclick=async()=>{if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}const a=document.createElement('a');a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();toast('저장이 안 되면 이미지를 길게 눌러서 저장해줘!')}}catch(e){console.error(e);toast('카드가 안 만들어졌어 ㅠㅠ 한 번만 다시 눌러줘!')}b.disabled=false;b.textContent=l};
$('#skclose').onclick=()=>$('#skcard').close();$('#skcard').addEventListener('click',e=>{if(e.target===$('#skcard'))$('#skcard').close()});
window.__sky={V,build,T,plain,draw};
})();
