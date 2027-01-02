(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
const PEARL=['#FFC6D9','#D9C6FF','#BFE8F7','#FFE2AE','#C9F2DC','#FFD3C2','#FFFFFF'],open=$('#top'),bar=$('#bar');
/* 3D tilt with a moving sheen */
if(!RM&&matchMedia('(hover:hover)').matches)$$('[data-tilt]').forEach(e=>{e.addEventListener('pointermove',v=>{const b=e.getBoundingClientRect(),x=(v.clientX-b.left)/b.width-.5,y=(v.clientY-b.top)/b.height-.5;e.style.setProperty('--rx',-y*12+'deg');e.style.setProperty('--ry',x*16+'deg');e.style.setProperty('--sx',x*100+50+'%')});e.addEventListener('pointerleave',()=>['--rx','--ry','--sx'].forEach(k=>e.style.removeProperty(k)))});
$('#skip').onclick=()=>setTimeout(()=>$('#intro').scrollIntoView({behavior:'instant'}),350);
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

/* depth: glass sheets lean with scroll and pointer */
if(!RM&&matchMedia('(hover:hover) and (min-width:861px)').matches){const S=$$('.sheet');let px=0,cx=0,tk=0;const q=()=>{tk||(tk=requestAnimationFrame(lean))},lean=()=>{tk=0;cx+=(px-cx)*.12;const h=innerHeight;S.forEach(e=>{const b=e.getBoundingClientRect();if(b.bottom<-80||b.top>h+80)return;const k=Math.max(0,Math.min(1,(b.top-h*.35)/(h*.65)));e.style.transform=`perspective(1700px) translate3d(0,${k*40}px,${-k*80}px) rotateX(${k*6}deg) rotateY(${cx*Math.min(1.5,900/b.height)}deg)`});if(Math.abs(px-cx)>.01)q()};addEventListener('scroll',q,{passive:true});addEventListener('resize',q);addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;q()},{passive:true});q()}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rv').forEach(e=>io.observe(e));

