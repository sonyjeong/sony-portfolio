(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
$$('[data-av]').forEach(e=>e.innerHTML=avatar(e.dataset.av));
$('#glit').innerHTML=Array.from({length:46},(_,i)=>{const r=i%2;return`<circle cx="${R(80,345)}" cy="${(r?186:98)+R(-15,15)}" r="${R(.8,2.4)}" style="animation-delay:-${R(0,2)}s"/>`}).join('');

/* ---- opening ---- */
const open=$('#top'),car=$('#carton'),cv=$('#cv'),cx=cv.getContext('2d'),bar=$('#bar');
const PEARL=['#FFC6D9','#D9C6FF','#BFE8F7','#FFE2AE','#C9F2DC','#FFD3C2','#FFFFFF'];
let W,H,P=[],raf=0,t0=0,timers=[],vis=true;
const fit=()=>{const d=Math.min(2,devicePixelRatio||1);W=open.clientWidth;H=open.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
fit();addEventListener('resize',()=>{const ow=W,oh=H;fit();P.forEach(p=>{if(p.m===2){p.sx*=W/ow;p.sy*=H/oh}})});
const at=s=>{const a=$(s).getBoundingClientRect(),b=open.getBoundingClientRect();return[a.left-b.left+a.width/2,a.top-b.top,a.height]};
const star=(x,y)=>({m:2,x,y,x0:x,y0:y,sx:R(0,W),sy:R(0,1)**1.5*H*.8,r:R(.6,2.3),c:PEARL[Math.random()*7|0],b:performance.now(),d:R(900,2200),p:R(0,6)});
function dot(x,y,r,c,a){cx.globalAlpha=a;cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();if(r>1.5){cx.globalAlpha=a*.22;cx.beginPath();cx.arc(x,y,r*2.8,0,7);cx.fill()}}
function tick(n){raf=0;cx.clearRect(0,0,W,H);
 if(open.dataset.state==='pour'&&n-t0>650&&n-t0<2500){const s=at('#spout'),g=at('#glass');for(let i=0;i<(W<700?5:9);i++)P.push({m:1,s,g,jx:R(-.3,.3),b:n-R(0,16),d:R(420,620),r:R(1,3.4),c:PEARL[Math.random()*7|0]})}
 P=P.filter(p=>{const k=Math.min(1,(n-p.b)/p.d);
  if(p.m===1){const gx=p.g[0]+p.jx*W*.07,gy=p.g[1]+p.g[2]*.55;dot(p.s[0]+(gx-p.s[0])*Math.sqrt(k)*.98+p.jx*12,p.s[1]+(gy-p.s[1])*k*k,p.r,p.c,1);return k<1}
  const e=1-(1-k)**4;dot(p.x0+(p.sx-p.x0)*e,p.y0+(p.sy-p.y0)*e,p.r*(1+(1-e)*1.4),p.c,k<1?1:.45+.5*Math.sin(n/900+p.p));return true});
 cx.globalAlpha=1;if(vis&&(P.length||open.dataset.state==='pour'))raf=requestAnimationFrame(tick)}
const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const night=()=>bar.classList.toggle('night',open.dataset.state==='sky'&&!bar.classList.contains('on'));
function sky(fast){if(open.dataset.state==='sky')return;const g=at('#glass');open.dataset.state='sky';const n=W<700?150:300;for(let i=0;i<n;i++)P.push(star(g[0],g[1]+20));if(fast||RM)P.forEach(p=>p.d=1);run();night()}
function pour(){if(open.dataset.state!=='idle')return;if(RM)return sky(true);car.classList.remove('drag');car.style.removeProperty('--r');open.dataset.state='pour';t0=performance.now();run();timers.push(setTimeout(sky,2750))}
let dx=null;car.addEventListener('pointerdown',e=>{if(open.dataset.state!=='idle')return;dx=e.clientX;car.setPointerCapture(e.pointerId)});
car.addEventListener('pointermove',e=>{if(dx===null)return;const d=Math.max(-20,Math.min(70,(e.clientX-dx)/3));if(Math.abs(d)>2){car.classList.add('drag');car.style.setProperty('--r',d)}if(d>32){dx=null;pour()}});
const up=()=>{dx=null;car.classList.remove('drag');car.style.removeProperty('--r')};car.addEventListener('pointerup',up);car.addEventListener('pointercancel',up);
car.addEventListener('click',pour);
$('#again').onclick=()=>{timers.forEach(clearTimeout);P=[];open.dataset.state='idle';night()};
$('#skip').onclick=()=>$('#intro').scrollIntoView();
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&P.length)run()}).observe(open);
new IntersectionObserver(([e])=>{bar.classList.toggle('on',!e.isIntersecting);night()},{rootMargin:'-84px 0px 0px'}).observe(open);

