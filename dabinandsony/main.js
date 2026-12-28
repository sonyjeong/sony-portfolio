{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
gsap.registerPlugin(ScrollTrigger);history.scrollRestoration='manual';scrollTo(0,0);
ScrollTrigger.config({ignoreMobileResize:true});

/* 봉투 */
const main=$('main'),env=$('#env');main.inert=true;
const beat=calm?null:gsap.to('#seal',{scale:1.05,duration:1.1,yoyo:true,repeat:-1,ease:'sine.inOut'});
const burst=(x,y,n)=>{if(calm)return;for(let i=0;i<n;i++){const d=document.createElement('i');d.className='dot';document.body.append(d);const a=R(0,6.28),v=R(50,260);
  gsap.set(d,{x,y,scale:R(.3,1.2)});gsap.to(d,{x:x+Math.cos(a)*v,y:y+Math.sin(a)*v+R(20,120),scale:0,duration:R(.9,1.7),ease:'power3.out',onComplete:()=>d.remove()})}};
let opened=false;
$('#seal').onclick=()=>{if(opened)return;opened=true;beat?.kill();const r=$('#seal').getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2,46);loadPlayer();
  const done=()=>{env.remove();document.body.classList.remove('locked');main.inert=false;start()};
  if(calm)return done();
  gsap.timeline({onComplete:done}).to('.tap',{opacity:0,duration:.25},0)
   .to('.h1',{x:-60,y:170,rotation:-46,opacity:0,duration:1,ease:'power2.in'},0).to('.h2',{x:64,y:190,rotation:52,opacity:0,duration:1,ease:'power2.in'},.04)
   .to('.flap.t',{rotationX:112,duration:1.15,ease:'power2.inOut'},.5).set('.flap.t',{autoAlpha:0},1.6)
   .to('.flap.l',{xPercent:-62,duration:1.1,ease:'power3.inOut'},1.15).to('.flap.r',{xPercent:62,duration:1.1,ease:'power3.inOut'},1.15).to('.flap.b',{yPercent:62,duration:1.1,ease:'power3.inOut'},1.15)
   .from('.title>*',{y:70,opacity:0,duration:.9,stagger:.13,ease:'power3.out'},1.5)};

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
  gsap.to('#hero-gta-bg img',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'#act1',start:'top top',end:'+=1000',scrub:true}});
  gsap.from('.cut',{y:120,rotation:-14,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.cut',start:'top 88%'}});
  gsap.utils.toArray('.letter p').forEach(p=>gsap.from(p,{y:22,opacity:0,duration:.9,ease:'power2.out',scrollTrigger:{trigger:p,start:'top 92%'}}));
  gsap.from('#voucher img',{scale:.9,opacity:0,duration:1.1,scrollTrigger:{trigger:'#voucher',start:'top 85%',onEnter:()=>petal(10)}});
  $$('.ah h2,#act3>h2,.step h3').forEach(e=>gsap.from(e,{y:50,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%'}}));
  const n={v:0};gsap.to(n,{v:100,duration:1.8,ease:'power2.out',scrollTrigger:{trigger:'#act2',start:'top 60%'},onUpdate:()=>$('#cnt').textContent=Math.round(n.v)});
  const m=[gsap.fromTo('#r1',{xPercent:0},{xPercent:-50,duration:46,ease:'none',repeat:-1,paused:true}),gsap.fromTo('#r2',{xPercent:-50},{xPercent:0,duration:52,ease:'none',repeat:-1,paused:true})];
  ScrollTrigger.create({trigger:'#act2',start:'top bottom',end:'bottom top',onToggle:s=>m.forEach(t=>s.isActive?t.play():t.pause()),onUpdate:s=>{const b=1+Math.min(5,Math.abs(s.getVelocity())/500);m.forEach(t=>{gsap.killTweensOf(t,'timeScale');t.timeScale(b);gsap.to(t,{timeScale:1,duration:1})})}});
  gsap.fromTo('#sunrise-gta-bg',{scale:1.22,yPercent:7},{scale:1,yPercent:0,ease:'none',scrollTrigger:{trigger:'#act4',start:'top bottom',end:'bottom bottom',scrub:.4}});
  gsap.from('.poster>div:first-child>*',{y:80,opacity:0,stagger:.14,duration:1,ease:'power3.out',scrollTrigger:{trigger:'#act4',start:'top 35%'}});
  gsap.to('.flare',{opacity:.45,scaleX:1.15,duration:2.6,yoyo:true,repeat:-1,ease:'sine.inOut'});
};

/* 3D 기울임 */
const tilt=e=>{if(calm)return;gsap.set(e,{transformPerspective:800});const x=gsap.quickTo(e,'rotationY',{duration:.45,ease:'power2'}),y=gsap.quickTo(e,'rotationX',{duration:.45,ease:'power2'});
  e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();x(((v.clientX-r.x)/r.width-.5)*16);y((.5-(v.clientY-r.y)/r.height)*14)});['pointerleave','pointerup','pointercancel'].forEach(n=>e.addEventListener(n,()=>{x(0);y(0)}))};

/* 꽃잎 */
const petal=n=>{if(calm)return;const b=$('#petals'),h=b.clientHeight,w=b.clientWidth;for(let i=0;i<n;i++){const p=document.createElement('i');p.className='pt';b.append(p);
  gsap.fromTo(p,{x:R(0,w),y:R(-90,-20),rotation:R(0,360),scale:R(.5,1.15),opacity:1},{y:h+R(20,130),x:'+='+R(-90,90),rotation:'+='+R(180,540),rotationX:R(200,500),duration:R(3,6),delay:R(0,1.2),ease:'sine.in',onComplete:()=>p.remove()});gsap.to(p,{opacity:0,duration:.7,delay:3.6})}};
$('#voucher').onclick=()=>petal(26);

/* 추억 */
const wide=[4,10],ids=Array.from({length:16},(_,i)=>i+1);
const row=a=>[0,1].map(k=>a.map(i=>`<button data-p="${i}" ${k?'tabindex="-1" aria-hidden="true"':`aria-label="추억 사진 ${i} 크게 보기"`}><img src="img/m${i}.webp?v=2" alt="" style="aspect-ratio:${wide.includes(i)?'4/3':'3/4'};object-fit:cover"></button>`).join('')).join('');
$('#r1').innerHTML=row(ids.filter(i=>i%2));$('#r2').innerHTML=row(ids.filter(i=>i%2===0));
const lb=$('#lb');let cur=1;const show=(i,d=0)=>{cur=(i+15)%16+1;const im=lb.querySelector('img');im.src=`img/m${cur}.webp?v=2`;im.alt=`함께한 추억 ${cur}`;lb.querySelector('p').textContent=`${cur} / 16`;if(!calm)gsap.fromTo(im,{x:d*90,opacity:0,scale:d?1:.8,rotation:0},{x:0,opacity:1,scale:1,duration:.4,ease:'power3.out'})};
$('.rows').onclick=e=>{const b=e.target.closest('[data-p]');if(b){lb.showModal();show(+b.dataset.p)}};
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
$$('.tilt,#time .card').forEach(tilt);
const badge=()=>{const b=$('#picked');b.hidden=!(inSpots&&st.s.length);b.textContent=`${st.s.length}곳 골랐어! 다음으로 ↓`};
$('#picked').onclick=()=>$('#t3').scrollIntoView({behavior:calm?'auto':'smooth'});
const paint=()=>{$$('[data-k]').forEach(b=>{const k=b.dataset.k,i=+b.dataset.i,v=k==='s'?st.s.includes(i):st[k]===i;b.setAttribute('aria-pressed',v);(k==='s'?b.parentNode:b).classList.toggle('on',v)});
  $$('#tabs button').forEach((b,i)=>{b.classList.toggle('on',i===tab);b.setAttribute('aria-pressed',i===tab)});$$('#spots .card').forEach(c=>c.style.display=!tab||+c.dataset.c===tab?'':'none');
  [st.t!==null&&'완료 ✓',st.s.length&&st.s.length+'곳 ✓',st.d!==null&&'완료 ✓',sent&&'완료 ✓'].forEach((v,i)=>{const a=$$('#steps a')[i];a.classList.toggle('ok',!!v);a.querySelector('span').textContent=v||['택 1','복수 선택','택 1','전송!'][i]});badge()};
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
