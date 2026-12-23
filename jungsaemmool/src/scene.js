/* Flagship-inspired atelier, built entirely in code (three.js). Two scenes share one depth buffer:
   the street side has a low sun with real shadows, the interior is lit by its luminous ceiling. */
import * as T from 'three';
import {poinsettia,flowerMats} from './flower.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const cv=document.getElementById('gl');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
function start(){
const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',alpha:false});
R.autoClear=false;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const out=new T.Scene(),ins=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.05,140);
const C={stone:0xbdb9af,metal:0x8d8b86,ink:0x24252a,butter:0xdedcb0,cream:0xf1eee4,floor:0xd3d0d2,glass:0x9db3bd};
const tex=(w,h,f,rx=0,ry=0)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}return t};
const std=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.85,metalness:0,...o}),bas=o=>new T.MeshBasicMaterial(o);
const add=(s,g,m,x=0,y=0,z=0,cast=0,rec=0)=>{const e=new T.Mesh(g,m);e.position.set(x,y,z);e.castShadow=!!cast;e.receiveShadow=!!rec;s.add(e);return e};
const box=(s,w,h,d,m,x,y,z,c=1,r=1)=>add(s,new T.BoxGeometry(w,h,d),m,x,y,z,c,r);
const noise=(x,w,h,n,a,b)=>{for(let i=0;i<n;i++){const v=rnd();x.fillStyle=`rgba(${v>.5?b:a},${.03+rnd()*.07})`;const r=1+rnd()*2.4;x.fillRect(rnd()*w,rnd()*h,r,r)}};
/* ---------- textures ---------- */
const concrete=(base,rx,ry)=>tex(1024,1024,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<70;i++){const g=x.createRadialGradient(0,0,0,0,0,1),r=60+rnd()*190;g.addColorStop(0,`rgba(${rnd()>.5?'255,255,250':'70,66,58'},${.03+rnd()*.045})`);g.addColorStop(1,'rgba(128,128,120,0)');x.save();x.translate(rnd()*w,rnd()*h);x.scale(r*1.6,r);x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()}noise(x,w,h,9000,'60,56,50','255,255,250');
  x.strokeStyle='rgba(70,66,58,.3)';x.lineWidth=2;for(const v of[.5,1]){x.beginPath();x.moveTo(0,h*v-1);x.lineTo(w,h*v-1);x.stroke();x.beginPath();x.moveTo(w*v-1,0);x.lineTo(w*v-1,h);x.stroke()}},rx,ry);
const terrazzo=(base,rx,ry)=>tex(512,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);noise(x,w,h,5200,'120,116,124','255,255,255')},rx,ry);
const blob=tex(256,256,(x)=>{const g=x.createRadialGradient(128,128,20,128,128,128);g.addColorStop(0,'rgba(52,48,38,.62)');g.addColorStop(.55,'rgba(58,54,44,.3)');g.addColorStop(1,'rgba(60,56,46,0)');x.fillStyle=g;x.fillRect(0,0,256,256)});
const halo=tex(256,256,x=>{const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'rgba(255,222,150,1)');g.addColorStop(.3,'rgba(255,208,120,.55)');g.addColorStop(1,'rgba(255,200,105,0)');x.fillStyle=g;x.fillRect(0,0,256,256)});
const TL=new T.TextureLoader(),lit2=bas({color:0xfff3cf});
const words=(w,h,lines)=>tex(w,h,x=>{x.textAlign='center';x.textBaseline='middle';for(const l of lines){x.font=`${l.w||400} ${l.s}px Jost, "Century Gothic", sans-serif`;try{x.letterSpacing=(l.k||0)+'px'}catch(e){}if(l.o){x.strokeStyle=l.o;x.lineWidth=l.ow||5;x.strokeText(l.t,w/2,l.y)}if(l.c){x.fillStyle=l.c;x.fillText(l.t,w/2,l.y)}}});
const label=(s,w,h,t,x,y,z,o={})=>add(s,new T.PlaneGeometry(w,h),bas({map:t,transparent:true,depthWrite:false,...o}),x,y,z);

