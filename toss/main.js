import * as THREE from './lib/three.module.min.js';

const isMobile = matchMedia('(max-width: 900px)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);

/* ================= Smooth scroll ================= */
const lenis = new Lenis({ duration: 1.25, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: !reduce });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = document.querySelector(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); lenis.scrollTo(t, { duration: 2.2 });
}));

/* ================= Three.js scene ================= */
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
const DPR = Math.min(devicePixelRatio, isMobile ? 1.5 : 1.75);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 200);
camera.position.set(0, 0, 9);

const N = isMobile ? 7000 : 15000;
const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const shapes = Array.from({ length: 8 }, () => new Float32Array(N * 3));
const set = (s, i, x, y, z) => { s[i * 3] = x; s[i * 3 + 1] = y; s[i * 3 + 2] = z; };
const onSphere = (r) => { const u = rnd(-1, 1), t = rnd(0, Math.PI * 2), q = Math.sqrt(1 - u * u); return [r * q * Math.cos(t), r * u, r * q * Math.sin(t)]; };

// 0 · hero — voices orbiting the core (shell + galaxy disc)
for (let i = 0; i < N; i++) {
  if (i < N * 0.3) set(shapes[0], i, ...onSphere(rnd(1.55, 2.1)));
  else { const r = 2.2 + Math.pow(Math.random(), 1.8) * 5.2, a = rnd(0, Math.PI * 2) + r * 0.35, y = gauss() * 0.14 * r; set(shapes[0], i, r * Math.cos(a), y, r * Math.sin(a)); }
}
// 1 · terrain grid (animated wave in shader)
{ const cols = Math.ceil(Math.sqrt(N * 1.6)), rows = Math.ceil(N / cols);
  for (let i = 0; i < N; i++) { const c = i % cols, r = Math.floor(i / cols); set(shapes[1], i, (c / cols - .5) * 22, -1.4, (r / rows - .5) * 14); } }
// 2 · journey path with 7 nodes
const pathPt = x => [x, Math.sin(x * 0.32) * 1.1, Math.cos(x * 0.22) * 1.2 - 0.6];
for (let i = 0; i < N; i++) {
  if (i < N * 0.42) { const k = i % 7, [px, py, pz] = pathPt(-9 + k * 3), [ox, oy, oz] = onSphere(Math.cbrt(Math.random()) * 0.55); set(shapes[2], i, px + ox, py + oy, pz + oz); }
  else { const [px, py, pz] = pathPt(rnd(-13, 13)); set(shapes[2], i, px + gauss() * .07, py + gauss() * .07, pz + gauss() * .07); }
}
// 3 · speech bubbles — rounded-rect outlines with tails
{ const B = [[-7.5, 3.2, -6, 3.4, 1.6], [-1.5, 4.4, -8, 2.8, 1.3], [5.5, 3.4, -6, 3.6, 1.7], [-6.5, -3.2, -7, 3.0, 1.4], [1.5, -3.8, -9, 3.8, 1.8], [7.5, -2.6, -5.5, 2.6, 1.2]];
  for (let i = 0; i < N; i++) {
    const [cx, cy, cz, w, h] = B[i % B.length], rr = Math.min(w, h) * 0.38, hw = w / 2 - rr, hh = h / 2 - rr;
    if (Math.random() < 0.1) { const t = Math.random(); set(shapes[3], i, cx - w / 2 + 0.55 + t * 0.15, cy - h / 2 - t * 0.55, cz); continue; }
    const segs = [2 * hw, Math.PI * rr / 2, 2 * hh, Math.PI * rr / 2, 2 * hw, Math.PI * rr / 2, 2 * hh, Math.PI * rr / 2];
    let d = Math.random() * segs.reduce((a, b) => a + b), k = 0; while (k < 7 && d > segs[k]) { d -= segs[k]; k++; }
    let x, y; const arc = (ox, oy, a) => [ox + rr * Math.cos(a), oy + rr * Math.sin(a)];
    if (k === 0) [x, y] = [-hw + d, h / 2];
    else if (k === 1) [x, y] = arc(hw, hh, Math.PI / 2 - d / rr);
    else if (k === 2) [x, y] = [w / 2, hh - d];
    else if (k === 3) [x, y] = arc(hw, -hh, -d / rr);
    else if (k === 4) [x, y] = [hw - d, -h / 2];
    else if (k === 5) [x, y] = arc(-hw, -hh, -Math.PI / 2 - d / rr);
    else if (k === 6) [x, y] = [-w / 2, -hh + d];
    else [x, y] = arc(-hw, hh, Math.PI - d / rr);
    set(shapes[3], i, cx + x + gauss() * .03, cy + y + gauss() * .03, cz + gauss() * .05);
  } }
