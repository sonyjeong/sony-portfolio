(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
let VW=innerWidth,VH=innerHeight;const mob=()=>VW<=820;
const ico=n=>`<svg class="i"><use href="#i-${n}"/></svg>`;
const rooms=$$('.room'),N=rooms.length,LABB=6,FLOW=5,GAL=10,HUB=11,SIM=8,BOOK=9;

/* ================= AVATAR: one small canvas, redrawn only when the pose changes ================= */
const avC=$('#avc'),ax=avC.getContext('2d'),guide=$('#guide'),FR={};avC.width=600;avC.height=1137;
const POSES={wave:'pose-wave',talk:'pose-talk',smile:'pose-smile',bow:'pose-bow',happy:'pose-happy'};for(let i=0;i<20;i++)POSES['w'+i]='walkv-'+i;for(let i=0;i<16;i++)POSES['b'+i]='backv-'+i;
let pose='',flip=1,drawn='';
const load=async k=>{const im=new Image();im.src=`img/${POSES[k]}.webp`;try{await im.decode();FR[k]=window.createImageBitmap?await createImageBitmap(im):im}catch(e){return}if(k===pose)paint()};
(async()=>{await Promise.all(['wave','smile','talk'].map(load));for(const k of Object.keys(POSES))if(!FR[k])await load(k)})();
function paint(){const f=FR[pose];if(!f||drawn===pose)return;drawn=pose;ax.clearRect(0,0,600,1137);ax.drawImage(f,0,0,600,1137)}
function setPose(k,f){if(f!==undefined)flip=f;if(k===pose)return;pose=k;paint()}
let smileUntil=0,waveUntil=0,bowUntil=0;setInterval(()=>{if(!reduce)smileUntil=performance.now()+1500},6500);

const bubble=$('#dialog'),say=$('#say'),rest=$('#rest');let typing=null,bw=0,bh=0;
function talk(t){clearInterval(typing);bubble.classList.toggle('hide',!t);if(!t)return;say.textContent='';rest.textContent=t;bubble.style.width=!mob()&&curStay===2?'20vw':'';bw=bubble.offsetWidth;bh=bubble.offsetHeight;
 if(reduce){say.textContent=t;rest.textContent='';return}let i=0;typing=setInterval(()=>{i+=2;say.textContent=t.slice(0,i);rest.textContent=t.slice(i);if(i>=t.length)clearInterval(typing)},50)}
function hush(){clearInterval(typing);bubble.classList.add('hide')}
/* ================= DATA ================= */
const scenes=[
 {t:'08:00',img:'am',i:'sun',T:'얇게 펴 바르는 아침 보습',C:'AM SKINCARE ROUTINE',H:'"A little goes a long way in the morning"',K:'아침에는 조금이면 충분해요',kw:'아침에는 얇게',G:['적은 양을 얇게 펴 바르기','충분히 흡수된 뒤 메이크업','노메이크업 데이에는 가벼운 수분막으로']},
 {t:'14:00',img:'fl',i:'plane',T:'5시간 비행, 기내 수분 케어',C:'SKIN AFTER 5-HR FLIGHT',H:'"my skin after a 5-hr flight"',K:'5시간 비행 후 내 피부',kw:'기내에는 본품 그대로',G:['50g / 1.76 oz, TSA 3.4 oz 이하','스크류 단지라 소분 없이 파우치로','스패출러나 면봉으로 위생적으로']},
 {t:'23:00',img:'pm',i:'spark',T:'도톰하게 올리는 밤 집중 케어',C:'PM GLASS SKIN MASK',H:'"Slather it on like a sleeping mask"',K:'수면팩처럼 도톰하게',kw:'밤에는 도톰하게 · 메인 포맷',G:['저녁 스킨케어 마지막에 수면팩처럼','떠내는 장면을 첫 3초에 배치','다음 날 아침 피부까지 #GlassSkinOvernight']}];
const NSC=scenes.length;


/* TIME GUIDE */
let scCur=-1,scLock=0;
{let h='';for(let k=0;k<60;k++){const a=k*6*Math.PI/180,big=k%5===0,r1=big?80:85;h+=`<line x1="${100+Math.sin(a)*r1}" y1="${100-Math.cos(a)*r1}" x2="${100+Math.sin(a)*89}" y2="${100-Math.cos(a)*89}" stroke="${big?'#76b5a7':'rgba(118,181,167,.4)'}" stroke-width="${big?2.2:1}"/>`}$('#ticks').innerHTML=h}
scenes.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=ico(s.i)+s.t;b.onclick=()=>{scLock=performance.now();showScene(i);clockT=tmin(s);arc((i+1)/NSC)};$('#scDots').appendChild(b);const im=document.createElement('img');im.src=`img/scene-${s.img}2.webp`;im.alt=s.T;$('#scImg').appendChild(im)});
const scImgs=$$('#scImg img'),tmin=s=>{const[h,m]=s.t.split(':').map(Number);return h*60+m},arc=k=>$('#clockArc').style.strokeDashoffset=590.6*(1-clamp(k,0,1));
let clockM=tmin(scenes[0]),clockT=clockM,clockD=-1;
function hands(){clockM+=(clockT-clockM)*.16;if(Math.abs(clockM-clockD)<.2)return;clockD=clockM;$('#hH').setAttribute('transform',`rotate(${(clockM/60%12)*30} 100 100)`);$('#hM').setAttribute('transform',`rotate(${clockM%60*6} 100 100)`)}
function clockFrom(t){const q=clamp(t*NSC,0,NSC-.001),i=Math.floor(q),f=ease(clamp((q-i-.55)/.45,0,1)),a=tmin(scenes[i]),b=i<NSC-1?tmin(scenes[i+1]):a;clockT=a+(b-a)*f;arc(q/NSC+.02)}
function showScene(i){if(i===scCur)return;scCur=i;const s=scenes[i];$('#scTime').textContent=$('#scBadge').textContent=s.t;$('#scT').textContent=s.T;$('#scH').textContent=s.H;$('#scKw').textContent=s.kw;$('#scGuide').innerHTML=s.G.map(g=>`<li>${ico('check')}<span>${g}</span></li>`).join('');scImgs.forEach((m,j)=>m.classList.toggle('on',j===i));$$('#scDots button').forEach((b,j)=>b.classList.toggle('on',j===i))}
showScene(0);hands();
/* OUTREACH */
const CR=[
 {ic:'repeat',n:'떡솝 리뷰어 · K-뷰티 루틴',p:'떡솝 세안 다음에 세럼을 바르는 나이트 루틴',to:'떡솝을 이미 소개한 크리에이터',
  s:'Your mochi cleanser video made our day, [Name]',
  a:'Your Rice Mochi Cleanser video truly made our day. [The slow stretch right before you lathered it] was such a joy to watch, and your care shows in every second.',
  h:"So when I wondered who should meet Holy Hyssop Serum 30 next, I thought of you right away. It looks like a cream, but one scoop reveals a jelly serum with a 30% Vita ACE Complex.",
  f:"It follows the mochi cleanser beautifully at night. If you picture it differently, we'd love to see it your way.",
  ks:'[이름]님의 떡솝 영상 덕분에 행복한 하루였습니다',ka:'[이름]님의 떡솝 영상 덕분에 저희 모두 정말 행복했습니다. 특히 [거품 내기 직전에 천천히 늘리시던 장면]은 보는 내내 즐거웠고, 매 순간 담으신 정성이 느껴졌어요.',kh:'그래서 홀리 히솝 세럼 30을 어느 분께 먼저 소개해 드릴까 생각했을 때, 바로 [이름]님이 떠올랐습니다. 크림처럼 보이지만 한 스푼 뜨면 비타민 ACE 복합체 30%를 담은 젤리 세럼이 나타나요.',kf:'밤에는 떡솝 다음 단계로 잘 어울립니다. 다르게 그려 보신 장면이 있다면, [이름]님의 방식으로 꼭 보고 싶습니다.'},
 {ic:'user',n:'피부 톤 · 트러블 흔적 리뷰어',p:'고민을 꾸준히 나눠 온 분의 솔직한 사용감',to:'피부 고민을 나눠 온 크리에이터',
  s:"We'd be honored to hear your honest thoughts, [Name]",
  a:"Thank you for sharing your skin so openly. In [your post-breakout routine series], you told people what worked and what didn't, and I'm sure it made many of them feel less alone.",
  h:"That honesty is why I'd love for you to meet Holy Hyssop Serum 30. It looks like a cream, but it's a jelly serum with a 30% Vita ACE Complex and 10% niacinamide.",
  f:'Please take all the time your skin needs before you film. Your honest opinion means more to us than a perfect review.',
  ks:'[이름]님의 솔직한 이야기를 들을 수 있다면 영광이겠습니다',ka:'피부 이야기를 솔직하게 나눠 주셔서 감사합니다. [트러블 이후 루틴 시리즈]에서 잘 맞았던 것과 아니었던 것을 모두 들려주셔서, 많은 분이 혼자가 아니라고 느끼셨을 거예요.',kh:'그 진솔함 덕분에 홀리 히솝 세럼 30을 꼭 소개해 드리고 싶었습니다. 크림처럼 보이지만, 비타민 ACE 복합체 30%와 나이아신아마이드 10%를 담은 젤리 세럼이에요.',kf:'촬영 전에 피부가 필요로 하는 만큼 충분히 써 보세요. 저희에게는 완벽한 후기보다 솔직한 의견이 더 소중합니다.'},
 {ic:'sound',n:'텍스처 ASMR · 여행 필수템',p:'젤리를 떠내는 소리와 1.76 oz 기내 세럼',to:'제형과 여행 콘텐츠 크리에이터',
  s:'A little jar of jelly made us think of you, [Name]',
  a:'I have to tell you, [the scoop close-ups] in your texture videos are pure joy. I put my headphones on for [your latest one], and it was the calmest minute of my day.',
  h:"So I couldn't wait to introduce you to Holy Hyssop Serum 30. It looks like a cream, then bounces like jelly, with a 30% Vita ACE Complex inside. At 1.76 oz, the full-size jar is also within the TSA liquids limit.",
  f:'A spatula scoop, sound on, a carry-on packing day: whatever feels most like you. The creative side is entirely yours.',
  ks:'작은 젤리 한 단지를 보고 [이름]님이 떠올랐습니다',ka:'이 말씀은 꼭 드리고 싶었어요. 제형 영상 속 [떠내는 클로즈업]은 보는 것만으로 즐겁습니다. [최근 영상]은 헤드폰을 끼고 봤는데, 하루 중 가장 편안한 1분이었어요.',kh:'그래서 홀리 히솝 세럼 30을 어서 소개해 드리고 싶었습니다. 크림처럼 보이지만 젤리처럼 탱글하고, 비타민 ACE 복합체 30%를 담았어요. 본품이 1.76 oz라 TSA 액체 기준에도 맞습니다.',kf:'스패출러로 뜨는 장면, 소리를 살린 영상, 기내 짐 싸는 날까지 가장 [이름]님다운 모습이면 됩니다. 연출은 모두 맡기겠습니다.'}];
