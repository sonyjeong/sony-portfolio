(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
const PEARL=['#FFC6D9','#D9C6FF','#BFE8F7','#FFE2AE','#C9F2DC','#FFD3C2','#FFFFFF'],open=$('#top'),bar=$('#bar');
/* 3D tilt with a moving sheen */
if(!RM&&matchMedia('(hover:hover)').matches)$$('[data-tilt]').forEach(e=>{e.addEventListener('pointermove',v=>{const b=e.getBoundingClientRect(),x=(v.clientX-b.left)/b.width-.5,y=(v.clientY-b.top)/b.height-.5;e.style.setProperty('--rx',-y*12+'deg');e.style.setProperty('--ry',x*16+'deg');e.style.setProperty('--sx',x*100+50+'%')});e.addEventListener('pointerleave',()=>['--rx','--ry','--sx'].forEach(k=>e.style.removeProperty(k)))});
$('#skip').onclick=()=>setTimeout(()=>$('#intro').scrollIntoView({behavior:'instant'}),350);
new IntersectionObserver(([e])=>{bar.classList.toggle('on',!e.isIntersecting)},{rootMargin:'-84px 0px 0px'}).observe(open);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rv').forEach(e=>io.observe(e));

/* ---- shelf: rank <-> mood ---- */
const MOOD=[{k:'데일리',s:'청순 꾸안꾸',b:'linear-gradient(120deg,#FFE4EC,#FFF3E6)'},{k:'이브닝',s:'글램 파티 룩',b:'linear-gradient(120deg,#F3D0E6,#D9C6F8)'},{k:'비즈니스',s:'세련된 오피스 시크',b:'linear-gradient(120deg,#F6DDCF,#E9DDF3)'}];
/* [mood, image, caption, object-position, zoom] */
const shelf=$('#shelf'),CD=[[1,'love06','러브 포션 06 모블리'],[0,'blush01','01 블러셔 질감'],[2,'duo03','듀오 밤 03 샌디 애프리콧'],[1,'love07','러브 포션 07 플럼 포션'],[0,'duo01','듀오 밤 01 쉬폰 핑크'],[2,'blush03','03 블러셔 질감'],[1,'pearl','일곱 가지 펄 질감'],[2,'high03','03 하이라이터 질감'],[0,'high01','01 하이라이터 질감']];
const cards=CD.map((c,i)=>{const e=document.createElement('div');e.className='pol';e.style.setProperty('--t',[-1.8,1.4,-1,1.8,1.1,-1.5][i%6]+'deg');e.innerHTML=`<em>${i+1}</em><div class="im b${c[0]}"><img src="img/g-${c[1]}.webp" alt="" loading="lazy"></div><p>${c[2]}</p>`;e._k=[i,c[0]*10+i/10];return e});
const heads=MOOD.map(t=>{const e=document.createElement('div');e.className='colhd';e.style.background=t.b;e.innerHTML=`<b>${t.k}</b><span>${t.s}</span>`;return e});
const NOTE={rank:'순위대로 놓으면 무엇이 인기 있는지는 보이지만, 오늘의 나에게 어떤 조합이 맞는지는 알기 어렵습니다. (순위는 임의로 정한 예시입니다)',mood:'무드로 모으면 고객이 상황을 먼저 고르고, 어울리는 제품 조합을 한 번에 만날 수 있습니다.'};
function arrange(m){const a=cards.map(c=>c.getBoundingClientRect());shelf.dataset.m=m;const i=+(m==='mood'),o=[...cards].sort((x,y)=>x._k[i]-y._k[i]);
 if(i){const col=[0,1,2].map(k=>o.filter((_,j)=>j/3>=k&&j/3<k+1));shelf.append(...heads,...[0,1,2].flatMap(r=>col.map(c=>c[r])))}else shelf.append(...heads,...o);$('#shelfnote').textContent=NOTE[m];
 if(!RM)cards.forEach((c,j)=>{const b=c.getBoundingClientRect();if(a[j].width)c.animate([{transform:`translate(${a[j].left-b.left}px,${a[j].top-b.top}px)`},{transform:'none'}],{duration:850,delay:j*28,easing:'cubic-bezier(.22,.9,.3,1)',fill:'backwards'})})}
arrange('rank');$$('.seg button').forEach(b=>b.onclick=()=>{$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));arrange(b.dataset.m)});

