{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],wait=ms=>new Promise(r=>setTimeout(r,ms));
const pick=(sel,fn)=>$$(sel).forEach(b=>{b.setAttribute('aria-pressed',b.classList.contains('on'));b.onclick=()=>{$$(sel).forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});fn(b.dataset)}});

/* first call: AS-IS and TO-BE */
const TALK=[[['a','안녕하세요, 컬컴입니다.','조교'],['','네, 괜찮습니다. (통화 종료)','문의자'],['x','광고 전화로 오해하시는 경우가 많았습니다']],
 [['a','○○님 되시죠?','조교 · 성함 확인'],['a','영어회화 스터디 문의 주셔서 연락드렸습니다.','조교 · 문의 경로'],['a','1분만 통화 가능하실까요?','조교 · 짧은 요청'],['','네, 말씀하세요.','문의자'],['x','가장 빠른 상담 시간을 안내해 드렸습니다']]];
const talk=i=>$('#talk').innerHTML=TALK[i].map(([c,t,w],n)=>`<p class="${c}" style="--i:${n}">${w?`<small${c==='a'?' style="color:#B4B9BD"':''}>${w}</small>`:''}${t}</p>`).join('');
pick('.call .tg button',d=>talk(+d.c));talk(1);

/* scheduler: real opening hours and capacity, made-up enquiries */
const LN={en:'영어',jp:'일본어',fx:'외국인'},CAP={en:3,jp:3,fx:1},LS=['en','jp','fx'];
const DAYS={mon:{label:'월요일 상담 예약',times:['11:00','15:00','16:00','17:30','19:00','20:00'],slots:{en:['11:00','15:00','16:00','19:00','20:00'],jp:['19:00','20:00'],fx:['17:30']},
 reqs:[['A','네이버','en','19:00'],['B','인스타그램','en','19:00'],['C','카카오톡','jp','15:00','19:00','일본어 상담은 19시와 20시'],['D','전화','en','19:00'],['E','네이버','en','19:00','20:00','19시 영어 정원 3명 초과'],['F','워크인','fx','17:30'],['G','인스타그램','fx','17:30','화 17:30','외국인 상담은 한 타임 1명']]},
 sat:{label:'토요일 상담 예약',times:['13:00','14:00'],slots:{en:['13:00','14:00'],jp:[],fx:['14:00']},
 reqs:[['A','전화','en','14:00'],['B','워크인','fx','14:00','월 17:30','14시에 다른 상담자가 있음'],['C','네이버','en','13:00'],['D','카카오톡','jp','13:00','월 19:00','토요일은 일본어 상담 없음'],['E','인스타그램','en','13:00']]}};
let day='mon',mode='auto',id=0,cells,count;
function build(){const D=DAYS[day];$('#dayLbl').textContent=D.label;cells={};count={};
 $('#gcal').innerHTML='<div></div>'+LS.map(l=>`<div class="hd">${LN[l]}<small>정원 ${CAP[l]}명</small></div>`).join('')+D.times.map(t=>`<div class="tm">${t}</div>`+LS.map(l=>{const o=D.slots[l].includes(t);return`<div class="slot${o?'':' off'}" data-k="${l}-${t}">${o?`<span class="cp">0/${CAP[l]}</span>`:'<span class="na">없음</span>'}</div>`}).join('')).join('');
 $$('#gcal .slot').forEach(e=>{cells[e.dataset.k]=e;count[e.dataset.k]=0});
 $('#rqList').innerHTML=D.reqs.map(r=>`<div class="rq" data-r="${r[0]}"><div>문의자 ${r[0]}<small>${LN[r[2]]} · ${r[3]} 희망 · ${r[1]}</small></div><span class="st">대기</span></div>`).join('');
 $('#sConf').textContent=0;$('#sLog').textContent=0;$('#sDone').textContent=`0/${D.reqs.length}`;$('#log').innerHTML=''}
const chip=(k,t,c)=>{const e=cells[k];if(!e)return;count[k]++;e.insertAdjacentHTML('beforeend',`<span class="chip ${c}">${t}</span>`);const cp=e.querySelector('.cp'),m=CAP[k.split('-')[0]];if(cp)cp.textContent=`${count[k]}/${m}`;if(!cp||count[k]>m)e.classList.add('over')};
const log=t=>$('#log').insertAdjacentHTML('beforeend',`<p>${t}</p>`);
async function run(){const me=++id;build();const D=DAYS[day];let bad=0,done=0,moved=0;const why=[];
 for(const[n,,l,t,alt,w]of D.reqs){await wait(360);if(me!==id)return;const row=$(`.rq[data-r="${n}"]`),st=row.querySelector('.st'),k=l+'-'+t;
  const p=!D.slots[l].includes(t)||count[k]>=CAP[l]||(day==='sat'&&l==='fx'&&count['en-14:00']>0);
  if(!p){chip(k,n,'');row.classList.add('ok');st.textContent='확정'}
  else if(mode==='auto'){chip(k,n,'err');if(l==='fx'&&day==='sat')cells[k].classList.add('over');bad++;row.classList.add('bad');st.textContent='재조정 필요';why.push(`문의자 ${n}: ${w}`)}
  else{row.classList.add('moved');st.textContent='확인 중';await wait(480);if(me!==id)return;if(D.times.includes(alt))chip(l+'-'+alt,n,'mv');st.textContent=`${alt} 확정`;moved++;log(`문의자 ${n}: ${w}. ${alt}으로 조정`)}
  done++;$('#sConf').textContent=bad;$('#sLog').textContent=moved;$('#sDone').textContent=`${done}/${D.reqs.length}`}
 if(mode==='auto'){log(`확인 없이 모두 확정되어, ${bad}건을 다시 조정해야 합니다.`);why.forEach(log)}else log(`${done}명 모두 기준에 맞게 확정했습니다.`)}