// 4 · five clusters sized by the demo's reason counts (4,3,2,2,1)
{ const cnt = [4, 3, 2, 2, 1], xs = [-6, -3, 0, 3, 6], cum = []; let c = 0; cnt.forEach(v => { c += v / 12; cum.push(c); });
  for (let i = 0; i < N; i++) { const p = Math.random(); let k = cum.findIndex(v => p <= v); if (k < 0) k = 4;
    const [ox, oy, oz] = onSphere((0.55 + Math.sqrt(cnt[k]) * 0.55) * Math.cbrt(Math.random()));
    set(shapes[4], i, xs[k] + ox, -0.6 + oy, oz - 1.5); } }
// 5 · tunnel
for (let i = 0; i < N; i++) { const a = rnd(0, 6.283), r = 3.2 + Math.abs(gauss()) * 0.9; set(shapes[5], i, r * Math.cos(a), r * Math.sin(a), rnd(-30, 6)); }
// 6 · calm deep field
for (let i = 0; i < N; i++) set(shapes[6], i, rnd(-22, 22), rnd(-13, 13), rnd(-26, -6));
// 7 · outro — shell + ring around the core
for (let i = 0; i < N; i++) {
  if (i < N * 0.45) set(shapes[7], i, ...onSphere(rnd(1.7, 2.0)));
  else { const a = rnd(0, 6.283), r = 2.8 + Math.abs(gauss()) * 0.45; set(shapes[7], i, r * Math.cos(a), gauss() * 0.05, r * Math.sin(a)); }
}
const aR = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) aR[i] = Math.random();

const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3));
shapes.forEach((s, k) => geo.setAttribute('p' + k, new THREE.BufferAttribute(s, 3)));
geo.setAttribute('aR', new THREE.BufferAttribute(aR, 4));

const U = {
  uTime: { value: 0 }, uStage: { value: 0 }, uPix: { value: DPR * innerHeight * 0.5 },
  uSize: { value: isMobile ? 0.05 : 0.042 }, uHero: { value: new THREE.Vector3() }, uOut: { value: new THREE.Vector3(0, 1.2, -7) }, uMouse: { value: new THREE.Vector2() }
};
const pMat = new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `
  uniform float uTime,uStage,uPix,uSize; uniform vec3 uHero,uOut; uniform vec2 uMouse;
  attribute vec3 p0,p1,p2,p3,p4,p5,p6,p7; attribute vec4 aR;
  varying vec3 vC; varying float vA;
  vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
  vec3 shp(int i){
    vec3 p;
    if(i==0){p=p0; float r=length(p.xz); p.xz=rot(p.xz,uTime*(0.05+0.35/(r+0.6))); p.y+=sin(uTime*.8+r)*.06; p+=uHero;}
    else if(i==1){p=p1; p.y+=sin(p.x*.55+uTime*.9)*.55+cos(p.z*.7+uTime*.65)*.35+sin((p.x+p.z)*.3-uTime*.5)*.25;}
    else if(i==2){p=p2; p.y+=sin(uTime*1.6+aR.w*6.28)*.04;}
    else if(i==3){p=p3; p.y+=sin(uTime*.7+p.x*.35)*.18; p.x+=cos(uTime*.5+p.y*.4)*.08;}
    else if(i==4){p=p4; p.y+=sin(uTime*1.2+aR.x*6.28)*.05;}
    else if(i==5){p=p5; p.z=mod(p.z+uTime*2.6+30.,36.)-30.; p.xy=rot(p.xy,uTime*.06+p.z*.015);}
    else if(i==6){p=p6; p.xy=rot(p.xy,uTime*.012); p.z+=sin(uTime*.3+aR.y*6.28)*.3;}
    else {p=p7*1.7; p.xz=rot(p.xz,uTime*.2*(aR.z>.5?1.:-.6)); p+=uOut;}
    return p;
  }
  void main(){
    float st=clamp(uStage,0.,7.); int i0=int(floor(st)); if(i0>6) i0=6;
    float f=st-float(i0);
    float d=aR.x*.38; float ff=smoothstep(d,d+.62,f);
    vec3 p=mix(shp(i0),shp(i0+1),ff);
    float bump=sin(ff*3.14159);
    vec3 rn=normalize(vec3(aR.y-.5,aR.z-.5,aR.w-.5)+1e-4);
    // a different transition for every scene change
    if(i0==0){ p+=normalize(p-uHero+1e-4)*bump*3.2; }                 // burst outward
    else if(i0==1){ p.xz=rot(p.xz,bump*(aR.y-.5)*5.); p.y+=bump*1.5; } // twist up
    else if(i0==2){ p.y+=bump*(aR.z-.5)*10.; p.x*=1.-bump*.3; }        // vertical rain
    else if(i0==3){ p.xy=rot(p.xy,bump*6.283*(aR.x-.3)); }             // spiral
    else if(i0==4){ p.z-=bump*aR.w*16.; p.xy*=1.+bump*.6; }            // warp into depth
    else if(i0==5){ p+=rn*bump*7.; }                                    // scatter
    else { p=mix(p,uOut,bump*.55); }                                    // implode to core
    p.xy+=uMouse*.25*(1.+aR.z);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=uSize*(.55+aR.y*1.25)*(1.+bump*.9)*uPix/-mv.z;
    vec3 c1=vec3(.19,.51,.96), c2=vec3(.55,.76,1.), c3=vec3(.92,.96,1.), c4=vec3(.37,.83,1.);
    vC = aR.w<.45?c1:(aR.w<.75?c2:(aR.w<.92?c4:c3));
    vC = mix(vC,c4,bump*.5);
    vA=(.35+.65*aR.z)*smoothstep(32.,6.,-mv.z)*(.75+bump*.5);
  }`,
  fragmentShader: `
  varying vec3 vC; varying float vA;
  void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d); a*=a; gl_FragColor=vec4(vC*1.15,a*vA); }`
});
const points = new THREE.Points(geo, pMat);
points.frustumCulled = false;
scene.add(points);