let mI=0,mKo=false;
const mailParts=(c,ko)=>ko?[['','안녕하세요, [이름]님.'],['k1',c.ka],['k2',c.kh],['','한 단지 보내드릴 수 있다면 기쁘겠습니다. 정중히 부탁드릴 점은 두 가지예요.'],['k3','• 단지에서 처음 떠내는 장면을 담아 주세요\n• 제품을 제공받았다는 점을 영상과 캡션에 명확히 표기해 주세요'],['k4',c.kf],['','마음에 드신다면 배송지와 편하신 일정을 알려 주세요. 나머지는 제가 기쁜 마음으로 챙기겠습니다.'],['','따뜻한 마음과 감사를 담아,\n정수현 드림']]
 :[['','Dear [Name],'],['k1',c.a],['k2',c.h],['',"It would be our pleasure to send you a jar. We'd kindly ask for just two things:"],['k3','• Let your audience see the first scoop from the jar\n• Clearly disclose the gifted product in both the video and the caption'],['k4',c.f],['',"If this sounds lovely to you, simply reply with your shipping address and a timeline that feels comfortable. I'll happily take care of the rest."],['','With warmth and appreciation,\nSony']];
$('#who3').innerHTML=CR.map((c,i)=>`<button type="button" role="tab" data-i="${i}"><span class="ic">${ico(c.ic)}</span><span><b>${c.n}</b><small>${c.p}</small></span></button>`).join('');
function mailShow(){const c=CR[mI];$$('#who3 button').forEach((b,i)=>{b.classList.toggle('on',i===mI);b.setAttribute('aria-selected',i===mI)});
 $('#mTo').textContent=c.to;$('#mSub').textContent=mKo?c.ks:c.s;const el=$('#mBody');el.lang=mKo?'ko':'en';el.innerHTML=mailParts(c,mKo).map(([k,t],i)=>`<p style="--i:${i}">${k?`<mark class="${k}">`:''}${t.replace(/\n/g,'<br>').replace(/\[[^\]]+\]/g,m=>`<u>${m}</u>`)}${k?'</mark>':''}</p>`).join('');el.scrollTop=0;
 $('#mLang').textContent=mKo?'영문으로 보기':'한국어로 보기'}
