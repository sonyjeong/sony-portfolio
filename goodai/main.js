const start=()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,eo=t=>1-(1-t)**3,eio=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
let W=innerWidth,H=innerHeight;
const seen=new Map(),io=new IntersectionObserver(es=>es.forEach(e=>seen.set(e.target,e.isIntersecting)),{rootMargin:'10% 0px'});
const watch=el=>{io.observe(el);return()=>seen.get(el)};
const prog=el=>{const r=el.getBoundingClientRect();return cl(-r.top/Math.max(1,r.height-H))};

/* ---------- hero: a globe of 170 countries and 8 brands gathers into the headquarters ---------- */
const hero=$('.hero'),city=$('#city'),heroOn=watch(hero),ctx=city.getContext('2d',{alpha:false});
const N=W<700?56000:150000,A=k=>new Float32Array(N*k),T=A(3),S=A(3),D=A(1),AL=A(1),R=A(1),TN=new Uint8Array(N),SA=A(1);
const GX=.2,GY=5.3,GZ=1,GR=5.3,RAD=Math.PI/180,SEOUL=[127,37.5];
const sph=(lon,lat,r=GR)=>{const a=(lon-SEOUL[0])*RAD,b=lat*RAD;return[Math.sin(a)*Math.cos(b)*r,Math.sin(b)*r,-Math.cos(a)*Math.cos(b)*r]};
const LM=Uint8Array.from(atob('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/z////3EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/++f///wcAAPADgAEAAOADAAAAAAAAAAAAAAAg3N4f/v///wcAAB8AAAAAAAA4AAAAAAAAAAAAAAADAOAH/P///wcAAA4AAAAAAAAwAAAAAAAAAAAAAAC8cQwBAP///wcAAAAAAIAHAMD/DwDwAAAAAAAAAOAAAAAAAPz//wMAAAAAAGAAAPz/AQAAAAAAAAAAAOBdc/MDAPj//wEAAAAAABjAwP///z9gAAAAA4AAAED8A/P/AOD//wEAAAAAADjg/v///z//HwCAAPj/A0/8X4PwB/D//wAAAOA/AADh/v///////wM+A/7///8Pw56BB+D/DwAAAPz/Y+zf/f//////////N/D///////+Bf/D/AQAAAP7/x////v//////////GP7//////7/wJ+AfAH4AAD9++P//////////////AOD//////88GH8AfAAwAwJ////////////////9/APz//////wNxDIAPAAAA8M///////////////98/APzf/////wHwAwAGAAAA+M///////////////+ADAPAB+P///wHwMwAAAAAA8A//////////////ZBgAAIACgP///wPgfwAAAAAQAAf///////////8fAA4AACAAAP///z/gfwAAAAAwYMf///////////8PAB8AAAQAAP7////5/wMAAABoQOj///////////8DAA8AAAAAgPz////5/wcAAADs+P////////////9/AAcAAAAAAPj////7/wMAAADg+f////////////9/AAEAAAAAAPj/////zwAAAAAw/v////////////+/AAAAAAAAAPD/////Gw4AAACg//////////////8fAAAAAAAAAOD/////HxAAAADA//////////////8fAAAAAAAAAOD//////wAAAACA//9P/vj///////8PAAAAAAAAAOD/////EwAAAACA//wHfPz////////HAAAAAAAAAOD/////AQAAAAD8g/EH8Pj////////gAAAAAAAAAOD/////AAAAAAD8Aebn+fH//////z8AAAAAAAAAAOD///9/AAAAAAD8AGT8//H//////xpgAAAAAAAAAMD///8/AAAAAAD8AMT8//H/////fzggAAAAAAAAAID///8fAAAAAABwdAD8/////////zE4AAAAAAAAAID///8fAAAAAACwfwBD/////////zA/AAAAAAAAAAD+//8PAAAAAAD4fwAA/////////wAHAAAAAAAAAAD8//8DAAAAAAD8/2OA/////////4EAAAAAAAAAAADo//8DAAAAAAD8/+///////////wEAAAAAAAAAAADo/wkCAAAAAAD+//////z//////wEAAAAAAAAAAADYfwACAAAAAID///8///n//////wEAAAAAAAAAAACgfwAWAAAAAMD///9//+H//////wAAAAAAAAAAAAAgfwAAAAAAAMD///9//jPg////fwAAAAAAAAAAAAAAfgAAAAAAAOD//////H/A////PwEAAAAAAAAAAAAAfAAIAAAAAOD//////f/A/+f/BwAAAAAAAAAAAAAAfDBwAAAAAOD/////+X8A/sN/AAAAAAAAAAAAAAAA+DgAAwAAAOD/////+T8A/oB/AwAAAAAAAAAAAAAA4B8AAAAAAOD/////8x8AfoB/AAMAAAAAAAAAAAAAgPwAAAAAAOD/////8wcAPoD+AAEAAAAAAAAAAAAAAPgBAAAAAOD/////7wEAHAD+AQEAAAAAAAAAAAAAAMAAAAAAAOD/////PwAAHAD8AQQAAAAAAAAAAAAAAICAAgAAAMD/////HwMAGADgAAoAAAAAAAAAAAAAAADBfgAAAID//////wMAGABAAAAAAAAAAAAAAAAAAADy/wAAAID//////wEAIAAGAAwAAAAAAAAAAAAAAADw/wEAAAD//////wEAIAAIAAgAAAAAAAAAAAAAAADw/x8AAAD8+P///wAAAAAZYAAAAAAAAAAAAAAAAADg/z8AAAAAwP///wAAAAAbMAAAAAAAAAAAAAAAAADw/z8AAAAAwP//fwAAAAAWfAAAAAAAAAAAAAAAAAD4/38AAAAAwP//HwAAAAAcficAAAAAAAAAAAAAAAD8//8BAAAAwP//DwAAAAAYPiABAAAAAAAAAAAAAAD8//8DAAAAwP//BwAAAAA4vgEaAAAAAAAAAAAAAAD8//8/AAAAgP//BwAAAABwEBL+AAAAAAAAAAAAAAD8////AAAAAP//AwAAAABgAADwAQAAAAAAAAAAAAD8////AQAAAP//AwAAAADABADyAwEAAAAAAAAAAAD4////AQAAAP7/AwAAAAAAHADwBgQAAAAAAAAAAADw////AAAAAP7/BwAAAAAAAAQADAAAAAAAAAAAAADw//9/AAAAAP7/BwAAAAAAAAAAAAAAAAAAAAAAAADg//9/AAAAAP7/BwAAAAAAAICHAAAAAAAAAAAAAADg//8/AAAAAP//BwEAAAAAANDHAAAAAAAAAAAAAADA//8/AAAAAP//hwMAAAAAAPjHAQAAAAAAAAAAAAAA//8/AAAAAP//4QEAAAAAAPzfAQAAAAAAAAAAAAAA/v8/AAAAAP//4AEAAAAAAP7/AwAAAAAAAAAAAAAA/v8fAAAAAP5/wAAAAAAAgP//ByAAAAAAAAAAAAAA/v8fAAAAAP7/4AAAAAAA4P//D0AAAAAAAAAAAAAA/v8HAAAAAPz/4AAAAAAA8P//HwAAAAAAAAAAAAAA/v8AAAAAAPx/YAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPw/AAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPw/AAAAAAAA8P//PwAAAAAAAAAAAAAA/38AAAAAAPgfAAAAAAAA4P//PwAAAAAAAAAAAAAA/z8AAAAAAPAPAAAAAAAA4P//PwAAAAAAAAAAAAAA/x8AAAAAAPAHAAAAAAAA4B/+PwAAAAAAAAAAAAAA/w8AAAAAAPABAAAAAAAA4Af0HwAAAAAAAAAAAAAA/wMAAAAAAAAAAAAAAAAAAADwDwAIAAAAAAAAAACA/wMAAAAAAAAAAAAAAAAAAADgDwAQAAAAAAAAAACA/wEAAAAAAAAAAAAAAAAAAADAAgBwAAAAAAAAAACAfwAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAACAHwAAAAAAAAAAAAAAAAAAAAAABgAQAAAAAAAAAACAHwAAAAAAAAAAAAAAAAAAAAAABgAMAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAIADAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAgwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'),c=>c.charCodeAt(0)),CC='96,66,-96,60,-104,45,103,37,-53,-11,134,-26,80,23,-65,-35,67,48,24,-3,3,28,-42,73,-102,24,45,24,30,16,117,-2,18,27,54,32,103,47,-74,-9,19,15,17,-12,-4,17,25,-29,9,17,-73,4,40,9,-65,-17,-10,20,30,26,35,-6,-66,7,8,10,69,30,17,-22,-71,-37,36,-17,35,39,28,-13,97,21,66,34,-7,43,30,7,20,7,38,1,24,-22,-9,30,47,-19,31,49,101,15,-4,40,46,5,59,39,145,-6,13,6,63,42,48,16,16,62,44,33,138,38,-58,-23,13,67,30,-19,10,51,15,-1,110,4,26,64,106,17,-6,8,12,43,56,21,19,52,123,12,173,-42,-2,12,12,-1,-78,-1,-3,54,32,1,-1,8,-11,10,25,46,104,18,-59,5,28,53,75,42,-15,14,39,35,105,13,-56,-33,10,34,84,28,-56,4,71,39,90,24,23,39,-85,13,127,40,39,15,2,10,-79,22,-87,15,34,-13,25,43,-90,16,-19,65,-9,6,-12,24,-8,40,19,47,48,40,37,31,14,48,15,50,54,24,-12,9,21,44,-80,9,43,42,81,8,25,57,24,55,1,8,-8,53,17,45,-84,10,18,44,-70,19,19,49,8,47,26,59,10,56,5,52,90,27,-15,12,121,24,28,47,5,51,20,41,-73,19,45,40,28,-30,10,2,30,-3,22,42,160,-9,30,-2,166,-21,35,31,-89,17,42,12,-89,14,179,-17,15,46,31,-26,48,29,-59,-52,-78,26,126,-9,-15,13,19,43,-77,18,51,25,115,5,36,34,-66,18,-61,10,167,-16,33,35,35,32'.split(',').map(Number);
const BR=['조선미녀','티르티르','스킨1004','라운드랩','스킨푸드','아이유닉','하우스오브허','닥터나인틴'];
const HB=BR.map((_,i)=>{const a=(i+.5)/8*Math.PI*2;return[Math.cos(a)*7.1,Math.sin(a)*5.75,Math.sin(a*2)*1.2]});
{let n=0;
 const land=[];for(let j=0;j<120;j++)for(let i=0;i<240;i++){const k=j*240+i;if(LM[k>>3]>>(k&7)&1)land.push([-180+i*1.5,90-j*1.5,Math.cos((90-(j+.5)*1.5)*RAD)])}
 let ls=0;const cum=land.map(l=>ls+=l[2]);const pick=()=>{const v=rnd()*ls;let a=0,b=cum.length-1;while(a<b){const m=a+b>>1;cum[m]<v?a=m+1:b=m}return land[a]};
 let dry=true;const put=(x,y,z,a,big=0,tone=0)=>{if(dry){n++;return}if(n>=N)return;const i=n*3;T[i]=x;T[i+1]=y;T[i+2]=z;AL[n]=a;R[n]=big;TN[n]=tone;
   const q=rnd();let s,sa;
   if(q<.8){const l=pick();s=sph(l[0]-.4+rnd()*2.3,l[1]+.4-rnd()*2.3);sa=.9}
   else if(q<.9){const u=rnd()*2-1,p=rnd()*6.283,c=Math.sqrt(1-u*u);s=[c*Math.cos(p)*GR,u*GR,c*Math.sin(p)*GR];sa=.16}
   else{const b=HB[rnd()*8|0],r=Math.cbrt(rnd())*.34,u=rnd()*2-1,p=rnd()*6.283,c=Math.sqrt(1-u*u);s=[b[0]+c*Math.cos(p)*r,b[1]+u*r,b[2]+c*Math.sin(p)*r];sa=2}
   S[i]=s[0];S[i+1]=s[1];S[i+2]=s[2];SA[n]=sa;D[n]=Math.max(0,y)/13.2*.6+rnd()*.13;n++};
 const hash=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5;return v-Math.floor(v)};
 /* the headquarters, measured from a photo: charcoal panels, vertical curtain wall, projecting entrance, sign.
    tones: 0 black line, 1 silver, 2 white light, 3 charcoal fill */
 const ROT=.4,PX=.3,PZ=1,co=Math.cos(ROT),si=Math.sin(ROT),EY=2.5,EZ=-23;
 const wd=(x,y,z)=>[PX+x*co-z*si,y,PZ+x*si+z*co],EL=[(0-PX)*co+(EZ-PZ)*si,EY,-(0-PX)*si+(EZ-PZ)*co];
 const B={x0:-4.4,x1:5.6,y:13.2,d:3.6},C={x0:-1.35,x1:2.85,y:4.15,z:-2.2},V={x0:-1.45,x1:4.45,y0:4.15,y1:7.35,z:1.1};
 const BX=[[0,B.x0,B.x1,B.y,0,B.d,ROT,PX,PZ],[1,C.x0,C.x1,C.y,C.z,0,ROT,PX,PZ],[5,-8.6,-6.2,5.6,2.4,5,.4,-7.4,3.7],[6,-11.4,-9.4,3.4,3.4,5.6,.4,-10.4,4.5],[7,7.4,9.6,6.6,2.4,5,.4,8.5,3.7],[8,10.4,12.4,3.8,3.4,5.6,.4,11.4,4.5]];
 const hid=(q,x,y,z)=>{const dx=x,dy=y-EY,dz=z-EZ;for(const[bq,x0,x1,y1,z0,z1,r,bx,bz]of BX){if(bq===q)continue;const c=Math.cos(r),s=Math.sin(r),ox=(0-bx)*c+(EZ-bz)*s,oz=-(0-bx)*s+(EZ-bz)*c,vx=dx*c+dz*s,vz=-dx*s+dz*c;let t0=0,t1=.985;for(const[o,v,l,h]of[[ox,vx,x0-(bq<2?0:bx),x1-(bq<2?0:bx)],[oz,vz,z0-(bq<2?0:bz),z1-(bq<2?0:bz)],[EY,dy,0,y1]]){if(Math.abs(v)<1e-6){if(o<l||o>h)t1=-1;continue}const a=(l-o)/v,e=(h-o)/v;t0=Math.max(t0,Math.min(a,e));t1=Math.min(t1,Math.max(a,e))}if(t0<t1)return true}return false};
 /* is a local point seen through an opening in plane z=zp? */
 const thru=(x,y,z,zp,x0,x1,y0,y1)=>{const t=(zp-EL[2])/(z-EL[2]),X=EL[0]+(x-EL[0])*t,Y=EL[1]+(y-EL[1])*t;return X>x0&&X<x1&&Y>y0&&Y<y1};
 let K=1;const dot=(q,x,y,z,a,big,tone)=>{const w=wd(x,y,z);if(!hid(q,...w))put(...w,a,big,tone)};
 const inC=(x,y,z)=>thru(x,y,z,C.z,C.x0+.13,C.x1-.13,0,C.y-.2),inV=(x,y,z)=>thru(x,y,z,0,V.x0,V.x1,V.y0-.2,V.y1);
 /* fill(plane, u range, v range, dots per square unit) */
 const fill=(q,f,u0,u1,v0,v1,d,a,big,tone,ok)=>{const m=Math.round((u1-u0)*(v1-v0)*d*K);for(let k=0;k<m;k++){const u=mix(u0,u1,rnd()),v=mix(v0,v1,rnd()),p=f(u,v);if(ok&&!ok(u,v,p))continue;dot(q,...p,a,big,tone)}};
 const line=(q,p,r,d,a=.95,tone=0,ok,big=1)=>{const L=Math.hypot(r[0]-p[0],r[1]-p[1],r[2]-p[2]),m=Math.round(L*d*K);for(let k=0;k<m;k++){const t=rnd(),v=[mix(p[0],r[0],t),mix(p[1],r[1],t),mix(p[2],r[2],t)];if(!ok||ok(...v))dot(q,...v,a,big,tone)}};
 const front=(u,v)=>[u,v,0],side=(u,v)=>[B.x0,v,u];
 const hole=(u,v)=>u>V.x0-.02&&u<V.x1+.02&&v<V.y1+.02&&(v>V.y0-.3||(u<C.x1))&&!(v<V.y0-.3&&u>C.x1);
 const joint=(u,v,o,pw,ph,g=.035)=>{const a=((u-o)%pw+pw)%pw,b=((v-.35)%ph+ph)%ph;return a>g&&a<pw-g&&b>g&&b<ph-g};
 const WL=-1.45;const raise=()=>{
 /* neighbours, faint silver */
 for(const[q,x0,x1,y1,z0,z1,r,bx,bz]of BX.slice(2)){const c=Math.cos(r),s=Math.sin(r),m=Math.round(2300*K),fw=x1-x0;for(let k=0;k<m;k++){const fr=rnd()<.68,t=rnd();let u=rnd(),v=rnd();const o=rnd();if(o<.45)v=Math.round(v*y1/.42)*.42/y1;else if(o<.8)u=Math.round(u*8)/8;else if(o<.9)u=rnd()<.5?0:1;else v=1;const x=(fr?x0+u*fw:x0)-bx,z=(fr?z0:z0+u*(z1-z0))-bz,w=[bx+x*c-z*s,v*y1,bz+x*s+z*c];if(!hid(q,...w))put(...w,.75,0,1)}}
 /* pavement */
 for(let k=0;k<6500*K;k++){const x=(rnd()-.5)*36,z=-7+rnd()*17;if(!hid(9,x,.01,z))put(x,Math.sin(x*.5+z)*.03,z,.12+rnd()*.34,0,1)}
 /* left return and left wall: matte charcoal panels, joints left open */
 fill(0,side,0,B.d,0,B.y,300,.86,2,3,(u,v)=>joint(u,v,0,.9,1.62));
 const glassL=(u,v)=>(u<-3.6&&v>8.45)||(u>-3.6&&u<-2.7&&v>10.07);
 fill(0,front,B.x0,WL,0,B.y,680,.95,2,3,(u,v)=>joint(u,v,B.x0,1.0166,1.62)&&!glassL(u,v));
 fill(0,front,B.x0,-2.47,8.45,B.y,420,.8,1,1,(u,v)=>glassL(u,v)&&joint(u,v,B.x0,1.0166,1.62));
 /* curtain wall: tall alternating strips of glass and charcoal */
 {const ed=[WL];const ws=[.62,.3,.74,.34,.52,.42,.8,.3,.58,.36,.66,.32,.5];let i=0;while(ed[ed.length-1]<B.x1){ed.push(Math.min(B.x1,ed[ed.length-1]+ws[i++%ws.length]))}
  for(let j=0;j<ed.length-1;j++){const u0=ed[j],u1=ed[j+1],dark=j%2===1,ok=(u,v)=>!hole(u,v);
   if(dark)fill(0,front,u0+.025,u1-.025,0,B.y,720,.95,2,3,(u,v)=>ok(u,v)&&((v-.35+(j%4)*.8)%3.24+3.24)%3.24>.05);
   else{fill(0,front,u0+.03,u1-.03,0,B.y,430,.85,1,1,(u,v)=>{if(!ok(u,v))return false;const c=Math.floor((v-.35)/1.62),h=hash(j,c),k=((v-.35)%1.62+1.62)%1.62/1.62,sl=(u-u0)/(u1-u0);return rnd()<.16+h*.55+(k+sl*.5>1.05?.4:0)});
    for(let y=.35;y<B.y;y+=1.62)line(0,[u0,y,0],[u1,y,0],210,.7,0,ok)}
   line(0,[u0,0,0],[u0,B.y,0],150,.95,0,ok)}}
 /* outline of the volume */
 line(0,[B.x0,0,0],[B.x0,B.y,0],230,1);line(0,[B.x1,0,0],[B.x1,B.y,0],230,1);line(0,[B.x0,B.y,0],[B.x1,B.y,0],230,1);line(0,[B.x0,B.y,0],[B.x0,B.y,B.d],160,1);line(0,[B.x0,0,B.d],[B.x0,B.y,B.d],150,1);
 /* two-storey recess above the entrance, with ceiling lights */
 fill(0,(u,v)=>[u,v,V.z],V.x0,V.x1+1,V.y0-.8,V.y1,2700,1,2,4,(u,v,p)=>inV(...p));
 fill(0,(u,v)=>[u,V.y1,v],V.x0,V.x1,0,V.z,2000,1,2,4,(u,v,p)=>inV(...p));
 fill(0,(u,v)=>[V.x1,v,u],0,V.z,V.y0,V.y1,2400,1,2,4,(u,v,p)=>inV(...p));
 for(const u of[-.1,1.1,2.3,3.5])line(0,[u,V.y0,V.z],[u,V.y0+1.7,V.z],90,.9,1,inV);line(0,[V.x0,V.y0+1.7,V.z],[V.x1,V.y0+1.7,V.z],90,.9,1,inV);
 for(const[u,w]of[[-.4,.35],[1.1,.35],[2.6,.35],[.35,.85],[1.85,.85]])for(let k=0;k<70*K+10;k++)dot(0,u+(rnd()-.5)*.1,V.y1-.03,w+(rnd()-.5)*.14,1,1,2);
 for(const o of[[[V.x0,C.y,0],[V.x0,V.y1,0]],[[V.x0,V.y1,0],[V.x1,V.y1,0]],[[V.x1,0,0],[V.x1,V.y1,0]]])line(0,...o,260,1,1);
 /* entrance: a box standing out from the wall */
 fill(1,(u,v)=>[C.x0,v,u],C.z,0,0,C.y,1700,1,2,4,(u,v)=>Math.abs(u-C.z*.5)>.03);
 const zb=-.45,X0=C.x0+.13,X1=C.x1-.13,Y1=C.y-.2;
 fill(1,(u,v)=>[u,v,C.z],C.x0,C.x1,0,C.y,2600,1,2,4,(u,v)=>u<X0||u>X1||v>Y1);
 fill(1,(u,v)=>[X1,v,u],C.z,zb,0,Y1,900,.8,2,1,(u,v,p)=>inC(...p)&&Math.abs(v-1.85)>.03);
 fill(1,(u,v)=>[u,Y1,v],X0,X1,C.z,zb,1100,.95,2,1,(u,v,p)=>inC(...p));
 fill(1,(u,v)=>[u,v,zb],X0,X1,0,Y1,330,.55,1,1,(u,v,p)=>inC(...p)&&hash(Math.floor((u+v*.6)*1.7),3)>.35);
 for(const o of[[[C.x0,0,C.z],[C.x0,C.y,C.z]],[[C.x1,0,C.z],[C.x1,C.y,C.z]],[[C.x0,C.y,C.z],[C.x1,C.y,C.z]]])line(1,...o,300,1,1);
 for(const o of[[[X1,0,zb],[X1,Y1,zb]],[[X0,Y1,zb],[X1,Y1,zb]],[[X0,2.75,zb],[X1,2.75,zb]]])line(1,...o,260,1,0,inC);
 for(const u of[-.1,1.05,2.2])line(1,[u,0,zb],[u,2.75,zb],240,1,0,inC);
 for(const u of[.94,1.16])line(1,[u,.45,zb-.05],[u,1.95,zb-.05],420,1,0,inC);
 for(let u=X0;u<X1;u+=.11)for(let k=0;k<5;k++)dot(1,u,1.22,zb-.02,inC(u,1.22,zb)?.9:0,1,0);
 };
 const SN=Math.round(N*.075);raise();K=(N-SN)/n*.985;n=0;dry=false;raise();
 /* anything left over thickens the charcoal wall, below the sign in draw order */
 while(n<N-SN){const u=mix(B.x0,WL,rnd()),v=rnd()*8.4;if(joint(u,v,B.x0,1.0166,1.62))dot(0,u,v,0,.5,1,3)}
 /* sign: white letters standing on the front edge of the entrance */
 {const c=document.createElement('canvas');c.width=620;c.height=130;const g=c.getContext('2d',{willReadFrequently:true});g.font='600 88px "Montserrat Variable",Montserrat,Arial,sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('goodai global',310,92,612);const d=g.getImageData(0,0,620,130).data,on=[];for(let i=3;i<d.length;i+=4)if(d[i]>110)on.push(i>>2);
  while(n<N){const o=on[rnd()*on.length|0],u=((o%620)+rnd())/620,v=((o/620|0)+rnd())/130,back=n<N-SN*.8,w=wd(mix(C.x0+.06,C.x1-.22,u)+(back?.03:0),C.y+.04+(92/130-v)*.92,C.z+(back?.09:0));put(...w,1,1,back?1:2)}}
}
$('#hubs').innerHTML=BR.map(b=>`<span>${b}</span>`).join('');const hubs=[...$('#hubs').children];
const DR=[.3+1.05*Math.cos(.4)+.45*Math.sin(.4),1.6,1+1.05*Math.sin(.4)-.45*Math.cos(.4)];let cw,ch,buf,px,mx=0,my=0,mxs=0,mys=0,t0=0;
function sizeCity(){const d=Math.min(devicePixelRatio||1,W<700?2:1.5);cw=city.width=Math.round(W*d);ch=city.height=Math.round(city.clientHeight*d);buf=ctx.createImageData(cw,ch);px=new Uint32Array(buf.data.buffer)}
addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5},{passive:true});
let pn=0;
function drawCity(now){
 if(!t0)t0=now;const p=RM?0:prog(hero);if(p>.04&&now-t0<6000)t0-=Math.min(60,now-pn)*3;pn=now;const el=RM?20:(now-t0)/1000;
 if(el>.15)$('#ht').classList.add('on');
 mxs+=(mx-mxs)*.05;mys+=(my-mys)*.05;
 const th=cl((p-.3)/.45),grow=th*th*th,fade=1-cl((p-.82)/.16),go=eio(cl(p/.95));
 px.fill(0xffffffff);
 const narrow=W<760,kb=eio(cl((el-3)/3.2)),F=mix(narrow?Math.min(ch*1.12,cw*1.32):Math.min(ch*1.5,cw*.9),narrow?Math.min(ch*1.3,cw*2.05):Math.min(ch*1.62,cw*1.02),kb),dist=mix(23,6.4,go);
 const yaw=(Math.sin(el*.22)*.045+mxs*.2)*(1-go)+go*.3,c=Math.cos(yaw),s=Math.sin(yaw),ey=mix(2.5,1.9,go)+mys*.6,bt=(el-3)/2.7,done=bt>1.25,unit=ch/900;
 /* the camera walks to the entrance doors */
 const dZ=DR[0]*s+DR[2]*c+dist,dF=F/dZ,dX=DR[0]*c-DR[2]*s,cx=mix(cw*mix(narrow?.5:.715,narrow?.47:.755,kb),cw/2-dX*dF,go),cy=mix(mix(ch*(narrow?.64:.56)+2.6*F/23,ch*(narrow?.9:.955)-2.5*F/22,kb),ch/2+(DR[1]-ey)*dF,go);
 const ux=cx+dX*dF,uy=cy-(DR[1]-ey)*dF,dw=cw*(.004+grow*.62),dh=ch*(.02+grow*.62),dx=mix(ux,cw/2,grow),dy=mix(uy,ch/2,grow),l=Math.max(0,dx-dw)|0,rr=Math.min(cw,dx+dw)|0,tp=Math.max(0,dy-dh)|0,bo=Math.min(ch,dy+dh)|0,door=th>0;
 const ga=.32-el*.16,tc=Math.cos(.42),ts=Math.sin(.42),gc=Math.cos(ga),gs2=Math.sin(ga),ap=eo(cl(el/1.1)),SR=180,SG2=185,SB=189,FC=[0,0,0,180,185,189,255,255,255,40,43,48,12,13,15];
 if(door)for(let y=tp;y<bo;y++)px.fill(0xff000000,y*cw+l,y*cw+rr);
 for(let i=0,j=0;i<N;i++,j+=3){
  let x=T[j],y=T[j+1],z=T[j+2],al=AL[i],tone=TN[i];
  if(!done){let q=cl((bt-D[i])/.42);if(q<1){q=q*q*(3-2*q);const k=1-q,hub=SA[i]>1.5;let gx=S[j],gy=S[j+1],gz=S[j+2],sa=SA[i];
    if(!hub){const u=gx*gc-gz*gs2;gz=gx*gs2+gz*gc;gx=u;const w=gy*tc+gz*ts;gz=gz*tc-gy*ts;gy=w;if(gz>0)sa*=.16;else if(sa>.5)sa*=.55+.45*cl(-gz/GR)}else sa=.95;
    const sc=.6+.4*ap,sw=k*q*2.4;x=mix(GX+gx*sc,x,q)+Math.sin(i+el*2)*sw;y=mix(GY+gy*sc,y,q);z=mix(GZ+gz*sc,z,q)+Math.cos(i+el*2)*sw;al=mix(sa*ap,al,q);if(q<.62)tone=!hub&&(i%5===0||gz>0)?1:0}}
  else y+=Math.sin(el*1.3+i)*.008;
  const X=x*c-z*s,Z=x*s+z*c+dist;if(Z<.4)continue;
  const f=F/Z,sx=(cx+X*f)|0,sy=(cy-(y-ey)*f)|0;if(sx<1||sy<1||sx>=cw-2||sy>=ch-2)continue;
  const ins=door&&sx>=l&&sx<rr&&sy>=tp&&sy<bo,near=f/unit,a=cl(al*cl(1.35-Z/62,.25,1))*fade,rg=R[i],sz=rg===2&&tone>0&&(done||bt>D[i]+.3)?cl(Math.round(f*(narrow?.052:.045)),2,8):near>150?3:near>62||rg&&(done||bt>D[i]+.3)?2:1;
  const t3=tone*3,inv=ins&&tone===0,fr=inv?255:FC[t3],fg=inv?255:FC[t3+1],fb=inv?255:FC[t3+2];
  for(let v=0;v<sz;v++){let o=(sy+v)*cw+sx;for(let u=0;u<sz;u++,o++){const g=px[o],r0=g&255,g0=g>>8&255,b0=g>>16&255;px[o]=0xff000000|(b0+(fb-b0)*a)<<16|(g0+(fg-g0)*a)<<8|(r0+(fr-r0)*a)}}
 }
 ctx.putImageData(buf,0,0);
 /* routes from Seoul to 170 countries, and the 8 brands around the globe */
 const vis=RM?0:(1-cl((bt+.05)/.22))*fade,pj=(x,y,z)=>{const X=x*c-z*s,Z=x*s+z*c+dist,f=F/Z;return[cx+X*f,cy-(y-ey)*f]};
 if(vis>.01){const d=cw/W;ctx.lineCap='round';
  for(let i=0;i<170;i++){const t=cl((el-.5-i/170*1.3)/.7);if(t<=0)continue;const a=sph(SEOUL[0],SEOUL[1],1),b=sph(CC[i*2],CC[i*2+1],1),w=Math.acos(cl(a[0]*b[0]+a[1]*b[1]+a[2]*b[2],-1,1))||.001,sw=Math.sin(w)||.001,te=eo(t),h=.12+w*.09;let on=false,last=null;ctx.beginPath();
   for(let k=0;k<=18;k++){const u=k/18*te,m=Math.sin((1-u)*w)/sw,n=Math.sin(u*w)/sw,r=GR*(1+Math.sin(u*Math.PI)*h);const vx=(a[0]*m+b[0]*n)*r,vy=(a[1]*m+b[1]*n)*r,vz=(a[2]*m+b[2]*n)*r,gx=vx*gc-vz*gs2,g0=vx*gs2+vz*gc,gy=vy*tc+g0*ts,gz=g0*tc-vy*ts;if(gz>.6){on=false;last=null;continue}const q=pj(GX+gx,GY+gy,GZ+gz);on?ctx.lineTo(...q):ctx.moveTo(...q);on=true;last=q}
   ctx.strokeStyle=`rgba(0,0,0,${.2*vis})`;ctx.lineWidth=.9*d;ctx.stroke();if(last&&t>=1){ctx.fillStyle=`rgba(0,0,0,${vis})`;ctx.beginPath();ctx.arc(last[0],last[1],(W<700?1.4:2.1)*d,0,7);ctx.fill()}}
  hubs.forEach((e,i)=>{const b=HB[i],q=pj(GX+b[0],GY+b[1],GZ+b[2]),t=cl((el-.7-i*.13)/.5),X=q[0]/d,Y=q[1]/d,w2=e._w||(e._w=e.offsetWidth);e.style.opacity=t*vis;e.style.transform=`translate(${cl(X-w2/2,6,W-w2-6)}px,${Y+(b[1]>0?-44:16)}px)`})}
 else if(hubs[0].style.opacity!=='0')hubs.forEach(e=>e.style.opacity='0');
 const ht=$('#ht'),k=cl(p/.32);ht.style.transform=`translate3d(0,${-k*90}px,0) scale(${1+k*.25})`;ht.style.opacity=1-k;$('#hs').style.opacity=cl((el-5.4)/.8)*(1-cl(p/.1));
}

