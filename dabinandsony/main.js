{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
document.documentElement.classList.add('js');
history.scrollRestoration='manual';scrollTo(0,0);

/* 꽃 그리기 */
const petals=(x,y,r,f)=>[[7,.62,.52],[6,.42,.46],[5,.24,.38],[3,.1,.26]].map(([n,d,s],l)=>Array.from({length:n},(_,i)=>{
  const a=i/n*360+l*31;return `<ellipse cx="${x}" cy="${y-r*d}" rx="${r*s}" ry="${r*s*.86}" transform="rotate(${a} ${x} ${y})" ${f(l)}/>`}).join('')).join('');
const flower=(x,y,r,c,t)=>`<g class="fl" style="animation-delay:${t}s">${petals(x,y,r,l=>`fill="${c[l]}" stroke="${c[4]}" stroke-width=".9"`)}<path d="M${x-r*.13} ${y}q${r*.13} ${-r*.2} ${r*.24} 0q${-r*.1} ${r*.2} ${-r*.2} ${r*.04}" fill="none" stroke="${c[4]}" stroke-width="1.6"/></g>`;
const line=(x,y,r)=>`<g class="rs" opacity=".32" fill="none" stroke="#E5C158" stroke-width="1">${petals(x,y,r,()=>'')}<path d="M${x} ${y+r}q${r*.3} ${r*.9} ${-r*.2} ${r*1.7}M${x+4} ${y+r*1.5}q${r} ${-r*.5} ${r*1.2} ${r*.3}q${-r*.8} ${r*.5} ${-r*1.2} ${-r*.3}M${x+2} ${y+r*1.9}q${-r} ${-r*.4} ${-r*1.2} ${r*.4}q${r*.8} ${r*.4} ${r*1.2} ${-r*.4}"/></g>`;
$('#emboss').innerHTML='<g stroke="#E5C158" stroke-width="1.3" opacity=".75" fill="none"><path vector-effect="non-scaling-stroke"/></g>'+line(52,250,38)+line(348,250,38)+line(38,420,26)+line(362,420,26)+line(105,610,36)+line(295,610,36)+line(200,655,44)+line(35,560,20)+line(365,560,20);
const env=$('#env'),edge=()=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('preserveAspectRatio','none');s.style.cssText='position:absolute;inset:0;width:100%;height:100%';s.innerHTML='<path d="M0 0L50 52L100 0M0 100L50 48L100 100" fill="none" stroke="#E5C158" stroke-width="1.4" vector-effect="non-scaling-stroke"/>';s.id='edge';return s};
env.insertBefore(edge(),$('#emboss'));

/* 왁스 실 */
const wob=Array.from({length:73},(_,i)=>{const a=i/72*Math.PI*2,r=68+Math.sin(a*7)*3.5+Math.sin(a*4+1)*3;return `${i?'L':'M'}${(75+Math.cos(a)*r).toFixed(1)} ${(75+Math.sin(a)*r).toFixed(1)}`}).join('');
const seal=k=>`<svg viewBox="0 0 150 150"><defs><radialGradient id="w${k}" cx=".35" cy=".25" r=".95"><stop offset="0" stop-color="#fff3c9"/><stop offset=".4" stop-color="#E5C158"/><stop offset="1" stop-color="#8b6215"/></radialGradient></defs><path d="${wob}" fill="url(#w${k})"/><circle cx="75" cy="75" r="51" fill="#c9a03c" stroke="#8b6215" stroke-width="2.5"/><circle cx="75" cy="76.5" r="51" fill="none" stroke="#fff0bd" stroke-width="1.5"/><circle cx="75" cy="75" r="44" fill="none" stroke="#8b6215" stroke-dasharray="1.5 4"/><g font-family="Cinzel,serif" font-weight="700" font-size="21" text-anchor="middle"><text x="75" y="83.4" fill="#fff0bd">26 → 27</text><text x="75" y="82" fill="#5e3f08">26 → 27</text></g></svg>`;
$('.h1').innerHTML=seal(1);$('.h2').innerHTML=seal(2);