$('#who3').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mI=+b.dataset.i;mailShow()}});
$('#mLang').onclick=()=>{mKo=!mKo;mailShow()};
$('#mCopy').onclick=async()=>{const c=CR[mI],t='Subject: '+(mKo?c.ks:c.s)+'\n\n'+mailParts(c,mKo).map(p=>p[1]).join('\n\n');let ok=true;
 try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();ok=document.execCommand('copy');a.remove()}
 const s=$('#mCopy span');s.textContent=ok?'복사했습니다':'복사하지 못했습니다';setTimeout(()=>s.textContent='메일 복사',1800)};
mailShow();
/* FLOW */
const ROWS=[['A · K-뷰티 루틴',4,'나이트 루틴으로 게시'],['B · 피부 톤 리뷰',3,'수령 확인, 2주 사용 뒤 촬영'],['C · 텍스처 ASMR',2,'배송지 확인 완료'],['D · 여행 필수템',1,'다음 주 출장, 일정 재확인']];
$('#shb').innerHTML=ROWS.map(r=>`<tr><td>${r[0]}</td>${[1,2,3,4].map(k=>`<td><i class="${k<=r[1]?'y':''}">${k<=r[1]?ico('check'):''}</i></td>`).join('')}<td>${r[2]}</td></tr>`).join('');
const fl4=$$('#fl4>div'),shr=$$('#shb tr');
function flowTick(now){const k=Math.floor(now/1400)%5;fl4.forEach((e,j)=>e.classList.toggle('on',j===k));shr.forEach((e,j)=>e.classList.toggle('on',4-ROWS[j][1]===3-k))}

/* LAB B: ladder, call, networking */
const lad=$$('#lad>div:not(.lh)');function ladTick(now){const k=Math.floor(now/1500)%4;lad.forEach((e,j)=>e.classList.toggle('on',j===k))}
const CALL=[[['a','안녕하세요, 컬컴입니다.'],['b','광고 전화인가요? 괜찮습니다.'],['c','광고로 오인해 통화 종료']],[['a','안녕하세요, ○○님 되시죠?'],['b','네, 맞는데요.'],['a','영어회화 스터디 컬컴 신촌점 문의하셔서 연락드렸습니다. 1분만 통화 가능하실까요?'],['c','상담 예약으로 연결']]];
function callShow(k){$$('.cbv .tg2 button').forEach(b=>b.classList.toggle('on',+b.dataset.c===k));$('#callb').className='bub2 c'+k;$('#callb').innerHTML=CALL[k].map((c,i)=>`<p class="${c[0]}" style="--i:${i}">${c[1]}</p>`).join('')}
callShow(1);$$('.cbv .tg2 button').forEach(b=>b.onclick=()=>callShow(+b.dataset.c));
const sim=$('#sim2'),sx=sim.getContext('2d'),SG=['#f6f4ef','#76b5a7','#deaa70','#8a5a3c','#4a7d70'];let sm=1,ag=[],met=new Set(),nextT=0,round=0,pairs=[],simW=0,simH=0;
function simReset(){met=new Set();round=0;nextT=0;pairs=[];$('#met').textContent=0;const an=[[.18,.26],[.52,.2],[.83,.3],[.3,.74],[.7,.76]];ag=Array.from({length:25},(_,i)=>{const g=i%5,t=Math.floor(i/5)*1.63+g;const hx=an[g][0]+Math.cos(t)*.06,hy=an[g][1]+Math.sin(t)*.13;return{g,hx,hy,x:hx,y:hy,tx:hx,ty:hy}})}
function simRound(){if(++round>7){simReset();round=1}const o=ag.map((_,i)=>i).sort(()=>Math.random()-.5);pairs=[];while(o.length>1){const a=o.pop();let k=o.findIndex(b=>ag[b].g!==ag[a].g&&!met.has(Math.min(a,b)+'_'+Math.max(a,b)));if(k<0)k=0;pairs.push([a,o.splice(k,1)[0],0])}
 const sp=pairs.map((_,i)=>[(i%4+.5)/4,(Math.floor(i/4)+.5)/3]).sort(()=>Math.random()-.5);pairs.forEach(([a,b],i)=>{const[x,y]=sp[i];ag[a].tx=x-.032;ag[b].tx=x+.032;ag[a].ty=ag[b].ty=y});if(o.length){ag[o[0]].tx=.5;ag[o[0]].ty=.5}}
function drawSim(now){if(!simW){const d=Math.min(devicePixelRatio||1,1.5);simW=sim.width=Math.round(sim.clientWidth*d);simH=sim.height=Math.round(sim.clientHeight*d);if(!simW)return}const w=simW,h=simH,x=sx,r=Math.min(w,h)*.036;x.clearRect(0,0,w,h);if(sm&&now>nextT){simRound();nextT=now+2300}
 ag.forEach(a=>{a.x+=((sm?a.tx:a.hx)-a.x)*.07;a.y+=((sm?a.ty:a.hy)-a.y)*.07});x.lineWidth=2;
 if(sm)pairs.forEach(p=>{const a=ag[p[0]],b=ag[p[1]];if(Math.abs(a.x-a.tx)+Math.abs(a.y-a.ty)+Math.abs(b.x-b.tx)+Math.abs(b.y-b.ty)<.03){if(!p[2]){p[2]=1;if(a.g!==b.g)met.add(Math.min(p[0],p[1])+'_'+Math.max(p[0],p[1]));$('#met').textContent=met.size}x.strokeStyle='#76b5a7';x.beginPath();x.arc((a.x+b.x)/2*w,a.y*h,r*2.7,0,7);x.stroke()}});
 else{x.strokeStyle='rgba(214,234,226,.35)';for(let i=0;i<25;i++)for(let j=i+5;j<25;j+=5){x.beginPath();x.moveTo(ag[i].x*w,ag[i].y*h);x.lineTo(ag[j].x*w,ag[j].y*h);x.stroke()}}
 ag.forEach(a=>{x.fillStyle=SG[a.g];x.beginPath();x.arc(a.x*w,a.y*h,r,0,7);x.fill()})}
