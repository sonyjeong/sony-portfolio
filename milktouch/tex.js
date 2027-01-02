/* procedural makeup swatches: a lit height field of cream smeared over skin, with pearl */
window.Swatch=(()=>{
const N=256,L=new Float32Array(N*N);let q=7;for(let i=0;i<N*N;i++){q=(q*16807)%2147483647;L[i]=q/2147483647}
const n=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let f=x-a,g=y-b;f=f*f*(3-2*f);g=g*g*(3-2*g);const i=a&255,j=b&255,k=(a+1)&255,l=(b+1)&255;const p=L[j*N+i],r=L[j*N+k],s=L[l*N+i],t=L[l*N+k];return p+(r-p)*f+(s+(t-s)*f-p-(r-p)*f)*g};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
/* smears: {x,y,l,w,a,c,pearl,cov} in units of height */
function draw(w,h,skin,sm,seed=1){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cx=cv.getContext('2d'),im=cx.createImageData(w,h),D=im.data,S=hex(skin),Z=new Float32Array(w*h),M=sm.map(()=>new Float32Array(w*h)),as=w/h;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/h,v=y/h,i=y*w+x;let z=n(u*70+seed*9,v*70)*.011+n(u*150,v*150+seed)*.008-Math.abs(n(u*9+v*5,v*16)-.5)*.01;
  sm.forEach((s,k)=>{const dx=u-s.x*as,dy=v-s.y,ca=Math.cos(s.a||0),sa=Math.sin(s.a||0);let p=(dx*ca+dy*sa)/s.l,o=(-dx*sa+dy*ca)/s.w+p*p*.5;const st=n(o*9+seed*31+k*7,p*1.6+k*3),en=n(o*6+k*11+seed*5,seed+3)*.34;
   const m=ss(1,.8,Math.abs(o)+(st-.5)*.12)*ss(1.04,.78,(p>0?p*(1+en*.55):-p*1.04)+(st-.5)*.1);M[k][i]=m;z+=m*(.15+.05*st+.012*n(o*30+k,p*3)+.045*n(p*3.2+k,o*1.6+seed)+.07*Math.exp(-((Math.abs(o)-.8)**2)*34)*(p>-.4?1:.5))});Z[i]=z}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,gx=(Z[y*w+Math.min(w-1,x+1)]-Z[y*w+Math.max(0,x-1)])*h*.03,gy=(Z[Math.min(h-1,y+1)*w+x]-Z[Math.max(0,y-1)*w+x])*h*.03,il=1/Math.hypot(gx,gy,1),nx=-gx*il,ny=-gy*il,nz=il;
  const vg=1-.2*((x/w-.45)**2+(y/h-.4)**2)*2;let df=.74+.44*(nx*-.45+ny*-.6+nz*.66),c=[S[0],S[1],S[2]],sp=Math.max(0,nx*-.26+ny*-.36+nz*.9)**90*10,tm=0,pe=0;
  sm.forEach((s,k)=>{const m=M[k][i],C=s._c||(s._c=hex(s.c));const a=m*(s.cov||.86);for(let j=0;j<3;j++)c[j]+=(C[j]-c[j])*a;tm=Math.max(tm,m);pe=Math.max(pe,m*(s.pearl||0))});
  const g=Math.max(0,nx*-.3+ny*-.42+nz*.855)**(30)*.5*tm,an=nx*5+ny*3+x/h*2.2,hh=L[((y*7919+x*104729+seed*13)>>>0)%(N*N)],fl=pe*(hh>.9?(hh-.9)*9:0)*(.5+.5*Math.sin(hh*900+an*4));
  const ir=pe*.13*(.5+nz*.5);for(let j=0;j<3;j++){const ph=.5+.5*Math.cos(6.283*(an*.55+j*.33));D[i*4+j]=Math.min(255,c[j]*df*vg+255*(g+fl*(.55+ph*.6)+ir*ph*.62+pe*.07)+(1-tm)*sp*2)}D[i*4+3]=255}
 cx.putImageData(im,0,0);return cv}
const Q=[];let on=0;const pump=()=>{const j=Q.shift();if(!j){on=0;return}j();setTimeout(pump,4)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);Q.push(e.target._d);if(!on){on=1;setTimeout(pump)}}}),{rootMargin:'500px'}),cache=new Map();
/* returns markup; call hydrate(root) after insertion */
const jobs=new Map();let id=0;
return{tag(w,h,skin,sm,seed,cls=''){jobs.set(++id,[w,h,skin,sm,seed]);return`<span class="sw ${cls}" style="aspect-ratio:${w}/${h};background:${skin}" data-sw="${id}"></span>`},
 hydrate(root){root.querySelectorAll('[data-sw]').forEach(e=>{const j=jobs.get(+e.dataset.sw);if(!j)return;jobs.delete(+e.dataset.sw);const k=JSON.stringify(j,(a,b)=>a==='_c'?undefined:b);e._d=()=>{let c=cache.get(k);if(!c){c=draw(...j).toDataURL('image/jpeg',.9);cache.set(k,c);if(cache.size>150)cache.delete(cache.keys().next().value)}const i=new Image;i.alt='';i.src=c;i.onload=()=>{e.replaceChildren(i)}};cache.has(k)?e._d():io.observe(e)})}}})();
