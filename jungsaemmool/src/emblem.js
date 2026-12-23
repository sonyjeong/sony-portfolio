/* evergreen wreath for the title disc, rendered to a transparent PNG (build-time only) */
import * as T from 'three';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
let sd=19;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const N=1500,R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(N,N,false);R.shadowMap.enabled=true;document.body.appendChild(R.domElement);
const s=new T.Scene(),c=new T.OrthographicCamera(-1.25,1.25,1.25,-1.25,.1,20);c.position.z=8;
s.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.03).texture;s.environmentIntensity=.34;
s.add(new T.HemisphereLight(0xfffaf0,0x8c8a70,1.15));const l=new T.DirectionalLight(0xfff0d6,2.5);l.position.set(-2.2,3.4,3.6);l.castShadow=true;l.shadow.mapSize.set(4096,4096);Object.assign(l.shadow.camera,{left:-1.4,right:1.4,top:1.4,bottom:-1.4});l.shadow.radius=3;l.shadow.normalBias=.004;s.add(l);
/* sprigs: a stem with needles swept forward, laid around the ring in overlapping rows */
const nd=new T.ConeGeometry(.0052,.098,5);nd.translate(0,.049,0);const SP=400,PN=50,m=new T.InstancedMesh(nd,new T.MeshStandardMaterial({roughness:.62}),SP*PN),M=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0),col=new T.Color();let k=0;
for(let i=0;i<SP;i++){const row=i%3,a=i/SP*Math.PI*2+rnd()*.05,r=.975+[-.055,.055,0][row]+(rnd()-.5)*.05,z=[.02,.02,.085][row]+rnd()*.03,out=[-.52,.52,0][row]+(rnd()-.5)*.75,L=.17+rnd()*.05,
 dir=new T.Vector3(-Math.sin(a)+Math.cos(a)*out,Math.cos(a)+Math.sin(a)*out,.12+rnd()*.22).normalize(),o=new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,z),e1=new T.Vector3().crossVectors(dir,new T.Vector3(0,0,1)).normalize(),e2=new T.Vector3().crossVectors(dir,e1),tone=rnd();
 for(let j=0;j<PN;j++){const u=j/PN,b=j*2.4,sp=.62-.3*u,d=dir.clone().multiplyScalar(1).addScaledVector(e1,Math.cos(b)*sp).addScaledVector(e2,Math.sin(b)*sp).normalize();q.setFromUnitVectors(up,d);const h=(.8+rnd()*.35)*(1-.35*u);
  M.compose(o.clone().addScaledVector(dir,u*L),q,new T.Vector3(1,h,1));m.setMatrixAt(k,M);col.setHSL(.27+tone*.05,.36+rnd()*.12,.085+tone*.05+u*.055+rnd()*.03);m.setColorAt(k++,col)}}
m.castShadow=m.receiveShadow=true;s.add(m);
/* mini ornaments, red and pearl white */
const red=new T.MeshPhysicalMaterial({color:0xb0141f,roughness:.2,metalness:.25,clearcoat:1,clearcoatRoughness:.08}),mat=new T.MeshStandardMaterial({color:0xa51c25,roughness:.55}),wh=new T.MeshPhysicalMaterial({color:0xf6f2e8,roughness:.25,metalness:.05,clearcoat:.8,clearcoatRoughness:.15}),cap=new T.MeshStandardMaterial({color:0xd8b26a,metalness:.85,roughness:.3});
const orn=(deg,r,k2,mt)=>{const a=deg*Math.PI/180,g=new T.Group(),b=new T.Mesh(new T.SphereGeometry(1,40,28),mt),t=new T.Mesh(new T.CylinderGeometry(.22,.25,.24,18),cap);t.position.set(0,.98,.24);b.castShadow=b.receiveShadow=t.castShadow=true;g.add(b,t);g.position.set(Math.cos(a)*r,Math.sin(a)*r,.2);g.scale.setScalar(k2);g.rotation.z=(rnd()-.5)*.7;s.add(g)};
const seq=[[78,.0,.05,red],[96,.045,.036,wh],[118,-.03,.044,mat],[139,.04,.05,wh],[160,-.02,.04,red],[183,.035,.052,red],[202,-.03,.036,wh],[219,.03,.056,mat],[232,-.045,.042,wh],[248,.03,.06,red],[262,-.04,.038,wh],[277,.035,.05,red],[295,-.02,.046,wh],[314,.035,.052,mat],[334,-.03,.038,wh],[352,.03,.05,red],[12,-.03,.044,wh],[31,.035,.052,red],[50,-.03,.038,wh],[63,.045,.042,mat]];
for(const[d,o,k2,mt]of seq)orn(d,.985+o,k2,mt);
R.setClearColor(0,0);R.render(s,c);window.png=()=>R.domElement.toDataURL('image/png');