/* ---------- doorway transitions: a corridor whose far door is the next section ---------- */
const gates=$$('.gate').map(g=>({g,c:g.querySelector('canvas'),t:g.querySelector('p'),k:g.dataset.k,a:+g.dataset.a,b:+g.dataset.b,on:watch(g)}));
gates.forEach(o=>o.t.style.color=o.a?'#fff':'#000');
/* kinetic facade: a wall of panels turning over from black to white, starting at the centre */
function drawFlip(o,x,w,h,p,now){const n=Math.max(7,Math.round(W/92)),s=w/n,m=Math.ceil(h/s)+1,oy=(h-m*s)/2,R=Math.hypot(n/2,m/2);
 x.fillStyle='#000';x.fillRect(0,0,w,h);
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const dx=i+.5-n/2,dy=j+.5-m/2,r=Math.hypot(dx,dy)/R,hs=Math.sin(i*12.9+j*78.2)*43758.5,rn=hs-Math.floor(hs);
  const q=eio(cl((p*1.62-r*.82-rn*.14)/.36)),idle=(1-q)*.5*Math.max(0,Math.sin(now/900-r*7))**6,a=q*Math.PI+idle,cs=Math.cos(a),sn=Math.sin(a),f=cs<0,hw=s/2*Math.abs(cs),k=.17*sn,X=(i+.5)*s,Y=oy+(j+.5)*s,H2=s/2;
  const v=Math.round(f?255-120*sn:10+165*sn);x.fillStyle=`rgb(${v},${v},${v})`;const g=q>.999?-.6:q<.001&&idle<.01?.6:0;
  x.beginPath();x.moveTo(X-hw+g,Y-H2*(1+k)+g);x.lineTo(X+hw-g,Y-H2*(1-k)+g);x.lineTo(X+hw-g,Y+H2*(1-k)-g);x.lineTo(X-hw+g,Y+H2*(1+k)-g);x.fill()}
 return cl((p-.42)/.16)}
