(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
const PEARL=['#FFC6D9','#D9C6FF','#BFE8F7','#FFE2AE','#C9F2DC','#FFD3C2','#FFFFFF'],open=$('#top'),bar=$('#bar');
const TONE=[{k:'봄 웜 라이트',b:'#FFE9CF',skin:'#FBDDC6'},{k:'여름 쿨 라이트',b:'#DFE6FB',skin:'#F8DAD5'},{k:'가을 웜 뮤트',b:'#EBD6BE',skin:'#E6BC98'},{k:'겨울 쿨 브라이트',b:'#E4D3F4',skin:'#F2D0CB'}];
/* image slots: drop a file at the given path and it replaces the fallback */
$$('img[data-fb]').forEach(i=>{const f=()=>{if(i.dataset.fb){i.src=i.dataset.fb;i.dataset.fb=''}};i.onerror=f;if(i.complete&&!i.naturalWidth)f()});
{const i=$('[data-sw-fb]'),f=()=>{const d=$('#dearimg');d.innerHTML=Swatch.tag(660,470,'#F9DAC8',[{x:.47,y:.33,l:.5,w:.125,a:-.13,c:'#F6DDAA',pearl:1.1,cov:.85},{x:.53,y:.69,l:.5,w:.125,a:-.13,c:'#F2AFC4',pearl:1.1,cov:.85}],3);Swatch.hydrate(d)};i.onload=()=>$('.cap0').remove();i.onerror=f;if(i.complete&&!i.naturalWidth)f()}
/* 3D tilt with a moving sheen */
if(!RM&&matchMedia('(hover:hover)').matches)$$('[data-tilt]').forEach(e=>{e.addEventListener('pointermove',v=>{const b=e.getBoundingClientRect(),x=(v.clientX-b.left)/b.width-.5,y=(v.clientY-b.top)/b.height-.5;e.style.setProperty('--rx',-y*12+'deg');e.style.setProperty('--ry',x*16+'deg');e.style.setProperty('--sx',x*100+50+'%')});e.addEventListener('pointerleave',()=>['--rx','--ry','--sx'].forEach(k=>e.style.removeProperty(k)))});
$('#skip').onclick=()=>$('#intro').scrollIntoView();
new IntersectionObserver(([e])=>{bar.classList.toggle('on',!e.isIntersecting)},{rootMargin:'-84px 0px 0px'}).observe(open);

/* original ambient pad + bells, synthesised in the browser */
let ac,mg,bt,nb=0;const CH=[[220,277.18,329.63,415.3],[185,220,277.18,329.63],[146.83,220,277.18,369.99],[164.81,246.94,293.66,415.3]],BE=[554.37,659.25,739.99,830.61,987.77,1108.73];
function tone(f,t,d,g,ty){const o=ac.createOscillator(),v=ac.createGain();o.type=ty;o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+(d>3?1.8:.02));v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(mg);o.start(t);o.stop(t+d+.1)}
function bar4(){const t=ac.currentTime+.05;CH[nb++%4].forEach((f,i)=>{tone(f,t,7.5,.05,'triangle');tone(f*1.003,t,7.5,.03,'sine')});for(let i=0;i<5;i++)tone(BE[Math.random()*6|0],t+i*1.15+R(0,.3),2.6,.035,'sine')}
const bg=$('#bgm'),pl=$('#player');let yt,wd;
const isOn=()=>bg.getAttribute('aria-pressed')==='true';
function ambient(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=0;const lp=ac.createBiquadFilter();lp.frequency.value=2400;mg.connect(lp).connect(ac.destination)}ac.resume();mg.gain.cancelScheduledValues(0);mg.gain.setTargetAtTime(.8,ac.currentTime,.4);clearInterval(bt);bar4();bt=setInterval(bar4,6000)}
function fallback(){clearTimeout(wd);try{yt&&yt.destroy()}catch{}yt=null;pl.hidden=true;pl.innerHTML='';bg.dataset.src='ambient';if(isOn())ambient()}
function tube(){pl.hidden=false;pl.innerHTML='<div id="ytp"></div>';wd=setTimeout(()=>{if(isOn()&&bg.dataset.src!=='yt')fallback()},7000);
 const go=()=>{if(!isOn())return;yt=new YT.Player('ytp',{width:240,height:200,videoId:'XYQbsvf9UiI',host:'https://www.youtube-nocookie.com',playerVars:{autoplay:1,loop:1,playlist:'XYQbsvf9UiI',playsinline:1},events:{onReady:e=>e.target.playVideo(),onError:fallback,onStateChange:e=>{if(e.data===1){bg.dataset.src='yt';clearTimeout(wd)}}}})};
 if(window.YT&&YT.Player)go();else{window.onYouTubeIframeAPIReady=go;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=fallback;document.head.append(s)}}