/* 반짝이와 꽃잎 */
const cv=$('#fx'),cx=cv.getContext('2d');let ps=[],on=0;
const size=()=>{const d=Math.min(devicePixelRatio,2);cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)};size();addEventListener('resize',size);
const tick=()=>{cx.clearRect(0,0,innerWidth,innerHeight);
  ps=ps.filter(p=>p.l>0&&p.y<innerHeight+30);
  for(const p of ps){p.x+=p.vx+(p.k?Math.sin(p.l*4)*.7:0);p.y+=p.vy;p.vy+=p.k?0:.12;p.l-=p.k?.0035:.013;p.a+=p.s;cx.save();cx.globalAlpha=Math.min(1,p.l*2);cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.beginPath();
    if(p.k)cx.ellipse(0,0,p.r,p.r*.6*Math.abs(Math.cos(p.a))+1,0,0,7);else{cx.moveTo(0,-p.r);cx.quadraticCurveTo(0,0,p.r,0);cx.quadraticCurveTo(0,0,0,p.r);cx.quadraticCurveTo(0,0,-p.r,0);cx.quadraticCurveTo(0,0,0,-p.r)}cx.fill();cx.restore()}
  if(ps.length)requestAnimationFrame(tick);else{on=0;cx.clearRect(0,0,innerWidth,innerHeight)}};
const go=a=>{if(calm)return;ps.push(...a);if(!on){on=1;requestAnimationFrame(tick)}};
const spark=(x,y,n=70)=>go(Array.from({length:n},()=>{const a=R(0,6.28),v=R(1,8);return{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:R(.6,1.2),r:R(3,10),a:R(0,6),s:R(-.1,.1),c:['#FBE9B7','#E5C158','#fff','#FF2E93'][R(0,3.3)|0]}}));
const fall=(n=45)=>go(Array.from({length:n},()=>({k:1,x:R(0,innerWidth),y:R(-innerHeight*.7,-10),vx:R(-.4,.6),vy:R(1.1,2.4),l:R(2,3),r:R(6,12),a:R(0,6),s:R(-.03,.03),c:['#c40d2e','#ff7db4','#8a0a1e','#ffc2da'][R(0,4)|0]})));

/* 봉투 열기 */
$('main').inert=true;
$('#seal').onclick=()=>{if(env.classList.contains('open'))return;spark(innerWidth/2,innerHeight/2,110);env.classList.add('open');$('#edge').style.display='none';
  setTimeout(()=>{document.body.classList.remove('locked');$('main').inert=false;fall(24)},calm?50:1500);setTimeout(()=>env.remove(),2600)};

/* 스크롤 등장 */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
$$('.letter p,#s4').forEach(e=>io.observe(e));

/* CD */
const dr=$('#drawer'),cdb=$('#cd');
const cd=v=>{if(v&&!$('#embed').firstChild)$('#embed').innerHTML='<iframe title="Spotify: Neon Drift - Wizhum" src="https://open.spotify.com/embed/album/79LPNTd0vh1OuPd0Acauu7?utm_source=generator&theme=0" width="100%" height="152" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>';
  dr.classList.toggle('on',v);dr.setAttribute('aria-hidden',!v);cdb.setAttribute('aria-expanded',v)};
cdb.onclick=()=>cd(!dr.classList.contains('on'));$$('.playcd').forEach(b=>b.onclick=()=>cd(true));
document.addEventListener('click',e=>{if(!e.target.closest('#drawer,#cd,.playcd'))cd(false)});