/* ---- bgm ---- */
/* original ambient pad + bells, synthesised in the browser */
let ac,mg,bt,nb=0;const CH=[[220,277.18,329.63,415.3],[185,220,277.18,329.63],[146.83,220,277.18,369.99],[164.81,246.94,293.66,415.3]],BE=[554.37,659.25,739.99,830.61,987.77,1108.73];
function tone(f,t,d,g,ty){const o=ac.createOscillator(),v=ac.createGain();o.type=ty;o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+(d>3?1.8:.02));v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(mg);o.start(t);o.stop(t+d+.1)}
function bar4(){const t=ac.currentTime+.05;CH[nb++%4].forEach((f,i)=>{tone(f,t,7.5,.05,'triangle');tone(f*1.003,t,7.5,.03,'sine')});for(let i=0;i<5;i++)tone(BE[Math.random()*6|0],t+i*1.15+R(0,.3),2.6,.035,'sine')}
const bg=$('#bgm');bg.onclick=()=>{const on=bg.getAttribute('aria-pressed')!=='true';bg.setAttribute('aria-pressed',on);bg.querySelector('b').textContent=on?'ON':'OFF';
 if(on){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=0;const lp=ac.createBiquadFilter();lp.frequency.value=2400;mg.connect(lp).connect(ac.destination)}ac.resume();mg.gain.cancelScheduledValues(0);mg.gain.setTargetAtTime(.8,ac.currentTime,.4);bar4();bt=setInterval(bar4,6000)}
 else{clearInterval(bt);mg.gain.cancelScheduledValues(0);mg.gain.setTargetAtTime(0,ac.currentTime,.15);setTimeout(()=>bg.getAttribute('aria-pressed')==='false'&&ac.suspend(),900)}};

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rv').forEach(e=>io.observe(e));

/* ---- shelf: rank <-> tone ---- */
const HS=['long','bob','bun','wave'],SH=[['쉬폰 핑크','#F5A3B8'],['허니 데이지','#F4B08A'],['샌디 애프리콧','#EE9173'],['더스티 모브','#C88499'],['베리 플래시','#D8476F']];
const shelf=$('#shelf'),ORD=[2,0,3,1,1,3,0,2,3,2,1,0],cnt=[0,0,0,0];
const cards=ORD.map((t,i)=>{const n=cnt[t]++,e=document.createElement('div');e.className='pol';e.style.setProperty('--t',[-2.5,1.8,-1.2,2.6,1.4,-2][i%6]+'deg');const s=(t+n*2)%5;e.innerHTML=`<em>${i+1}</em><div class="im" style="background:${TONE[t].b}">${face({t,h:HS[(t+n)%4],hi:n,blush:SH[s][1],both:true,crop:'20 20 160 140'})}</div><p>${SH[s][0]}<span>듀오 밤</span></p>`;e._k=[i,t+n*4];return e});
const heads=TONE.map(t=>{const e=document.createElement('div');e.className='colhd';e.style.background=t.b;e.textContent=t.k;return e});
const NOTE={rank:'순위대로 놓으면 무엇이 인기 있는지는 보이지만, 나에게 어울리는 컬러는 하나씩 눌러 봐야 압니다.',tone:'톤별로 모으면 고객이 자신과 닮은 얼굴을 따라 내려가며 컬러를 고를 수 있습니다.'};
function arrange(m){const a=cards.map(c=>c.getBoundingClientRect());shelf.dataset.m=m;const i=+(m==='tone');shelf.append(...heads,...[...cards].sort((x,y)=>x._k[i]-y._k[i]));$('#shelfnote').textContent=NOTE[m];
 if(!RM)cards.forEach((c,j)=>{const b=c.getBoundingClientRect();if(a[j].width)c.animate([{transform:`translate(${a[j].left-b.left}px,${a[j].top-b.top}px)`},{transform:'none'}],{duration:850,delay:j*28,easing:'cubic-bezier(.22,.9,.3,1)',fill:'backwards'})})}