/* halftone field: dots breathing in waves until they join into solid white */
function drawWave(o,x,w,h,p,now){const g=Math.max(w/(W<700?26:64),8),n=Math.ceil(w/g)+2,m=Math.ceil(h/(g*.866))+2,t=now/1000,cx=w/2,cy=h/2,R=Math.hypot(cx,cy);
 x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.beginPath();const lens=Math.sin(cl(p/.8)*Math.PI);
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){let X=(i-.5+(j%2)*.5)*g,Y=(j-.5)*g*.866;const dx=X-cx,dy=Y-cy,r=Math.hypot(dx,dy)/R;
  const wv=.5+.5*Math.sin(r*13-t*2.3-p*9),w2=.5+.5*Math.sin((X/w*5+Y/h*3)+t*1.1),rise=cl((p*1.75-(1-r)*.75)/.8),amp=(.05+.3*wv*wv+.12*w2)*cl(p*7),sz=g*(amp*(1-rise)+.66*eio(rise));
  const b=lens*.16*(1-r)*Math.sin(r*9-t*1.6);X+=dx*b;Y+=dy*b;if(sz<.3)continue;x.moveTo(X+sz,Y);x.arc(X,Y,sz,0,6.2832)}
 x.fill();if(p>.985){x.fillRect(0,0,w,h)}return cl((p-.74)/.12)}