/* ---- lab B ---- */
const BU=[
 {q:'여쿨라인데 붉게 올라오지 않나요?',t:'여름 쿨톤 세 사람, 같은 컬러를 발랐습니다',c:'같은 쿨톤이라도 피부에 따라 어떻게 달라 보이는지 기록하는 비교 릴스입니다.',k:[['0–3초','세 사람의 맨 볼을 한 화면에'],['3–10초','쉬폰 핑크를 동시에 발색'],['10–20초','30분 뒤 같은 조명에서 다시 비교']],h:'“여쿨 볼 세 개, 30분 뒤에도 그대로일까요?”'},
 {q:'06 모블리랑 07 플럼 포션, 데일리로는 뭐가 나을까요?',t:'같은 입술에 두 가지 컬러로 하루씩',c:'어느 쪽이 낫다고 정하기보다 옷차림과 조명에 따라 달라지는 인상을 보여 주어, 두 컬러 모두 고를 이유를 만듭니다.',k:[['0–3초','입술을 반으로 나눠 두 컬러 발색'],['3–12초','출근길 자연광과 저녁 조명에서 번갈아 촬영'],['12–20초','어울리는 옷차림 두 가지로 마무리']],h:'“오늘 약속, 06일까요 07일까요?”'},
 {q:'베이스 위에 얹으면 밀리지 않나요?',t:'밀리지 않게 얹는 순서를 찾아봅니다',c:'문지르기, 두드리기, 손에 덜어 바르기를 같은 베이스 위에서 비교합니다.',k:[['0–3초','밀린 베이스를 근접 촬영'],['3–15초','세 가지 방법을 화면 분할로'],['15–20초','결과를 한 장으로 정리해 저장 유도']],h:'“문지르셨다면, 이 영상부터 보세요”'},
 {q:'출근길 5분 컷으로 쓰기 좋은 조합 추천해 주세요!',t:'타이머를 켜고 시작하는 5분 메이크업',c:'듀오 밤과 러브 포션 두 제품으로 볼과 입술을 끝내는 과정을 타이머와 함께 보여 줍니다.',k:[['0–3초','5분 타이머 시작, 맨얼굴'],['3–15초','볼, 광, 입술 순서로 빠르게'],['15–20초','지하철 창에 비친 완성 모습']],h:'“지각 5분 전, 파우치에서 두 개만 꺼냈습니다”'},
 {q:'지속력이랑 착색 정도가 궁금해요!',t:'아침 9시부터 저녁 6시까지의 기록',c:'좋다는 말 대신 시간대별 모습을 그대로 보여 줍니다. 지워진 모습도 편집하지 않는 것이 핵심입니다.',k:[['0–3초','9시, 바른 직후 클로즈업'],['3–14초','점심 식사 후와 오후 3시 같은 구도'],['14–20초','6시 모습과 닦아 낸 뒤 비교']],h:'“수정 화장 없이 퇴근까지 가 봤습니다”'}];
