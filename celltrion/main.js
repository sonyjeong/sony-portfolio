(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
let VW=innerWidth,VH=innerHeight;const mob=()=>VW<=820;
const ico=n=>`<svg class="i"><use href="#i-${n}"/></svg>`;
const rooms=$$('.room'),N=rooms.length,LABB=7,FLOW=6,GAL=11,HUB=12,SIM=9,BOOK=10,MO=2,ROAD=4,MAIL=5;

/* ================= AVATAR: one small canvas, redrawn only when the pose changes ================= */
const avC=$('#avc'),ax=avC.getContext('2d'),guide=$('#guide'),FR={};avC.width=600;avC.height=1137;
let movedAt=-1e9;
const POSES={wave:'pose-wave',talk:'pose-talk',smile:'pose-smile',bow:'pose-bow',happy:'pose-happy'};for(let i=0;i<20;i++)POSES['w'+i]='walkv-'+i;for(let i=0;i<16;i++)POSES['b'+i]='backv-'+i;
let pose='',flip=1,drawn='';
/* frames arrive at the size they are shown and touch the GPU one by one while nothing moves, so the first walk does not stutter */
const warmQ=[],wc=document.createElement('canvas').getContext('2d');wc.canvas.width=wc.canvas.height=2;setInterval(()=>{if(warmQ.length&&!document.hidden&&performance.now()-movedAt>400)wc.drawImage(warmQ.shift(),0,0,2,2)},70);
const load=async k=>{const im=new Image();im.src=`img/${POSES[k]}.webp`;try{await im.decode();if(window.createImageBitmap){const w=Math.min(600,Math.max(avC.width,240)),o={resizeWidth:w,resizeHeight:Math.round(w*1137/600),resizeQuality:'high'};FR[k]=await createImageBitmap(im,o).catch(()=>im);warmQ.push(FR[k])}else FR[k]=im}catch(e){return}if(k===pose)paint()};
(async()=>{await Promise.all(['wave','smile','talk'].map(load));
 /* every fourth step of both walks first, so a walk is never missing on a slow line */
 const q=Object.keys(POSES).filter(k=>!FR[k]),n=k=>/^[wb]\d/.test(k)?+k.slice(1)%4?(+k.slice(1)%2?3:2):0:1;q.sort((a,b)=>n(a)-n(b));await Promise.all([0,1,2,3,4].map(async()=>{while(q.length)await load(q.shift())}))})();
const near4=k=>{const m=/^([wb])(\d+)$/.exec(k);if(!m)return;const N=m[1]==='w'?20:16;for(let d=1;d<=N/2;d++)for(const j of[+m[2]-d,+m[2]+d]){const c=m[1]+(j+N)%N;if(FR[c])return c}};
function paint(){const k=FR[pose]?pose:near4(pose),f=FR[k];if(!f||drawn===k)return;drawn=k;document.documentElement.classList.remove('noav');const w=avC.width,h=avC.height;ax.clearRect(0,0,w,h);ax.imageSmoothingQuality='high';ax.drawImage(f,0,0,w,h)}
function setPose(k,f){if(f!==undefined)flip=f;if(k===pose)return;pose=k;paint()}
let smileUntil=0,waveUntil=0,bowUntil=0;setInterval(()=>{if(!reduce)smileUntil=performance.now()+1500},6500);

const bubble=$('#dialog'),say=$('#say'),rest=$('#rest');let typing=null,bw=0,bh=0;
function talk(t){clearInterval(typing);bubble.classList.toggle('hide',!t);if(!t)return;say.textContent='';rest.textContent=t;bubble.style.width=!mob()&&curStay===3?'17vw':'';bw=bubble.offsetWidth;bh=bubble.offsetHeight;
 if(reduce){say.textContent=t;rest.textContent='';return}let i=0;typing=setInterval(()=>{i+=2;say.textContent=t.slice(0,i);rest.textContent=t.slice(i);if(i>=t.length)clearInterval(typing)},50)}
function hush(){clearInterval(typing);bubble.classList.add('hide')}
/* green neon tube with running light, and two lotus lamps clipped on it */
$$('.emb').forEach((e,n)=>{const pt=(k,L,w)=>`<path transform="rotate(${k})" d="M0 0C${-w} ${-L*.35} ${-w*.8} ${-L*.8} 0 ${-L}C${w*.8} ${-L*.8} ${w} ${-L*.35} 0 0Z"/>`,
 lamp=(deg,s)=>{const a=deg*Math.PI/180;return`<g transform="translate(${(50+Math.cos(a)*45).toFixed(2)} ${(50+Math.sin(a)*45+s*4).toFixed(2)}) scale(${s})"><circle class="halo" r="13" cy="-4" fill="url(#ph${n})"/><g class="lamp">${[-78,78,-52,52,-26,26,0].map((k,i)=>pt(k,i<2?9:i<4?10.5:i<6?11.5:12,3)).join('')}</g></g>`};
 const mk=(cls,h)=>{const v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('class',cls);v.setAttribute('viewBox','0 0 100 100');v.setAttribute('aria-hidden','true');v.innerHTML=h;return v},c='cx="50" cy="50" r="45"',beam=document.createElement('i');beam.className='beam';
 e.querySelector('.puff').after(mk('neon',[[7,.1],[5.4,.14],[3.8,.24]].map(([w,o])=>`<circle ${c} stroke="#3dff2b" stroke-width="${w}" opacity="${o}"/>`).join('')+`<circle ${c} stroke="#2fe62a" stroke-width="2"/><circle ${c} stroke="#eaffdf" stroke-width=".75"/>`),beam,mk('neon lamps',`<defs><radialGradient id="ph${n}"><stop offset="0" stop-color="#ff5fa2" stop-opacity=".8"/><stop offset="1" stop-color="#ff5fa2" stop-opacity="0"/></radialGradient></defs>${lamp(-38,1)}${lamp(146,.72)}`))});
/* ================= DATA ================= */
/* ROADMAP: two steps, lit one after the other while scrolling */
const scenes=[{t:'STEP 1'},{t:'STEP 2'}],NSC=2,rdA=$$('#rd article'),rdM=$('#rd .mid');let scCur=-1;
function showScene(i){if(i===scCur)return;scCur=i;rdA.forEach((e,k)=>e.classList.toggle('on',k===i));rdM.classList.toggle('on',i===1)}showScene(0);
/* LOTUS */
{let h='<defs><linearGradient id="lp" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3f6"/><stop offset="1" stop-color="#e57a9b"/></linearGradient><linearGradient id="lq" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff8fa"/><stop offset="1" stop-color="#f3b4c9"/></linearGradient><radialGradient id="ls" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f7c9d7"/><stop offset="1" stop-color="#dd6e92"/></radialGradient></defs>';
 const P=(a,L,w,f)=>`<path d="M0 0C${-w} ${-L*.35} ${-w*.8} ${-L*.8} 0 ${-L}C${w*.8} ${-L*.8} ${w} ${-L*.35} 0 0Z" transform="rotate(${a})" fill="url(#${f})" stroke="#fff" stroke-width="1.6"/>`;
 h+='<path d="M150 330C146 360 154 385 150 418" stroke="#7a9a5c" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="150" cy="334" rx="112" ry="17" fill="#8fae6d"/><g transform="translate(150 330)">'+[-84,84,-63,63,-42,42,-21,21,0].map(a=>P(a,150,42,'lq')).join('')+[-54,54,-36,36,-18,18,0].map(a=>P(a,130,37,'lp')).join('')+[-26,26,0].map(a=>P(a,98,31,'lq')).join('')+'</g><g class="drop"><circle cx="150" cy="96" r="46" fill="url(#ls)" stroke="#fff" stroke-width="2"/><path d="M136 70C164 82 136 96 164 108S136 122 150 128M164 70C136 82 164 96 136 108S164 122 150 128" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>';$('#lotus').innerHTML=h}
/* OUTREACH */
const CR=[
 {ic:'cart',n:'온라인 마켓플레이스',p:'검색과 리뷰로 제품을 고르는 고객',to:'[Buyer Name], Beauty Category Manager',
  s:'A different origin for PDRN: Hanskin from Korea',
  a:'I noticed that [Marketplace] has been widening its [K-beauty skincare selection]. Shoppers who compare products online often look for one clear reason to choose, and I believe the origin of an ingredient can be that reason.',
  h:'You may already carry PDRN skincare. Hanskin, a brand of Celltrion Skincure, offers a different origin: Ara Lotus PDRN, a patented ingredient that began with research on Korean lotus seeds dating back about 760 years. The line focuses on tone care and radiance.',
  f:'May I ask which skin concerns your shoppers search for most, and what information helps them decide?',
  k3:'• A one-page summary of the ingredient and its origin\n• Product details written for an online listing',
  ks:'PDRN의 다른 시작, 한국의 한스킨을 소개합니다',ka:'[마켓플레이스]가 [K-뷰티 스킨케어 구성]을 넓혀 가고 계신 점을 보았습니다. 온라인에서 제품을 비교하는 고객에게는 선택할 분명한 이유가 필요하고, 원료의 유래가 그 이유가 될 수 있다고 생각합니다.',kh:'이미 PDRN 제품을 취급하고 계실 수 있습니다. 셀트리온스킨큐어의 브랜드 한스킨은 유래가 다릅니다. 약 760년 전 한국 연꽃 씨앗 연구에서 시작된 특허 원료, 아라연꽃 PDRN을 담았으며 톤 케어와 광채에 집중한 라인입니다.',kf:'고객이 가장 많이 검색하는 피부 고민과, 구매를 결정하는 데 도움이 되는 정보는 무엇인지 여쭙고 싶습니다.',kk:'• 원료와 유래를 정리한 한 장 요약\n• 온라인 상세페이지에 맞춘 제품 정보'},
 {ic:'bag',n:'뷰티 편집숍',p:'새로운 브랜드와 이야기를 찾는 고객',to:'[Buyer Name], Skincare Buyer',
  s:'A Korean lotus story for your skincare shelf',
  a:'Your [K-beauty shelf] introduces brands through their stories, not only their prices. That is why I thought of [Store Name] first.',
  h:'Hanskin is a skincare brand of Celltrion Skincure. Its PDRN line is built on Ara Lotus PDRN, a patented ingredient that began with research on lotus seeds from the Goryeo dynasty, about 760 years ago. It gives your team a story that is easy to tell and a clear focus: tone care and radiance.',
  f:'What do your customers usually ask when they meet a new K-beauty brand? Your answer would help me prepare the right material.',
  k3:'• A short brand and ingredient story for store staff\n• A comparison with the PDRN products you already carry',
  ks:'귀사의 스킨케어 매대에 어울리는 한국 연꽃 이야기',ka:'귀사의 [K-뷰티 매대]는 가격에 그치지 않고 브랜드의 이야기를 함께 소개하고 있습니다. 그래서 [매장명]을 가장 먼저 떠올렸습니다.',kh:'한스킨은 셀트리온스킨큐어의 스킨케어 브랜드입니다. PDRN 라인에는 약 760년 전 고려 시대 연꽃 씨앗 연구에서 시작된 특허 원료, 아라연꽃 PDRN을 담았습니다. 매장에서 전하기 쉬운 이야기와 톤 케어, 광채라는 분명한 방향을 갖추고 있습니다.',kf:'고객이 새로운 K-뷰티 브랜드를 만났을 때 주로 무엇을 물어보시나요? 답변을 주시면 꼭 필요한 자료로 준비하겠습니다.',kk:'• 매장 직원용 브랜드와 원료 소개\n• 현재 취급하시는 PDRN 제품과의 비교 자료'},
 {ic:'building',n:'약국 체인',p:'성분과 신뢰를 먼저 살피는 고객',to:'[Buyer Name], Dermocosmetics Manager',
  s:'Skincare with a clear ingredient origin, from Celltrion Skincure',
  a:'Customers who buy skincare at [Pharmacy Name] tend to read the label first. For them, where an ingredient comes from matters as much as the brand name.',
  h:'Celltrion Skincure develops skincare on the basis of its parent group\'s biotechnology. Its brand Hanskin uses Ara Lotus PDRN, a patented ingredient derived from Korean lotus. The line is a cosmetic range for tone care and radiance, and we would present it only within cosmetic claims.',
  f:'Which documents do you need at the first review? I would like to prepare them before we speak.',
  k3:'• Ingredient list and origin summary\n• Label information to check against local rules',
  ks:'원료의 유래가 분명한 스킨케어, 셀트리온스킨큐어를 소개합니다',ka:'[약국명]에서 스킨케어를 구매하는 고객은 성분표를 먼저 살피시는 편입니다. 이분들께는 브랜드 이름만큼 원료의 출처가 중요합니다.',kh:'셀트리온스킨큐어는 모기업의 바이오 기술을 토대로 스킨케어를 만듭니다. 브랜드 한스킨은 한국 연꽃에서 유래한 특허 원료, 아라연꽃 PDRN을 사용합니다. 톤 케어와 광채를 위한 화장품이며, 화장품으로 표현할 수 있는 범위 안에서만 소개해 드리겠습니다.',kf:'첫 검토 때 어떤 서류가 필요하신지요? 말씀 나누기 전에 미리 준비하겠습니다.',kk:'• 전성분과 원료 유래 요약\n• 현지 규정 확인을 위한 라벨 정보'}];
let mI=0,mKo=false;
const mailParts=(c,ko)=>ko?[['','안녕하세요, [이름] 님.'],['k1',c.ka],['k2',c.kh],['','검토에 도움이 되시도록 두 가지 자료를 준비하겠습니다.'],['k3',c.kk],['k4',c.kf],['','편하신 때에 답장을 주시면 신속히 회신드리겠습니다.'],['','감사합니다.\n정수현 드림']]
 :[['','Dear [Name],'],['k1',c.a],['k2',c.h],['','To support your review, I would be glad to prepare two things:'],['k3',c.k3],['k4',c.f],['','Please reply whenever it is convenient, and I will get back to you promptly.'],['','Kind regards,\nSony Jeong']];
$('#who3').innerHTML=CR.map((c,i)=>`<button type="button" role="tab" data-i="${i}"><span class="ic">${ico(c.ic)}</span><span><b>${c.n}</b><small>${c.p}</small></span></button>`).join('');
/* the whole mail stays visible: shrink the text slightly until it fits */
function fitMail(){const e=$('#mBody');e.style.fontSize='';if(mob()||!e.clientHeight)return;let f=parseFloat(getComputedStyle(e).fontSize);while(e.scrollHeight>e.clientHeight+1&&f>12)e.style.fontSize=(f-=.25)+'px'}
function mailShow(){const c=CR[mI];$$('#who3 button').forEach((b,i)=>{b.classList.toggle('on',i===mI);b.setAttribute('aria-selected',i===mI)});
 $('#mTo').textContent=c.to;$('#mSub').textContent=mKo?c.ks:c.s;const el=$('#mBody');el.lang=mKo?'ko':'en';el.innerHTML=mailParts(c,mKo).map(([k,t],i)=>`<p style="--i:${i}">${k?`<mark class="${k}">`:''}${t.replace(/\n/g,'<br>').replace(/\[[^\]]+\]/g,m=>`<u>${m}</u>`)}${k?'</mark>':''}</p>`).join('');el.scrollTop=0;fitMail();
 $('#mLang').textContent=mKo?'영문으로 보기':'한국어로 보기'}
const ATT={'':['영업에 임하는 태도','결정을 주저하시는 이유를 세심히 여쭙고, 필요한 답을 준비해 드리겠습니다'],k1:['1 · 바이어 상황','제품 소개에 앞서, 바이어의 매장과 고객을 살폈다는 점을 전합니다'],k2:['2 · 제품과 원료','바이어의 고객에게 맞는 이유로 아라연꽃 PDRN의 유래를 설명합니다'],k3:['3 · 함께 드릴 자료','검토에 필요한 자료를 미리 준비해 확인하실 수고를 덜어 드립니다'],k4:['4 · 먼저 여쭙는 질문','결정을 주저하시는 이유를 세심히 여쭙고, 필요한 답을 준비해 드리겠습니다']};
let tag='';function tagSet(k){tag=k;$('.mailc').dataset.tag=k;$$('#mlg button').forEach(b=>{b.classList.toggle('on',b.dataset.k===k);b.setAttribute('aria-pressed',b.dataset.k===k)});const a=$('#att');a.dataset.k=k;a.innerHTML=`<small>${ATT[k][0]}</small><p>${ATT[k][1]}</p>`;const m=k&&$('#mBody mark.'+k),e=$('#mBody');if(m&&e.scrollHeight>e.clientHeight+2)e.scrollTo({top:m.offsetTop-e.offsetTop-10,behavior:'smooth'})}
$('#mlg').onclick=e=>{const b=e.target.closest('button');if(b)tagSet(tag===b.dataset.k?'':b.dataset.k)};tagSet('');
$('#who3').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mI=+b.dataset.i;mailShow()}});
$('#mLang').onclick=()=>{mKo=!mKo;mailShow()};
$('#mCopy').onclick=async()=>{const c=CR[mI],t='Subject: '+(mKo?c.ks:c.s)+'\n\n'+mailParts(c,mKo).map(p=>p[1]).join('\n\n');let ok=true;
 try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();ok=document.execCommand('copy');a.remove()}
 const s=$('#mCopy span');s.textContent=ok?'복사했습니다':'복사하지 못했습니다';setTimeout(()=>s.textContent='메일 복사',1800)};