arrange('rank');$$('.seg button').forEach(b=>b.onclick=()=>{$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));arrange(b.dataset.m)});

/* ---- lab A ---- */
const CR=[
 {n:'봄이의 데일리',d:'과즙 메이크업 · 출근 룩',s:2,who:'맑은 피부 표현과 생기 있는 컬러를 자주 올리는 크리에이터',sc:'창가 자연광, 오전 시간대. 볼을 화면의 절반 이상 채워 촬영',pt:'노란 기가 도는 피부에 애프리콧이 어떻게 스며드는지 보여 주기'},
 {n:'하늘의 쿨톤 노트',d:'여쿨 비교 발색 · 데일리',s:0,who:'바르기 전과 후를 한 화면에 비교해 온 크리에이터',sc:'흐린 날 창가나 그늘의 부드러운 자연광. 보정 필터는 끄고 촬영',pt:'바른 직후와 시간이 지난 뒤의 붉은 기를 같은 자리에서 비교하기'},
 {n:'가을 서랍',d:'뮤트 음영 · 필름 무드',s:3,who:'차분한 음영 메이크업을 꾸준히 기록하는 크리에이터',sc:'늦은 오후의 낮은 햇빛. 얼굴을 천천히 돌리며 촬영',pt:'뮤트한 컬러 위에 광을 더해도 들떠 보이지 않는지 확인하기'},
 {n:'선명한 겨울',d:'또렷한 포인트 · 파티 룩',s:4,who:'또렷한 포인트 메이크업과 질감 클로즈업이 강한 크리에이터',sc:'밝은 창가에서 정면과 45도 각도를 이어서 촬영',pt:'선명한 베리 컬러의 양 조절과 광의 대비를 함께 보여 주기'}];
