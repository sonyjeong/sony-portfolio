/* original illustrations: creator faces and the applicant avatar */
let uid=0;
const HAIR={
 long:c=>[`<path d="M46 96C40 30 160 30 154 96c2 44 10 72 4 104H42c-6-32 2-60 4-104z" fill="${c}"/>`,`<path d="M52 100C50 52 78 42 104 46c34 2 46 26 44 56-10-14-18-26-24-36-14 18-44 26-62 24-4 4-8 8-10 10z" fill="${c}"/>`],
 bob:c=>[`<path d="M44 100C38 28 162 28 156 100c2 30 4 46-4 58-14 8-90 8-104 0-8-12-6-28-4-58z" fill="${c}"/>`,`<path d="M52 98C48 46 152 46 148 98c-10-10-16-14-20-22-16 8-38 8-56 0-4 8-10 14-20 22z" fill="${c}"/>`],
 bun:c=>[`<circle cx="100" cy="26" r="21" fill="${c}"/><path d="M50 104C42 34 158 34 150 104z" fill="${c}"/>`,`<path d="M52 98C52 54 80 46 100 47c20-1 48 7 48 51-8-22-26-36-46-37-22 0-42 14-50 37z" fill="${c}"/>`],
 wave:c=>[`<path d="M46 92C40 28 160 28 154 92c14 16 4 30 12 44s-4 30 0 56H36c4-24-8-38 0-54s-2-32 10-46z" fill="${c}"/>`,`<path d="M52 98C50 50 90 40 112 48c28 4 38 28 36 52-20-8-34-20-40-34-10 18-34 28-56 32z" fill="${c}"/>`]};
const TONE=[
 {k:'봄 웜 라이트',b:'#FFEFDC',skin:'#FFE6D2',sh:'#F3CDB4',hair:['#A9714B','#8E5A3A','#B98355'],lip:'#F28C7A',top:'#FFD9A8'},
 {k:'여름 쿨 라이트',b:'#E8EEFA',skin:'#FBE5E1',sh:'#EBC8C8',hair:['#5D4A4E','#4A3B42','#6E5A60'],lip:'#E2839C',top:'#BFD0F0'},
 {k:'가을 웜 뮤트',b:'#F1E2D0',skin:'#EFCBA9',sh:'#D9AB86',hair:['#5A3825','#6B4429','#452A1C'],lip:'#B9624E',top:'#A98F63'},
 {k:'겨울 쿨 브라이트',b:'#E9DFF1',skin:'#F7DDD8',sh:'#E0BBBB',hair:['#1E1B24','#2A2330','#15131A'],lip:'#C73459',top:'#4A3D73'}];
function face({t,h='long',hi=0,blush='#F39AA9',both=false,crop='0 0 200 200'}){const T=TONE[t],i='f'+uid++,hc=T.hair[hi%3],[bk,fr]=HAIR[h](hc);
 return `<svg viewBox="${crop}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${i}b"><stop offset="0" stop-color="${blush}" stop-opacity=".85"/><stop offset=".55" stop-color="${blush}" stop-opacity=".45"/><stop offset="1" stop-color="${blush}" stop-opacity="0"/></radialGradient><radialGradient id="${i}h"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#FFF3E4" stop-opacity=".75"/><stop offset="1" stop-color="#FFE6F0" stop-opacity="0"/></radialGradient></defs>
 ${bk}<path d="M84 140h32v28c20 6 44 10 50 32H34c6-22 30-26 50-32z" fill="${T.sh}"/><path d="M34 200c6-24 30-28 48-33 8 13 28 13 36 0 18 5 42 9 48 33z" fill="${T.top}"/>
 <path d="M54 96c0-62 92-62 92 0 0 36-18 62-46 62s-46-26-46-62z" fill="${T.skin}"/>${fr}
 <ellipse cx="71" cy="120" rx="20" ry="15" fill="url(#${i}b)"/><ellipse cx="129" cy="120" rx="20" ry="15" fill="url(#${i}b)"/>
 <g class="hl"><ellipse cx="131" cy="112" rx="17" ry="9" transform="rotate(-24 131 112)" fill="url(#${i}h)"/><g fill="#fff"><path d="M136 100l1.6 4.4L142 106l-4.4 1.6L136 112l-1.6-4.4L130 106l4.4-1.6z"/><circle cx="124" cy="116" r="1.4"/><circle cx="141" cy="115" r="1.1"/></g></g>${both?`<ellipse cx="69" cy="112" rx="17" ry="9" transform="rotate(24 69 112)" fill="url(#${i}h)"/>`:''}
 <g fill="none" stroke="${hc}" stroke-linecap="round"><path d="M67 87q9-5 18-1M115 86q9-4 18 1" stroke-width="2.6"/><path d="M67 104q9-10 19 0M114 104q10-10 19 0" stroke-width="3"/></g>
 <g fill="#33262A"><ellipse cx="77" cy="105" rx="5.4" ry="6.4"/><ellipse cx="123" cy="105" rx="5.4" ry="6.4"/></g><g fill="#fff"><circle cx="79" cy="102.500" r="2"/><circle cx="125" cy="102.500" r="2"/></g>
 <path d="M98 119q2 2.500 4 0" stroke="${T.sh}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M89 134q6-5 11-2 5-3 11 2-4 8-11 8t-11-8z" fill="${T.lip}"/><path d="M95 138q5 2 9 0" stroke="#fff" stroke-width="1.6" opacity=".7" fill="none" stroke-linecap="round"/></svg>`}