/* winter flowers for the facade and counters */
const PF={red:poinsettia('red'),cream:poinsettia('cream')},PM=flowerMats();
function poin(s,x,y,z,r,kind,o={}){const g=new T.Group(),f=PF[kind];for(const[n,m]of[['petals','petal'],['leaves','leaf'],['core','core']]){const e=new T.Mesh(f[n],PM[m]);e.castShadow=e.receiveShadow=true;g.add(e)}g.position.set(x,y,z);g.scale.setScalar(r);g.rotation.set(o.rx||0,o.ry||0,o.rz??rnd()*6);s.add(g);return g}

/* ================= STREET ================= */
out.add(new T.HemisphereLight(0xeaf2fb,0xd2ccc0,2.35));
const sun=new T.DirectionalLight(0xfff0d8,2.3);sun.position.set(-13,26,22);sun.target.position.set(0,7,0);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:15,bottom:-13,near:5,far:62});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=5;out.add(sun,sun.target);
const W=13,H=17.2,G=4.5,B=6,TOP=14.4,mCon=std(0xffffff,{map:concrete('#cbc7bd',3,1)}),mConS=std(0xffffff,{map:concrete('#cbc7bd',1,4)});
box(out,1.05,H,9,mConS,-W/2+.525,H/2,-4.5);box(out,1.05,H,9,mConS,W/2-.525,H/2,-4.5);box(out,W-2.1,H-TOP,9,mCon,0,(H+TOP)/2,-4.5);
box(out,W+.1,.16,9.1,std(0xaeaaa0),0,H+.06,-4.5);
const brushed=tex(1024,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);['#77756f','#a3a19b','#83817b','#b2b0aa','#86847e'].forEach((c,i)=>g.addColorStop(i/4,c));x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<1500;i++){x.strokeStyle=`rgba(${rnd()>.5?'255,255,255':'40,40,38'},${rnd()*.07})`;const a=rnd()*w,b=rnd()*h,l=20+rnd()*70,t=rnd()*3;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(t)*l,b+Math.sin(t)*l);x.stroke()}x.strokeStyle='rgba(40,40,38,.4)';for(let i=1;i<5;i++){x.beginPath();x.moveTo(w*i/5,0);x.lineTo(w*i/5,h);x.stroke()}});
box(out,W+.1,B-G,.5,std(0xffffff,{map:brushed,metalness:.25,roughness:.5}),0,(G+B)/2,.12);box(out,W+.4,.09,1.1,std(C.ink),0,G-.02,.42);
/* curtain wall: 7 × 4 panes with sky reflections and interior hints */
const pane=tex(1400,840,(x,w,h)=>{const g=x.createLinearGradient(0,0,w*.4,h);g.addColorStop(0,'#a9c2d0');g.addColorStop(.5,'#7f99a6');g.addColorStop(1,'#54666f');x.fillStyle=g;x.fillRect(0,0,w,h);const rows=[0,.14,.36,.63,1];
 for(let c=0;c<7;c++)for(let r=0;r<4;r++){const X=c*200,Y=rows[r]*h,Hh=(rows[r+1]-rows[r])*h,k=(c*5+r*3)%7;x.fillStyle=k<3?`rgba(226,234,232,${.2+k*.1})`:`rgba(28,36,42,${.05*k-.08})`;x.fillRect(X,Y,200,Hh);x.fillStyle='rgba(255,255,255,.13)';x.beginPath();x.moveTo(X,Y+Hh*.75);x.lineTo(X+150,Y);x.lineTo(X+200,Y);x.lineTo(X,Y+Hh);x.fill();if(k===5){x.fillStyle='rgba(236,229,176,.35)';x.fillRect(X,Y+Hh*.7,200,Hh*.3)}}
 x.fillStyle='rgba(255,244,205,.55)';for(let i=0;i<9;i++)x.fillRect(80+i*150,h*.4+((i*37)%50),70,5)});