let T=0,S=CR[0].s;const fc=(t,o={})=>face({t,blush:SH[S][1],...o});
const glow=()=>$('#ph-main .hl').style.opacity=$('#glow').value/100;
$('#tabs').innerHTML=TONE.map((t,i)=>`<button type="button" role="tab" id="tb${i}" style="--b:${t.b}">${t.k}</button>`).join('');
$('#shades').innerHTML=SH.map((s,i)=>`<button type="button" style="--c:${s[1]}"><i></i>${s[0]}</button>`).join('');
const guide=()=>{const c=CR[T];return[['추천 대상',c.who],['촬영 환경','자연광 근접 촬영 필수. '+c.sc],['핵심 컷','왼쪽 볼은 블러셔 단독 발색, 오른쪽 볼은 하이라이터 레이어링. 각도에 따른 광채 차이를 강조'],['톤 포인트',c.pt],['기록 항목','발송일, 업로드일, 저장 수, 컬러 관련 댓글 질문']]};
function draw(){const c=CR[T],t=TONE[T];$$('#tabs button').forEach((b,i)=>{b.setAttribute('aria-selected',i===T);b.tabIndex=i===T?0:-1});$$('#shades button').forEach((b,i)=>b.setAttribute('aria-pressed',i===S));
 $('#ph-ic').innerHTML=fc(T,{h:HS[T],crop:'30 30 140 140'});$('#ph-nm').textContent=c.n;$('#ph-ds').textContent=c.d;
 const m=$('#ph-main');m.style.background=t.b;m.innerHTML=fc(T,{h:HS[T],crop:'34 36 132 112'})+'<span class="l">블러셔만</span><span class="r">하이라이터까지</span>';glow();
 $('#ph-grid').innerHTML=[1,2,3].map(k=>`<div style="background:${TONE[T].b}">${fc(T,{h:HS[(T+k)%4],hi:k,both:k!==2,crop:k===2?'88 86 70 70':'24 24 152 152'})}</div>`).join('');
 const g=$('#gcard');g.innerHTML=`<h4>글로우 레이어 듀오 밤 · ${SH[S][0]}<br>촬영 가이드</h4><dl>${guide().map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><div><button class="btn" type="button" id="cp">가이드 복사하기</button></div>`;g.style.animation='none';g.offsetWidth;g.style.animation='';
 $('#cp').onclick=async e=>{const tx=`[글로우 레이어 듀오 밤 · ${SH[S][0]}] ${t.k} 크리에이터 촬영 가이드\n`+guide().map(x=>`- ${x[0]}: ${x[1]}`).join('\n');try{await navigator.clipboard.writeText(tx);e.target.textContent='복사했습니다'}catch{e.target.textContent='복사하지 못했습니다'}setTimeout(()=>e.target.textContent='가이드 복사하기',1800)};
 $('#four').innerHTML=TONE.map((x,i)=>`<figure style="background:${x.b}">${fc(i,{h:HS[i],both:true,crop:'25 24 150 124'})}<figcaption>${x.k}</figcaption></figure>`).join('')}
$$('#tabs button').forEach((b,i)=>{b.onclick=()=>{T=i;S=CR[i].s;draw()};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){T=(T+d+4)%4;S=CR[T].s;draw();$('#tb'+T).focus()}}});
$$('#shades button').forEach((b,i)=>b.onclick=()=>{S=i;draw()});$('#glow').oninput=glow;draw();

/* ---- lab B ---- */
const BU=[
 {q:'여쿨라인데 붉게 올라오지 않나요?',t:'여름 쿨톤 세 사람, 같은 컬러를 발랐습니다',c:'같은 쿨톤이라도 피부에 따라 어떻게 달라 보이는지 기록하는 비교 릴스입니다.',k:[['0–3초','세 사람의 맨 볼을 한 화면에'],['3–10초','쉬폰 핑크를 동시에 발색'],['10–20초','30분 뒤 같은 조명에서 다시 비교']],h:'“여쿨 볼 세 개, 30분 뒤에도 그대로일까요?”'},
 {q:'3천원짜리 디어씽 하이라이터랑 펄감 차이가 뭐예요?',t:'한 손등에 두 가지 광을 올려 봤습니다',c:'어느 쪽이 낫다고 말하기보다 쓰임새의 차이를 보여 주어, 두 제품 모두 고를 이유를 만듭니다.',k:[['0–3초','두 제품을 나란히 놓고 빛 비추기'],['3–12초','손등 발색 후 천천히 돌리기'],['12–20초','디어씽은 포인트 광, 듀오 밤은 블러셔와 함께']],h:'“3천원 하이라이터가 있는데, 듀오 밤도 필요할까요?”'},
 {q:'베이스 위에 얹으면 밀리지 않나요?',t:'밀리지 않게 얹는 순서를 찾아봅니다',c:'문지르기, 두드리기, 손에 덜어 바르기를 같은 베이스 위에서 비교합니다.',k:[['0–3초','밀린 베이스를 근접 촬영'],['3–15초','세 가지 방법을 화면 분할로'],['15–20초','결과를 한 장으로 정리해 저장 유도']],h:'“문지르셨다면, 이 영상부터 보세요”'},
 {q:'출근길 5분 컷으로 쓰기 좋은 조합 추천해 주세요!',t:'타이머를 켜고 시작하는 5분 메이크업',c:'듀오 밤과 러브 포션 두 제품으로 볼과 입술을 끝내는 과정을 타이머와 함께 보여 줍니다.',k:[['0–3초','5분 타이머 시작, 맨얼굴'],['3–15초','볼, 광, 입술 순서로 빠르게'],['15–20초','지하철 창에 비친 완성 모습']],h:'“지각 5분 전, 파우치에서 두 개만 꺼냈습니다”'},
 {q:'지속력이랑 착색 정도가 궁금해요!',t:'아침 9시부터 저녁 6시까지의 기록',c:'좋다는 말 대신 시간대별 모습을 그대로 보여 줍니다. 지워진 모습도 편집하지 않는 것이 핵심입니다.',k:[['0–3초','9시, 바른 직후 클로즈업'],['3–14초','점심 식사 후와 오후 3시 같은 구도'],['14–20초','6시 모습과 닦아 낸 뒤 비교']],h:'“수정 화장 없이 퇴근까지 가 봤습니다”'}];