/* 꽃다발 */
const RO=['#7d0618','#a30c22','#c4142f','#8a0a1e','#4e0310'],PE=['#ffd0e2','#ffacce','#ff86b6','#f4609c','#d94885'];
$('#bq').onclick=()=>{const b=$('#bouquet'),s=b.querySelector('svg');b.hidden=false;
  const babies=Array.from({length:46},(_,i)=>{const a=Math.PI*(1.02+.96*(i/45)),r=128+(i*37%46),x=200+Math.cos(a)*r,y=205+Math.sin(a)*r*.98;return `<path class="stem" d="M200 270L${x} ${y}" stroke="#7f8f5a" stroke-width=".8"/><circle class="fl" style="animation-delay:${.9+i*.015}s" cx="${x}" cy="${y}" r="${4+i%3}" fill="${i%3?'#fff4d8':'#f3dca0'}"/>`}).join('');
  const leaf=[[70,215,-60],[330,215,60],[95,140,-40],[305,140,40],[200,62,0]].map(([x,y,a])=>`<path class="stem" d="M${x} ${y}q-22 30 0 74q22 -44 0 -74" fill="#3d5a35" transform="rotate(${a} ${x} ${y+37})"/>`).join('');
  s.innerHTML=leaf+babies+`<path class="stem" d="M62 220Q200 300 338 220L236 400Q200 414 164 400Z" fill="#f6dfc0"/>`
   +[[118,168,42,PE],[282,168,42,PE],[200,112,44,RO],[142,112,34,RO],[260,112,34,PE],[90,218,34,RO],[310,218,34,RO],[160,192,46,RO],[242,194,46,RO],[200,160,38,PE],[200,236,44,PE],[136,246,32,RO],[266,246,32,RO]].map((f,i)=>flower(...f,.3+i*.1)).join('')
   +`<g class="stem"><path d="M66 226Q130 292 200 300L186 404Q172 404 164 400Z" fill="#fff0d8"/><path d="M334 226Q270 292 200 300L214 404Q228 404 236 400Z" fill="#ecc99b"/><path d="M168 398L150 462Q200 474 250 462L232 398Z" fill="#e9c391"/><path d="M160 382Q200 396 240 382L238 408Q200 420 162 408Z" fill="#c4142f"/><path d="M200 398C150 350 118 372 134 398S178 412 200 398C250 350 282 372 266 398S222 412 200 398Z" fill="#e01c42" stroke="#8a0a1e" stroke-width="1.5"/><path d="M196 402L166 466L180 460L188 470L204 404L220 468L228 458L242 464Z" fill="#b50f2c"/><circle cx="200" cy="398" r="10" fill="#8a0a1e"/></g>`;
  $('#bq').textContent='한 번 더 피우기 💐';fall(60);setTimeout(()=>b.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'}),80)};

/* 포토부스 */
$('#print').onclick=e=>{const s=$('#strip');s.classList.remove('go');void s.offsetWidth;s.classList.add('go');const r=e.currentTarget.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,30)};

/* 필름 */
const film=$('#film'),W=[3,3,3,4.06,3,3,3,3,3,4.06,3,3];
film.innerHTML=[0,1].map(k=>W.map((w,i)=>`<div${k?' aria-hidden="true"':''}><span><img src="img/m${i+1}.webp" alt="${k?'':'함께한 추억 '+(i+1)}" loading="lazy" style="aspect-ratio:${w>4?531/392:392/531}"></span></div>`).join('')).join('');
let fx=0,hold=0,seen=false,last=0;
const roll=t=>{if(!seen)return;const dt=Math.min(40,t-last);last=t;if(t>hold){fx+=dt*.045;const h=film.scrollWidth/2;if(fx>=h)fx-=h;film.scrollLeft=fx}else fx=film.scrollLeft;requestAnimationFrame(roll)};
['pointerdown','touchmove','wheel','keydown'].forEach(n=>film.addEventListener(n,()=>hold=performance.now()+2500,{passive:true}));
new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting&&!calm;if(seen&&!was){last=performance.now();requestAnimationFrame(roll)}}).observe(film);