simReset();$$('.simv .tg2 button').forEach(b=>b.onclick=()=>{sm=+b.dataset.m;$$('.simv .tg2 button').forEach(e=>e.classList.toggle('on',e===b));const k=ag;simReset();ag.forEach((a,i)=>{a.x=k[i].x;a.y=k[i].y})});
/* brochure */
const pad=n=>String(n).padStart(2,'0'),FLIP={brochure:Array.from({length:23},(_,i)=>`../thefounders/media/brochure/p-${pad(i+1)}.webp`),ebook:Array.from({length:17},(_,i)=>`../assets/ebook/p-${pad(i+1)}.jpg`)};
let fk='brochure',fi=0,ft=0;const pgs=$$('#spread .pg');
function flipShow(){const a=FLIP[fk],L=a[fi],R=a[fi+1];pgs[0].firstChild.src=L;pgs[0].dataset.full=L;pgs[1].style.visibility=R?'':'hidden';if(R){pgs[1].firstChild.src=R;pgs[1].dataset.full=R}$('#fcount').textContent=`${fi+1}${R?'–'+(fi+2):''} / ${a.length}`;[2,3].forEach(k=>{if(a[fi+k])new Image().src=a[fi+k]})}
function flipNext(){const a=FLIP[fk],tp=pgs[2];tp.firstChild.src=a[fi+1]||a[fi];tp.classList.remove('go');void tp.offsetWidth;tp.classList.add('go');fi=fi+2>=a.length?0:fi+2;setTimeout(flipShow,380)}
$$('#ftabs button').forEach(b=>b.onclick=()=>{fk=b.dataset.k;fi=0;ft=performance.now()+3000;$$('#ftabs button').forEach(x=>x.classList.toggle('on',x===b));flipShow()});

/* GALLERY */
const M='media/',IT={
 party:{v:'live-party.mp4',s:'live-party.webp',r:960/540,t:'네트워킹 행사 현장',d:'처음 만난 참석자들이 함께 어울리는 현장입니다.'},
 xmas:{v:'poster-christmas.mp4',s:'poster-christmas.webp',r:720/1110,t:'크리스마스 움직이는 포스터',d:'직접 제작해 지점 인스타그램에 올렸습니다. 3회차에 가장 많은 150명이 찾아 주셨습니다.'},
 live:{v:'live-christmas.mp4',s:'live-christmas.webp',r:540/584,t:'크리스마스 행사 현장',d:'교대표와 구역별 업무표로 운영한 3회차 현장입니다.'},
 dream:{s:'poster-dreamhouse.webp',r:864/1222,t:'드림하우스 테마 포스터',d:'지점 마스코트 고양이를 주인공으로 제작한 2회차 홍보물입니다.'},
 casino:{s:'poster-casino.webp',r:906/1400,t:'카지노 테마 포스터',d:'같은 마스코트로 이어 간 4회차 홍보물입니다.'},
 bro:{f:'../thefounders/media/brochure/p-01.webp',r:760/984,t:'영문 안내 브로슈어',d:'흩어져 있던 장학, 인턴십 정보를 23쪽으로 정리했습니다. 편집 툴은 Visme입니다.',pages:23},
 cover:{s:'herald-cover.webp',r:504/716,t:'영자신문사 매거진 No.81',d:'국장으로 발간한 2022년 12월호입니다.',pdf:'../thefounders/media/herald-81.pdf'},
 site:{s:'herald-site.webp',r:1400/811,t:'수습기자 모집 웹사이트',d:'모집 내용을 한곳에서 확인하도록 Wix로 만들었습니다.'}},
 CE=[['diploma','동국대학교 학위증','경제학과 졸업, 2026.08'],['opic','OPIc AL','2026.09 취득'],['sqld','SQLD','SQL 개발자, 2026.06 취득'],['lang-edu','외국어교육관리사 1급','컬쳐컴플렉스 평생교육원, 2026.03 (민간자격)'],['samsung','삼성금융아카데미 7기','삼성생명, 2025.01'],['uvic','캐나다 UVic 수료증','집중 영어 과정, 2023.07 – 08'],['intern','미국 인턴십 수료증','EducanSpire, 2022.01 – 02'],['award','글로벌 마케터 경진대회 최우수상','강릉원주대학교, 2021.12'],['pyeongchang','평창동계올림픽 통역 봉사','강릉역 영어 안내, 2018.02']];
const src=i=>i.f||M+i.s,keys=Object.keys(IT),rail=$('#rail');CE.forEach(c=>IT[c[0]]={s:`cert-${c[0]}.webp`,t:c[1],d:c[2]});
rail.innerHTML=keys.map(k=>{const i=IT[k];return`<button type="button" data-open="${k}" aria-label="${i.t} 크게 보기" style="--r:${i.r}">${i.v?`<video src="${M+i.v}" poster="${M+i.s}" muted loop playsinline preload="none"></video>`:`<img src="${src(i)}" alt="">`}</button>`}).join('');
$('#shelf').innerHTML=CE.map((c,i)=>`<button type="button" data-open="${c[0]}" style="--i:${i}"><span><img src="${M}cert-${c[0]}.webp" alt="" loading="lazy"></span><b>${c[1]}</b></button>`).join('');
const ri=[...rail.children],vids=ri.map(b=>b.querySelector('video'));let off=[],gCur=-1,gS=0;
function measure(){const h=mob()?VH*.36:VH*.56,mw=VW*(mob()?.8:.6);let x=0;off=[];ri.forEach((b,i)=>{const r=IT[keys[i]].r,w=Math.min(h*r,mw);b.style.width=w+'px';b.style.height=w/r+'px';x+=i?w/2+VW*(mob()?.1:.055):0;off.push(x);x+=w/2})}
function drawGal(t){const g=clamp((t-.03)/.94,0,1)*(ri.length-1);gS+=(g-gS)*.22;const i0=Math.floor(gS),f=gS-i0,cx=lerp(off[i0],off[Math.min(ri.length-1,i0+1)],ease(f)*.6+f*.4);
 ri.forEach((b,i)=>{const u=(off[i]-cx)/VW,a=Math.min(1.3,Math.abs(u)),vis=Math.abs(u)<.95;b.style.visibility=vis?'visible':'hidden';if(vis)b.style.transform=`translate(-50%,-50%) translate3d(${(u*VW*(1-a*.12)).toFixed(1)}px,0,${(-a*430).toFixed(1)}px) rotateY(${clamp(-u*62,-58,58).toFixed(2)}deg)`;const v=vids[i];if(v){const near=a<.55;if(near&&v.paused&&!reduce)v.play().catch(()=>{});else if(!near&&!v.paused)v.pause()}});
 $('#gBar').style.transform=`scaleX(${(gS/(ri.length-1)).toFixed(3)})`;const n=Math.round(gS);if(n!==gCur){gCur=n;const i=IT[keys[n]];$('#gT').textContent=i.t;$('#gD').textContent=i.d}}