// glossy core — an original abstract form
const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;
const oU = { uTime: U.uTime, uAmp: { value: 1 }, uAlpha: { value: 1 } };
const orbMat = new THREE.ShaderMaterial({
  uniforms: oU, transparent: true,
  vertexShader: NOISE + `
  uniform float uTime,uAmp; varying vec3 vN; varying vec3 vV; varying float vD;
  float disp(vec3 n){ return snoise(n*.85+vec3(0.,uTime*.2,0.))*.2*uAmp + snoise(n*1.7-uTime*.12)*.045*uAmp; }
  void main(){
    vec3 n=normalize(position); float dd=disp(n); vec3 p=n*(1.+dd);
    vec3 t=normalize(cross(n,vec3(0.,1.,.01))); vec3 bt=normalize(cross(n,t)); float e=.04;
    vec3 pa=normalize(n+t*e); pa*=1.+disp(pa); vec3 pb=normalize(n+bt*e); pb*=1.+disp(pb);
    vec3 nn=normalize(cross(pa-p,pb-p)); if(dot(nn,n)<0.) nn=-nn;
    vN=normalize(normalMatrix*nn); vec4 mv=modelViewMatrix*vec4(p,1.); vV=normalize(-mv.xyz); vD=dd;
    gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `
  uniform float uAlpha; varying vec3 vN; varying vec3 vV; varying float vD;
  void main(){
    vec3 N=normalize(vN), V=normalize(vV);
    float fr=pow(1.-max(dot(N,V),0.),2.4);
    vec3 deep=vec3(.03,.18,.55), mid=vec3(.19,.51,.96), light=vec3(.62,.82,1.);
    vec3 col=mix(deep,mid,smoothstep(-.9,.9,N.y*.7+N.x*.3));
    vec3 L=normalize(vec3(-.4,.8,.6)); vec3 H=normalize(L+V);
    float sp=pow(max(dot(N,H),0.),60.)*1.2; float sp2=pow(max(dot(N,normalize(vec3(.7,-.2,.7)+V)),0.),18.)*.25;
    col+=light*fr*.9 + vec3(.35,.85,1.)*smoothstep(.1,.25,vD)*.25 + sp + sp2*vec3(.5,.8,1.);
    col+=vec3(.5,.3,1.)*pow(fr,3.)*.25;
    gl_FragColor=vec4(col,uAlpha*(.92+fr*.08)); }`
});
const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, isMobile ? 28 : 48), orbMat);
scene.add(orb);
const haloMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 1 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uA; varying vec2 vUv; void main(){ float d=length(vUv-.5)*2.; float a=exp(-d*d*4.)*.55; gl_FragColor=vec4(vec3(.2,.5,1.)*a*uA,a*uA); }` });
const halo = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), haloMat); scene.add(halo);