/* 컨시어지 */
const T=[['12:30 PM','Early Lunch & Full-Course Tour','점심부터 성수·서울숲 풀코스로 돌기'],['02:30 PM','Lazy Afternoon','느긋하게 커피, 디저트, 팝업 쇼핑']];
const C=['All','Western & Dining','Japanese','Mexican','Korean & Comfort','Dessert & Tea'];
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
const bow=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0C-26 -26 -46 -18 -42 2S-20 18 0 0C26 -26 46 -18 42 2S20 18 0 0Z" fill="${c}"/><path d="M-3 4L-22 44L-10 40L-4 48L2 8L12 48L18 38L28 42L4 4Z" fill="${c}" opacity=".8"/><circle r="6.5" fill="#fff" opacity=".5"/></g>`;
const candle=(x,h)=>`<circle cx="${x}" cy="${150-h}" r="34" fill="#ffb14a" opacity=".22"/><rect x="${x-9}" y="${162-h}" width="18" height="${h}" rx="3" fill="#f7e3bd"/><path d="M${x} ${138-h}q9 12 0 20q-9 -8 0 -20" fill="#ffc84a"/>`;
const D=[
['Sultry Silk & Velvet','레드·블랙 실크 파자마, 캔들, 와인. 제일 글래머러스한 밤',`<rect width="300" height="170" fill="#3b0210"/><path d="M0 60Q60 10 120 66T300 30V170H0Z" fill="#7c0620"/><path d="M0 104Q80 50 150 108T300 78V170H0Z" fill="#b00b31"/><path d="M0 138Q80 92 160 142T300 118V170H0Z" fill="#6b051b"/>${candle(48,46)}${candle(80,28)}<g transform="translate(222 40)"><path d="M-26 0H26Q28 48 0 52Q-28 48 -26 0Z" fill="#fff" opacity=".22"/><path d="M-26 20H26Q22 50 0 52Q-22 50 -26 20Z" fill="#52000f"/><path d="M0 52V96M-20 98H20" stroke="#ffe6ee" stroke-width="3.5"/></g>`],
['00s Y2K Girlie','핑크 리본, 마스크팩, 샴페인 잔, 폴라로이드',`<rect width="300" height="170" fill="#ff9cc9"/><circle cx="250" cy="30" r="74" fill="#ffc1de"/><g transform="rotate(-9 90 90)"><rect x="42" y="30" width="92" height="112" rx="3" fill="#fff"/><rect x="50" y="38" width="76" height="78" fill="#ff5aa8"/><path d="M88 102C52 76 66 52 88 68C110 52 124 76 88 102Z" fill="#fff"/></g><g fill="#fff3c4" stroke="#fff" stroke-width="3"><path d="M176 60H204L198 104Q190 112 182 104Z"/><path d="M212 54H240L234 98Q226 106 218 98Z"/></g><path d="M190 110V146M176 148H204M226 104V140M212 142H240" stroke="#fff" stroke-width="4"/>${bow(150,34,.8,'#e0106f')}${bow(268,118,.6,'#e0106f')}`],
['Ultra Cozy Chic','보들보들 수면잠옷, 야식 파티, 영화 정주행',`<rect width="300" height="170" fill="#4b2433"/><rect x="82" y="20" width="136" height="80" rx="8" fill="#1d0c16"/><rect x="89" y="27" width="122" height="66" rx="3" fill="#ffd9a0"/><path d="M142 44L168 60L142 76Z" fill="#7c0620"/><g fill="#f7dfd0">${Array.from({length:14},(_,i)=>`<circle cx="${i*24-4}" cy="${146+i%2*8}" r="26"/>`).join('')}</g><g transform="translate(228 88)"><path d="M0 14H48L41 66H7Z" fill="#fff"/><path d="M10 14H18L18 66H13ZM29 14H38L35 66H29Z" fill="#d5203f"/><g fill="#ffeeb0"><circle cx="8" cy="10" r="9"/><circle cx="22" cy="4" r="10"/><circle cx="37" cy="9" r="10"/></g></g><g transform="translate(40 104)"><ellipse cx="20" cy="22" rx="32" ry="17" fill="#ffb3cf"/><ellipse cx="62" cy="26" rx="32" ry="17" fill="#ffc6db"/><circle cx="8" cy="18" r="9" fill="#fff"/><circle cx="50" cy="22" r="9" fill="#fff"/></g>`]];
let st={t:null,s:[],d:null},tab=0;
try{const o=JSON.parse(localStorage.getItem('nye27'));if(o&&Array.isArray(o.s))st={t:T[o.t]?o.t:null,s:o.s.filter(i=>S[i]),d:D[o.d]?o.d:null}}catch(e){}
const pick=(k,i)=>{if(k==='s')st.s=st.s.includes(i)?st.s.filter(x=>x!==i):[...st.s,i];else st[k]=i;try{localStorage.setItem('nye27',JSON.stringify(st))}catch(e){}paint();if(!$('#pass').hidden)pass()};
$('#time').innerHTML=T.map((t,i)=>`<button class="card" data-k="t" data-i="${i}"><strong>${t[0]}</strong><p><b>${t[1]}</b><br>${t[2]}</p></button>`).join('');
$('#dress').innerHTML=D.map((d,i)=>`<button class="card" data-k="d" data-i="${i}"><svg viewBox="0 0 300 170" aria-hidden="true">${d[2]}</svg><div><strong>${d[0]}</strong><p>${d[1]}</p></div></button>`).join('');
$('#tabs').innerHTML=C.map((c,i)=>`<button data-t="${i}">${c}</button>`).join('');
$('#spots').innerHTML=S.map((s,i)=>`<div class="card" data-c="${s[0]}"><strong>${s[1]}</strong><em>${s[3]}</em><p>${s[2]}</p><div class="row"><button data-k="s" data-i="${i}"></button><a href="https://naver.me/${s[4]}" target="_blank" rel="noopener">네이버지도</a></div></div>`).join('');
const paint=()=>{$$('[data-k]').forEach(b=>{const k=b.dataset.k,i=+b.dataset.i,v=k==='s'?st.s.includes(i):st[k]===i;b.setAttribute('aria-pressed',v);b.closest('.card').classList.toggle('on',v);if(k==='s')b.textContent=v?'Selected 💋':'Select Spot'});
  $$('#tabs button').forEach((b,i)=>{b.classList.toggle('on',i===tab);b.setAttribute('aria-pressed',i===tab)});$$('#spots .card').forEach(c=>c.style.display=!tab||+c.dataset.c===tab?'':'none')};
