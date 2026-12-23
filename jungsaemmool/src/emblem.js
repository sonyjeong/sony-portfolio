/* renders the wreath around the title disc to a transparent PNG (build-time only) */
import * as T from 'three';import {poinsettia,flowerMats} from './flower.js';
const N=1400,R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(N,N,false);R.shadowMap.enabled=true;document.body.appendChild(R.domElement);
const s=new T.Scene(),c=new T.OrthographicCamera(-1.25,1.25,1.25,-1.25,.1,20);c.position.z=8;s.add(new T.HemisphereLight(0xffffff,0xcfc4b0,2.2));const l=new T.DirectionalLight(0xfff2de,2.4);l.position.set(-2.4,3.4,4);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-1.7,right:1.7,top:1.7,bottom:-1.7});l.shadow.radius=6;l.shadow.normalBias=.01;s.add(l);
const G={red:poinsettia('red'),cream:poinsettia('cream'),pink:poinsettia('pink')},M=flowerMats();
const leaf=(a,r,k,z)=>{const m=new T.Mesh(G.red.leaves,M.leaf);m.position.set(Math.cos(a)*r,Math.sin(a)*r,z);m.scale.setScalar(k);m.rotation.z=a*3;m.castShadow=m.receiveShadow=true;s.add(m)};
const f=(deg,r,k,kind,z=.1)=>{const a=deg*Math.PI/180,g=new T.Group();for(const[n,m]of[['petals','petal'],['leaves','leaf'],['core','core']]){const e=new T.Mesh(G[kind][n],M[m]);e.castShadow=e.receiveShadow=true;g.add(e)}g.position.set(Math.cos(a)*r,Math.sin(a)*r,z);g.scale.setScalar(k);g.rotation.set(-Math.sin(a)*.22,Math.cos(a)*.22,deg*.7);s.add(g)};
[[214,1.0,.3,'red',.3],[243,1.0,.235,'cream',.25],[187,.99,.215,'cream',.22],[266,1.0,.17,'red',.15],[166,1.0,.15,'red',.12],[284,1.0,.115,'pink',.1],[151,1.01,.1,'pink',.1],[36,1.0,.225,'red',.25],[60,1.0,.165,'cream',.2],[14,1.0,.16,'cream',.2],[77,1.0,.11,'red',.1],[-3,1.0,.11,'pink',.1]].forEach(q=>f(...q));
R.setClearColor(0,0);R.render(s,c);window.png=()=>R.domElement.toDataURL('image/png');