mailShow();
/* FLOW */
const ROWS=[['A사','온라인몰',3,'원료 유래 자료 요청','한 장 요약 전달'],['B사','뷰티 편집숍',3,'기존 PDRN과 차이','비교 자료 보완'],['C사','약국 체인',2,'회신 대기','일주일 뒤 재연락'],['D사','온라인몰',1,'자료 준비 중','리뷰 분류 마무리']],FST=[[0,2],[2,3],[3,4],[4,6],[6,7]];
$('#shb').innerHTML=ROWS.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td>${[1,2,3].map(k=>`<td><i class="${k<=r[2]?'y':''}">${k<=r[2]?ico('check'):''}</i></td>`).join('')}<td>${r[3]}</td><td>${r[4]}</td></tr>`).join('');
const fl4=$$('#fl4>div');
const shd=$$('.sheet tr');function flowTick(now){const k=Math.floor(now/1500)%5;fl4.forEach((e,j)=>e.classList.toggle('on',j===k));shd.forEach(r=>[...r.children].forEach((c,j)=>c.classList.toggle('on',j>=FST[k][0]&&j<FST[k][1])))}

/* LAB B: ladder, call, networking */
const lad=$$('#lad>div:not(.lh)');function ladTick(now){const k=Math.floor(now/1500)%4;lad.forEach((e,j)=>e.classList.toggle('on',j===k))}
const CALL=[[['a','안녕하세요, 컬컴입니다.'],['b','광고 전화인가요? 괜찮습니다.'],['c','광고로 오인해 통화 종료']],[['a','안녕하세요, ○○님 되시죠?'],['b','네, 맞는데요.'],['a','영어회화 스터디 컬컴 신촌점 문의하셔서 연락드렸습니다. 1분만 통화 가능하실까요?'],['c','상담 예약으로 연결']]];
function callShow(k){$$('.cbv .tg2 button').forEach(b=>b.classList.toggle('on',+b.dataset.c===k));$('#callb').className='bub2 c'+k;$('#callb').innerHTML=CALL[k].map((c,i)=>`<p class="${c[0]}" style="--i:${i}">${c[1]}</p>`).join('')}
callShow(1);$$('.cbv .tg2 button').forEach(b=>b.onclick=()=>callShow(+b.dataset.c));
const sim=$('#sim2'),sx=sim.getContext('2d'),SG=['#1e2226','#e57a9b','#7ac143','#b9a5a9','#d4a59a'];let sm=1,ag=[],met=new Set(),nextT=0,round=0,pairs=[],simW=0,simH=0;
function simReset(){met=new Set();round=0;nextT=0;pairs=[];$('#met').textContent=0;const an=[[.18,.26],[.52,.2],[.83,.3],[.3,.74],[.7,.76]];ag=Array.from({length:25},(_,i)=>{const g=i%5,t=Math.floor(i/5)*1.63+g;const hx=an[g][0]+Math.cos(t)*.06,hy=an[g][1]+Math.sin(t)*.13;return{g,hx,hy,x:hx,y:hy,tx:hx,ty:hy}})}
function simRound(){if(++round>7){simReset();round=1}const o=ag.map((_,i)=>i).sort(()=>Math.random()-.5);pairs=[];while(o.length>1){const a=o.pop();let k=o.findIndex(b=>ag[b].g!==ag[a].g&&!met.has(Math.min(a,b)+'_'+Math.max(a,b)));if(k<0)k=0;pairs.push([a,o.splice(k,1)[0],0])}
 const sp=pairs.map((_,i)=>[(i%4+.5)/4,(Math.floor(i/4)+.5)/3]).sort(()=>Math.random()-.5);pairs.forEach(([a,b],i)=>{const[x,y]=sp[i];ag[a].tx=x-.032;ag[b].tx=x+.032;ag[a].ty=ag[b].ty=y});if(o.length){ag[o[0]].tx=.5;ag[o[0]].ty=.5}}
function drawSim(now){if(!simW){const d=Math.min(devicePixelRatio||1,1.5);simW=sim.width=Math.round(sim.clientWidth*d);simH=sim.height=Math.round(sim.clientHeight*d);if(!simW)return}const w=simW,h=simH,x=sx,r=Math.min(w,h)*.036;x.clearRect(0,0,w,h);if(sm&&now>nextT){simRound();nextT=now+2300}
 ag.forEach(a=>{a.x+=((sm?a.tx:a.hx)-a.x)*.07;a.y+=((sm?a.ty:a.hy)-a.y)*.07});x.lineWidth=2;
 if(sm)pairs.forEach(p=>{const a=ag[p[0]],b=ag[p[1]];if(Math.abs(a.x-a.tx)+Math.abs(a.y-a.ty)+Math.abs(b.x-b.tx)+Math.abs(b.y-b.ty)<.03){if(!p[2]){p[2]=1;if(a.g!==b.g)met.add(Math.min(p[0],p[1])+'_'+Math.max(p[0],p[1]));$('#met').textContent=met.size}x.strokeStyle='#26272b';x.beginPath();x.arc((a.x+b.x)/2*w,a.y*h,r*2.7,0,7);x.stroke()}});
 else{x.strokeStyle='rgba(60,60,58,.28)';for(let i=0;i<25;i++)for(let j=i+5;j<25;j+=5){x.beginPath();x.moveTo(ag[i].x*w,ag[i].y*h);x.lineTo(ag[j].x*w,ag[j].y*h);x.stroke()}}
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
const CEI={diploma:'동국대학교',opic:'ACTFL',sqld:'한국데이터산업진흥원','lang-edu':'컬쳐컴플렉스 평생교육원',samsung:'삼성생명',uvic:'University of Victoria',intern:'EducanSpire',award:'국립강릉원주대학교 LINC+ 사업단',pyeongchang:''};
$('#shelf').innerHTML=CE.map((c,i)=>`<button type="button" data-open="${c[0]}" style="--i:${i}"><span><img src="${M}cert-${c[0]}.webp" alt="" loading="lazy"></span><b>${c[1]}</b>${CEI[c[0]]?`<small>${CEI[c[0]]}</small>`:''}</button>`).join('');
const ri=[...rail.children],vids=ri.map(b=>b.querySelector('video'));let off=[],gCur=-1,gS=0;
function measure(){const h=mob()?VH*.36:VH*.56,mw=VW*(mob()?.8:.6);let x=0;off=[];ri.forEach((b,i)=>{const r=IT[keys[i]].r,w=Math.min(h*r,mw);b.style.width=w+'px';b.style.height=w/r+'px';x+=i?w/2+VW*(mob()?.1:.055):0;off.push(x);x+=w/2})}
function drawGal(t){const g=clamp((t-.03)/.94,0,1)*(ri.length-1);gS+=(g-gS)*.22;const i0=Math.floor(gS),f=gS-i0,cx=lerp(off[i0],off[Math.min(ri.length-1,i0+1)],ease(f)*.6+f*.4);
 ri.forEach((b,i)=>{const u=(off[i]-cx)/VW,a=Math.min(1.3,Math.abs(u)),vis=Math.abs(u)<.95;b.style.visibility=vis?'':'hidden';if(vis)b.style.transform=`translate(-50%,-50%) translate3d(${(u*VW*(1-a*.12)).toFixed(1)}px,0,${(-a*430).toFixed(1)}px) rotateY(${clamp(-u*62,-58,58).toFixed(2)}deg)`;const v=vids[i];if(v){const near=a<.55;if(near&&v.paused&&!reduce)v.play().catch(()=>{});else if(!near&&!v.paused)v.pause()}});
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
const scr=$('#screen'),cordSvg=$('#cord'),cordL=$('#cordL'),cordH=$('#cordH');let blind0=0,blindK=-1,cg=null;
function blind(now){if(!blind0){blind0=now;/* the cord hangs in the empty track right of the screen, never over her */const x=VW-(mob()?6:13),y=scr.offsetTop;cg=[x,y+14,x,y+scr.offsetHeight*.4]}
 const k=reduce?1:ease(clamp((now-blind0-150)/1000,0,1));if(k===blindK)return;blindK=k;scr.style.setProperty('--k',k.toFixed(4));scr.classList.toggle('open',k>.9);const hy=cg[3]-(1-k)*VH*.16+(k>0&&k<1?Math.sin(now/70)*3:0);[['x1',cg[0]],['y1',cg[1]],['x2',cg[2]],['y2',hy]].forEach(a=>cordL.setAttribute(...a));cordL.style.strokeDashoffset=(-k*160).toFixed(1);cordH.setAttribute('cx',cg[2]);cordH.setAttribute('cy',hy)}
function blindReset(){blind0=0;blindK=-1;scr.style.setProperty('--k',0);scr.classList.remove('open')}

/* ================= WORLD ================= */
/* which way the camera travels from room i to i+1 (1 right, -1 left): panels and walk follow it */
/* +1: she travels right, -1: left. Taken from where she really stands in the two rooms; the wall behind her pans by the same table */
let WAY=[];const FREE=s=>s!=='none'&&s!=='hub';
const sideX=s=>mob()?({hero:50,hub:16,L:16,R:16,P:16,C:50,none:50}[s]):({hero:83,hub:19,L:17,R:83,P:34,C:50,none:83}[s]);
const el=rooms.map((r,i)=>({r,ct:r.querySelector('.ct'),side:r.dataset.side,say:r.dataset.say,pose:r.dataset.pose,name:r.dataset.name}));
let segs=[],total=0,PANW=0;
const panAt=P=>{let v=0;for(let i=1;i<N-1&&i<P;i++)v+=WAY[i]*Math.min(1,P-i);return v};
function build(){VW=innerWidth;VH=innerHeight;WAY=el.map((o,i)=>{const n=el[i+1];return n&&i&&FREE(o.side)&&FREE(n.side)?Math.sign(sideX(n.side)-sideX(o.side))||1:1});PANW=Math.max(VW*.62,VH*.86)*.46;if(window.S3)S3.pan(panAt);lx=null;segs=[];let y=0;for(let i=0;i<N;i++){const len=(parseFloat(rooms[i].dataset.len)||1)*VH*.62*(i===0?.4:1);segs.push({type:'stay',i,y0:y,y1:y+len});y+=len;if(i<N-1){const k=rooms[i].dataset.move,ml=VH*(k==='door'?1.7:i===LABB-1?1.05:.85);segs.push({type:'move',i,kind:k,y0:y,y1:y+ml});y+=ml}}
 total=y;$('#spacer').style.height=(total+VH)+'px';window.__segs=segs;measure();simW=0;mw=0;blind0=0;blindK=-1;gz=VH*(mob()?.25:.6);guide.style.height=gz+'px';guide.style.width=gz*600/1137+'px';avC.width=Math.min(600,Math.ceil(gz*600/1137*1.15*Math.min(devicePixelRatio||1,3)));avC.height=Math.round(avC.width*1137/600);drawn='';paint();force=true}
let gz=0,force=true;
const segAt=y=>{for(const s of segs)if(y<s.y1)return s;return segs[segs.length-1]};
/* navigation */
const map=$('#map');el.forEach((o,i)=>{if(i===0||i===LABB){const s=document.createElement('span');s.textContent=i?'LAB B':'LAB A';map.appendChild(s)}const b=document.createElement('button');b.type='button';b.title=o.name;b.setAttribute('aria-label',o.name);b.onclick=()=>glide(i);map.appendChild(b)});
const mapB=$$('#map button'),qn=$('#qn'),qnB=$('#qnBtn');
qn.innerHTML=[['바이어 제안 데모',1,6],['경험',7,11],['이력',12,14],['',15,15]].map(([g,a,b])=>(g?`<small>${g}</small>`:'')+el.slice(a,b+1).map((o,j)=>`<button type="button" data-r="${a+j}"><i>${pad(a+j)}</i>${o.name}</button>`).join('')).join('');
const qnSet=o=>{qn.classList.toggle('on',o);qnB.setAttribute('aria-expanded',o)};qnB.onclick=()=>qnSet(!qn.classList.contains('on'));qn.onclick=e=>{const b=e.target.closest('button');if(b){jumpTo(+b.dataset.r);qnSet(false)}};
const stayY=(i,f=.5)=>{const s=segs[i*2];return Math.round(s.y0+(s.y1-s.y0)*(i===0?0:i===GAL||i===ROAD?.04:i===MO?.12:f))};
/* 다음 장면: 갤러리와 시간대 장면은 한 칸씩 넘어간다 */
const MS=[[.12,'고려 연꽃 씨앗',0],[.46,'바이오 추출',.24],[.92,'아라연꽃 PDRN',.6]];
function stops(){const o=[];el.forEach((e,i)=>{const s=segs[i*2],L=s.y1-s.y0;if(i===MO){MS.forEach(m=>o.push([s.y0+L*m[0],m[1],s.y0+L*m[2]]));return}const n=i===GAL?ri.length:i===ROAD?NSC:1;for(let k=0;k<n;k++)o.push([i===GAL?s.y0+L*(.03+.94*k/(n-1)):i===ROAD?s.y0+L*(k+.3)/n:stayY(i),i===GAL&&k?IT[keys[k]].t:i===ROAD?scenes[k].t+' 채널 접근':e.name,i===GAL&&k?s.y0+L*(.03+.94*(k-.5)/(n-1)):i===ROAD?s.y0+L*k/n:s.y0])});return o}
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
function onStay(i){if(i===curStay)return;curStay=i;near(i);if(i===MAIL)fitMail();const o=el[i];$('#locName').textContent=o.name;mapB.forEach((b,j)=>b.classList.toggle('on',j===i));$$('#qn button').forEach(b=>b.classList.toggle('on',+b.dataset.r===i));if(i!==HUB)blindReset();if(i!==GAL)stopVids();o.r.querySelectorAll('.rv').forEach(r=>r.classList.add('on'));o.r.classList.add('seen');talk(o.say||'');smileUntil=performance.now()+1400;if(o.pose==='bow')bowUntil=performance.now()+2200}
let shA=-1,shB=-1;function show(a,b){if(a===shA&&b===shB)return;shA=a;shB=b;el.forEach((o,i)=>{const on=i===a||i===b;o.r.classList.toggle('show',on);if(on)o.r.classList.add('near');o.ct.style.cssText=''})}
const rig=$('#rig'),av=$('#av'),hint=$('#hint'),veil=$('#veil');
/* the camera moves through the lab (scene.js) while panels leave past the viewer and arrive from depth */
const cam3=(a,b,t)=>{if(window.S3)S3.draw(a,b,t,mx,my)};
addEventListener('s3',()=>{force=true});if(window.S3)force=true;
let tY=scrollY,sY=tY,mx=0,my=0,tmx=0,tmy=0,lastT=0,walk=0,wf=0,dir=1;
/* walking state: last world position, leftover movement, time of the last real step */
let lx=null,ly=0,ls=1,accX=0,accD=0,face=1,exitX=0,deep=false;const IDLE=130;
const st=(e,p,v)=>{if(e['_'+p]!==v){e['_'+p]=v;e.style[p]=v}};
function jumpTo(i){cancelAnimationFrame(run);run=0;const y=stayY(i);scrollTo(0,y);tY=sY=y;lx=null;movedAt=-1e9}
addEventListener('scroll',()=>{tY=scrollY;hint.classList.toggle('off',tY>40);nextLabel()},{passive:true});
function frame(now){
 requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(100,lastT?now-lastT:16.7);lastT=now;
 const was=sY;sY=reduce?tY:lerp(sY,tY,1-Math.pow(1-.24,dt/16.7));if(Math.abs(sY-tY)<.5)sY=tY;if(Math.abs(sY-was)>.2)dir=Math.sign(sY-was);
 const pm=mx,pn=my,km=1-Math.pow(.92,dt/16.7);mx+=(tmx-mx)*km;my+=(tmy-my)*km;if(Math.abs(tmx-mx)<.003)mx=tmx;if(Math.abs(tmy-my)<.003)my=tmy;
 const seg=segAt(sY),t=clamp((sY-seg.y0)/(seg.y1-seg.y0),0,1),moved=force||sY!==was||mx!==pm||my!==pn,stay=seg.type==='stay';
 if(window.MORPH){const mv=stay?seg.i===MO:seg.i===MO||seg.i===MO-1;MORPH.on(mv);if(mv)MORPH.set(stay?t:seg.i===MO?1:0);window.S3off=stay&&seg.i===MO}
 if(window.GLOBE)GLOBE.on(stay&&seg.i===3||!stay&&(seg.i===2||seg.i===3));
 if(stay){const i=seg.i;if(i===ROAD){showScene(clamp(Math.floor(t*NSC),0,NSC-1))}else if(i===FLOW)flowTick(now);else if(i===LABB)ladTick(now);else if(i===SIM)drawSim(now);else if(i===BOOK&&now-ft>2800&&!dlg.open){ft=now;flipNext()}else if(i===GAL)drawGal(t);else if(i===HUB)blind(now)}
 document.documentElement.classList.toggle('flat',stay&&el[seg.i].side==='hero');
 let pz='talk',f=1;const ex0=exitX;{const inDoor=!stay&&seg.kind==='door';exitX+=((inDoor&&dir<0?1:0)-exitX)*(1-Math.pow(.9,dt/16.7));if(!inDoor)exitX=0}if(Math.abs(exitX-ex0)>.002)force=true;
 if(moved){force=false;let gx,gs=1,op=1,side,lift=0,vl=0;deep=false;
  if(stay){const i=seg.i,o=el[i];show(i,-1);cam3(i,i,0);o.ct.style.transform=`translate3d(${(-mx*7).toFixed(1)}px,${(-my*4).toFixed(1)}px,0) rotateY(${(mx*.7).toFixed(2)}deg)`;onStay(i);side=o.side;gx=sideX(side);if(side==='hub'||side==='none')op=0}
  else{if(curStay!==-1){curStay=-1;hush();stopVids()}const a=seg.i,A=el[a],B=el[a+1],e=ease(t),k=seg.kind,xa=sideX(A.side),xb=sideX(B.side),d=WAY[a];show(a,a+1);cam3(a,a+1,t);side=B.side;
   const door=k==='door',o1=clamp(t/(door?.34:.5),0,1),i1=clamp((t-(door?.74:.46))/(door?.26:.54),0,1),q=o1*o1*o1,z=Math.pow(1-i1,3),m=mob()?.55:1;
   A.r.style.zIndex=3;B.r.style.zIndex=2;
   A.ct.style.transform=door&&!mob()?`translate3d(${-q*46}vw,0,${q*260}px) rotateY(${q*34}deg)`:`translate3d(${-d*q*34*m}vw,0,${q*640*m}px) rotateY(${d*q*38*m}deg)`;A.ct.style.opacity=1-clamp((o1-.45)/.5,0,1);
   B.ct.style.transform=`translate3d(${d*z*20*m}vw,${z*4}vh,${-z*1500}px) rotateY(${-d*z*44*m}deg) rotateX(${z*9}deg)`;B.ct.style.opacity=clamp(i1*2.1,0,1);A.r.style.visibility=o1>=1?'hidden':'';
   if(a===N-2)vl=Math.pow(Math.sin(t*Math.PI),2.4);
   if(A.side==='none'||A.side==='hub')op=clamp((t-.55)/.3,0,1);if(B.side==='none'||B.side==='hub')op=Math.min(op,1-clamp(t/.35,0,1));
   gx=lerp(xa,xb,e);
   if(door){const m0=mob(),bump=t>.74?0:t>.3?(.74-t)/.44:t/.3;
     if(t<.3){gx=m0?50:lerp(xa,50,ease(t/.3));gs=1-ease(t/.3)*.16;deep=m0}else if(t<.76){const p=clamp((t-.3)/.44,0,1);gx=50;gs=.84-.5*ease(p);lift=-40*ease(p);op=1-clamp((p-.74)/.26,0,1);deep=true}else{gx=xb;op=clamp((t-.84)/.14,0,1)}
     /* on the way out she comes forward on a diagonal, towards where she stands outside */
     if(t<.76)gx+=bump*exitX*(m0?9:11)}
   else if(!FREE(A.side))gx=lerp(xb-14,xb,ease(clamp((t-.45)/.55,0,1)));else if(!FREE(B.side))gx=xa+ease(t)*16}
  const BS=x=>mob()?(x==='hero'||x==='C'?1.06:1):({hero:1.12,C:.6,P:.6}[x]||1),S=gs*(stay?BS(side):seg.kind==='door'?lerp(1.12,1,clamp(t/.3,0,1)):lerp(BS(el[seg.i].side),BS(side),t));
  {const P=stay?seg.i:seg.i+t,wx=gx/100*VW+(P>=1&&P<N-1?panAt(P)*PANW:0),wy=lift/100*gz,hidden=op<.02||(!stay&&seg.kind==='door'&&t>=.76);
   if(lx!==null&&!hidden){const dx=wx-lx,dy=wy-ly,dz=(gs-ls)*gz*.6,dist=Math.hypot(dx,dy,dz);
    if(dist<VW*.5){accX+=dx;accD+=dist;if(accD>.5){movedAt=now;if(Math.abs(accX)>.5)face=accX>0?1:-1;walk+=accD;accX=accD=0;const step=Math.max(8,gz*.036*Math.max(.35,gs));while(walk>step){walk-=step;wf=(wf+1)%80}}}}
   lx=wx;ly=wy;ls=gs}
  guide.style.transform=`translate3d(${(gx/100*VW).toFixed(1)}px,${(lift/100*gz).toFixed(1)}px,0) translateX(-50%) scale(${S.toFixed(3)})`;st(guide,'opacity',op);st(av,'pointerEvents',op>.5?'auto':'none');st(veil,'opacity',vl);
  if(stay&&!mob()&&side!=='none'){const hub=side==='hub',cxp=hub?VW*.12:gx/100*VW,top=hub?VH*.17:VH*.965-gz*S*.985,L=clamp(cxp-bw/2,12,VW-bw-12);const beside=side==='P';bubble.classList.toggle('head',!beside);if(beside)bubble.style.transform=`translate3d(${(cxp+gz*S*.24).toFixed(0)}px,${(VH*.63).toFixed(0)}px,0)`;else bubble.style.transform=`translate3d(${L.toFixed(0)}px,${Math.max(58,top-bh-14).toFixed(0)}px,0)`;bubble.style.setProperty('--tx',clamp(cxp-L,26,bw-26)+'px')}else if(mob()){bubble.classList.remove('head');bubble.style.transform=''}
 }
 /* legs move only while she really moves; otherwise she stands still, facing us or the content */
 if(now-movedAt<IDLE){if(deep&&dir>0)setPose('b'+wf%16,1);else setPose('w'+wf%20,face)}
 else if(!stay&&deep&&dir>0)setPose('b0',1);
 else{const o=el[stay?seg.i:t<.5?seg.i:seg.i+1];if(now<waveUntil)pz='wave';else if(!stay)pz='smile';else if(o.pose==='bow')pz=now<bowUntil?'bow':'happy';else if(now<smileUntil)pz='smile';else if(o.pose==='wave')pz='wave';f=pz==='talk'&&(o.side==='L'||o.side==='P')?-1:1;setPose(pz,f)}
 st(av,'transform',`scaleX(${flip})`);
 if(stay&&seg.i===3)mist(now)}

/* PDRN particles rising from the lotus */
const mc=$('#mist'),mc2=mc.getContext('2d');let mw=0,mh=0;const MP=Array.from({length:44},()=>({d:Math.random(),x:Math.random(),r:3+Math.random()*7,s:.5+Math.random()*.7}));
function mist(now){if(!mw||mc.width!==mw){const d=Math.min(devicePixelRatio||1,1.5);mw=mc.width=Math.round(mc.clientWidth*d);mh=mc.height=Math.round(mc.clientHeight*d);if(!mw)return}
 mc2.clearRect(0,0,mw,mh);if(reduce)return;for(const p of MP){const t=(now/5200*p.s+p.d)%1,x=(.2+.6*p.x+Math.sin(t*6+p.d*9)*.03)*mw,y=(1-t)*mh,r=p.r*mw/420;mc2.globalAlpha=Math.sin(t*Math.PI)*.8;mc2.fillStyle=p.d>.5?'#f6bccf':'#e57a9b';mc2.beginPath();mc2.arc(x,y,r,0,7);mc2.fill();mc2.fillStyle='#fff';mc2.beginPath();mc2.arc(x-r*.3,y-r*.3,r*.28,0,7);mc2.fill()}}
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tmx=e.clientX/VW*2-1;tmy=e.clientY/VH*2-1},{passive:true});
const hellos=['반갑습니다! 천천히 둘러보세요.','위쪽 점이나 바로가기를 누르면 원하는 장면으로 이동합니다.','오른쪽 아래 버튼으로 다음 장면을 볼 수 있어요.'];let hi=0;
av.onclick=()=>{waveUntil=performance.now()+1600;talk(hellos[hi++%hellos.length]);force=true};
$('#godemo').onclick=()=>jumpTo(3);$$('.ctg button').forEach(b=>b.onclick=()=>glideTo(segs[MO*2].y0+(segs[MO*2].y1-segs[MO*2].y0)*b.dataset.m));if(window.S3){S3.end(N-1.5)}addEventListener('s3',()=>{S3.end(N-1.5);S3.pan(panAt)});
build();near(0);stopL=stops();nextLabel();flipShow();
let rT;addEventListener('resize',()=>{if(innerWidth===VW&&Math.abs(innerHeight-VH)<120&&mob())return;clearTimeout(rT);rT=setTimeout(()=>{const p=tY/(total||1);build();stopL=stops();const y=p*total;scrollTo(0,y);tY=sY=y;curStay=-1},150)});
requestAnimationFrame(frame);
})();

setTimeout(()=>document.documentElement.classList.remove('noav'),4000);