/* camera keyframes per stage: [position, look-at] */
const K = [
  [[0, .2, 9], [0, 0, 0]], [[0, 6, 8.5], [0, -1.2, 0]], [[0, .9, 7.5], [0, .2, 0]], [[0, 0, 10.5], [0, .2, -1]],
  [[0, 2.6, 11], [0, -.4, -1]], [[0, 0, 7], [0, 0, -10]], [[0, 0, 11], [0, 0, 0]], [[0, .2, 8.5], [0, 0, 0]]
].map(([p, l]) => [new THREE.Vector3(...p), new THREE.Vector3(...l)]);
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
function heroOffset() { const a = innerWidth / innerHeight; return a > 1.1 ? new THREE.Vector3(Math.min(3.6, a * 1.85), .2, 0) : new THREE.Vector3(0, 1.9, 0); }
U.uHero.value.copy(heroOffset());

/* ================= Scroll → stage ================= */
const stageEls = [...document.querySelectorAll('[data-stage]')];
let tops = [];
function measure() {
  tops = stageEls.map(el => { const host = el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el; return host.getBoundingClientRect().top + scrollY; });
  tops.push(document.documentElement.scrollHeight);
}
function computeStage(y) {
  const a = y + innerHeight * .5;
  let i = 0; while (i < stageEls.length - 1 && a >= tops[i + 1]) i++;
  const t = Math.min(1, Math.max(0, (a - tops[i]) / (tops[i + 1] - tops[i])));
  const hold = stageEls[i].id === 'flow' ? .86 : .62;
  return { stage: Math.min(7, i + Math.min(1, Math.max(0, (t - hold) / (1 - hold)))), idx: i, t };
}

/* ================= HUD / nav ================= */
const hudN = document.getElementById('hudN'), hudL = document.getElementById('hudL'), hudBar = document.getElementById('hudBar');
const navLinks = [...document.querySelectorAll('#nav a')];
let curIdx = -1;
function setHud(i) {
  if (i === curIdx) return; curIdx = i;
  const label = stageEls[i].dataset.label;
  gsap.timeline().to(hudL, { yPercent: -110, duration: .3, ease: 'power2.in' })
    .add(() => { hudL.textContent = label; hudN.textContent = String(i).padStart(2, '0'); })
    .fromTo(hudL, { yPercent: 110 }, { yPercent: 0, duration: .45, ease: 'power3.out' });
  navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + stageEls[i].id));
}

/* ================= Render loop ================= */
const mouse = new THREE.Vector2(), mouseS = new THREE.Vector2();
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mouse.set(e.clientX / innerWidth - .5, -(e.clientY / innerHeight - .5)); });
const clock = new THREE.Clock();
const prog = document.getElementById('prog'), topBar = document.getElementById('top');
let flowST = null, stageS = 0;
function frame() {
  const dt = Math.min(clock.getDelta(), .05);
  U.uTime.value += dt;
  const y = lenis.scroll ?? scrollY;
  const st = computeStage(y);
  stageS += (st.stage - stageS) * Math.min(1, dt * 4.2);
  if (Math.abs(st.stage - stageS) < 1e-4) stageS = st.stage;
  if (window.__forceStage !== undefined) stageS = window.__forceStage;
  U.uStage.value = stageS;
  setHud(st.idx);
  hudBar.style.transform = `scaleX(${st.t})`;
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  topBar.classList.toggle('solid', y > 40);

  mouseS.lerp(mouse, Math.min(1, dt * 3)); U.uMouse.value.copy(mouseS);
  const s = Math.min(6.9999, stageS), i0 = Math.floor(s), f = s - i0, e = f * f * (3 - 2 * f);
  camPos.copy(K[i0][0]).lerp(K[i0 + 1][0], e); camLook.copy(K[i0][1]).lerp(K[i0 + 1][1], e);
  const pan = flowST ? flowST.progress : 0;
  const px = (-9 + pan * 18) * Math.max(0, 1 - Math.abs(stageS - 2) * 1.4);
  camPos.x += px; camLook.x += px;
  if (stageS > 2.4 && stageS < 3.6) camPos.x += Math.sin(U.uTime.value * .2) * 1.2 * (1 - Math.abs(stageS - 3) / .6);
  camPos.x += mouseS.x * .8; camPos.y += mouseS.y * .5;
  camera.position.copy(camPos); camera.lookAt(camLook);

  const ow = Math.max(1 - Math.min(1, stageS / .55), Math.min(1, Math.max(0, (stageS - 6.35) / .65)));
  const late = stageS > 4, hero = late ? U.uOut.value : U.uHero.value;
  orb.position.copy(hero); halo.position.copy(hero);
  orb.scale.setScalar(.0001 + ow * (late ? 1.7 : 1) * (1 + Math.sin(U.uTime.value * 1.3) * .015));
  halo.scale.setScalar(late ? 1.9 : 1);
  orb.visible = ow > .002; halo.visible = orb.visible;
  orb.rotation.y += dt * .18; orb.rotation.x = mouseS.y * .4; orb.rotation.z = -mouseS.x * .3;
  oU.uAmp.value = 1 + (1 - ow) * 2.2; oU.uAlpha.value = Math.min(1, ow * 1.6) * (late ? .55 : 1);
  haloMat.uniforms.uA.value = ow; halo.quaternion.copy(camera.quaternion);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  U.uPix.value = DPR * innerHeight * .5; U.uHero.value.copy(heroOffset());
});