bg.onclick=()=>{const on=!isOn();bg.setAttribute('aria-pressed',on);bg.querySelector('b').textContent=on?'ON':'OFF';
 if(on){if(bg.dataset.src==='ambient')ambient();else{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=0;const lp=ac.createBiquadFilter();lp.frequency.value=2400;mg.connect(lp).connect(ac.destination)}ac.resume();tube()}}
 else{clearTimeout(wd);clearInterval(bt);if(yt){try{yt.destroy()}catch{}yt=null;bg.dataset.src=''}pl.hidden=true;pl.innerHTML='';if(ac){mg.gain.cancelScheduledValues(0);mg.gain.setTargetAtTime(0,ac.currentTime,.15);setTimeout(()=>!isOn()&&ac.suspend(),900)}}};

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rv').forEach(e=>io.observe(e));

/* ---- shelf: rank <-> tone ---- */
const SH=[['쉬폰 핑크','#F5A3B8'],['허니 데이지','#F4B08A'],['샌디 애프리콧','#EE9173'],['더스티 모브','#C88499'],['베리 플래시','#D8476F']];
const one=(s,p,x=.5,l=.48,w=.19)=>[{x,y:.5,l,w,a:-.2,c:SH[s][1],pearl:p}];
const shelf=$('#shelf'),ORD=[2,0,3,1,1,3,0,2,3,2,1,0],cnt=[0,0,0,0];
const cards=ORD.map((t,i)=>{const n=cnt[t]++,e=document.createElement('div');e.className='pol';e.style.setProperty('--t',[-2.5,1.8,-1.2,2.6,1.4,-2][i%6]+'deg');const s=(t+n*2)%5;e.innerHTML=`<em>${i+1}</em><div class="im" style="background:${TONE[t].b}">${Swatch.tag(300,225,TONE[t].skin,one(s,1),n*4+t+1)}</div><p>${SH[s][0]}<span>듀오 밤</span></p>`;e._k=[i,t+n*4];return e});
const heads=TONE.map(t=>{const e=document.createElement('div');e.className='colhd';e.style.background=t.b;e.textContent=t.k;return e});
const NOTE={rank:'순위대로 놓으면 무엇이 인기 있는지는 보이지만, 나에게 어울리는 컬러는 하나씩 눌러 봐야 압니다.',tone:'톤별로 모으면 고객이 자신과 닮은 얼굴을 따라 내려가며 컬러를 고를 수 있습니다.'};
function arrange(m){const a=cards.map(c=>c.getBoundingClientRect());shelf.dataset.m=m;const i=+(m==='tone');shelf.append(...heads,...[...cards].sort((x,y)=>x._k[i]-y._k[i]));$('#shelfnote').textContent=NOTE[m];Swatch.hydrate(shelf);
 if(!RM)cards.forEach((c,j)=>{const b=c.getBoundingClientRect();if(a[j].width)c.animate([{transform:`translate(${a[j].left-b.left}px,${a[j].top-b.top}px)`},{transform:'none'}],{duration:850,delay:j*28,easing:'cubic-bezier(.22,.9,.3,1)',fill:'backwards'})})}
arrange('rank');$$('.seg button').forEach(b=>b.onclick=()=>{$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));arrange(b.dataset.m)});

/* ---- lab A ---- */
const CR=[
 {n:'봄이의 데일리',d:'과즙 메이크업 · 출근 룩',s:2,who:'맑은 피부 표현과 생기 있는 컬러를 자주 올리는 크리에이터',sc:'창가 자연광, 오전 시간대. 볼을 화면의 절반 이상 채워 촬영',pt:'노란 기가 도는 피부에 애프리콧이 어떻게 스며드는지 보여 주기'},
 {n:'하늘의 쿨톤 노트',d:'여쿨 비교 발색 · 데일리',s:0,who:'바르기 전과 후를 한 화면에 비교해 온 크리에이터',sc:'흐린 날 창가나 그늘의 부드러운 자연광. 보정 필터는 끄고 촬영',pt:'바른 직후와 시간이 지난 뒤의 붉은 기를 같은 자리에서 비교하기'},
 {n:'가을 서랍',d:'뮤트 음영 · 필름 무드',s:3,who:'차분한 음영 메이크업을 꾸준히 기록하는 크리에이터',sc:'늦은 오후의 낮은 햇빛. 얼굴을 천천히 돌리며 촬영',pt:'뮤트한 컬러 위에 광을 더해도 들떠 보이지 않는지 확인하기'},
 {n:'선명한 겨울',d:'또렷한 포인트 · 파티 룩',s:4,who:'또렷한 포인트 메이크업과 질감 클로즈업이 강한 크리에이터',sc:'밝은 창가에서 정면과 45도 각도를 이어서 촬영',pt:'선명한 베리 컬러의 양 조절과 광의 대비를 함께 보여 주기'}];