const bubs=$('#bubs'),mob=()=>innerWidth<861,PO=[[1,8,230],[22,42,215],[41,2,250],[62,40,230],[80,4,210]],PM=[[0,0,168],[50,8,168],[2,32,176],[50,42,172],[12,66,170]],done=new Set;
BU.forEach((b,i)=>{const e=document.createElement('button');e.type='button';e.className='bub';e.textContent=b.q;e.style.cssText=`--d:${4+i*.7}s;--mx:${i%2?-12:14}px`;bubs.append(e);
 e.onclick=()=>{const r=e.getBoundingClientRect(),o=bubs.getBoundingClientRect();if(!RM)for(let k=0;k<26;k++){const s=document.createElement('i'),a=k/26*6.28,d=R(70,170);s.className='spk';s.style.cssText=`left:${r.left-o.left+r.width/2+Math.cos(a)*r.width*.42}px;top:${r.top-o.top+r.height/2+Math.sin(a)*r.height*.42}px;background:${PEARL[k%7]}`;bubs.append(s);s.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+40}px) scale(.2)`,opacity:0}],{duration:R(600,1000),easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}
  e.classList.add('pop');done.add(i);$('#cnt').textContent=`${done.size} / 5`;setTimeout(()=>{e.classList.remove('pop');e.classList.add('done')},1100);
  $('#plan').innerHTML=`<div class="pl"><div><small>댓글 “${b.q}”</small><h4>${b.t}</h4><p>${b.c}</p></div><ol>${b.k.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}<li><b>후킹 멘트</b>${b.h}</li></ol></div>`;
  const y=$('#plan').getBoundingClientRect();if(y.bottom>innerHeight)scrollBy({top:Math.min(y.bottom-innerHeight+24,y.top-90),behavior:RM?'auto':'smooth'})}});
const place=()=>$$('.bub').forEach((e,i)=>{const[x,y,w]=(mob()?PM:PO)[i];e.style.setProperty('--x',x+'%');e.style.setProperty('--y',y+'%');e.style.setProperty('--w',(mob()?Math.min(w,innerWidth*.45):Math.min(w,innerWidth*.19))+'px')});place();addEventListener('resize',place);

/* ---- records ---- */
const IT={dream:{s:'poster-dreamhouse',t:'드림하우스 테마 포스터',d:'2회차 행사. 마스코트 고양이를 주인공으로 제작했습니다.'},xmas:{v:1,s:'poster-christmas',t:'크리스마스 움직이는 포스터',d:'3회차 행사. 150명으로 가장 많은 분이 참석했습니다.'},casino:{s:'poster-casino',t:'카지노 테마 포스터',d:'4회차 행사 홍보물입니다.'},party:{v:1,s:'live-party',t:'네트워킹 행사 현장',d:'처음 만난 참석자들이 함께 어울리는 모습입니다.'},live:{v:1,s:'live-christmas',t:'크리스마스 행사 현장',d:'역할별 교대표로 운영한 3회차 현장입니다.'},bro:{pages:23,t:'영문 안내 브로슈어',d:'Visme로 제작했습니다.'}};
const CE=[['award','글로벌마케팅대회 최우수상','강릉원주대, 2021.12'],['opic','OPIc AL','2026.09'],['sqld','SQLD','2026.06'],['diploma','동국대학교 학위증','경제학과, 2026.08'],['intern','미국 인턴십 수료증','EducanSpire, 2022.01 – 02'],['samsung','삼성금융아카데미 7기','2025.01'],['uvic','캐나다 UVic 수료증','집중 영어 과정, 2023.07 – 08'],['pyeongchang','평창동계올림픽 봉사','영어 통역, 2018.02']];
CE.forEach(c=>IT[c[0]]={s:'cert-'+c[0],t:c[1],d:c[2]});
$('#rail').innerHTML=['xmas','dream','casino','party','live'].map(k=>{const i=IT[k];return`<button type="button" data-open="${k}" aria-label="${i.t} 크게 보기">${i.v?`<video src="img/${i.s}.mp4" poster="img/${i.s}.webp" muted loop playsinline preload="none"></video>`:`<img src="img/${i.s}.webp" alt="" loading="lazy">`}</button>`}).join('');
const vo=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!RM?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.4});$$('#rail video').forEach(v=>vo.observe(v));
$('#certs').innerHTML=CE.map(c=>`<button type="button" data-open="${c[0]}"><img src="img/cert-${c[0]}.webp" alt="" loading="lazy">${c[1]}</button>`).join('');
const SAY=['일을 찾아서 하는 적극적인 사람','경청 및 공감을 잘 해줌! 또, 일 머리가 좋아서 누구보다 빠르게','Always super friendly, kind, welcoming. Someone I knew would be helpful!!','정말 섬세하고 다정하면서 일잘러','항상 밝고, 컬컴의 활기찬 분위기를 유지하는 데 핵심적인 역할을 했습니다','믿을 수 있는 조교님!','부담없이 곁을 내어주는 방법을 아는 사람','언제나 맑은 웃음과! 사람들을 편하게 해주려고 노력하는 모습이 좋았어요','몸을 두, 세 개로 쪼갤 각오로 주어진 일을 다하려는 인상적인 조교'];
const fb=$('#fb');fb.innerHTML=SAY.map(s=>`<blockquote>${s}</blockquote>`).join('');const go=d=>fb.scrollBy({left:d*344,behavior:RM?'auto':'smooth'});$('#fp').onclick=()=>go(-1);$('#fn').onclick=()=>go(1);
const dlg=$('#dlg');let it,pg=1;const show=()=>{$('#dm').innerHTML=it.v?`<video src="img/${it.s}.mp4" poster="img/${it.s}.webp" controls autoplay muted loop playsinline></video>`:`<img src="img/${it.pages?'brochure/p-'+String(pg).padStart(2,'0'):it.s}.webp" alt="${it.t}">`;$('#pn').textContent=`${pg} / ${it.pages||1}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;it=IT[b.dataset.open];pg=1;$('#dt').textContent=it.t;$('#dd').textContent=it.d;$('#dp').hidden=!it.pages;show();dlg.showModal()});
const turn=n=>{if(it?.pages){pg=(pg-1+n+it.pages)%it.pages+1;show()}};$('#pv').onclick=()=>turn(-1);$('#nx').onclick=()=>turn(1);$('#dx').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>$('#dm').innerHTML='';dlg.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)};
})();
