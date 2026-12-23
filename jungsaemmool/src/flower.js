/* poinsettia: three whorls of pointed bracts over green leaves, golden centre */
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const lerp=(a,b,t)=>a+(b-a)*t;
function whorl(n,len,wid,z0,rise,droop,off,ca,cb,seed){const pos=[],col=[],idx=[],U=12,V=6,A=new T.Color(ca),B=new T.Color(cb),c=new T.Color();
 for(let p=0;p<n;p++){const jit=Math.sin(seed+p*2.4),a=off+p/n*Math.PI*2+jit*.09,L=len*(1+jit*.09),W=wid*(1+Math.cos(seed+p*1.7)*.1),b0=pos.length/3,tw=jit*.16;
  for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){const u=i/U,v=j/V*2-1,w=W*Math.pow(Math.sin(Math.PI*Math.pow(u*.985+.008,.8)),.85)*(1+.10*Math.sin(u*15+p)*Math.abs(v)*(u>.25&&u<.8?1:0)),r=.05+u*L,x=v*w,z=z0+rise*Math.sin(u*2.1)-droop*u*u+Math.abs(v)*w*.42+x*tw-(1-Math.abs(v))*.012;
   pos.push(Math.cos(a)*r-Math.sin(a)*x,Math.sin(a)*r+Math.cos(a)*x,z);const vein=Math.abs(v)<.12?.0:Math.abs(Math.sin((u*9-Math.abs(v)*2.2)*Math.PI))>.93?.35:1;c.copy(A).lerp(B,Math.min(1,(.25+.75*u)*(.45+.55*vein)*(.8+.2*Math.abs(v))));col.push(c.r,c.g,c.b)}
  for(let i=0;i<U;i++)for(let j=0;j<V;j++){const k=b0+i*(V+1)+j;idx.push(k,k+V+1,k+1,k+1,k+V+1,k+V+2)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g}
const PAL={red:[0x8f1622,0xd23a41],cream:[0xe3dcab,0xfdf6e4],pink:[0xd98d95,0xf6cdca]};
export function poinsettia(kind='red'){const[a,b]=PAL[kind];
 const petals=mergeGeometries([whorl(6,1.0,.235,0,.12,.16,0,a,b,1),whorl(6,.76,.2,.09,.14,.1,.52,a,b,4),whorl(5,.5,.14,.17,.16,.02,.2,a,b,7)]);
 const leaves=whorl(5,1.13,.27,-.08,.05,.16,.3,0x2f4a2c,0x5d7d48,3);
 const s=[];for(let i=0;i<9;i++){const g=new T.SphereGeometry(i?.052:.06,10,8),q=i/8*Math.PI*2;g.translate(i?Math.cos(q)*.105:0,i?Math.sin(q)*.105:0,.27);s.push(g)}
 return{petals,leaves,core:mergeGeometries(s)}}
export const flowerMats=()=>({petal:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62}),leaf:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.75}),core:new T.MeshStandardMaterial({color:0xe4b730,roughness:.7})});