/* ================= DOM animations ================= */
function split(el) {
  const out = [];
  const walk = (node, parent) => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { parent.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          [...tok].forEach(ch => { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.appendChild(c); out.push(c); });
          parent.appendChild(w);
        });
      } else if (n.nodeName === 'BR') parent.appendChild(document.createElement('br'));
      else { const clone = n.cloneNode(false); parent.appendChild(clone); walk(n, clone); }
    });
  };
  const frag = document.createElement('div'); walk(el, frag); el.innerHTML = ''; while (frag.firstChild) el.appendChild(frag.firstChild);
  return out;
}
const heroChars = split(document.getElementById('heroH'));
const outroChars = split(document.getElementById('outroH'));
document.querySelectorAll('[data-r="mask"]').forEach(h => {
  h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(p => `<span class="mask"><span>${p}</span></span>`).join('');
});

function intro() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from(heroChars, { yPercent: 120, rotateX: -90, opacity: 0, filter: 'blur(12px)', duration: 1.5, stagger: .028 }, .2)
    .from('[data-hero]', { y: 40, opacity: 0, duration: 1.3, stagger: .12 }, .5)
    .from('.top', { y: -30, opacity: 0, duration: 1.2 }, .6)
    .from('.cue,.hud', { opacity: 0, duration: 1.2 }, 1);
  gsap.to('.hero-in', { scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }, yPercent: -18, opacity: 0, scale: .94, filter: 'blur(6px)', ease: 'none' });
}

const GLYPH = '가나다라마바사아자차카타파하ABCDEFGHJKLMN0123456789';
function scramble(el) {
  const final = el.textContent; let fr = 0; const total = 34;
  const tick = () => {
    fr++; let s = '';
    for (let i = 0; i < final.length; i++) s += (fr > (i / final.length) * total * .75 || final[i] === ' ') ? final[i] : GLYPH[(Math.random() * GLYPH.length) | 0];
    el.textContent = s; if (fr < total) requestAnimationFrame(tick); else el.textContent = final;
  };
  tick();
}