const ww=W-2.1,wh=TOP-B;add(out,new T.PlaneGeometry(ww,wh),std(0xffffff,{map:pane,roughness:.35}),0,B+wh/2,-.42,0,1);
const mM=std(C.ink,{roughness:.5});for(let i=0;i<=7;i++)box(out,.1,wh,.2,mM,-ww/2+ww*i/7,B+wh/2,-.32);for(const v of[0,.37,.64,.86,1])box(out,ww,.1,.2,mM,0,B+wh*v,-.32);
/* names */
document.fonts?.load('500 90px Jost').catch(()=>{}).finally(()=>{const a=words(1600,300,[{t:'JUNG SAEM MOOL',s:142,y:120,w:400,k:12,c:'#26272b'},{t:'101 SEONGSU',s:52,y:232,w:500,k:10,c:'#26272b'}]);label(out,7.1,1.33,a,0,15.75,.03);
 const b=words(1600,560,[{t:'BLOOMING',s:210,y:150,w:500,k:16,c:'#ffffff'},{t:'YOUTIFUL',s:236,y:390,w:600,k:14,c:'#ffffff'}]);const sh=label(out,7.6,2.66,b,.13,9.72,.2,{color:0x20262b,opacity:.38});sh.renderOrder=1;label(out,7.6,2.66,b,0,9.85,.34).renderOrder=2;
 label(ins,3.9,.46,words(1500,176,[{t:'MICRO FITTING MIST',s:104,y:88,w:500,k:16,c:'#3c3c3a'}]),-8.95,3.24,-10.1,{}).rotation.y=Math.PI/2;
 label(ins,5.6,1.96,words(1600,560,[{t:'FIND YOUR OWN',s:130,y:140,w:400,k:16,c:'#33343a'},{t:'YOUTIFUL',s:250,y:370,w:500,k:16,c:'#33343a'}]),0,2.6,-46.9);dirty=true});