/* ---- shelf: rank <-> mood ---- */
const MOOD=[
 {k:'Casual Daily',s:'꾸안꾸 · 출근길 5분 컷',b:'linear-gradient(120deg,#FFE4EC,#FFF3E6)',t:'맑고 투명한 데일리 광채',
  show:['듀오 밤 01 쉬폰 핑크','디어씽 3D 하이라이터'],
  lay:[['글로우 레이어 듀오 밤','01 쉬폰 핑크를 볼 가운데에 가볍게'],['디어씽 3D 하이라이터','광대 위와 콧대에 얇게 한 번 더']],
  g:[['콘텐츠','겟레디윗미(GRWM) 숏폼, 20초 안팎'],['추천 대상','출근이나 등교 준비를 일상처럼 보여 주는 크리에이터'],['촬영 환경','아침 창가의 자연광, 손거울 높이의 구도'],['핵심 컷','볼에 두드리는 손끝, 이어서 하이라이터가 닿는 순간의 광을 근접 촬영'],['후킹 멘트','“알람 다섯 번 끈 날, 볼이랑 광만 챙겼어요”'],['기록 항목','저장 수, 완주율, 제품 조합을 묻는 댓글']],
  ch:'볼은 생기, 그 위는 광',cp:'왼쪽은 쉬폰 핑크만, 오른쪽은 하이라이터를 한 겹 더한 모습입니다.',sk:'#FBDDC9',c:'#EE9EA0',hc:'#FBE3D8',lb:['블러셔만','하이라이터까지']},
 {k:'Night Out',s:'파티 · 조명 아래 글램 룩',b:'linear-gradient(120deg,#F3D0E6,#D9C6F8)',t:'조명 아래 반짝이는 오팔 펄',
  show:['러브 포션 06 모블리','러브 포션 07 플럼 포션'],
  lay:[['러브 포션 샤인 글로스','06 모블리 또는 07 플럼 포션을 입술 전체에'],['디어씽 3D 하이라이터','입술산과 광대에 포인트로']],
  g:[['콘텐츠','입술 클로즈업 릴스, 15초 안팎'],['추천 대상','질감 근접 촬영과 파티 메이크업을 자주 올리는 크리에이터'],['촬영 환경','어두운 공간에서 작은 조명을 좌우로 움직이며 촬영'],['핵심 컷','조명 각도에 따라 바뀌는 일곱 가지 펄의 반사광과 유리알 같은 볼륨'],['후킹 멘트','“조명 켜지는 순간을 위해 바르는 글로스”'],['기록 항목','반복 재생 수, 06과 07 중 선호 컬러 댓글']],
  ch:'글로스 위에 겹치는 빛',cp:'왼쪽은 플럼 계열 글로스만, 오른쪽은 펄과 하이라이터까지 더한 모습입니다.',sk:'#F4CFC6',c:'#A84A68',hc:'#F6C9DE',lb:['글로스만','하이라이터까지']},
 {k:'Professional Chic',s:'세련된 오피스 · 미팅 룩',b:'linear-gradient(120deg,#F6DDCF,#E9DDF3)',t:'차분한 컬러에 은은한 윤기',
  show:['블러셔 03 샌디 애프리콧','반대쪽 하이라이터'],
  lay:[['왼쪽 볼','03 샌디 애프리콧 블러셔 단독'],['오른쪽 볼','블러셔 위에 반대쪽 하이라이터를 레이어링']],
  g:[['콘텐츠','양볼 비교 릴스, 20초 안팎'],['추천 대상','오피스 룩과 단정한 메이크업을 꾸준히 소개하는 크리에이터'],['촬영 환경','자연광 근접 촬영 필수. 얼굴을 천천히 좌우로 돌리며 촬영'],['핵심 컷','왼쪽 볼은 블러셔 단독, 오른쪽 볼은 하이라이터 레이어링. 각도에 따른 광채 차이를 비교'],['후킹 멘트','“미팅 전 3분, 스틱 하나로 끝냈습니다”'],['기록 항목','저장 수, 지속력과 컬러를 묻는 댓글']],
  ch:'왼쪽 볼과 오른쪽 볼의 차이',cp:'스틱 하나로 블러셔 단독과 하이라이터 레이어링을 나란히 비교합니다.',sk:'#F6D6C3',c:'#B98880',hc:'#F7CFB2',lb:['왼쪽 볼 · 블러셔 단독','오른쪽 볼 · 레이어링']}];
/* [mood, image, caption, object-position, zoom] */
const shelf=$('#shelf'),CD=[[1,'love06','러브 포션 06 모블리'],[0,'dear','디어씽 하이라이터'],[2,'duo03','듀오 밤 03 샌디 애프리콧'],[1,'love07','러브 포션 07 플럼 포션'],[0,'duo01','듀오 밤 01 쉬폰 핑크'],[2,'blush03','03 블러셔 질감'],[1,'pearl','일곱 가지 펄 질감'],[2,'high03','03 하이라이터 질감'],[0,'high01','01 하이라이터 질감']];
const cards=CD.map((c,i)=>{const e=document.createElement('div');e.className='pol';e.style.setProperty('--t',[-1.8,1.4,-1,1.8,1.1,-1.5][i%6]+'deg');e.innerHTML=`<em>${i+1}</em><div class="im b${c[0]}"><img src="img/g-${c[1]}.webp" alt="" loading="lazy"></div><p>${c[2]}</p>`;e._k=[i,c[0]*10+i/10];return e});
const heads=MOOD.map(t=>{const e=document.createElement('div');e.className='colhd';e.style.background=t.b;e.innerHTML=`<b>${t.k}</b><span>${t.s}</span>`;return e});
const NOTE={rank:'순위대로 놓으면 무엇이 인기 있는지는 보이지만, 오늘의 나에게 어떤 조합이 맞는지는 알기 어렵습니다. (순위는 임의로 정한 예시입니다)',mood:'무드로 모으면 고객이 상황을 먼저 고르고, 어울리는 제품 조합을 한 번에 만날 수 있습니다.'};
function arrange(m){const a=cards.map(c=>c.getBoundingClientRect());shelf.dataset.m=m;const i=+(m==='mood'),o=[...cards].sort((x,y)=>x._k[i]-y._k[i]);
 if(i){const col=[0,1,2].map(k=>o.filter((_,j)=>j/3>=k&&j/3<k+1));shelf.append(...heads,...[0,1,2].flatMap(r=>col.map(c=>c[r])))}else shelf.append(...heads,...o);$('#shelfnote').textContent=NOTE[m];
 if(!RM)cards.forEach((c,j)=>{const b=c.getBoundingClientRect();if(a[j].width)c.animate([{transform:`translate(${a[j].left-b.left}px,${a[j].top-b.top}px)`},{transform:'none'}],{duration:850,delay:j*28,easing:'cubic-bezier(.22,.9,.3,1)',fill:'backwards'})})}