function reveals() {
  gsap.utils.toArray('[data-r="up"]').forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  gsap.utils.toArray('[data-r="mask"]').forEach(h => gsap.from(h.querySelectorAll('.mask>span'), { yPercent: 110, rotate: 2, duration: 1.3, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: h, start: 'top 85%' } }));
  gsap.from('[data-r="slide"]', { x: -60, opacity: 0, clipPath: 'inset(0 100% 0 0 round 18px)', duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.map', start: 'top 82%' } });
  gsap.from('[data-r="flip"]', { rotateY: -70, rotateX: 15, z: -200, opacity: 0, transformOrigin: '0% 50%', duration: 1.5, ease: 'expo.out', stagger: .14, scrollTrigger: { trigger: '.stats', start: 'top 80%' } });
  document.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, obj = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(obj, { v: to, duration: 2, ease: 'power3.out', onUpdate: () => { el.textContent = el.dataset.fmt ? Math.round(obj.v).toLocaleString('ko-KR') : Math.round(obj.v); } }) });
  });
  gsap.from('[data-r="depth"]', { z: -400, rotateX: 25, y: 80, opacity: 0, filter: 'blur(10px)', duration: 1.4, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.prof', start: 'top 82%' } });
  document.querySelectorAll('.tr i').forEach(b => gsap.to(b, { scaleX: +b.dataset.w, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 92%' } }));
  ScrollTrigger.create({ trigger: '.sc.after', start: 'top 80%', once: true, onEnter: () => document.querySelectorAll('.scr').forEach((el, k) => setTimeout(() => scramble(el), k * 260)) });
  gsap.from(outroChars, { opacity: 0, x: () => gsap.utils.random(-200, 200), y: () => gsap.utils.random(-120, 120), rotate: () => gsap.utils.random(-90, 90), scale: () => gsap.utils.random(.3, 1.8), filter: 'blur(14px)', ease: 'power3.out', stagger: { each: .015, from: 'random' },
    scrollTrigger: { trigger: '#contact', start: 'top 85%', end: 'top 25%', scrub: 1 } });
}

// FLOW — pinned horizontal travel
function flow() {
  const track = document.getElementById('track'), steps = [...track.children], rail = document.getElementById('rail');
  steps.forEach((_, k) => { const t = document.createElement('span'); t.className = 'tick'; t.style.left = (k / (steps.length - 1) * 100) + '%'; rail.appendChild(t); });
  const ticks = [...rail.querySelectorAll('.tick')], fill = document.getElementById('railFill'), num = document.getElementById('flowN');
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  let last = -1;
  const tween = gsap.to(track, { x: () => -dist(), ease: 'none' });
  flowST = ScrollTrigger.create({
    trigger: '#flow', start: 'top top', end: () => '+=' + (dist() + innerHeight * .9), pin: '.flow-pin', scrub: 1, animation: tween, invalidateOnRefresh: true,
    onUpdate: self => {
      const p = self.progress; fill.style.transform = `scaleX(${p})`;
      const k = Math.min(steps.length - 1, Math.round(p * (steps.length - 1)));
      if (k !== last) { last = k; steps.forEach((s, j) => s.classList.toggle('on', j === k)); ticks.forEach((t, j) => t.classList.toggle('on', j <= k)); num.textContent = String(k + 1).padStart(2, '0'); }
    }
  });
  steps[0].classList.add('on'); ticks[0].classList.add('on');
  gsap.from('.flow-head > div:first-child > *', { y: 60, opacity: 0, duration: 1.2, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '#flow', start: 'top 70%' } });
  gsap.from(track.querySelectorAll('.step > *'), { y: 50, opacity: 0, duration: 1.2, stagger: .035, ease: 'expo.out', scrollTrigger: { trigger: '#flow', start: 'top 60%' } });
}

// GUIDE — phone + messages
const MSG = [
  { day: '오늘', items: [
    `<b><span class="v">[이름]</span>님, 사용자 인터뷰 참여가 확정되었어요.</b><ul><li>일시: <span class="v">[12월 18일(목) 오후 2시]</span>, 약 <span class="v">[60분]</span></li><li>방식: <span class="v">[온라인 화상]</span> · 접속 링크는 하루 전에 보내드려요</li><li>사례비: 인터뷰가 끝난 뒤 <span class="v">[지급 방식]</span>으로 드려요</li></ul>궁금한 점은 이 대화방에 남겨 주세요.<div class="acts"><span>참여 확정하기</span><span class="sub">일정 변경 요청하기</span></div>`] },
  { day: '인터뷰 하루 전', items: [
    `<b>내일 <span class="v">[오후 2시]</span> 인터뷰가 있어요.</b><br>시작 5분 전에 아래 링크로 접속해 카메라와 마이크를 확인해 주세요.`,
    `참여가 어려워지셨다면 미리 알려 주세요. <b>다음 참가자께 기회를 드릴 수 있어요.</b><div class="acts"><span>접속 링크 열기</span><span class="sub">참여 어려움 알리기</span></div>`] },
  { day: '인터뷰 종료 후', items: [
    `<b><span class="v">[이름]</span>님, 소중한 의견 감사해요.</b><br>말씀해 주신 내용은 서비스를 개선하는 데 쓰여요.`,
    `사례비 <span class="v">[금액]</span>을 <span class="v">[지급 방식]</span>으로 보내드렸어요. 확인이 어려우시면 이 대화방으로 알려 주세요.<div class="acts"><span>사례비 내역 확인하기</span></div>`] }
];
let msgRun = 0;
function playMsg(k) {
  const run = ++msgRun, chat = document.getElementById('chat');
  const build = () => {
    if (run !== msgRun) return;
    chat.innerHTML = `<div class="day">${MSG[k].day}</div>`;
    gsap.from(chat.firstChild, { opacity: 0, scale: .8, duration: .5, ease: 'back.out(2)' });
    let delay = 300;
    MSG[k].items.forEach(html => {
      setTimeout(() => {
        if (run !== msgRun) return;
        const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>'; chat.appendChild(t);
        gsap.from(t, { opacity: 0, scale: .6, transformOrigin: '0 0', duration: .35, ease: 'back.out(2)' });
        setTimeout(() => {
          if (run !== msgRun) return;
          t.remove(); const m = document.createElement('div'); m.className = 'msg'; m.innerHTML = html; chat.appendChild(m);
          gsap.from(m, { opacity: 0, scale: .85, y: 16, duration: .6, ease: 'back.out(1.6)' });
          gsap.from(m.querySelectorAll('.acts span'), { opacity: 0, y: 10, duration: .5, stagger: .08, delay: .3, ease: 'power3.out' });
        }, 850);
      }, delay);
      delay += 1500;
    });
  };
  if (chat.children.length) gsap.to(chat.children, { opacity: 0, y: -20, duration: .3, stagger: .03, onComplete: build }); else build();
}
function guide() {
  const tabs = [...document.querySelectorAll('.tab')];
  tabs.forEach(t => t.addEventListener('click', () => { tabs.forEach(x => x.classList.toggle('on', x === t)); playMsg(+t.dataset.t); }));
  ScrollTrigger.create({ trigger: '#guide', start: 'top 55%', once: true, onEnter: () => playMsg(0) });
  gsap.fromTo('#phone', { rotateX: 38, rotateY: -22, y: 160, scale: .82, opacity: 0 }, { rotateX: 0, rotateY: 0, y: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '#guide', start: 'top 90%', end: 'top 25%', scrub: 1.2 } });
  gsap.to('.phone-wrap', { rotateY: 14, rotateX: -6, y: -60, ease: 'none', scrollTrigger: { trigger: '#guide', start: 'bottom 75%', end: 'bottom top', scrub: 1.2 } });
}

// OPS — classify board (FLIP)
const CATS = [{ n: '리마인드 미확인', c: '#5ED3FF' }, { n: '일정 충돌', c: '#3182F6' }, { n: '접속 문제', c: '#9CC8FF' }, { n: '연락 두절', c: '#7C8CFF' }, { n: '개인 사정', c: '#C4D3EA' }];
const RECS = [
  ['A님 · 전날 안내 문자 확인 못 함', 0], ['B님 · 회사 회의와 겹침', 1], ['C님 · 화상 링크 접속 오류', 2], ['D님 · 당일 연락 닿지 않음', 3],
  ['E님 · 날짜를 다음 주로 착각', 0], ['F님 · 출장 일정 생김', 1], ['G님 · 마이크 권한 설정 몰라 지연', 2], ['H님 · 가족 일정', 4],
  ['I님 · 리마인드 메일이 스팸함으로', 0], ['J님 · 시간대를 오전으로 착각', 0], ['K님 · 확정 후 응답 없음', 3], ['L님 · 다른 일정과 시간 겹침', 1]];
const INS = [
  { t: '가장 많은 사유 · 4건 (33%)', b: '리마인드 미확인', p: '전날 안내에 더해, 당일 오전에 한 줄짜리 확인 메시지를 한 번 더 보냅니다.' },
  { t: '두 번째 · 3건 (25%)', b: '일정 충돌', p: '확정 안내에 ‘일정 변경 요청하기’ 버튼을 넣어, 겹치는 일정을 미리 조정합니다.' },
  { t: '세 번째 · 2건 (17%)', b: '접속 문제', p: '접속 링크와 함께 카메라·마이크 점검 방법을 전날 미리 안내합니다.' }];
function ops() {
  const board = document.getElementById('board'), pool = document.getElementById('pool'), cols = document.getElementById('cols'), ins = document.getElementById('insights');
  const sortB = document.getElementById('sortB'), resetB = document.getElementById('resetB'), T = document.getElementById('boardT'), S = document.getElementById('boardS');
  let state = 0;
  const chips = RECS.map(([txt, c]) => { const el = document.createElement('div'); el.className = 'chip'; el.dataset.c = c; el.innerHTML = `<i style="background:${CATS[c].c};box-shadow:0 0 10px ${CATS[c].c}"></i>${txt}`; return el; });
  const colEls = CATS.map(c => { const d = document.createElement('div'); d.className = 'col'; d.innerHTML = `<h4>${c.n}<em>0</em></h4>`; cols.appendChild(d); return d; });
  const build = () => { pool.innerHTML = ''; chips.forEach(ch => pool.appendChild(ch)); };
  build();
  ScrollTrigger.create({ trigger: board, start: 'top 80%', once: true, onEnter: () => gsap.from(chips, { opacity: 0, y: 30, scale: .7, duration: .8, ease: 'back.out(1.8)', stagger: { each: .05, from: 'random' } }) });
  sortB.addEventListener('click', () => {
    if (state === 0) {
      const first = chips.map(c => c.getBoundingClientRect());
      board.classList.add('sorted');
      chips.forEach(ch => colEls[+ch.dataset.c].appendChild(ch));
      chips.forEach((ch, k) => { const l = ch.getBoundingClientRect(); gsap.fromTo(ch, { x: first[k].left - l.left, y: first[k].top - l.top, rotate: gsap.utils.random(-12, 12) }, { x: 0, y: 0, rotate: 0, duration: 1.1, ease: 'expo.inOut', delay: k * .03 }); });
      colEls.forEach(c => { const em = c.querySelector('em'), n = c.querySelectorAll('.chip').length, o = { v: 0 }; gsap.to(o, { v: n, duration: 1.2, delay: .5, onUpdate: () => em.textContent = Math.round(o.v) }); });
      T.textContent = '사유별 분류 결과'; S.textContent = '12건 중 리마인드 미확인이 가장 많아요';
      sortB.textContent = '다음 모집에 반영할 점 보기'; state = 1; ScrollTrigger.refresh();
    } else if (state === 1) {
      ins.innerHTML = INS.map(i => `<div class="ins"><div class="t">${i.t}</div><b>${i.b} → 이렇게 바꿉니다</b><p>${i.p}</p></div>`).join('');
      ins.style.display = 'grid';
      gsap.from(ins.children, { opacity: 0, y: 40, rotateX: -30, transformOrigin: '50% 0', duration: 1, ease: 'expo.out', stagger: .12 });
      T.textContent = '다음 모집에 반영할 점'; S.textContent = '기록이 쌓일수록 안내가 정확해집니다';
      sortB.style.display = 'none'; resetB.style.display = ''; state = 2; ScrollTrigger.refresh();
    }
  });
  resetB.addEventListener('click', () => {
    board.classList.remove('sorted'); ins.style.display = 'none'; ins.innerHTML = ''; build();
    colEls.forEach(c => c.querySelector('em').textContent = '0');
    gsap.from(chips, { opacity: 0, scale: .6, duration: .7, ease: 'back.out(1.8)', stagger: { each: .04, from: 'random' } });
    T.textContent = '불참·일정 변경 기록 12건'; S.textContent = '가상 데이터로 만든 예시입니다';
    sortB.textContent = '사유별로 분류하기'; sortB.style.display = ''; resetB.style.display = 'none'; state = 0; ScrollTrigger.refresh();
  });
  document.querySelectorAll('.q').forEach(q => q.querySelector('button').addEventListener('click', () => {
    const open = !q.classList.contains('open'); q.classList.toggle('open', open);
    gsap.to(q.querySelector('.a'), { height: open ? 'auto' : 0, duration: .55, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
  }));
}

// PROOF — 3D coverflow driven by scroll + drag
function coverflow() {
  const cards = [...document.querySelectorAll('.card3d')], st = { p: 0, drag: 0 };
  const place = () => {
    const base = st.p * 2 + st.drag;
    cards.forEach((c, k) => {
      let o = ((k - base) % 3 + 3) % 3; if (o > 1.5) o -= 3;
      const ab = Math.abs(o);
      gsap.set(c, { xPercent: -50, yPercent: -50, x: o * (isMobile ? 110 : 190), z: -ab * 260, rotateY: -o * 38, scale: 1 - ab * .08, zIndex: 10 - Math.round(ab * 3), filter: `brightness(${1 - ab * .4})` });
    });
  };
  ScrollTrigger.create({ trigger: '#flow3d', start: 'top bottom', end: 'bottom top', onUpdate: s => { st.p = s.progress; place(); } });
  let sx = null, d0 = 0;
  const el = document.getElementById('flow3d');
  el.addEventListener('pointerdown', e => { sx = e.clientX; d0 = st.drag; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (sx === null) return; st.drag = d0 - (e.clientX - sx) / 220; place(); });
  const end = () => { if (sx === null) return; sx = null; const target = Math.round(st.p * 2 + st.drag) - st.p * 2; gsap.to(st, { drag: target, duration: .8, ease: 'expo.out', onUpdate: place }); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  place();
  gsap.from(el, { y: 160, opacity: 0, rotateX: 40, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
}

function lightbox() {
  const lb = document.getElementById('lb'), img = lb.querySelector('img');
  const close = () => { lb.classList.remove('on'); lenis.start(); };
  document.querySelectorAll('[data-zoom]').forEach(f => f.addEventListener('click', () => { img.src = f.dataset.zoom; img.alt = f.querySelector('img').alt; lb.classList.add('on'); lenis.stop(); }));
  lb.addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

const vt = document.getElementById('vtrack'); vt.innerHTML += vt.innerHTML;

function start() {
  flow(); guide(); ops(); coverflow(); lightbox(); reveals();
  ScrollTrigger.addEventListener('refresh', measure);
  ScrollTrigger.refresh(); measure();
  requestAnimationFrame(frame);
  document.getElementById('loader').classList.add('done');
  intro();
  window.__lenis = lenis;
}
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(start, 150));