function drawGate(o,now){const c=o.c,d=Math.min(devicePixelRatio||1,1.5),w=Math.round(W*d),h=Math.round(c.clientHeight*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 const x=c.getContext('2d'),p=RM?.45:prog(o.g),n=11,st=.95,end=1+n*st,cam=eio(p)*(end-.96),roll=RM?0:Math.sin(p*Math.PI)*.16*(o.a?-1:1),{a,b}=o;
 x.setTransform(1,0,0,1,0,0);if(o.k&&!RM){const v=(o.k==='flip'?drawFlip:drawWave)(o,x,w,h,p,now);o.t.style.color='#000';o.t.style.opacity=v*(1-cl((p-.95)/.05));o.t.style.transform=`translateY(${(1-v)*26}px)`;return}x.fillStyle=`rgb(${a},${a},${a})`;x.fillRect(0,0,w,h);x.translate(w/2,h/2);x.rotate(roll);
 const R=z=>{const s=1/Math.max(.06,z-cam);return[w*.5*s,h*.5*s]};
 for(let k=n-1;k>=-1;k--){const z0=1+k*st,z1=z0+st;if(z1-cam<.07)continue;const[a0,b0]=R(k<0?-9:z0),[a1,b1]=R(z1),f=Math.max(0,(k+1)/n)**1.15,stp=k%2?.8:1;
  const q=(pts,m)=>{const v=Math.round(mix(a,b,cl(f*m*stp)));x.fillStyle=x.strokeStyle=`rgb(${v},${v},${v})`;x.beginPath();pts.forEach((t,i)=>i?x.lineTo(...t):x.moveTo(...t));x.closePath();x.fill();x.stroke()};
  q([[-a0,-b0],[a0,-b0],[a1,-b1],[-a1,-b1]],.45);q([[-a0,b0],[a0,b0],[a1,b1],[-a1,b1]],1);q([[-a0,-b0],[-a0,b0],[-a1,b1],[-a1,-b1]],.72);q([[a0,-b0],[a0,b0],[a1,b1],[a1,-b1]],.6);
  if(k>=0){x.strokeStyle=o.a?`rgba(0,0,0,${.12+f*.2})`:`rgba(255,255,255,${.14+f*.3})`;x.lineWidth=d;x.strokeRect(-a0,-b0,a0*2,b0*2)}}
 const[ea,eb]=R(end);x.fillStyle=`rgb(${b},${b},${b})`;x.fillRect(-ea,-eb,ea*2,eb*2);
 const vis=RM?0:cl((ea*2/w-.66)/.2);o.t.style.color=b?'#000':'#fff';o.t.style.opacity=vis*(1-cl((p-.93)/.07));o.t.style.transform=`scale(${.8+.2*vis})`}

/* ---------- elements arriving from depth ---------- */
const zs=$$('[data-z]').map(el=>({el,d:el.dataset.z,on:watch(el),v:0}));
function flyIn(o){let top=0;for(let e=o.el;e;e=e.offsetParent)top+=e.offsetTop;const t=RM?1:cl((scrollY+H*1.02-top)/(H*.5));if(t===o.t)return;o.t=t;const k=1-eo(t),s=o.d==='l'?1:o.d==='r'?-1:0;
 o.el.style.transform=k<.002?'':`perspective(1500px) translate3d(0,${k*70}px,${-k*720}px) rotateX(${k*28}deg) rotateY(${s*k*34}deg)`;o.el.style.opacity=cl(t*1.8)}

/* ---------- experience deck ---------- */
const deck=$('#deck'),cards=$$('.card'),deckOn=watch(deck);let flat=false;
function mode(){flat=RM||W<=960||H<640;document.documentElement.classList.toggle('flat',flat);cards.forEach(c=>{c.style.transform=c.style.opacity=c.style.visibility=''})}
let qs=0;
function drawDeck(){
 if(flat){cards.forEach((c,i)=>{if(RM)return;const r=c.offsetTop+deck.offsetTop,t=eo(cl((scrollY+H-r)/(H*.55))),k=1-t;c.style.transform=k<.002?'':`translate3d(0,${k*60}px,${-k*420}px) rotateY(${(i%2?-1:1)*k*22}deg) rotateX(${k*10}deg)`;c.style.opacity=cl(t*1.6)});return}
 const r=deck.getBoundingClientRect(),q=(cl(-r.top/(r.height-H),0,1))*3.9,ent=cl((H-r.top)/H);qs+=(q-qs)*.14;if(Math.abs(q-qs)<.0005)qs=q;
 cards.forEach((c,i)=>{let d=i?qs-i+.2:ent<1?ent-1:qs;const sg=i%2?-1:1;let z=0,ry=0,rx=0,x=0,o=1;
  if(d<0){const k=eio(cl(i?-d/.62:-d));z=-1700*k;ry=sg*46*k;rx=14*k;x=sg*22*k;o=1-cl((k-.55)/.45)}
  else if(i<cards.length-1){const k=cl((d-.62)/.6);const e=k*k;z=-520*e;ry=-sg*62*e;x=-sg*74*e;o=1-cl((k-.74)/.24)}
  c.style.transform=`translate3d(${x}vw,0,${z}px) rotateY(${ry}deg) rotateX(${rx}deg)`;c.style.opacity=o;c.style.visibility=o<.01?'hidden':'visible';c.style.zIndex=d<0?4-i:9-i})}

/* staircase */
{const L=['상담 예약','강점 기록','수업 시연','적응 지원'],w=122,dx=26,dy=20;let h='';
 L.forEach((t,i)=>{const x=14+i*w,ht=92+i*82,y=410-ht,k=[250,214,120,0][i],top=[255,238,165,60][i],side=[205,165,80,28][i];const c=v=>`rgb(${v},${v},${v})`;
  h+=`<g stroke="#000" stroke-width="1.3" stroke-linejoin="round"><path fill="${c(k)}" d="M${x} ${y}h${w}V410H${x}z"/><path fill="${c(top)}" d="M${x} ${y}l${dx} ${-dy}h${w}l${-dx} ${dy}z"/>${i===3?`<path fill="${c(side)}" d="M${x+w} ${y}l${dx} ${-dy}V390L${x+w} 410z"/>`:''}</g><text x="${x+w/2}" y="${y+48}" fill="${i>1?'#fff':'#000'}">${t}</text>`});
 [0,1,2,3].forEach(i=>{const x=14+i*w+w/2+12,y=410-(92+i*82)-10;h+=`<g fill="${i===3?'#000':'none'}" stroke="#000" stroke-width="2" opacity="${.35+i*.217}"><circle cx="${x}" cy="${y-46}" r="8"/><path d="M${x-10} ${y}v-20a10 12 0 0 1 20 0v20z"/></g>`});
 $('#stair').innerHTML=h}

/* networking simulation: closed groups versus new pairs every round */
const sim=$('#sim'),simOn=watch(sim);let sm=1,ag=[],met=new Set(),nextT=0,round=0;
const SG=[0,70,125,175,215];
function simReset(){met=new Set();round=0;nextT=0;ag=Array.from({length:25},(_,i)=>({g:i%5,x:Math.random(),y:Math.random(),tx:0,ty:0}));$('#met').textContent=0;
 const an=[[.18,.26],[.52,.2],[.83,.3],[.3,.74],[.7,.76]];ag.forEach((a,i)=>{const t=i/5*6.28*1.0+a.g;a.hx=an[a.g][0]+Math.cos(t*1.3)*.075;a.hy=an[a.g][1]+Math.sin(t*1.3)*.13;a.x=a.tx=a.hx;a.y=a.ty=a.hy})}
let pairs=[];
function simRound(){round++;if(round>7){simReset();pairs=[];round=1}const o=ag.map((_,i)=>i).sort(()=>Math.random()-.5);pairs=[];
 while(o.length>1){const a=o.pop();let k=o.findIndex(b=>ag[b].g!==ag[a].g&&!met.has(Math.min(a,b)+'_'+Math.max(a,b)));if(k<0)k=0;const b=o.splice(k,1)[0];pairs.push([a,b,0])}
 const sp=pairs.map((_,i)=>[(i%4+.5)/4,(Math.floor(i/4)+.5)/3]).sort(()=>Math.random()-.5);pairs.forEach(([a,b],i)=>{const[x,y]=sp[i];Object.assign(ag[a],{tx:x-.032,ty:y});Object.assign(ag[b],{tx:x+.032,ty:y})});if(o.length){ag[o[0]].tx=.5;ag[o[0]].ty=.5}}
function drawSim(now){const d=Math.min(devicePixelRatio||1,2),w=Math.round(sim.clientWidth*d),h=Math.round(sim.clientHeight*d);if(sim.width!==w||sim.height!==h){sim.width=w;sim.height=h}const x=sim.getContext('2d');x.clearRect(0,0,w,h);
 if(sm&&now>nextT){simRound();nextT=now+2300}
 const r=Math.min(w,h)*.032;
 ag.forEach((a,i)=>{const jx=RM?0:Math.sin(now/700+i)*.004;a.x+=((sm?a.tx:a.hx)+jx-a.x)*(RM?1:.055);a.y+=((sm?a.ty:a.hy)-a.y)*(RM?1:.055)});
 x.lineWidth=1.6*d;
 if(sm){pairs.forEach(p=>{const a=ag[p[0]],b=ag[p[1]],near=Math.hypot(a.x-a.tx,a.y-a.ty)+Math.hypot(b.x-b.tx,b.y-b.ty)<.03;if(near){if(!p[2]){p[2]=1;const k=Math.min(p[0],p[1])+'_'+Math.max(p[0],p[1]);if(a.g!==b.g)met.add(k);$('#met').textContent=met.size}x.strokeStyle='#000';x.beginPath();x.arc((a.x+b.x)/2*w,a.y*h,r*2.9,0,7);x.stroke()}})}
 else{x.strokeStyle='#999';for(let i=0;i<25;i++)for(let j=i+5;j<25;j+=5){x.beginPath();x.moveTo(ag[i].x*w,ag[i].y*h);x.lineTo(ag[j].x*w,ag[j].y*h);x.stroke()}}
 ag.forEach(a=>{const v=SG[a.g];x.fillStyle=`rgb(${v},${v},${v})`;x.strokeStyle='#000';x.lineWidth=1.2*d;x.beginPath();x.arc(a.x*w,a.y*h,r,0,7);x.fill();x.stroke()})}
simReset();$$('.tg button').forEach(b=>b.onclick=()=>{sm=+b.dataset.m;$$('.tg button').forEach(e=>e.classList.toggle('on',e===b));const keep=ag;simReset();ag.forEach((a,i)=>{a.x=keep[i].x;a.y=keep[i].y});pairs=[]});

/* ---------- figure cards ---------- */
{const v=$('#v3');let h='';for(let i=0;i<150;i++){const x=10+(i%15)*12.8,y=12+Math.floor(i/15)*13.6;h+=`<circle cx="${x}" cy="${y}" r="4" fill="${i<90?'#666':'#fff'}"/>`}v.innerHTML=h;
 let g='<g fill="none" stroke="#fff" stroke-width="1.1"><circle cx="100" cy="75" r="66"/>';for(const y of[-40,-20,0,20,40]){const r=Math.sqrt(66*66-y*y);g+=`<ellipse cx="100" cy="${75+y}" rx="${r}" ry="${r*.12}" opacity=".45"/>`}g+='<g id="mer"></g></g>';$('#v4').innerHTML=g;}
/* 7,303 dots, one per enquiry: 2,241 grey (year 1) then 5,062 white (year 2); hovering sends a wave of light across */
const v1=$('#v1'),v1On=watch(v1),dots=[];let wv=-1,wp=0,hov=false;
{v1.width=640;v1.height=470;const rows=73,gx=640/104,gy=470/rows;for(let i=0;i<7303;i++){const b=i>=2241,k=b?i-2241:i,c=Math.floor(k/rows)+(b?33.5:0);dots.push(c*gx+gx/2,(k%rows)*gy+gy/2,b?1:0)}}
function drawDots(){const x=v1.getContext('2d');x.clearRect(0,0,640,470);const e=wv<0?9:wv*1.5-.25;
 for(let i=0;i<dots.length;i+=3){const X=dots[i],Y=dots[i+1],b=dots[i+2],u=X/640+Math.sin(Y/70)*.025,d=u-e,cr=wv<0?0:Math.exp(-d*d*95),lit=wp===0&&wv>=0&&b?cl(.2+(e-u)*7,.2,1):1,v=b?Math.round(255*Math.max(lit,cr)):Math.round(85+165*cr),s=(b?4.7:3.9)+cr*1.4;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(X-s/2,Y-s/2,s,s)}}
drawDots();
function stepDots(dt){if(wv<0)return;wv+=dt/(wp?2600:1900);if(wv>=1){if(hov){wv=0;wp=1}else wv=-1}drawDots()}
const wave=()=>{if(!RM&&wv<0){wv=0;wp=0}},k1=v1.closest('.kpi');k1.addEventListener('pointerenter',()=>{hov=true;wave()});k1.addEventListener('pointerleave',()=>hov=false);k1.addEventListener('click',wave);
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setTimeout(wave,700)}},{threshold:.8}).observe(v1);let lt=0;
const v4=$('#v4'),globeOn=watch(v4),mer=$('#mer');
function globe(t){let h='';for(let i=0;i<6;i++){const a=(i/6*Math.PI+t/3500)%Math.PI,r=Math.abs(Math.cos(a))*66;h+=`<ellipse cx="100" cy="75" rx="${r.toFixed(1)}" ry="66" opacity=".7"/>`}mer.innerHTML=h}
const ioN=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||RM)return;ioN.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=performance.now();(function f(t){const p=cl((t-s)/1500);el.textContent=Math.round(n*eo(p)).toLocaleString('ko-KR');if(p<1)requestAnimationFrame(f)})(s)}),{threshold:.7});$$('[data-n]').forEach(e=>ioN.observe(e));
if(matchMedia('(hover:hover)').matches&&!RM)$$('.kpi').forEach(k=>{k.style.transition='rotate .3s';k.onpointermove=e=>{const r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;k.style.rotate=`${-y.toFixed(3)} ${x.toFixed(3)} 0 ${(Math.hypot(x,y)*13).toFixed(1)}deg`};k.onpointerleave=()=>k.style.rotate=''});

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