/* avatar: pale pink shirt, charcoal cardigan over the shoulders, grey wide slacks, white slingbacks */
function avatar(p){const S='#FBDFD0',H='#4A2F2A',P='#F9D3DE',C='#4B4A50',G='#A6A5AC';
 const sleeve=(d,hx,hy)=>`<path d="${d}" fill="none" stroke="${P}" stroke-width="23" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="10.500" fill="${S}"/>`;
 const L=p==='thanks'?'':`<g class="arm">${sleeve('M79 196Q62 232 70 274',71,289)}</g>`;
 const R=p==='wave'?`<g class="arm armR">${sleeve('M161 196Q190 196 198 148',200,131)}<path d="M195 124l-4-13M201 121v-14M207 124l5-12" stroke="${S}" stroke-width="5.500" stroke-linecap="round"/></g>`
  :p==='point'?`<g class="arm">${sleeve('M161 196Q186 214 216 190',229,179)}<path d="M233 174l11-9" stroke="${S}" stroke-width="6" stroke-linecap="round"/></g>`
  :`<g class="arm">${sleeve('M79 198Q62 240 108 252',112,253)}${sleeve('M161 198Q178 240 132 252',126,253)}</g>`;
 return `<svg viewBox="0 0 250 560" role="img" aria-label="연핑크 셔츠에 차콜 가디건을 걸친 지원자 정수현 일러스트">
 <ellipse cx="120" cy="546" rx="74" ry="9" fill="#2B2640" opacity=".12"/>
 <path d="M66 92C58 14 182 14 174 92c2 40-2 64-14 74H80C68 156 64 132 66 92z" fill="${H}"/>
 <path d="M80 512h20l-2 18-26 9zM140 512h20l8 27-26-9z" fill="#FBDFD0"/><path d="M62 543q6-15 22-17l12 8-2 9zM178 543q-6-15-22-17l-12 8 2 9zM97 520l5 23h-3l-6-20zM143 520l-5 23h3l6-20z" fill="#fff" stroke="#DCCBD0" stroke-width="1.800" stroke-linejoin="round"/>
 <path d="M84 268h72l20 250h-50l-6-170-6 170H64z" fill="${G}"/><path d="M120 300v46M92 300l-6 210M148 300l6 210" stroke="#8F8E96" stroke-width="2" fill="none"/>
 <path d="M84 262h72v13H84z" fill="#35343A"/>
 <path d="M108 150h24v28h-24z" fill="#F2C9B6"/>
 <path d="M78 186q20-12 30-13l12 14 12-14q10 1 30 13l-5 78H83z" fill="${P}"/><path d="M108 173l12 15-15 11-5-20zM132 173l-12 15 15 11 5-20z" fill="#FFE9EF"/><path d="M120 190v72" stroke="#E9AFC0" stroke-width="2"/><g fill="#fff"><circle cx="120" cy="208" r="2.200"/><circle cx="120" cy="228" r="2.200"/><circle cx="120" cy="247" r="2.200"/></g>
 ${L}${R}
 <path d="M104 174C78 178 64 190 58 214c-4 20-2 42 2 58 8 3 14 2 19-2-2-26 4-52 20-70zM136 174c26 4 40 16 46 40 4 20 2 42-2 58-8 3-14 2-19-2 2-26-4-52-20-70z" fill="${C}"/><path d="M99 200q21 16 42 0" stroke="${C}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M118 207l-8 27M122 207l9 24" stroke="${C}" stroke-width="10" stroke-linecap="round"/>
 <path d="M74 96c0-60 92-60 92 0 0 38-18 64-46 64s-46-26-46-64z" fill="${S}"/>
 <path d="M70 102C64 34 176 34 170 102c-6-8-10-16-12-24-20 8-56 8-76 0-2 8-6 16-12 24z" fill="${H}"/><path d="M84 78q36 13 72 0-4 12-6 14-30 7-60 0z" fill="${H}"/>
 <ellipse cx="92" cy="124" rx="13" ry="8" fill="#F39AA9" opacity=".45"/><ellipse cx="148" cy="124" rx="13" ry="8" fill="#F39AA9" opacity=".45"/>
 <g fill="#33262A"><ellipse cx="99" cy="109" rx="5.500" ry="7"/><ellipse cx="141" cy="109" rx="5.500" ry="7"/></g><g fill="#fff"><circle cx="101" cy="106" r="2.200"/><circle cx="143" cy="106" r="2.200"/></g>
 <g class="lid"><path d="M91 101h16v16H91zM133 101h16v16h-16z" fill="${S}"/><path d="M92 110q7 5 14 0M134 110q7 5 14 0" stroke="#33262A" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>
 <path d="M108 131q12 13 24 0z" fill="#C9556F"/><path d="M111 132h18q-9 5-18 0z" fill="#fff"/></svg>`}