$('#s3').addEventListener('click',e=>{const b=e.target.closest('[data-k]'),t=e.target.closest('[data-t]');if(b){pick(b.dataset.k,+b.dataset.i);$('#msg').textContent=''}if(t){tab=+t.dataset.t;paint()}});paint();

const plan=()=>`💋 2027 NYE VIP BOARDING PASS 💋\n🗓 12/31 → 1/1 소니네 (뚝섬역)\n⏰ 체크인: ${T[st.t][0]} (${T[st.t][1]})\n🍽 우리 코스: ${st.s.map(i=>S[i][1]).join(', ')}\n👙 파자마: ${D[st.d][0]}\n2027년 제일 핫하게 입장하자!! 🥂`.replace('👙','🎀');
const pass=()=>{const p=$('#pass');if(st.t===null||!st.s.length||st.d===null){p.hidden=true;return}
  p.innerHTML=`<header>2027 NYE VIP BOARDING PASS</header><div class="leg">2026<i></i>2027</div><dl><div><dt>PASSENGERS</dt><dd>DABIN & SONY</dd></div><div><dt>GATE</dt><dd>뚝섬역 소니네</dd></div><div><dt>DATE</dt><dd>12.31 → 01.01</dd></div><div><dt>CHECK-IN</dt><dd>${T[st.t][0]}</dd></div><div class="w"><dt>COURSE</dt><dd>${st.s.map(i=>S[i][1]).join('<br>')}</dd></div><div class="w"><dt>PAJAMA THEME</dt><dd>${D[st.d][0]}</dd></div></dl><div class="stub"><div class="bar"></div><button class="cta" id="copy">Copy Plan to Send to Bestie 📋</button></div>`;
  p.hidden=false;$('#copy').onclick=copy};
const copy=async()=>{let ok=false;try{await navigator.clipboard.writeText(plan());ok=true}catch(e){}
  let a=$('#raw');if(!ok){if(!a){a=document.createElement('textarea');a.id='raw';a.readOnly=true;a.setAttribute('aria-label','플랜 텍스트');$('.stub').append(a)}a.value=plan();a.select();try{ok=document.execCommand('copy')}catch(e){}if(ok)a.remove()}
  $('#copy').textContent=ok?'복사 완료! 카톡에 붙여넣기 해줘 💋':'아래 글을 길게 눌러 복사해줘'};
$('#lock').onclick=()=>{const m=[st.t===null&&'체크인 시간',!st.s.length&&'가고 싶은 곳',st.d===null&&'파자마 핏'].filter(Boolean);if(m.length){$('#msg').textContent=m.join(', ')+'만 더 골라줘!';return}
  $('#msg').textContent='';pass();spark(innerWidth/2,innerHeight*.6,90);$('#pass').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})};