arrange('rank');$$('.seg button').forEach(b=>b.onclick=()=>{$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));arrange(b.dataset.m)});

/* ---- lab A: moods ---- */
let T=0;const glow=()=>{const e=$('#ph-main .hi');if(e)e.style.opacity=$('#glow').value/100},flip=$('#flip'),turnCard=v=>{flip.classList.toggle('on',v);$('#ff').inert=v;$('#gcard').inert=!v};
$('#tabs').innerHTML=MOOD.map((t,i)=>`<button type="button" role="tab" id="tb${i}" style="--b:${t.b}"><b>${t.k}</b><span>${t.s}</span></button>`).join('');
$('#ff').onclick=()=>{turnCard(true);$('#bk').focus({preventScroll:true})};
function draw(){const t=MOOD[T];$$('#tabs button').forEach((b,i)=>{b.setAttribute('aria-selected',i===T);b.tabIndex=i===T?0:-1});turnCard(false);
 const s=$('#show');s.dataset.g='m'+T;s.setAttribute('aria-label',t.show.join(', ')+'를 표현한 3D 그래픽');const im=s.querySelector('img')||s.appendChild(new Image);im.alt='';im.src=`img/g-m${T}.webp`;dispatchEvent(new Event('goods'));$('#caps').innerHTML=t.show.map(x=>`<span>${x}</span>`).join('');
 $('#layer').innerHTML=t.lay.map((x,i)=>`<li><i>${i+1}</i><div><b>${x[0]}</b><span>${x[1]}</span></div></li>`).join('');
 const hero=['duo01','love06','duo03'][T];
 $('#ff').innerHTML=`<img class="bgim m${T}" src="img/g-${hero}.webp" alt=""><span><small>${t.s}</small><b class="enb">${t.k}</b><strong>${t.t}</strong><em>카드를 뒤집어 촬영 가이드 보기</em></span>`;
 $('#gcard').innerHTML=`<h4><span class="enb">${t.k}</span> 촬영 가이드</h4><dl>${t.g.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><p class="acts"><button class="btn" type="button" id="cp">가이드 복사하기</button><button class="ghost" type="button" id="bk">앞면 보기</button></p>`;
 $('#bk').onclick=()=>{turnCard(false);$('#ff').focus({preventScroll:true})};
 $('#cp').onclick=async e=>{const tx=`[${t.k} · ${t.s}] 크리에이터 촬영 가이드\n`+t.lay.map((x,i)=>`${i+1}. ${x[0]}: ${x[1]}`).join('\n')+'\n'+t.g.map(x=>`- ${x[0]}: ${x[1]}`).join('\n');try{await navigator.clipboard.writeText(tx);e.target.textContent='복사했습니다'}catch{e.target.textContent='복사하지 못했습니다'}setTimeout(()=>e.target.textContent='가이드 복사하기',1800)};
 $('#cmph').textContent=t.ch;$('#cmpp').textContent=t.cp;
 const two=(hi)=>[{x:.26,y:.5,l:.42,w:.23,a:-.3,c:t.c,cov:.9},{x:.75,y:.5,l:.42,w:.23,a:-.3,c:t.c,cov:.9},...(hi?[{x:.76,y:.45,l:.34,w:.135,a:-.3,c:t.hc,pearl:T===1?1.7:1.2,cov:.72}]:[])];
 $('#ph-main').innerHTML=Swatch.tag(720,330,t.sk,two(0),5)+Swatch.tag(720,330,t.sk,two(1),5,'hi')+`<span class="l">${t.lb[0]}</span><span class="r">${t.lb[1]}</span>`;glow();Swatch.hydrate($('#ph-main'))}
