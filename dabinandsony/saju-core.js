/* 만세력 엔진 : 절기는 태양의 황경으로 직접 계산, 시주는 진태양시로 보정. 입력값은 이 기기 밖으로 나가지 않는다 */
(root=>{
const SG='甲乙丙丁戊己庚辛壬癸',SK='갑을병정무기경신임계',BG='子丑寅卯辰巳午未申酉戌亥',BK='자축인묘진사오미신유술해',EL='목화토금수',ANI=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
const SE=[0,0,1,1,2,2,3,3,4,4],BE=[4,2,0,0,2,1,1,2,3,3,2,4],BM=[9,5,0,1,4,2,3,5,6,7,4,8];/* 지지 정기 천간 */
const mod=(a,n)=>((a%n)+n)%n,R=Math.PI/180;
const jd=ms=>ms/864e5+2440587.5;
/* 태양 겉보기 황경 (Meeus, 주요 섭동항 포함) */
const sun=ms=>{const T=(jd(ms)+(ms/1000<0?35:65)/86400-2451545)/36525,M=(357.52911+35999.05029*T-.0001537*T*T)*R,L=280.46646+36000.76983*T+.0003032*T*T,C=(1.914602-.004817*T-.000014*T*T)*Math.sin(M)+(.019993-.000101*T)*Math.sin(2*M)+.000289*Math.sin(3*M),O=(125.04-1934.136*T)*R;
 const p=.00134*Math.cos((153.23+22518.7541*T)*R)+.00154*Math.cos((216.57+45037.5082*T)*R)+.002*Math.cos((312.69+32964.3577*T)*R)+.00179*Math.sin((350.74+445267.1142*T)*R)+.00178*Math.sin((231.19+20.20*T)*R);
 return mod(L+C+p-.00569-.00478*Math.sin(O),360)};
/* 균시차(분) */
const eot=ms=>{const T=(jd(ms)-2451545)/36525,e=(23.4393-.013*T)*R,L=mod(280.46646+36000.76983*T,360)*R,M=(357.52911+35999.05029*T)*R,E=.016708634,y=Math.tan(e/2)**2;return 4/R*(y*Math.sin(2*L)-2*E*Math.sin(M)+4*E*y*Math.sin(M)*Math.cos(2*L)-.5*y*y*Math.sin(4*L)-1.25*E*E*Math.sin(2*M))};
/* 황경이 deg가 되는 순간 (t0에서 dir 방향) */
const cross=(t0,dir)=>{const l=sun(t0),k=(l-315+360)%30,deg=dir>0?mod(l-k+30,360):mod(l-k,360);let t=t0+(dir>0?30-k:-k)*864e5*1.0146;for(let i=0;i<8;i++){const d=mod(deg-sun(t)+180,360)-180;t+=d*864e5*1.0146}return t};
const off=(tz,ms)=>{const p={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date(ms)).forEach(x=>p[x.type]=+x.value);return Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute,p.second)-Math.floor(ms/1000)*1000};
const toUTC=(tz,y,m,d,H,M)=>{const w=Date.UTC(y,m-1,d,H,M);let u=w-off(tz,w);u=w-off(tz,u);return u};
const jdn=(y,m,d)=>Math.round(Date.UTC(y,m-1,d)/864e5+2440588);
const pil=i=>({i,s:mod(i,10),b:mod(i,12)});
const god=(d,s)=>{const a=SE[d],b=SE[s],q=(d%2)===(s%2);const k=mod(b-a,5);return[['비견','겁재'],['식신','상관'],['편재','정재'],['편관','정관'],['편인','정인']][k][q?0:1]};
const calc=o=>{const{y,m,d,tz,lon,sex}=o,un=o.H==null,H=un?12:o.H,M=un?0:o.M,utc=toUTC(tz,y,m,d,H,M),of=off(tz,utc),std=Math.min(off(tz,Date.UTC(y,0,5)),off(tz,Date.UTC(y,6,5))),dst=Math.max(0,Math.round((of-std)/6e4)),e=eot(utc),ld=lon*4-(of/6e4-dst),tst=utc+lon*24e4+e*6e4;
 const L=sun(utc),k=new Date(utc),uy=k.getUTCFullYear(),mo=k.getUTCMonth();let sy=uy;if(mo<=1&&L>=269&&L<315)sy--;
 const Y=pil(mod(sy-4,60)),mi=Math.floor(mod(L-315,360)/30),mb=mod(mi+2,12),ms=mod(Y.s%5*2+2+mi,10);let mp=0;while(mp%10!==ms||mp%12!==mb)mp++;
 const t=new Date(tst),th=t.getUTCHours(),tm=t.getUTCMinutes();let dj=un?jdn(y,m,d):jdn(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate())+(th>=23?1:0);const D=pil(mod(dj+49,60));let T=null;
 if(!un){const hb=Math.floor((th+1)/2)%12,hs=mod(D.s%5*2+hb,10);let i=0;while(i%10!==hs||i%12!==hb)i++;T=pil(i)}
 const P=[Y,pil(mp),D,T],fw=(Y.s%2===0)===(sex==='M'),nx=cross(utc,1),pv=cross(utc,-1),days=Math.abs((fw?nx:pv)-utc)/864e5,st=days/3,dw=[];for(let i=1;i<=9;i++){const q=pil(mod(mp+(fw?i:-i),60));dw.push({...q,age:st+(i-1)*10,year:y+(m-1)/12+(d-1)/365+st+(i-1)*10})}
 const near=Math.min(nx-utc,utc-pv)/6e4;
 return{P,un,utc,dst,eot:e,ld,total:ld+e-dst,th,tm,tst,late:!un&&th>=23,fw,st,dw,near,sy,L,dayShift:un?0:dj-jdn(y,m,d)}};
root.SAJU={SG,SK,BG,BK,EL,ANI,SE,BE,BM,mod,sun,cross,calc,god,pil,off,toUTC,jdn};
})(typeof window==='undefined'?module.exports:window);