/* 일출 */
const palm=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k} ${Math.abs(k)})" fill="#1c0530"><path d="M-4 0Q4 -90 -8 -170L0 -172Q14 -90 8 0Z"/>${[-165,-140,-105,-70,-35,-8,18].map(a=>`<path transform="translate(-4 -170) rotate(${a})" d="M0 0Q38 -22 78 12Q36 0 0 6Z"/>`).join('')}</g>`;
const bl=[[0,60,46],[42,104,30],[70,76,40],[108,128,24],[130,88,34],[238,96,30],[266,140,26],[290,82,38],[326,116,30],[354,70,50]];
$('#city').innerHTML=`<defs><linearGradient id="su" x2="0" y2="1"><stop stop-color="#fff2a8"/><stop offset=".5" stop-color="#ffb347"/><stop offset="1" stop-color="#ff2e93"/></linearGradient><linearGradient id="se" x2="0" y2="1"><stop stop-color="#ff8a5c"/><stop offset="1" stop-color="#6a0dad"/></linearGradient><linearGradient id="bo" x2="0" y2="1"><stop stop-color="#ff6fb5"/><stop offset="1" stop-color="#c0095f"/></linearGradient></defs>
<g id="sunup"><circle cx="200" cy="170" r="150" fill="#ffd27a" opacity=".18"/><circle cx="200" cy="170" r="105" fill="url(#su)"/></g>
${bl.map(([x,h,w])=>`<rect x="${x}" y="${250-h}" width="${w}" height="${h}" fill="#7a1a8c"/>${Array.from({length:h/16|0},(_,j)=>`<path d="M${x+6} ${258-h+j*16}h${w-12}" stroke="#ffcf8a" stroke-width="3" stroke-dasharray="4 ${5+(j*3+w)%7}" opacity=".75"/>`).join('')}`).join('')}
<rect x="-400" y="248" width="1200" height="60" fill="url(#se)"/>${[0,1,2,3,4].map(i=>`<path d="M${150-i*5} ${258+i*9}h${100+i*10}" stroke="#ffe9a8" stroke-width="3" opacity="${.9-i*.15}"/>`).join('')}
<path d="M-400 300H800V420H-400Z" fill="#1c0530"/><path d="M168 300H232L330 420H70Z" fill="#3b1257"/><path d="M200 306V420" stroke="#ffd27a" stroke-width="5" stroke-dasharray="14 12"/>
${palm(34,330,1.25)}${palm(366,330,-1.25)}${palm(90,308,.7)}${palm(312,308,-.7)}
<g id="car"><ellipse cx="200" cy="406" rx="84" ry="8" fill="#0d0118"/><g fill="#a85a3c" stroke="#ffd1a8" stroke-width="1.5"><path d="M152 336q-4 -36 18 -36t20 36zM210 336q-2 -36 20 -36t18 36z"/><path d="M150 312q-26 4 -34 22q18 -8 36 -6zM248 310q24 -2 36 14q-20 -4 -36 0z"/></g><path d="M140 334L150 316H250L260 334" fill="none" stroke="#ffe3f0" stroke-width="3"/><path d="M122 350Q124 332 144 332H256Q276 332 278 350L282 384Q200 396 118 384Z" fill="url(#bo)"/><path d="M130 348H270" stroke="#ffd1e6" stroke-width="2.5"/><rect x="126" y="356" width="34" height="11" rx="5" fill="#ff3b3b"/><rect x="240" y="356" width="34" height="11" rx="5" fill="#ff3b3b"/><rect x="172" y="356" width="56" height="18" rx="3" fill="#fff6e4"/><text x="200" y="369.5" font-family="Space Mono,monospace" font-weight="700" font-size="12" text-anchor="middle" fill="#5a0710">D♥S 27</text><rect x="126" y="384" width="28" height="22" rx="5" fill="#0d0118"/><rect x="246" y="384" width="28" height="22" rx="5" fill="#0d0118"/></g>`;
let rq=0;const sun=()=>{rq=0;cdb.classList.toggle("mini",scrollY>120);const t=$('#s4').getBoundingClientRect().top;$('#sky').style.setProperty('--sun',Math.max(0,Math.min(1,1-(t-innerHeight*.25)/(innerHeight*.85))).toFixed(3))};
addEventListener('scroll',()=>{rq||=requestAnimationFrame(sun)},{passive:true});addEventListener('resize',sun);

/* 카운트다운 (한국시간) */
const NY=Date.parse('2027-01-01T00:00:00+09:00');
const cnt=()=>{const s=Math.floor((NY-Date.now())/1e3);if(s<=0){$('#cl').textContent='Happy New Year';$('#count').textContent='2027';clearInterval(iv);return}
  $('#count').innerHTML=[[s/86400|0,'일'],[(s/3600|0)%24,'시간'],[(s/60|0)%60,'분'],[s%60,'초']].map(([v,l])=>`<span>${String(v).padStart(2,'0')}<small>${l}</small></span>`).join('')};
const iv=setInterval(cnt,1000);cnt();
}