$$('#tabs button').forEach((b,i)=>{b.onclick=()=>{T=i;draw()};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){T=(T+d+3)%3;draw();$('#tb'+T).focus()}}});$('#glow').oninput=glow;draw();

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
const SAY=['햇살같이 환한 미소로 반겨주는, 늘 빛나는 사람','일을 찾아서 하는 적극적인 사람','경청 및 공감을 잘 해줌! 또, 일 머리가 좋아서 누구보다 빠르게','Always super friendly, kind, welcoming. Someone I knew would be helpful!!','정말 섬세하고 다정하면서 일잘러','모르는 걸 물어봐도 친절하게 대답해주시는 좋은 분','항상 밝고, 컬컴의 활기찬 분위기를 유지하는 데 핵심적인 역할을 했습니다','믿을 수 있는 조교님!','부담없이 곁을 내어주는 방법을 아는 사람','언제나 맑은 웃음과! 사람들을 편하게 해주려고 노력하는 모습이 좋았어요','You were always brightening the mood and fun to chat with','몸을 두, 세 개로 쪼갤 각오로 주어진 일을 다하려는 인상적인 조교','주말 아침마다 기분좋게 인사해주는, 괜히 말 한 번이라도 더 걸고 싶었던 조교','늘 밝은 웃음으로 컬컴을 환하게 밝혀주는 햇살 같은 사람'];
const fb=$('#fb');fb.innerHTML=[SAY.slice(0,7),SAY.slice(7)].map((r,i)=>`<div class="lane${i?' rev':''}">${[0,1].map(k=>`<ul${k?' aria-hidden="true"':''}>${r.map(s=>`<li>${s}</li>`).join('')}</ul>`).join('')}</div>`).join('');
/* touch: tap pauses, tap again resumes */
fb.addEventListener('click',()=>{if(!matchMedia('(hover:hover)').matches)fb.classList.toggle('stop')});
new IntersectionObserver(([e])=>fb.classList.toggle('off',!e.isIntersecting)).observe(fb);
const dlg=$('#dlg');let it,pg=1;const show=()=>{$('#dm').innerHTML=it.v?`<video src="img/${it.s}.mp4" poster="img/${it.s}.webp" controls autoplay muted loop playsinline></video>`:`<img src="img/${it.pages?'brochure/p-'+String(pg).padStart(2,'0'):it.s}.webp" alt="${it.t}">`;$('#pn').textContent=`${pg} / ${it.pages||1}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;it=IT[b.dataset.open];pg=1;$('#dt').textContent=it.t;$('#dd').textContent=it.d;$('#dp').hidden=!it.pages;show();dlg.showModal()});
const turn=n=>{if(it?.pages){pg=(pg-1+n+it.pages)%it.pages+1;show()}};$('#pv').onclick=()=>turn(-1);$('#nx').onclick=()=>turn(1);$('#dx').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>$('#dm').innerHTML='';dlg.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)};
})();