const stopVids=()=>vids.forEach(v=>v&&!v.paused&&v.pause());
/* lightbox */
const dlg=$('#dlg');let page=1,it=null;
function lbShow(){const s=it.pages?`../thefounders/media/brochure/p-${pad(page)}.webp`:src(it);$('#dm').innerHTML=it.v?`<video src="${M+it.v}" poster="${M+it.s}" controls autoplay muted loop playsinline></video>`:`<img src="${s}" alt="${it.t}">`;$('#pn').textContent=`${page} / ${it.pages||1}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open],[data-full]');if(!b)return;it=b.dataset.open?IT[b.dataset.open]:{f:b.dataset.full,t:'브로슈어',d:''};page=1;$('#dh').textContent=it.t;$('#dp').textContent=it.d;$('#pgn').hidden=!it.pages;$('#da').hidden=!it.pdf;if(it.pdf)$('#da').href=it.pdf;lbShow();dlg.showModal()});
const turn=n=>{if(it?.pages){page=(page-1+n+it.pages)%it.pages+1;lbShow()}};$('#pv').onclick=()=>turn(-1);$('#nx').onclick=()=>turn(1);$('#dx').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>$('#dm').innerHTML='';dlg.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1);e.stopPropagation()};

/* icons, comments */
const IC={note:['M10 5h20v30H10z','M15 13h10M15 19h10M15 25h6'],board:['M5 7h30v19H5z','M20 26v5M13 35l7-6 7 6','M11 20l6-6 5 4 7-7'],chat:['M5 7h22v14H14l-6 5v-5H5z','M18 26h8l6 5v-5h3V13h-4'],ticket:['M4 12h32v5a3 3 0 0 0 0 6v5H4v-5a3 3 0 0 0 0-6z','M25 13v14'],loop:['M33 18A13.5 13.5 0 0 0 9 12M9 5v7h7','M7 22a13.5 13.5 0 0 0 24 6M31 35v-7h-7'],clock:['M20 5a15 15 0 1 1-.01 0z','M20 11v9l6 4'],doc:['M9 4h15l7 7v25H9z','M24 4v7h7','M14 21l4 4 8-8'],book:['M20 10C15 6 9 6 4 7v24c5-1 11-1 16 3 5-4 11-4 16-3V7c-5-1-11-1-16 3z','M20 10v24'],pen:['M6 34l3-10L27 6l7 7-18 18z','M23 10l7 7'],
 cap:['M3 15l17-8 17 8-17 8z','M10 19v10c6 5 14 5 20 0V19','M37 15v11'],bag:['M4 13h32v21H4z','M14 13V7h12v6','M4 22h32'],cup:['M12 6h16v10a8 8 0 0 1-16 0z','M12 9H5c0 7 3 9 7 9M28 9h7c0 7-3 9-7 9','M20 24v7M13 35h14v-4H13z'],globe:['M20 5a15 15 0 1 1-.01 0z','M5 20h30','M20 5c9 9 9 21 0 30-9-9-9-21 0-30']};
$$('[data-ic]').forEach(e=>{e.innerHTML=`<svg class="ic2" viewBox="0 0 40 40" aria-hidden="true">${IC[e.dataset.ic].map(d=>`<path pathLength="1" d="${d}"/>`).join('')}</svg><span>${e.innerHTML}</span>`});
const SAY=['햇살같이 환한 미소로 반겨주는, 늘 빛나는 사람','일을 찾아서 하는 적극적인 사람','정말 섬세하고 다정하면서 일잘러','You were always brightening the mood and fun to chat with','몸을 두, 세 개로 쪼갤 각오로 주어진 일을 다하려는 인상적인 조교','믿을 수 있는 조교님!','언제나 맑은 웃음과! 사람들을 편하게 해주려고 노력하는 모습이 좋았어요','늘 밝은 웃음으로 컬컴을 환하게 밝혀주는 햇살 같은 사람',
 '항상 밝고, 컬컴의 활기찬 분위기를 유지하는 데 핵심적인 역할을 했습니다','경청 및 공감을 잘 해줌! 또, 일 머리가 좋아서 누구보다 빠르게','Always super friendly, kind, welcoming. Someone I knew would be helpful!!','부담없이 곁을 내어주는 방법을 아는 사람','모르는 걸 물어봐도 친절하게 대답해주시는 좋은 분','주말 아침마다 기분좋게 인사해주는, 괜히 말 한 번이라도 더 걸고 싶었던 조교','늘 해피바이러스 뿜뿜한 러블리 조교','밝고 긍정적이고 에너지가 넘치는'];

[['#l1',0,5],['#l2',5,11],['#l3',11,16]].forEach(([q,a,b])=>{const li=h=>SAY.slice(a,b).map(t=>`<li${h?' aria-hidden="true"':''}>${t}</li>`).join('');$(q).innerHTML=li(0)+li(1)});
/* history blind */
const scr=$('#screen'),cordSvg=$('#cord'),cordL=$('#cordL'),cordH=$('#cordH'),sitEl=$('.hub .sit');let blind0=0,blindK=-1,cg=null;
function blind(now){if(!blind0){blind0=now;const c=cordSvg.getBoundingClientRect(),s=scr.getBoundingClientRect(),i=sitEl.getBoundingClientRect();cg=[s.left+18-c.left,s.top+14-c.top,i.left+i.width*.755-c.left,i.top+i.height*.168-c.top]}
 const k=reduce?1:ease(clamp((now-blind0-150)/1000,0,1));if(k===blindK)return;blindK=k;scr.style.setProperty('--k',k.toFixed(4));scr.classList.toggle('open',k>.9);const hy=cg[3]+(k>0&&k<1?Math.sin(now/70)*4+6:0);[['x1',cg[0]],['y1',cg[1]],['x2',cg[2]],['y2',hy]].forEach(a=>cordL.setAttribute(...a));cordL.style.strokeDashoffset=(-k*160).toFixed(1);cordH.setAttribute('cx',cg[2]);cordH.setAttribute('cy',hy)}
function blindReset(){blind0=0;blindK=-1;scr.style.setProperty('--k',0);scr.classList.remove('open')}
$$('.moonwin .bub').forEach(b=>b.innerHTML=Array.from({length:9},()=>{const s=6+Math.random()*18;return`<i style="left:${8+Math.random()*84}%;width:${s}px;height:${s}px;animation-duration:${6+Math.random()*6}s;animation-delay:${-Math.random()*10}s"></i>`}).join(''));

/* ================= WORLD ================= */
const sideX=s=>mob()?({hero:50,hub:16,L:16,R:16,P:16,C:50,none:50}[s]):({hero:72,hub:19,L:17,R:83,P:38,C:50,none:50}[s]);
const el=rooms.map((r,i)=>{const o={r,bg:r.querySelector('.bg'),ct:r.querySelector('.ct'),side:r.dataset.side,say:r.dataset.say,pose:r.dataset.pose,name:r.dataset.name,ox:((i*5+1)%8)/12*784};o.bg.src=`img/${i>=LABB?'labB':'lab'}-tile.webp`;return o});
let segs=[],total=0;
function build(){VW=innerWidth;VH=innerHeight;segs=[];let y=0;for(let i=0;i<N;i++){const len=(parseFloat(rooms[i].dataset.len)||1)*VH*.62*(i===0?.4:1);segs.push({type:'stay',i,y0:y,y1:y+len});y+=len;if(i<N-1){const k=rooms[i].dataset.move,ml=VH*({capsule:.8,door:1.35}[k]||(k.startsWith('turn')?.75:.65));segs.push({type:'move',i,kind:k,y0:y,y1:y+ml});y+=ml}}
 total=y;$('#spacer').style.height=(total+VH)+'px';window.__segs=segs;measure();simW=0;blind0=0;blindK=-1;gz=VH*(mob()?.25:.6);guide.style.height=gz+'px';guide.style.width=gz*600/1137+'px';force=true}
let gz=0,force=true;
const segAt=y=>{for(const s of segs)if(y<s.y1)return s;return segs[segs.length-1]};
/* navigation */
const map=$('#map');el.forEach((o,i)=>{if(i===0||i===LABB){const s=document.createElement('span');s.textContent=i?'LAB B':'LAB A';map.appendChild(s)}const b=document.createElement('button');b.type='button';b.title=o.name;b.setAttribute('aria-label',o.name);b.onclick=()=>glide(i);map.appendChild(b)});
const mapB=$$('#map button'),qn=$('#qn'),qnB=$('#qnBtn');
qn.innerHTML=[['시딩 데모 기획',1,5],['경험',6,10],['이력',11,13],['',14,14]].map(([g,a,b])=>(g?`<small>${g}</small>`:'')+el.slice(a,b+1).map((o,j)=>`<button type="button" data-r="${a+j}"><i>${pad(a+j)}</i>${o.name}</button>`).join('')).join('');
const qnSet=o=>{qn.classList.toggle('on',o);qnB.setAttribute('aria-expanded',o)};qnB.onclick=()=>qnSet(!qn.classList.contains('on'));qn.onclick=e=>{const b=e.target.closest('button');if(b){jumpTo(+b.dataset.r);qnSet(false)}};
const stayY=(i,f=.5)=>{const s=segs[i*2];return Math.round(s.y0+(s.y1-s.y0)*(i===0?0:i===GAL||i===3?.04:f))};
/* 다음 장면: 갤러리와 시간대 장면은 한 칸씩 넘어간다 */
function stops(){const o=[];el.forEach((e,i)=>{const s=segs[i*2],n=i===GAL?ri.length:i===3?NSC:1;for(let k=0;k<n;k++)o.push([i===GAL?s.y0+(s.y1-s.y0)*(.03+.94*k/(n-1)):i===3?s.y0+(s.y1-s.y0)*(k+.3)/n:stayY(i),i===GAL&&k?IT[keys[k]].t:i===3?scenes[k].t+' 사용 가이드':e.name,i===GAL&&k?s.y0+(s.y1-s.y0)*(.03+.94*(k-.5)/(n-1)):i===3?s.y0+(s.y1-s.y0)*k/n:s.y0])});return o}
const nb=$('#next');let run=0,nl='',stopL=[];
const nextStop=()=>stopL.find(s=>s[2]>tY+2);
function nextLabel(){const s=nextStop(),l=s?s[1]:'처음으로';if(l===nl)return;nl=l;$('#nn').textContent=l;nb.classList.toggle('up',!s);nb.setAttribute('aria-label',s?'다음 장면: '+l:l)}
function glideTo(y){cancelAnimationFrame(run);const a=scrollY,d=y-a,ms=reduce?1:clamp(Math.abs(d)*1.05,650,1900),t0=performance.now();(function f(t){const k=clamp((t-t0)/ms,0,1);scrollTo(0,a+d*ease(k));run=k<1?requestAnimationFrame(f):0})(t0)}
const glide=i=>Math.abs(i-(curStay<0?0:curStay))<=1?glideTo(stayY(i)):jumpTo(i);
nb.onclick=()=>{const s=nextStop();if(s)glideTo(s[0]);else jumpTo(0)};
['wheel','touchstart'].forEach(e=>addEventListener(e,()=>{if(run){cancelAnimationFrame(run);run=0}},{passive:true}));
addEventListener('keydown',e=>{if(dlg.open||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();nb.click()}if(e.key==='ArrowLeft'){e.preventDefault();const p=[...stopL].reverse().find(s=>s[0]<tY-14);if(p)glideTo(p[0])}if(e.key==='Escape')qnSet(false)});

let curStay=-1;
function near(i){el.forEach((o,j)=>o.r.classList.toggle('near',Math.abs(i-j)<=1))}
function onStay(i){if(i===curStay)return;curStay=i;near(i);const o=el[i];$('#locName').textContent=o.name;mapB.forEach((b,j)=>b.classList.toggle('on',j===i));$$('#qn button').forEach(b=>b.classList.toggle('on',+b.dataset.r===i));if(i!==HUB)blindReset();if(i!==GAL)stopVids();o.r.querySelectorAll('.rv').forEach(r=>r.classList.add('on'));o.r.classList.add('seen');talk(o.say||'');smileUntil=performance.now()+1400;if(o.pose==='bow')bowUntil=performance.now()+2200}
let shA=-1,shB=-1;function show(a,b){if(a===shA&&b===shB)return;shA=a;shB=b;el.forEach((o,i)=>{const on=i===a||i===b;o.r.classList.toggle('show',on);if(on)o.r.classList.add('near');o.r.style.cssText=''});rig.style.transform=''}
function layers(o,off){o.bg.style.transform=`translate3d(${(-o.ox/100*VH-off*.3-mx*12-VW*.05).toFixed(1)}px,${(-my*6).toFixed(1)}px,0)`;o.ct.style.transform=`translate3d(${(off*.05-mx*6).toFixed(1)}px,${(-my*4).toFixed(1)}px,0)`}
const rig=$('#rig'),fog=$('#fog'),portal=$('#portal'),doors=$('#doors'),leaves=$$('#doors .leaf'),track=$('#track'),belt=$('#track .belt i'),gate=$('#gate'),av=$('#av'),hint=$('#hint'),pathEl=$('#path');
let tY=scrollY,sY=tY,mx=0,my=0,tmx=0,tmy=0,lastT=0,walk=0,wf=0,lastProg=null,dir=1,beltX=0,smokeT=-1,burstT=-1;
const st=(e,p,v)=>{if(e['_'+p]!==v){e['_'+p]=v;e.style[p]=v}};
function jumpTo(i){cancelAnimationFrame(run);run=0;const y=stayY(i);scrollTo(0,y);tY=sY=y;lastProg=null}
addEventListener('scroll',()=>{tY=scrollY;hint.classList.toggle('off',tY>40);nextLabel()},{passive:true});
function drawPath(op,ph,grow){st(pathEl,'opacity',op);if(op<.01)return;const W=VW,H=VH,cx=W/2,yb=H*1.03,yt=H*.62,yh=yt-H*.09,wb=Math.max(W*.12,90),D=1+((yb-yh)/(yt-yh)-1)*grow,P=d=>[yh+(yb-yh)/d,wb/d],[ny,nw]=P(1),[fy,fw]=P(D);
 $('#pathP').setAttribute('points',`${cx-nw},${ny} ${cx+nw},${ny} ${cx+fw},${fy} ${cx-fw},${fy}`);$('#pathE1').setAttribute('points',`${cx-nw},${ny} ${cx-fw},${fy}`);$('#pathE2').setAttribute('points',`${cx+nw},${ny} ${cx+fw},${fy}`);let g='';for(let k=0;k<7;k++){const d=1+((k-ph*.4)%7+7)%7*(D-1)/7,[y,w]=P(d);g+=`M${cx-w} ${y}H${cx+w}`}$('#pathL').setAttribute('d',g)}
function frame(now){
 requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(100,lastT?now-lastT:16.7);lastT=now;
 const was=sY;sY=reduce?tY:lerp(sY,tY,1-Math.pow(1-.24,dt/16.7));if(Math.abs(sY-tY)<.5)sY=tY;if(Math.abs(sY-was)>.2)dir=Math.sign(sY-was);
 const pm=mx,pn=my,km=1-Math.pow(.92,dt/16.7);mx+=(tmx-mx)*km;my+=(tmy-my)*km;if(Math.abs(tmx-mx)<.003)mx=tmx;if(Math.abs(tmy-my)<.003)my=tmy;
 const seg=segAt(sY),t=clamp((sY-seg.y0)/(seg.y1-seg.y0),0,1),moved=force||sY!==was||mx!==pm||my!==pn,stay=seg.type==='stay';
 if(stay){const i=seg.i;if(i===3){if(now-scLock>1500){showScene(clamp(Math.floor(t*NSC),0,NSC-1));clockFrom(t)}hands()}else if(i===FLOW)flowTick(now);else if(i===LABB)ladTick(now);else if(i===SIM)drawSim(now);else if(i===BOOK&&now-ft>2800&&!dlg.open){ft=now;flipNext()}else if(i===GAL)drawGal(t);else if(i===HUB)blind(now)}
 let pz='talk',f=1;
 if(moved){force=false;let gx,gs=1,op=1,face=1,side,lift=0,back=-1,po=0,ph=0,pg=1,go=0,gX=0,fo=0,pr=0,dr=0;smokeT=burstT=-1;
  if(stay){const i=seg.i,o=el[i];show(i,-1);layers(o,0);onStay(i);side=o.side;gx=sideX(side);if(side==='hub'||side==='none')op=0}
  else{if(curStay!==-1){curStay=-1;hush();stopVids()}const a=seg.i,A=el[a],B=el[a+1],e=ease(t),k=seg.kind,xa=sideX(A.side),xb=sideX(B.side);show(a,a+1);gx=lerp(xa,xb,e);side=B.side;const as=A.r.style,bs=B.r.style;
   if(A.side==='none'||A.side==='hub')op=clamp((t-.55)/.3,0,1);if(B.side==='none'||B.side==='hub')op=Math.min(op,1-clamp(t/.35,0,1));
   if(k==='right'||k==='left'){const d=k==='right'?1:-1;as.transform=`translate3d(${-d*e*VW}px,0,0)`;bs.transform=`translate3d(${d*(1-e)*VW}px,0,0)`;layers(A,-d*e*VW);layers(B,d*(1-e)*VW);face=d;gX=d===1?(1-e)*VW:e*VW;go=Math.min(1,t/.12,(1-t)/.12)*op}
   else if(k==='door'){const o=ease(clamp((t-.42)/.26,0,1)),t3=clamp((t-.72)/.28,0,1),s=.86+.14*ease(clamp((t-.42)/.58,0,1)),zf=1+ease(t3)*.9,fl=(.5-.38*zf)*VW,ft=VH*.5-VH*.37*zf;
    as.zIndex=1;bs.zIndex=2;as.opacity=1-clamp(t/.1,0,1);as.transform='';layers(A,0);layers(B,0);bs.opacity=t>.4?1:0;bs.transform=`scale(${s})`;const lx=clamp((VW/2-(VW/2-fl)/s),0,VW),ty=clamp((VH/2-(VH/2-ft)/s),0,VH);bs.clipPath=t<.995?`inset(${ty.toFixed(0)}px ${lx.toFixed(0)}px 0 ${lx.toFixed(0)}px)`:'none';
    dr=clamp((t-.06)/.1,0,1)*(1-clamp((t3-.45)/.55,0,1));doors.style.transform=`scale(${zf})`;leaves[0].style.transform=`translate3d(${-o*101}%,0,0)`;leaves[1].style.transform=`translate3d(${o*101}%,0,0)`;
    smokeT=t;po=clamp((t-.5)/.05,0,1)*(1-clamp((t-.84)/.07,0,1));pg=ease(clamp((t-.5)/.12,0,1));ph=clamp((t-.45)/.45,0,1)*9;
    if(t<.4){gx=lerp(72,50,ease(t/.4));gs=1-ease(t/.4)*.2;if(mob())gx=50;face=-1}else if(t<.88){const p=clamp((t-.58)/.28,0,1);gx=50;gs=.8-.48*ease(p);lift=-52*ease(p);op=1-clamp((p-.72)/.28,0,1);back=t<.58?0:Math.floor(p*40)%16}else{gx=xb;op=clamp((t-.9)/.1,0,1)}}
   else if(k==='forward'){as.zIndex=2;bs.zIndex=1;as.transform=`scale(${1+e*.9})`;as.opacity=1-clamp((t-.2)/.4,0,1);bs.transform=`scale(${.72+.28*e})`;bs.opacity=clamp((t-.1)/.4,0,1);layers(A,0);layers(B,0);pr=Math.sin(t*Math.PI)*.8;portal.style.transform=`scale(${.5+e*2.6})`;gs=1-Math.sin(t*Math.PI)*.2;face=Math.abs(xb-xa)>8?Math.sign(xb-xa):1}
   else if(k==='turnR'||k==='turnL'){const d=k==='turnR'?1:-1,W2=VW/2;rig.style.transform=`translateZ(${-W2}px) rotateY(${-d*90*e}deg)`;as.transform=`translateZ(${W2}px)`;bs.transform=`rotateY(${d*90}deg) translateZ(${W2}px)`;layers(A,0);layers(B,0);face=d;gX=d===1?(1-e)*VW:e*VW;go=Math.min(1,t/.15,(1-t)/.15)}
   else{as.zIndex=1;bs.zIndex=2;as.opacity=1-clamp((t-.3)/.3,0,1);bs.opacity=clamp((t-.4)/.35,0,1);layers(A,0);layers(B,0);fo=Math.max(0,Math.sin(clamp((t-.1)/.8,0,1)*Math.PI))*.9;burstT=t}
   if(dir<0)face=-face;
   const prog=a+e;if(lastProg!==null){const dd=Math.abs(prog-lastProg)*VW*.85;walk+=dd;beltX-=dd*.9*(flip||1)}lastProg=prog;const step=Math.max(12,gz*.036);while(walk>step){walk-=step;wf=(wf+1)%20}
   setPose(back>=0?'b'+back:'w'+wf,back>=0?1:face)}
  if(stay)lastProg=null;
  const hero=side==='hero',base=mob()?(hero||side==='C'?1.06:1):(hero?1.215:side==='C'?.6:1);const S=gs*(stay?base:seg.kind==='door'?lerp(1.215,1,clamp(t/.4,0,1)):lerp(mob()?1:({hero:1.215,C:.6}[el[seg.i].side]||1),base,t));
  guide.style.transform=`translate3d(${(gx/100*VW).toFixed(1)}px,${(lift/100*gz).toFixed(1)}px,0) translateX(-50%) scale(${S.toFixed(3)})`;st(av,'transform',`scaleX(${flip})`);st(guide,'opacity',op);st(av,'pointerEvents',op>.5?'auto':'none');
  st(fog,'opacity',fo);st(portal,'opacity',pr);st(doors,'opacity',dr);st(gate,'opacity',go);if(go>0)gate.style.transform=`translate3d(${gX.toFixed(1)}px,0,0)`;drawPath(po,ph,pg);
  st(track,'opacity',side==='hub'&&stay?0:1);belt.style.transform=`translate3d(${(beltX%118).toFixed(1)}px,0,0)`;
  if(stay&&!mob()&&side!=='none'){const hub=side==='hub',cxp=hub?VW*.12:gx/100*VW,top=hub?VH*.17:VH*.944-gz*S*.985,L=clamp(cxp-bw/2,12,VW-bw-12);bubble.classList.add('head');bubble.style.transform=`translate3d(${L.toFixed(0)}px,${Math.max(58,top-bh-14).toFixed(0)}px,0)`;bubble.style.setProperty('--tx',clamp(cxp-L,26,bw-26)+'px')}else if(mob()){bubble.classList.remove('head');bubble.style.transform=''}
 }
 if(stay){const o=el[seg.i];if(now<waveUntil)pz='wave';else if(o.pose==='bow')pz=now<bowUntil?'bow':'happy';else if(now<smileUntil)pz='smile';else if(o.pose==='wave')pz='wave';f=pz==='talk'&&(o.side==='L'||o.side==='P')?-1:1;const pf=flip;setPose(pz,f);if(pf!==flip)st(av,'transform',`scaleX(${flip})`)}
 fxDraw(now)}

/* smoke and jelly burst: half resolution, only while a transition needs it */
const cv=$('#fx'),c2=cv.getContext('2d');let fw=0,fh=0,fxOn=false;const puffs=[0,1,2].map(n=>{const i=new Image();i.src=`img/smoke-${n}.webp`;return i}),blob=document.createElement('canvas');blob.width=blob.height=96;{const g=blob.getContext('2d'),r=g.createRadialGradient(34,34,0,48,48,47);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(.28,'rgba(214,234,226,.85)');r.addColorStop(.75,'rgba(118,181,167,.6)');r.addColorStop(1,'rgba(82,148,134,.05)');g.fillStyle=r;g.beginPath();g.arc(48,48,47,0,7);g.fill()}
const smoke=Array.from({length:30},(_,i)=>({s:i%2?1:-1,sp:.35+Math.random()*.9,r:50+Math.random()*70,d:Math.random(),y:.5+Math.random()*.5,rot:Math.random()*6,n:i%3})),caps=Array.from({length:34},()=>({a:Math.random()*6.28,sp:.3+Math.random(),r:6+Math.random()*30,d:Math.random()}));
function fxDraw(now){const on=!reduce&&(smokeT>.38&&smokeT<1||burstT>=0);if(!on){if(fxOn){fxOn=false;cv.style.display='none'}return}if(!fxOn){fxOn=true;cv.style.display='block';fw=cv.width=VW>>1;fh=cv.height=VH>>1}c2.clearRect(0,0,fw,fh);
 if(smokeT>.38){const k0=(smokeT-.38)/.62;smoke.forEach(p=>{const k=clamp(k0*1.3-p.d*.3,0,1);if(k<=0||k>=1)return;const im=puffs[p.n];if(!im.complete)return;const r=p.r*(1+k*1.7)*.6;c2.globalAlpha=Math.sin(k*Math.PI)*.6;c2.setTransform(Math.cos(p.rot+k),Math.sin(p.rot+k),-Math.sin(p.rot+k),Math.cos(p.rot+k),fw/2+p.s*k*fw*.5*p.sp,fh*p.y-k*fh*.12);c2.drawImage(im,-r,-r*.7,r*2,r*1.4)});c2.setTransform(1,0,0,1,0,0);c2.globalAlpha=1}
 if(burstT>=0){const ox=fw*.5,oy=fh*.6;c2.globalAlpha=1-clamp((burstT-.7)/.3,0,1);caps.forEach(c=>{const k=clamp(burstT*1.6-c.d*.4,0,1);if(k<=0)return;const D=k*Math.max(fw,fh)*.8*c.sp,r=c.r*(.4+k*1.3)*.6;c2.drawImage(blob,ox+Math.cos(c.a)*D-r,oy+Math.sin(c.a)*D*.7-k*fh*.2-r,r*2,r*2)});c2.globalAlpha=1}}
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tmx=e.clientX/VW*2-1;tmy=e.clientY/VH*2-1},{passive:true});
const hellos=['반갑습니다! 천천히 둘러보세요.','위쪽 점이나 바로가기를 누르면 원하는 장면으로 이동합니다.','오른쪽 아래 버튼으로 다음 장면을 볼 수 있어요.'];let hi=0;
av.onclick=()=>{waveUntil=performance.now()+1600;talk(hellos[hi++%hellos.length]);force=true};
build();near(0);stopL=stops();nextLabel();flipShow();
let rT;addEventListener('resize',()=>{if(innerWidth===VW&&Math.abs(innerHeight-VH)<120&&mob())return;clearTimeout(rT);rT=setTimeout(()=>{const p=tY/(total||1);build();stopL=stops();const y=p*total;scrollTo(0,y);tY=sY=y;curStay=-1},150)});
requestAnimationFrame(frame);
})();