let T=0,S=CR[0].s;const glow=()=>{const e=$('#ph-main .hi');if(e)e.style.opacity=$('#glow').value/100};
$('#tabs').innerHTML=TONE.map((t,i)=>`<button type="button" role="tab" id="tb${i}" style="--b:${t.b}">${t.k}</button>`).join('');
$('#shades').innerHTML=SH.map((s,i)=>`<button type="button" style="--c:${s[1]}"><i></i>${s[0]}</button>`).join('');
const guide=()=>{const c=CR[T];return[['추천 대상',c.who],['촬영 환경','자연광 근접 촬영 필수. '+c.sc],['핵심 컷','왼쪽 볼은 블러셔 단독 발색, 오른쪽 볼은 하이라이터 레이어링. 각도에 따른 광채 차이를 강조'],['톤 포인트',c.pt],['기록 항목','발송일, 업로드일, 저장 수, 컬러 관련 댓글 질문']]};
const flip=$('#flip'),turnCard=v=>{flip.classList.toggle('on',v);$('#ff').inert=v;$('#gcard').inert=!v};$('#ff').onclick=()=>{turnCard(true);$('#bk').focus({preventScroll:true})};
function draw(){const c=CR[T],t=TONE[T],C=SH[S][1];$$('#tabs button').forEach((b,i)=>{b.setAttribute('aria-selected',i===T);b.tabIndex=i===T?0:-1});$$('#shades button').forEach((b,i)=>b.setAttribute('aria-pressed',i===S));
 $('#ph-ic').innerHTML=Swatch.tag(80,80,t.skin,one(S,1),2);$('#ph-nm').textContent=c.n;$('#ph-ds').textContent=c.d;
 const two=p=>[{x:.27,y:.5,l:.27,w:.2,a:-.5,c:C},{x:.74,y:.5,l:.27,w:.2,a:-.5,c:C,pearl:p}];
 $('#ph-main').innerHTML=Swatch.tag(480,408,t.skin,two(0),5)+Swatch.tag(480,408,t.skin,two(1.25),5,'hi')+'<span class="l">블러셔만</span><span class="r">하이라이터까지</span>';glow();
 $('#ph-grid').innerHTML=[[one(S,1,.5,.5,.3),8],[[{x:.5,y:.3,l:.4,w:.13,c:C},{x:.5,y:.7,l:.4,w:.13,c:'#FFF0E2',pearl:1.3,cov:.6}],9],[one(S,.5,.5,.3,.34),12]].map(x=>Swatch.tag(200,200,t.skin,x[0],x[1])).join('');
 $('#ff').innerHTML=Swatch.tag(600,440,t.skin,[{x:.5,y:.46,l:.62,w:.25,a:-.24,c:C,pearl:1.15}],6)+`<span><small>${t.k}</small><b>글로우 레이어 듀오 밤<br>${SH[S][0]}</b><em>카드를 뒤집어 촬영 가이드 보기</em></span>`;
 $('#gcard').innerHTML=`<h4>글로우 레이어 듀오 밤 · ${SH[S][0]}<br>촬영 가이드</h4><dl>${guide().map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><p class="acts"><button class="btn" type="button" id="cp">가이드 복사하기</button><button class="ghost" type="button" id="bk">앞면 보기</button></p>`;
 $('#bk').onclick=()=>{turnCard(false);$('#ff').focus({preventScroll:true})};
 $('#cp').onclick=async e=>{const tx=`[글로우 레이어 듀오 밤 · ${SH[S][0]}] ${t.k} 크리에이터 촬영 가이드\n`+guide().map(x=>`- ${x[0]}: ${x[1]}`).join('\n');try{await navigator.clipboard.writeText(tx);e.target.textContent='복사했습니다'}catch{e.target.textContent='복사하지 못했습니다'}setTimeout(()=>e.target.textContent='가이드 복사하기',1800)};
 $('#four').innerHTML=TONE.map((x,i)=>`<figure style="background:${x.b}">${Swatch.tag(300,230,x.skin,one(S,1),20+i)}<figcaption>${x.k}</figcaption></figure>`).join('');Swatch.hydrate($('#lab'))}
turnCard(false);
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
BU.forEach((b,i)=>{const e=document.createElement('button');e.type='button';e.className='bub';e.textContent=b.q;bubs.append(e);
 e.onclick=()=>{bubs.dispatchEvent(new CustomEvent('pop',{detail:i}));const r=e.getBoundingClientRect(),o=bubs.getBoundingClientRect();if(!RM)for(let k=0;k<44;k++){const s=document.createElement('i'),a=k/44*6.28,d=R(50,210);s.className='spk'+(k%3?'':' gl');s.style.cssText=`left:${r.left-o.left+r.width/2+Math.cos(a)*r.width*.42}px;top:${r.top-o.top+r.height/2+Math.sin(a)*r.height*.42}px;background:${PEARL[k%7]}`;bubs.append(s);s.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+40}px) scale(.2)`,opacity:0}],{duration:R(600,1000),easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}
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