const bubs=$('#bubs'),mob=()=>innerWidth<861,PO=[[1,8,230],[22,42,215],[41,2,250],[62,40,230],[80,4,210]],PM=[[0,0,168],[50,8,168],[2,32,176],[50,42,172],[12,66,170]],done=new Set;
BU.forEach((b,i)=>{const e=document.createElement('button');e.type='button';e.className='bub';e.style.setProperty('--im',`url(img/bub${i}.webp)`);e.style.setProperty('--d',6+i*.9+'s');e.style.setProperty('--dl',-i*1.3+'s');e.textContent=b.q;bubs.append(e);
 e.onclick=()=>{bubs.dispatchEvent(new CustomEvent('pop',{detail:i}));const r=e.getBoundingClientRect(),o=bubs.getBoundingClientRect();if(!RM)for(let k=0;k<26;k++){const s=document.createElement('i'),a=k/26*6.28,d=R(50,190);s.className='spk'+(k%3?'':' gl');s.style.cssText=`left:${r.left-o.left+r.width/2+Math.cos(a)*r.width*.42}px;top:${r.top-o.top+r.height/2+Math.sin(a)*r.height*.42}px;background:${PEARL[k%7]}`;bubs.append(s);s.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+40}px) scale(.2)`,opacity:0}],{duration:R(600,1000),easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}
  e.classList.add('pop');done.add(i);$('#cnt').textContent=`${done.size} / 5`;setTimeout(()=>{e.classList.remove('pop');e.classList.add('done')},1100);
  $('#plan').innerHTML=`<div class="pl"><div><small>댓글 “${b.q}”</small><h4>${b.t}</h4><p>${b.c}</p></div><ol>${b.k.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}<li><b>후킹 멘트</b>${b.h}</li></ol></div>`;
  const y=$('#plan').getBoundingClientRect();if(y.bottom>innerHeight)scrollBy({top:Math.min(y.bottom-innerHeight+24,y.top-90),behavior:RM?'auto':'smooth'})}});
const place=()=>$$('.bub').forEach((e,i)=>{const[x,y,w]=(mob()?PM:PO)[i];e.style.setProperty('--x',x+'%');e.style.setProperty('--y',y+'%');e.style.setProperty('--w',(mob()?Math.min(w,innerWidth*.45):Math.min(w,innerWidth*.19))+'px')});place();addEventListener('resize',place);

/* ---- records ---- */
const IT={dream:{s:'poster-dreamhouse',t:'드림하우스 테마 포스터',d:'2회차 행사. 마스코트 고양이를 주인공으로 제작했습니다.'},xmas:{v:1,s:'poster-christmas',t:'크리스마스 움직이는 포스터',d:'3회차 행사. 150명으로 가장 많은 분이 참석했습니다.'},casino:{s:'poster-casino',t:'카지노 테마 포스터',d:'4회차 행사 홍보물입니다.'},party:{v:1,s:'live-party',t:'네트워킹 행사 현장',d:'처음 만난 참석자들이 함께 어울리는 모습입니다.'},live:{v:1,s:'live-christmas',t:'크리스마스 행사 현장',d:'역할별 교대표로 운영한 3회차 현장입니다.'},bro:{pages:23,t:'영문 안내 브로슈어',d:'Visme로 제작했습니다.'}};
const CE=[['award','글로벌마케팅대회 최우수상','강릉원주대, 2021.12'],['opic','OPIc AL','2026.09'],['sqld','SQLD','2026.06'],['diploma','동국대학교 학위증','경제학과, 2026.08'],['intern','미국 인턴십 수료증','EducanSpire, 2022.01 – 02'],['samsung','삼성금융아카데미 7기','2025.01'],['uvic','캐나다 UVic 수료증','집중 영어 과정, 2023.07 – 08'],['pyeongchang','평창동계올림픽 봉사','영어 통역, 2018.02']];
CE.forEach(c=>IT[c[0]]={s:'cert-'+c[0],t:c[1],d:c[2]});
/* party gallery: a pinned neon stage, scroll or drag moves the cards through depth */
(()=>{const K=['xmas','live','dream','party','casino'],ring=$('#rail'),sec=$('#party'),N=K.length;ring.innerHTML=K.map(k=>{const i=IT[k];return`<button type="button" data-open="${k}" aria-label="${i.t} 크게 보기">${i.v?`<video src="img/${i.s}.mp4" poster="img/${i.s}.webp" muted loop playsinline preload="none"></video>`:`<img src="img/${i.s}.webp" alt="" loading="lazy">`}</button>`}).join('');
const cs=[...ring.children],bar=$('#pbar');let cur=0,tg=0,act=-1,on=false,raf=0,vid=false;const span=()=>sec.offsetHeight-innerHeight,top=()=>sec.getBoundingClientRect().top+scrollY;
const lay=()=>{const w=ring.clientWidth,g=Math.min(w*.46,innerWidth<800?w*.66:520);cs.forEach((c,i)=>{const d=i-cur,a=Math.abs(d),s=Math.sign(d);c.style.transform=`translate3d(calc(-50% + ${s*Math.min(a,1)*g+s*Math.max(0,a-1)*g*.62}px),-50%,${-a*330+70}px) rotateY(${-s*Math.min(a,1)*36}deg)`;c.style.opacity=a>2.6?0:1-Math.max(0,a-1)*.35;c.style.zIndex=10-Math.round(a);c.style.filter=''});bar.style.transform=`scaleX(${(cur/(N-1)*.8+.2).toFixed(3)})`;const n=Math.round(cur);if(n!==act){act=n;const it=IT[K[n]];$('#pct').textContent=it.t;$('#pcd').textContent=it.d;cs.forEach((c,i)=>{c.classList.toggle('on',i===n);const v=c.querySelector('video');if(v)i===n&&on&&!RM?v.play().catch(()=>{}):v.pause()})}};
const tick=()=>{raf=0;cur+=(tg-cur)*(RM?1:.14);if(Math.abs(tg-cur)<.002)cur=tg;lay();if(cur!==tg)raf=requestAnimationFrame(tick)},kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const sync=()=>{if(!on)return;tg=Math.max(0,Math.min(N-1,(scrollY-top())/span()*(N-1)));kick()};addEventListener('scroll',sync,{passive:true});addEventListener('resize',()=>{sync();lay()});
new IntersectionObserver(([e])=>{on=e.isIntersecting;act=-1;if(on)sync();lay()}).observe(sec);
const go=n=>scrollTo({top:top()+Math.max(0,Math.min(N-1,n))/(N-1)*span(),behavior:RM?'auto':'smooth'});$('#pl0').onclick=()=>go(Math.round(tg)-1);$('#pr0').onclick=()=>go(Math.round(tg)+1);
let sx=0,sy=0,dr=false,mv=0;const st=sec.querySelector('.pstage');st.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.pnav'))return;dr=true;mv=0;sx=e.clientX;sy=scrollY});addEventListener('pointermove',e=>{if(!dr)return;const dx=e.clientX-sx;if(Math.abs(dx)>6){mv=Math.abs(dx);scrollTo({top:Math.max(top(),Math.min(top()+span(),sy-dx/innerWidth*span()*(innerWidth<800?.55:.9))),behavior:'instant'})}});
const end=()=>{if(dr&&mv>6)go(Math.round(tg));dr=false};addEventListener('pointerup',end);addEventListener('pointercancel',end);st.addEventListener('dragstart',e=>e.preventDefault());ring.addEventListener('click',e=>{const b=e.target.closest('button');if(mv>6||(b&&cs.indexOf(b)!==Math.round(cur))){e.stopPropagation();e.preventDefault();if(mv<=6&&b)go(cs.indexOf(b));mv=0}},true);lay()})();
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