/* closing facade */
function facade(){const f=$('#facade'),w=f.clientWidth,h=f.clientHeight,n=Math.max(6,Math.round(w/110)),s=w/n,r=s*.62;f.setAttribute('viewBox',`0 0 ${w} ${h}`);let o='';for(let y=0;y*r<h;y++)for(let x=0;x<n;x++)o+=`<rect x="${(x*s+7).toFixed(1)}" y="${(y*r+7).toFixed(1)}" width="${(s-14).toFixed(1)}" height="${(r-14).toFixed(1)}"/>`;f.innerHTML=o}

const nav=$('.nav'),flow=[['.s1','d'],['.s2 .head','l'],['.deck','l'],['.s5','l'],['.s6','l'],['.s4','l']].map(([s,c])=>[$(s),c]);let nt='';
function navTone(){let c='';for(const[e,k]of flow){const r=e.getBoundingClientRect();if(r.top<30&&r.bottom>30)c=k}if(c!==nt){nt=c;nav.classList.toggle('d',c==='d');nav.classList.toggle('l',c==='l')}}
/* next scene button: stops on every scene, scrolling slowly enough to see the transitions */
const top=(e,f=0)=>{let y=f*(e.offsetHeight-H);for(let n=e;n;n=n.offsetParent)y+=n.offsetTop;return Math.round(y)};
const stops=()=>[['소개',top($('#why'))],['주요 성과',top($('.kpis'))-Math.max(70,(H-$('.kpis').offsetHeight)/2)],...(flat?cards.map((c,i)=>[`경험 ${i+1}`,top(c)-70]):[.02,.3,.56,.92].map((f,i)=>[`경험 ${i+1}`,top($('.deck'),f)])),['일정 조율 데모',top($('#demo1'))-90],['안내 메시지 데모',top($('#demo2'))-90],['입사 후 계획',top($('#plan'))+H*.04],['행사 자료',top(room,.02)],['행사 현장',top(room,3/7)],['발간 자료',top(room,.93)],['이력',top($('#record'))+H*.04],['증빙 자료',top($('.certs'))],['해주신 말씀',top($('#say'))],['마무리',document.documentElement.scrollHeight-H]];
const nb=$('#next');let run=0,nl='';
function nextStop(){return stops().find(s=>s[1]>scrollY+12)}
setInterval(()=>{if(run)return;const s=nextStop(),l=s?s[0]:'처음으로';if(l!==nl){nl=l;$('#nn').textContent=l;nb.classList.toggle('up',!s);nb.setAttribute('aria-label',s?`다음 장면: ${l}`:l)}},180);
function glide(y){cancelAnimationFrame(run);const a=scrollY,d=y-a,ms=RM?1:cl(Math.abs(d)*.62,850,3000),t0=performance.now();document.documentElement.style.scrollBehavior='auto';(function f(t){const k=cl((t-t0)/ms);scrollTo(0,a+d*(k<.5?2*k*k:1-(-2*k+2)**2/2));if(k<1)run=requestAnimationFrame(f);else stop()})(t0)}
function stop(){cancelAnimationFrame(run);run=0;document.documentElement.style.scrollBehavior=''}
nb.onclick=()=>{const s=nextStop();if(s)glide(s[1]);else glide(0)};['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,ev=>{if(run&&ev.target!==nb)stop()},{passive:true}));
let lw=0,lh=0;
function size(){W=innerWidth;H=innerHeight;if(W===lw&&Math.abs(H-lh)<120&&W<700)return;lw=W;lh=H;mode();sizeCity();measure();facade()}
size();addEventListener('resize',size);addEventListener('load',measure);
function loop(now){const dt=Math.min(60,now-lt);lt=now;if(v1On())stepDots(dt);
 if(heroOn())drawCity(now);gates.forEach(o=>{if(o.on())drawGate(o,now)});zs.forEach(flyIn);
 navTone();if(deckOn()||qs===0)drawDeck();if(simOn())drawSim(now);if(roomOn())drawRoom();if(globeOn()&&!RM||!mer.innerHTML)globe(now);
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
};
if(document.fonts?.load)Promise.race([document.fonts.load('800 46px "Montserrat Variable"','GOODAI'),new Promise(r=>setTimeout(r,900))]).then(start,start);else start();