/* ground floor glazing around the entrance */
for(const x of[-5.45,-2.1,2.1,5.45])box(out,.1,G,.12,mM,x,G/2,-.3);
const mGl=new T.MeshBasicMaterial({color:0xcfdde2,transparent:true,opacity:.17,depthWrite:false});add(out,new T.PlaneGeometry(3.35,G),mGl,-3.77,G/2,-.3);add(out,new T.PlaneGeometry(3.35,G),mGl,3.77,G/2,-.3);
const dl=add(out,new T.PlaneGeometry(2.1,3.6),mGl,-1.05,1.8,-.24),dr=add(out,new T.PlaneGeometry(2.1,3.6),mGl,1.05,1.8,-.24);for(const d of[dl,dr]){for(const s of[-1,1]){const f=new T.Mesh(new T.BoxGeometry(.05,3.6,.05),mM);f.position.x=s*1.02;d.add(f)}const h=new T.Mesh(new T.CylinderGeometry(.022,.022,1.1,10),std(0x55555a));h.position.set(d===dl?.85:-.85,-.5,.07);d.add(h)}
box(out,4.2,.08,.12,mM,0,3.64,-.3);
[[5.5,16.1,1.15],[2.9,14.5,.82],[5.75,13.3,.98],[4.5,14.75,.62],[3.7,12.5,.6],[5.4,11.2,.8],[-1.9,7.35,1],[-4.1,8.55,.78],[-5.5,9.2,.55],[-3.5,7.1,.5],[-5.3,6.7,1.02],[-3.6,5.55,.82],[-6,5,.6],[4.9,8.7,.5],[-1,8.2,.42]].forEach(([x,y,r],i)=>poin(out,x,y,.4+(i%3)*.12,r*1.14,i%5===1||i%5===4?'cream':'red',{rx:-.1+(i%4)*.06,ry:(i%5-2)*.1}));
/* warm bulbs along the rectangular edges of the building */
{const P=[],run=(a,b,n)=>{for(let i=0;i<=n;i++){const t=i/n;P.push([mix(a[0],b[0],t),mix(a[1],b[1],t)+(a[1]===b[1]?-.05*Math.sin(t*Math.PI*n/4)**2:0),a[2]])}};
 const e=W/2+.03,z=.12;run([-e,.35,z],[-e,H,z],40);run([e,.35,z],[e,H,z],40);run([-e+.32,H+.06,z],[e-.32,H+.06,z],30);run([-ww/2-.12,TOP+.12,z],[ww/2+.12,TOP+.12,z],26);run([-e-.1,G-.14,.99],[e+.1,G-.14,.99],32);
 const g=new T.SphereGeometry(.062,10,8),bm=bas({color:0xfff6d8});for(const p of P)add(out,g,bm,...p);
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(P.flatMap(p=>[p[0],p[1],p[2]+.08]),3));const pt=new T.Points(pg,new T.PointsMaterial({map:halo,size:.86,transparent:true,depthWrite:false,opacity:.9}));pt.renderOrder=3;out.add(pt)}
/* street */
for(const s of[-1,1]){box(out,5.2,4.9,.4,mCon,s*9.05,2.45,-.7);box(out,5.3,.12,.6,std(C.ink),s*9.05,4.95,-.7)}
add(out,new T.PlaneGeometry(120,60),std(0xffffff,{map:concrete('#cdc9c0',26,13)}),0,-.01,29.7,0,1).rotation.x=-Math.PI/2;
box(out,W+3,.05,3,std(0xd8d4cb),0,.0,1.4);
for(const[x,w,h,d,c]of[[-15.6,10,9.5,9,0xd6d2ca],[-27,11,13,9,0xc9c6c0],[15.4,9,7.6,9,0xdedad2],[26,11,11.5,9,0xcdc9c3]]){box(out,w,h,d,std(c),x,h/2,-6);for(let i=0;i<3;i++)for(let j=0;j<Math.floor(h/3);j++)box(out,w*.2,1.5,.1,std(0x8b9aa2),x-w*.3+i*w*.3,2+j*2.9,-1.5,0)}
const tree=(x,z,s)=>{add(out,new T.CylinderGeometry(.07*s,.11*s,2.6*s,8),std(0x6e6254),x,1.3*s,z,1);for(let i=0;i<9;i++)add(out,new T.IcosahedronGeometry((.55+rnd()*.4)*s,2),std([0x8ea06c,0x9dad78,0x7f925f][i%3]),x+(rnd()-.5)*1.5*s,(2.8+rnd()*1.5)*s,z+(rnd()-.5)*1.3*s,1,1)};tree(-9.3,2.4,1.25);tree(9.6,3,1.1);
const sky=add(out,new T.SphereGeometry(110,24,16),bas({side:T.BackSide,fog:false,map:tex(64,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7fa9d2');g.addColorStop(.3,'#a4c4e0');g.addColorStop(.49,'#e6eef2');g.addColorStop(1,'#e6eef2');x.fillStyle=g;x.fillRect(0,0,w,h)})}));

/* ================= INTERIOR ================= */
ins.add(new T.HemisphereLight(0xfffdf4,0xdedbd0,2.8));
const key=new T.DirectionalLight(0xfffaea,.95);key.position.set(5,9,4);ins.add(key);const fill=new T.DirectionalLight(0xe9eef5,.35);fill.position.set(-6,3,8);ins.add(fill);
const D=48,X=9,CH=4.3,wallT=(a,b)=>tex(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.18,'#ffffff');g.addColorStop(.8,'#fbfaf7');g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h)});
const mWall=std(C.cream,{map:wallT('#fffef8','#d5d1c6'),side:T.DoubleSide}),mStone=std(0xffffff,{map:concrete('#d3d0c8',5,1),side:T.DoubleSide});
const flat=(w,h,m,x,y,z,ry=0,rx=0)=>{const e=add(ins,new T.PlaneGeometry(w,h),m,x,y,z);e.rotation.set(rx,ry,0);return e};
flat(X*2,D,std(0xffffff,{map:terrazzo('#d5d2d4',6,16)}),0,0,-D/2-.5,0,-Math.PI/2);
const lum=bas({color:0xfffef9});flat(X*2,D,lum,0,CH,-D/2-.5,0,Math.PI/2);
flat(24,CH,mWall,-X,CH/2,-12.5,Math.PI/2);flat(24,CH,mWall,X,CH/2,-12.5,-Math.PI/2);flat(24,CH,mStone,-X,CH/2,-36.5,Math.PI/2);flat(24,CH,mStone,X,CH/2,-36.5,-Math.PI/2);flat(X*2,CH,mStone,0,CH/2,-47);
/* curved soffits and light domes */
const soff=(cz,r,m)=>{const s=new T.Shape();s.moveTo(-X,-12);s.lineTo(X,-12);s.lineTo(X,12);s.lineTo(-X,12);s.closePath();const h=new T.Path();h.absellipse(0,0,r*1.12,r,0,Math.PI*2);s.holes.push(h);const g=new T.ExtrudeGeometry(s,{depth:.42,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:4,curveSegments:72});const e=add(ins,g,m,0,CH-.42,cz);e.rotation.x=Math.PI/2;e.position.y=CH-.02;return e};
const mSof=std(0xf4f1e6,{side:T.DoubleSide});soff(-12.4,6.1,mSof);soff(-36.4,5.4,std(0xe6e3da,{side:T.DoubleSide}));
const glow=tex(256,256,x=>{const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'#ffffff');g.addColorStop(.8,'#fffdf2');g.addColorStop(1,'#f1ecd6');x.fillStyle=g;x.fillRect(0,0,256,256)});
const dome=(x,z,r)=>{const p=[];for(let i=0;i<=18;i++){const t=i/18;p.push(new T.Vector2(mix(r,r*.56,Math.pow(t,.62)),mix(CH-.02,CH-.98,Math.pow(t,1.5))))}p.push(new T.Vector2(r*.535,CH-1.0));add(ins,new T.LatheGeometry(p,72),std(0xf0ecdd,{side:T.DoubleSide}),x,0,z);const d=add(ins,new T.CircleGeometry(r*.54,64),bas({map:glow}),x,CH-.99,z);d.rotation.x=Math.PI/2};
dome(0,-9.5,3.1);dome(0,-34,2.6);
/* islands */
const mBut=std(C.butter,{roughness:.55}),mTop=std(0xf4f3e6,{roughness:.25}),mGro=std(0xbdba92);
const rounded=(r,h,k=.16)=>{const p=[new T.Vector2(0,0),new T.Vector2(r-k,0)];for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;p.push(new T.Vector2(r-k+Math.cos(a)*k,k+Math.sin(a)*k))}for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push(new T.Vector2(r-k+Math.cos(a)*k,h-k+Math.sin(a)*k))}p.push(new T.Vector2(0,h));return new T.LatheGeometry(p,72)};
const shade=(x,z,r,o=1)=>{const e=flat(r*2,r*2,bas({map:blob,transparent:true,opacity:o,depthWrite:false}),x,.012,z,0,-Math.PI/2);e.renderOrder=1;return e};
const mSil=std(0xc9cbce,{metalness:.35,roughness:.35}),mBot=std(0xeef3f4,{roughness:.15,transparent:true,opacity:.72}),mInk=std(0x2b2c31,{roughness:.4}),mPan=std(0xdcb294);
function things(x,y,z,r,n){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.4,q=r*(i%2?.62:.8),X0=x+Math.cos(a)*q,Z0=z+Math.sin(a)*q;if(i%3===0){add(ins,new T.CylinderGeometry(.055,.055,.24,20),mBot,X0,y+.12,Z0);add(ins,new T.CylinderGeometry(.057,.057,.055,20),mSil,X0,y+.265,Z0);add(ins,new T.CylinderGeometry(.03,.036,.05,16),mTop,X0,y+.315,Z0)}else if(i%3===1){add(ins,new T.CylinderGeometry(.085,.085,.035,28),mInk,X0,y+.018,Z0);add(ins,new T.CylinderGeometry(.068,.068,.04,28),mPan,X0,y+.02,Z0)}else{add(ins,new T.CylinderGeometry(.075,.075,.09,24),mTop,X0,y+.045,Z0);add(ins,new T.CylinderGeometry(.078,.078,.04,24),mSil,X0,y+.11,Z0)}}}
function dome3(x,y,z,R0,n,kind){const f=new T.Vector3(0,0,1);for(let q=0;q<n;q++){const v=1-q/n*.92,a=q*2.4,h=Math.sqrt(1-v*v),d=new T.Vector3(Math.cos(a)*h,v,Math.sin(a)*h);const g=poin(ins,x+d.x*R0,y+d.y*R0*.85,z+d.z*R0,R0*(q?.62:.74),kind);g.quaternion.setFromUnitVectors(f,d)}}
function island(x,z,r,h=1,fl=0){shade(x,z,r*1.5);add(ins,rounded(r,h),mBut,x,0,z);add(ins,new T.CylinderGeometry(r-.13,r-.13,.02,64),mTop,x,h+.005,z);for(const k of[.36,.66]){const t=add(ins,new T.TorusGeometry(r+.001,.008,6,72),mGro,x,h*k,z);t.rotation.x=Math.PI/2}things(x,h+.015,z,r,Math.round(r*9));if(fl)for(let i=0;i<fl;i++){const px=x+(i-(fl-1)/2)*.46;add(ins,new T.CylinderGeometry(.13,.1,.2,24),mTop,px,h+.11,z);dome3(px,h+.24,z,.17,8,i%2?'cream':'red')}}
const ring=(x,z,r,c)=>{const e=flat(1,1,std(c),x,.006,z,0,-Math.PI/2);e.geometry=new T.CircleGeometry(r,72)};
ring(.6,-9.8,5.4,0xd6d6bf);ring(0,-34,4.7,0xd3d3bd);
island(0,-9.5,1.75);island(5.9,-6.2,1.5);island(6.1,-13.4,1.35,1,3);
/* media wall between the halls, open on both sides */
box(ins,7.4,CH,.5,mWall,0,CH/2,-22);/* three portrait displays on each side, running the time-of-day scenes */
const bez=std(0x1d1e21,{roughness:.35});
['am','fl','pm'].forEach((n,i)=>{const t=TL.load(`img/scene-${n}.webp`,()=>{dirty=true;dispatchEvent(new Event('s3'))});t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const sm=bas({map:t});for(const f of[1,-1]){const x=(i-1)*2.12*f,z=-22+f*.29;box(ins,1.9,2.5,.07,bez,x,2.5,z);const p=flat(1.8,2.4,sm,x,2.5,z+f*.042,f>0?0:Math.PI);p.userData.keep=1;add(ins,new T.PlaneGeometry(2.7,3.3),bas({map:halo,transparent:true,opacity:.5,depthWrite:false}),x,2.5,z-f*.034).rotation.y=f>0?0:Math.PI}});
/* a bouquet that looks right from every side: each flower faces outward from the dome */
const mPot=std(0xf3f1e8,{roughness:.5});function pot(x,z,k,kind){add(ins,new T.CylinderGeometry(.3*k,.22*k,.62*k,36),mPot,x,.31*k,z);dome3(x,.66*k,z,.42*k,15,kind)}
const long=(x,z,w,d,h,ry=0)=>{const g=new T.Group(),s=new T.Shape(),r=d/2;s.moveTo(-w/2+r,-r);s.lineTo(w/2-r,-r);s.absarc(w/2-r,0,r,-Math.PI/2,Math.PI/2);s.lineTo(-w/2+r,r);s.absarc(-w/2+r,0,r,Math.PI/2,Math.PI*1.5);const e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:h-.16,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:5,curveSegments:28}),mBut);e.rotation.x=-Math.PI/2;e.position.y=.08;g.add(e);g.position.set(x,0,z);g.rotation.y=ry;ins.add(g);const q=shade(x,z,1,.9);q.scale.set(w*.72,d*1.35,1);q.rotation.z=ry};
long(0,-20.2,6.8,1.05,1);things(0,1.0,-20.2,.4,5);
/* side wall: three lit niches presenting the mist */
{const pt=TL.load('img/p55cap.webp',()=>{dirty=true;dispatchEvent(new Event('s3'))});pt.colorSpace=T.SRGBColorSpace;const po=TL.load('img/p55.webp',()=>{dirty=true;dispatchEvent(new Event('s3'))});po.colorSpace=T.SRGBColorSpace;
 const nw=1.25,nh=2.3,sh=new T.Shape();sh.moveTo(-nw/2,0);sh.lineTo(nw/2,0);sh.lineTo(nw/2,nh-nw/2);sh.absarc(0,nh-nw/2,nw/2,0,Math.PI);sh.closePath();const ng=new T.ShapeGeometry(sh,28),rim=new T.TubeGeometry(new T.CatmullRomCurve3(sh.getPoints(26).map(p=>new T.Vector3(p.x,p.y,0)),true,'catmullrom',.02),160,.022,6);
 const back=bas({map:tex(8,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff4d2');g.addColorStop(.6,'#f6ecd0');g.addColorStop(1,'#e4d9b8');x.fillStyle=g;x.fillRect(0,0,w,h)})}),ry=Math.PI/2;{const uv=ng.attributes.uv,p=ng.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,.5,p.getY(i)/nh)}
 [-7.9,-10.1,-12.3].forEach((z,i)=>{const gl=flat(2.6,3.6,bas({map:halo,transparent:true,opacity:.55,depthWrite:false}),-8.985,1.75,z,ry);gl.renderOrder=1;const a=add(ins,ng,back,-8.97,.62,z);a.rotation.y=ry;const r=add(ins,rim,lit2,-8.96,.62,z);r.rotation.y=ry;
  add(ins,rounded(.36,.42,.06),mBut,-8.62,.62,z);box(ins,.8,.05,1.25,mTop,-8.6,.6,z);const hgt=i===1?1.12:.94,w=hgt*(i===1?407/1100:143/420),b=flat(w,hgt,bas({map:i===1?po:pt,transparent:true}),-8.55,1.04+hgt/2,z,ry);b.renderOrder=2})}
for(let i=0;i<5;i++){const e=box(ins,.03,.02,4,std(0x8f8d86),-8.97,3.62-i*.045,-3.4)}
/* shelves on the right wall */
const mSh=std(0xf6f4ea),lit=bas({color:0xfff9e2});for(const z of[-9.8,-17.2]){for(let k=0;k<4;k++){box(ins,.5,.06,4.4,mSh,8.72,.75+k*.72,z);box(ins,.04,.025,4.3,lit,8.6,.71+k*.72,z);for(let i=0;i<13;i++){const h=.13+((i*5+k*3)%4)*.045;add(ins,new T.CylinderGeometry(.055,.055,h,14),[mBot,mTop,mSil,mBut,mInk][(i+k*2)%5],8.68,.78+k*.72+h/2,z-2+i*.33)}}}
/* slim track lights */
for(const z of[-17.6,-18.9])for(const x of[-5,-1.7,1.7,5]){const e=box(ins,2.2,.03,.05,lit,x,CH-.47,z);e.rotation.y=.25}
/* mirror column + second hall */
island(0,-34,1.55,1,0);island(-5.5,-28.6,1.25,1,3);island(5.7,-29.6,1.3);island(-5.8,-39.5,1.35);island(5.6,-40.4,1.25,1,3);long(0,-45.6,7,.95,.95);things(0,.96,-45.6,.4,5);
for(const s of[-1,1])for(let i=0;i<4;i++){const z=-27+i*-5.6;box(ins,.12,3,2.7,mM,s*8.96,1.95,z);const p=flat(2.5,2.8,bas({map:tex(8,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c4d9e6');g.addColorStop(.75,'#f1f4ef');g.addColorStop(1,'#e8e5c4');x.fillStyle=g;x.fillRect(0,0,w,h)})}),s*8.88,1.95,z,-s*Math.PI/2);for(const v of[-.42,.42])box(ins,.05,2.8,.05,mM,s*8.86,1.95,z+v)}
for(const[x,z,h,r]of[[-8.4,-24.8,1.7,.46],[-8.5,-23.9,1.2,.34],[7.6,-24.8,1.75,.52],[7.1,-24.3,1.15,.34],[-7.7,-33.6,1.6,.46],[7.8,-35,1.7,.5],[7.3,-34.4,1.1,.34],[-7.6,-45.6,1.8,.55],[-6.9,-45.2,1.25,.38],[7.5,-45.6,1.7,.5],[-8.4,-19.6,1.6,.44],[-8.5,-18.7,1.1,.32],[-7.4,-2.4,1.7,.5],[-6.8,-2.1,1.15,.36],[7.6,-2,1.6,.46]]){pot(x,z,r/.5,r<.4?'cream':'red');shade(x,z,.5,.8)}
/* merge everything static that shares a material: a few dozen draw calls instead of hundreds */
for(const s of[out,ins]){s.updateMatrixWorld(true);const by=new Map(),gone=[];s.traverse(e=>{if(!e.isMesh||e.material.transparent||e.parent===dl||e.parent===dr||e===sky)return;const k=e.material.uuid+e.castShadow+e.receiveShadow;if(!by.has(k))by.set(k,[]);by.get(k).push(e)});
 for(const l of by.values()){if(l.length<2)continue;const g=mergeGeometries(l.map(e=>{let q=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();q.applyMatrix4(e.matrixWorld);for(const n of Object.keys(q.attributes))if(!['position','normal'].includes(n)&&!(n==='uv'&&e.material.map)&&!(n==='color'&&e.material.vertexColors))q.deleteAttribute(n);return q}));if(!g)continue;const m=new T.Mesh(g,l[0].material);m.castShadow=l[0].castShadow;m.receiveShadow=l[0].receiveShadow;gone.push(...l);s.add(m)}gone.forEach(e=>e.removeFromParent())}
for(const s of[out,ins])s.traverse(e=>{if(e.isMesh||e.isGroup){e.updateMatrix();e.matrixAutoUpdate=false}});dl.matrixAutoUpdate=dr.matrixAutoUpdate=true;

/* ================= CAMERA ================= one stop per scene: x, y, z, yaw°, horizon shift, fov */
const Y=1.28;let S=[],vw=1,vh=1,dirty=true,last='';
function stops(){const a=vw/vh,far=a>1.15?30.5:Math.max(24,17.5/a),hz=a>1.15?.6:.42;S=[[a>1.15?-2.7:0,1.5,far,0,hz,40],[0,Y,-2.6,0,0,50],[-.5,Y,-3.9,-14,0,50],[1.5,Y,-4.7,32,0,50],[-1.4,Y,-6.4,14,0,50],[-3.9,Y,-13.2,-6,0,50],
 [4.4,Y,-24.6,12,0,50],[2.4,Y,-26.8,4,0,50],[-1.6,Y,-28,-10,0,50],[-3.2,Y,-30.6,-16,0,50],[-3.1,Y,-33.6,-10,0,52],[-2.7,Y,-36.4,6,0,50],[-1.6,Y,-38.4,-14,0,50],[-2.2,Y,-39.4,58,0,50],[a>1.15?-2.7:0,1.5,far-(a>1.15?1:0),0,hz,40]]}
/* paths that must bend round the media wall */
const VIA={5:[[-5.6,Y,-18,-4],[-5.4,Y,-24,-20]].map(p=>p)};
function size(){vw=innerWidth;vh=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,vw<821?1.6:1.5));R.setSize(vw,vh,false);cam.aspect=vw/vh;stops();dirty=true;last=''}
const cat=(p,t)=>{const n=p.length-1,k=Math.min(n-1,Math.floor(t*n)),u=t*n-k,g=i=>p[clamp(i,0,n)],h=(a,b,c,d)=>.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u);return[0,1,2,3].map(i=>h(g(k-1)[i],g(k)[i],g(k+1)[i],g(k+2)[i]))};
function draw(a,b,t,mx,my,force){const key=`${a}|${b}|${t.toFixed(4)}|${mx.toFixed(3)}|${my.toFixed(3)}`;if(key===last&&!dirty&&!force)return;last=key;
 const A=S[a],Bb=S[b];let e=ease(t),p;
 if(a!==b&&VIA[a])p=[...cat([A,...VIA[a],Bb],e),0,50];
 else if(a===13&&b===14)p=t<.5?[A[0],A[1]+t*1.2,A[2]+t*9,A[3],0,50+t*10]:[Bb[0],Bb[1],Bb[2]-(1-t)*(1-t)*26,0,Bb[4],40];
 else if(a===0&&b===1){const z=ease(clamp(t/.96,0,1)),q=ease(clamp(t/.62,0,1));p=[mix(A[0],0,q),mix(A[1],Y,z),mix(A[2],Bb[2],z),0,mix(A[4],0,ease(clamp(t/.7,0,1))),mix(40,50,z)]}
 else{const dy=((Bb[3]-A[3]+540)%360)-180;p=A.map((v,i)=>i===3?v+dy*e:mix(v,Bb[i],e));p[2]-=Math.sin(e*Math.PI)*-.55}
 const op=a===0&&b===1?ease(clamp((t-.38)/.2,0,1)):0;dl.position.x=-1.05-op*2;dr.position.x=1.05+op*2;
 const yw=p[3]*Math.PI/180;cam.position.set(p[0]+Math.cos(yw)*mx*.16,p[1]-my*.05,p[2]-Math.sin(yw)*mx*.16);cam.rotation.set(0,yw-mx*.014,a===b?0:Math.sin(e*Math.PI)*.012*(b%2?1:-1),'YXZ');cam.fov=p[5]+(vw<vh?12:0)*(p[4]>.01?0:1);cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=p[4];cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 R.setClearColor(0xe6eef2);R.clear();const seeOut=cam.position.z>-1.2;R.render(ins,cam);if(seeOut){R.render(out,cam);R.shadowMap.autoUpdate=false}dirty=false}
size();addEventListener('resize',size);sun.shadow.needsUpdate=true;
const ready=()=>(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{dirty=true;dispatchEvent(new Event('s3ready'))});T.DefaultLoadingManager.onLoad=ready;
window.S3={draw,info:()=>R.info.render.calls,redraw:()=>{dirty=true}};document.documentElement.classList.add('gl');dispatchEvent(new Event('s3'));
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();window.S3=null;document.documentElement.classList.remove('gl')});
}
try{start()}catch(e){console.warn('3D unavailable',e)}
