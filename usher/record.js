(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,eo=t=>1-(1-t)**3,eio=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
let W=innerWidth,H=innerHeight;
const seen=new Map(),io=new IntersectionObserver(es=>es.forEach(e=>seen.set(e.target,e.isIntersecting)),{rootMargin:'10% 0px'});
const watch=el=>{io.observe(el);return()=>seen.get(el)};
const prog=el=>{const r=el.getBoundingClientRect();return cl(-r.top/Math.max(1,r.height-H))};
/* ---------- gallery ---------- */
const M='../thefounders/media/';
const IT={
 dream:{s:'poster-dreamhouse.webp',r:864/1222,t:'드림하우스 테마 포스터',d:'2회차 네트워킹 행사. 지점 마스코트 고양이를 주인공으로 직접 제작했습니다.'},
 party:{v:'live-party.mp4',s:'live-party.webp',r:960/540,t:'네트워킹 행사 현장',d:'처음 만난 참석자들이 함께 어울리는 현장입니다.'},
 xmas:{v:'poster-christmas.mp4',s:'poster-christmas.webp',r:720/1110,t:'크리스마스 움직이는 포스터',d:'3회차 행사. 참석 인원 150명으로 가장 많은 분이 찾아 주셨습니다.'},
 live:{v:'live-christmas.mp4',s:'live-christmas.webp',r:540/584,t:'크리스마스 행사 현장',d:'교대표와 역할 분담표로 운영한 3회차 현장입니다.'},
 casino:{s:'poster-casino.webp',r:906/1400,t:'카지노 테마 포스터',d:'4회차 네트워킹 행사 홍보 포스터입니다.'},
 cover:{s:'herald-cover.webp',r:504/716,t:'영자신문사 매거진 No.81',d:'국장으로 발간한 매거진입니다. 2022년 12월호.',pdf:'herald-81.pdf'},
 site:{s:'herald-site.webp',r:1400/811,t:'수습기자 모집 웹사이트',d:'지원자가 모집 내용을 한곳에서 확인하도록 Wix로 만들었습니다.'},
 bro:{s:'brochure/p-01.webp',r:760/984,t:'영문 안내 브로슈어',d:'흩어져 있던 장학·인턴십 정보를 23쪽으로 정리했습니다. 편집 툴은 Visme입니다.',pages:23}};
const CE=[['diploma','동국대학교 학위증','경제학과 졸업, 2026.08'],['opic','OPIc AL','2026.09 취득'],['sqld','SQLD','SQL 개발자, 2026.06 취득'],['lang-edu','외국어교육관리사 1급','컬쳐컴플렉스 평생교육원, 2026.03 (민간자격)'],['intern','미국 인턴십 수료증','EducanSpire, 2022.01 – 02'],['award','글로벌마케팅대회 최우수상','강릉원주대학교, 2021.12'],['samsung','삼성금융아카데미 7기','삼성생명, 2025.01'],['uvic','캐나다 UVic 수료증','집중 영어 과정, 2023.07 – 08'],['pyeongchang','평창동계올림픽 통역 봉사','강릉역 영어 안내, 2018.02']];
CE.forEach(c=>IT[c[0]]={s:`cert-${c[0]}.webp`,t:c[1],d:c[2]});
const keys=['dream','party','xmas','live','casino','cover','site','bro'],rail=$('#rail'),room=$('#room'),roomOn=watch(room);
rail.innerHTML=keys.map(k=>{const i=IT[k];return`<button type="button" data-open="${k}" aria-label="${i.t} 크게 보기" style="--r:${i.r}">${i.v?`<video src="${M+i.v}" poster="${M+i.s}" muted loop playsinline preload="none"></video>`:`<img src="${M+i.s}" alt="" loading="lazy">`}</button>`}).join('');
$('#shelf').innerHTML=CE.map(c=>`<button type="button" data-open="${c[0]}"><span class="im"><img src="${M}cert-${c[0]}.webp" alt="" loading="lazy"></span><b>${c[1]}</b></button>`).join('');
{let h='';for(let i=-14;i<=14;i++)h+=`<path d="M${500+i*36} 0L${500+i*190} 300"/>`;for(let k=0;k<9;k++){const y=300*(k/9)**2;h+=`<path d="M0 ${y}H1000"/>`}$('#floor').innerHTML=`<g fill="none" stroke="#fff" stroke-width="1" vector-effect="non-scaling-stroke">${h}</g>`}
const ri=[...rail.children];let gs=0,cur=-1,off=[];
function measure(){off=[];let x=0;ri.forEach((b,i)=>{const w=b.offsetWidth;x+=i?w/2+W*.075:0;off.push(x);x+=w/2})}
function drawRoom(){const g=prog(room)*(ri.length-1);gs+=(g-gs)*(RM?1:.12);const i0=Math.floor(gs),cx=mix(off[i0],off[Math.min(ri.length-1,i0+1)],eio(gs-i0)*.55+(gs-i0)*.45);
 ri.forEach((b,i)=>{const u=(off[i]-cx)/W,a=Math.min(1.3,Math.abs(u));b.style.visibility=Math.abs(u)>1.25?'hidden':'visible';b.style.transform=`translate(-50%,-50%) translate3d(${u*W*(1-a*.12)}px,0,${-a*430}px) rotateY(${cl(-u*62,-58,58)}deg)`;
  const v=b.firstElementChild;if(v.tagName==='VIDEO'){if(a<.7&&v.paused&&!RM)v.play().catch(()=>{});else if(a>=.7&&!v.paused)v.pause()}});
 const n=Math.round(gs);if(n!==cur){cur=n;const i=IT[keys[n]];$('#cap h3').textContent=i.t;$('#cap p').textContent=i.d}}

/* ---------- dialog ---------- */
const dlg=$('#dlg');let page=1,it;
function show(){const b=it.pages?`brochure/p-${String(page).padStart(2,'0')}.webp`:it.s;$('#dm').innerHTML=it.v?`<video src="${M+it.v}" poster="${M+it.s}" controls autoplay muted loop playsinline></video>`:`<img src="${M+b}" alt="${it.t}">`;$('#pn').textContent=`${page} / ${it.pages||1}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;it=IT[b.dataset.open];page=1;$('#dh').textContent=it.t;$('#dp').textContent=it.d;$('#pg').hidden=!it.pages;$('#da').hidden=!it.pdf;if(it.pdf)$('#da').href=M+it.pdf;show();dlg.showModal()});
const turn=n=>{if(!it?.pages)return;page=(page-1+n+it.pages)%it.pages+1;show()};
$('#pv').onclick=()=>turn(-1);$('#nx').onclick=()=>turn(1);$('#dx').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>$('#dm').innerHTML='';
dlg.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)};

/* animated line icons */
const IC={cup2:['M7 14h22v12a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8z','M29 17h3a4 4 0 0 1 0 9h-3','M14 9V5M20 9V5'],note:['M10 5h20v30H10z','M15 13h10M15 19h10M15 25h6'],board:['M5 7h30v19H5z','M20 26v5M13 35l7-6 7 6','M11 20l6-6 5 4 7-7'],chat:['M5 7h22v14H14l-6 5v-5H5z','M18 26h8l6 5v-5h3V13h-4'],ticket:['M4 12h32v5a3 3 0 0 0 0 6v5H4v-5a3 3 0 0 0 0-6z','M25 13v14'],loop:['M33 18A13.5 13.5 0 0 0 9 12M9 5v7h7','M7 22a13.5 13.5 0 0 0 24 6M31 35v-7h-7'],clock:['M20 5a15 15 0 1 1-.01 0z','M20 11v9l6 4'],doc:['M9 4h15l7 7v25H9z','M24 4v7h7','M14 21l4 4 8-8'],book:['M20 10C15 6 9 6 4 7v24c5-1 11-1 16 3 5-4 11-4 16-3V7c-5-1-11-1-16 3z','M20 10v24'],pen:['M6 34l3-10L27 6l7 7-18 18z','M23 10l7 7'],
 cap:['M3 15l17-8 17 8-17 8z','M10 19v10c6 5 14 5 20 0V19','M37 15v11'],bag:['M4 13h32v21H4z','M14 13V7h12v6','M4 22h32'],cup:['M12 6h16v10a8 8 0 0 1-16 0z','M12 9H5c0 7 3 9 7 9M28 9h7c0 7-3 9-7 9','M20 24v7M13 35h14v-4H13z'],globe:['M20 5a15 15 0 1 1-.01 0z','M5 20h30','M20 5c9 9 9 21 0 30-9-9-9-21 0-30']};
$$('[data-ic]').forEach(e=>{e.innerHTML=`<svg class="ic" viewBox="0 0 40 40" aria-hidden="true">${IC[e.dataset.ic].map(d=>`<path pathLength="1" d="${d}"/>`).join('')}</svg><span>${e.innerHTML}</span>`});

/* three rows of comment bubbles, sliding without end */
const SAY=['햇살같이 환한 미소로 반겨주는, 늘 빛나는 사람','일을 찾아서 하는 적극적인 사람','정말 섬세하고 다정하면서 일잘러','You were always brightening the mood and fun to chat with','몸을 두, 세 개로 쪼갤 각오로 주어진 일을 다하려는 인상적인 조교','믿을 수 있는 조교님!','언제나 맑은 웃음과! 사람들을 편하게 해주려고 노력하는 모습이 좋았어요','늘 밝은 웃음으로 컬컴을 환하게 밝혀주는 햇살 같은 사람',
 '항상 밝고, 컬컴의 활기찬 분위기를 유지하는 데 핵심적인 역할을 했습니다','경청 및 공감을 잘 해줌! 또, 일 머리가 좋아서 누구보다 빠르게','Always super friendly, kind, welcoming. Someone I knew would be helpful!!','부담없이 곁을 내어주는 방법을 아는 사람','모르는 걸 물어봐도 친절하게 대답해주시는 좋은 분','주말 아침마다 기분좋게 인사해주는, 괜히 말 한 번이라도 더 걸고 싶었던 조교','늘 해피바이러스 뿜뿜한 러블리 조교','밝고 긍정적이고 에너지가 넘치는'];
[['#l1',0],['#l2',5],['#l3',11]].forEach(([q,k],n)=>{const l=SAY.slice(k,[5,11,16][n]),li=h=>l.map(t=>`<li${h?' aria-hidden="true"':''}>${t}</li>`).join('');$(q).innerHTML=li(0)+li(1)+li(1)+li(1)});


const rest=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)),{rootMargin:'60px'});$$('.gd .ic,.gd .lanes').forEach(e=>rest.observe(e));
const size=()=>{W=innerWidth;H=innerHeight;measure()};size();addEventListener('resize',size);addEventListener('load',measure);
(function loop(){if(roomOn())drawRoom();requestAnimationFrame(loop)})();
})();