build();pick('#daySeg button',d=>{day=d.day;run()});pick('#modeSeg button',d=>{mode=d.mode;run()});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!id)run()}},{threshold:.35}).observe($('.sch'));

/* messages by reader */
const MSG={
cand:['채용 담당 → 후보자',`<u>지원자 A</u>님, 안녕하세요.
구다이글로벌 채용 담당자입니다.

1차 면접 일정을 안내드립니다.
· 일시: <u>1월 7일(목) 14:00</u>
· 장소: <u>본사 9층 회의실</u>
· 소요 시간: <u>약 40분</u>
· 준비 사항: <u>신분증</u>

일정 변경이 필요하시면 <u>1월 5일(화)</u>까지 회신 부탁드립니다. 편안한 마음으로 오시길 바랍니다.
감사합니다.`,[['궁금해하실 내용부터','일시, 장소, 소요 시간을 첫머리에 모아 바로 확인하시도록 합니다.'],['바뀌는 값은 따로','이름과 일시만 바꾸면 누가 보내도 같은 기준으로 안내됩니다.'],['변경 기한을 함께','조정이 필요하신 분의 회신을 미리 받아 일정이 겹치지 않게 합니다.']]],
en:['Recruiting team → Candidate',`Dear <u>Candidate A</u>,

Thank you for your interest in GOODAI GLOBAL. We would like to invite you to a first-round interview.

· Date: <u>Thursday, January 7, 2:00 PM (KST)</u>
· Location: <u>9th floor, GOODAI GLOBAL HQ, Seoul</u>
· Duration: <u>about 40 minutes</u>

If you need to reschedule, please let us know by <u>Tuesday, January 5</u>.
We look forward to meeting you.

Best regards,
Recruiting Team`,[['‘까지’의 뜻을 정확하게',['Please reply until January 5.','Please let us know by January 5.']],['명령처럼 들리지 않게',['You must come to interview.','We would like to invite you to an interview.']],['해외 후보자를 위한 시간 표기',['14:00','2:00 PM (KST)']]]],
intv:['채용 담당 → 현업·면접관',`<u>면접관 B</u>님, 오늘 면접 일정 공유드립니다.

· <u>14:00</u> <u>지원자 A</u> · <u>글로벌 마케팅</u>
· <u>15:00</u> <u>지원자 C</u> · <u>글로벌 마케팅</u>

변경 사항: <u>지원자 C 14:00 → 15:00 (시간 중복)</u>
지원 서류: <u>채용 시스템 링크</u>

확인이 필요하신 점은 말씀 부탁드립니다.`,[['요점만 시간순으로','한 줄에 한 분씩 정리해 바쁘신 중에도 바로 보실 수 있습니다.'],['변경 사항은 별도로','조정된 시간과 사유를 따로 적어 놓치지 않게 합니다.'],['서류는 한 번에','지원 서류 위치를 함께 전해 따로 찾지 않으시도록 합니다.']]]};
function msg(k){const[w,b,p]=MSG[k];$('#msgWho').textContent=w;$('.pv').innerHTML=`<div class="bubble" id="bubble"${k==='en'?' lang="en"':''}>${b}</div>`;$('#msgEx').innerHTML=p.map(([h,t])=>`<div class="pt"><h4>${h}</h4>${Array.isArray(t)?`<p lang="en"><del>${t[0]}</del><ins>${t[1]}</ins></p>`:`<p>${t}</p>`}</div>`).join('')}
pick('#msgSeg button',d=>msg(d.m));msg('cand');

/* hiring steps: hover or press opens a card */
const stp=$$('.stp'),openStep=e=>stp.forEach(x=>{const on=x===e;x.classList.toggle('on',on);x.querySelector('button').setAttribute('aria-expanded',on)}),wide=matchMedia('(min-width:961px) and (hover:hover)');
stp.forEach(e=>{let t;e.querySelector('button').onclick=()=>openStep(!wide.matches&&e.classList.contains('on')?null:e);e.onpointerenter=v=>{if(v.pointerType==='mouse'&&wide.matches)t=setTimeout(openStep,90,e)};e.onpointerleave=()=>clearTimeout(t);e.onclick=()=>{if(wide.matches)openStep(e)}});
}
