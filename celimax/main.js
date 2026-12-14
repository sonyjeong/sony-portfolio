import * as THREE from './lib/three.module.min.js';

const isMobile = matchMedia('(max-width: 900px)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);

/* ================= Smooth scroll ================= */
const lenis = new Lenis({ duration: 1.0, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: !reduce });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = document.querySelector(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); lenis.scrollTo(t.id === 'hero' ? 0 : (t.querySelector('.blk') || t), { duration: 1.3 });
}));

/* ================= Three.js ================= */
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
const DPR = Math.min(devicePixelRatio, isMobile ? 1.25 : 1.6);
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
const onSphere = r => { const u = rnd(-1, 1), t = rnd(0, Math.PI * 2), q = Math.sqrt(1 - u * u); return [r * q * Math.cos(t), r * u, r * q * Math.sin(t)]; };
const aS = new Float32Array(N * 4);   // stage-0 data: kind (0 tube / 1 cream), path t, strand, region (0 body / 1 label / 2 chrome)

/* 0 · the booster tube in dots + twisted cream leaving the nozzle (cream is animated in the shader) */
const CREAM = .38;
for (let i = 0; i < N; i++) {
  const strand = Math.random() < .5 ? 0 : 1;
  aS[i * 4 + 2] = strand;
  if (i < N * CREAM) { aS[i * 4] = 1; aS[i * 4 + 1] = Math.random(); set(shapes[0], i, 0, -2.85, 0); continue; }
  const u = Math.random(); let x, y, z, reg = 0;
  if (u < .08) {                                           // crimped end
    x = rnd(-.66, .66); y = 2.32 + .045 * Math.floor(rnd(0, 6)) + gauss() * .006; z = gauss() * .02; reg = 2;
  } else if (u < .84) {                                    // flat-to-round body; a lime label wraps the front
    const lab = u > .62, k = lab ? rnd(.06, .66) : Math.random(); y = 2.3 - k * 4.05;
    const a = .58 - .18 * Math.pow(k, 1.3), b = .05 + .35 * Math.pow(k, .8);
    let th = lab ? rnd(.12, Math.PI - .12) : rnd(0, Math.PI * 2); if (!lab && Math.random() < .35) th = Math.random() < .5 ? rnd(-.22, .22) : Math.PI + rnd(-.22, .22);
    x = a * Math.cos(th); z = b * Math.sin(th);
    if (lab) { reg = 1; if (Math.random() < .3) { const ln = Math.floor(rnd(0, 6)); y = 2.0 - ln * .3 + gauss() * .008; x = rnd(-.36, .3) * a / .5; z = b * Math.sin(1.57) * 1.01; reg = 3; } }
  } else if (u < .9) {                                     // shoulder
    const k = Math.random(); y = -1.75 - k * .32; const r = .38 - k * .25, th = rnd(0, Math.PI * 2); x = r * Math.cos(th); z = r * Math.sin(th); reg = 2;
  } else {                                                 // nozzle (chrome)
    const k = Math.random(); y = -2.07 - k * .78; const r = (.13 - k * .06) * (Math.random() < .2 ? 1.25 : 1), th = rnd(0, Math.PI * 2); x = r * Math.cos(th); z = r * Math.sin(th); reg = 2;
  }
  aS[i * 4 + 3] = reg; set(shapes[0], i, x, y, z);
}
/* 1 · a ring of twisted cream (two strands) with lime dust */
{ const s1 = shapes[1], tilt = -1.05, c = Math.cos(tilt), s = Math.sin(tilt);
  for (let i = 0; i < N; i++) {
    let x, y, z;
    if (Math.random() < .1) { [x, y, z] = onSphere(rnd(1.5, 4.2)); }
    else {
      const t = rnd(0, Math.PI * 2), R = 2.55, ph = 7 * t + aS[i * 4 + 2] * Math.PI, r = .46 * (1 + gauss() * .1);
      const nx = Math.cos(t), ny = Math.sin(t);
      x = R * nx + r * Math.cos(ph) * nx; y = R * ny + r * Math.cos(ph) * ny; z = r * Math.sin(ph);
    }
    set(s1, i, x, y * c - z * s, y * s + z * c);
  } }
/* 2 · speech-bubble outlines — incoming questions */
const rrPoint = (w, h, r) => {
  const hw = w / 2 - r, hh = h / 2 - r, segs = [2 * hw, Math.PI * r / 2, 2 * hh, Math.PI * r / 2, 2 * hw, Math.PI * r / 2, 2 * hh, Math.PI * r / 2];
  let d = Math.random() * segs.reduce((x, y) => x + y), k = 0; while (k < 7 && d > segs[k]) { d -= segs[k]; k++; }
  const arc = (ox, oy, a0) => [ox + r * Math.cos(a0), oy + r * Math.sin(a0)];
  if (k === 0) return [-hw + d, h / 2]; if (k === 1) return arc(hw, hh, Math.PI / 2 - d / r);
  if (k === 2) return [w / 2, hh - d]; if (k === 3) return arc(hw, -hh, -d / r);
  if (k === 4) return [hw - d, -h / 2]; if (k === 5) return arc(-hw, -hh, -Math.PI / 2 - d / r);
  if (k === 6) return [-w / 2, -hh + d]; return arc(-hw, hh, Math.PI - d / r);
};
{ const B = [[-7.5, 3.2, -6, 3.4, 1.6], [-1.5, 4.4, -8, 2.8, 1.3], [5.5, 3.4, -6, 3.6, 1.7], [-6.5, -3.2, -7, 3.0, 1.4], [1.5, -3.8, -9, 3.8, 1.8], [7.5, -2.6, -5.5, 2.6, 1.2]];
  for (let i = 0; i < N; i++) {
    const [cx, cy, cz, w, h] = B[i % B.length];
    if (Math.random() < .1) { const t = Math.random(); set(shapes[2], i, cx - w / 2 + .55 + t * .15, cy - h / 2 - t * .55, cz); continue; }
    const [x, y] = rrPoint(w, h, Math.min(w, h) * .38);
    set(shapes[2], i, cx + x + gauss() * .03, cy + y + gauss() * .03, cz + gauss() * .05);
  } }
/* 3 · five clusters sized by the demo's counts (4,3,2,2,1) */
{ const cnt = [4, 3, 2, 2, 1], xs = [-6, -3, 0, 3, 6], cum = []; let c = 0; cnt.forEach(v => { c += v / 12; cum.push(c); });
  for (let i = 0; i < N; i++) { const p = Math.random(); let k = cum.findIndex(v => p <= v); if (k < 0) k = 4;
    const [ox, oy, oz] = onSphere((.55 + Math.sqrt(cnt[k]) * .55) * Math.cbrt(Math.random()));
    set(shapes[3], i, xs[k] + ox, -.6 + oy, oz - 1.5); } }
/* 4 · a dotted globe with two orbit rings — KR & EN */
for (let i = 0; i < N; i++) {
  const u = Math.random(), R = 2.5; let x, y, z;
  if (u < .4) { const lat = (Math.floor(rnd(-3, 4)) / 4) * 1.25, th = rnd(0, Math.PI * 2); x = R * Math.cos(lat) * Math.cos(th); y = R * Math.sin(lat); z = R * Math.cos(lat) * Math.sin(th); }
  else if (u < .75) { const lon = Math.floor(rnd(0, 10)) * Math.PI / 10, ph = rnd(0, Math.PI * 2); x = R * Math.cos(ph) * Math.cos(lon); y = R * Math.sin(ph); z = R * Math.cos(ph) * Math.sin(lon); }
  else { const a = rnd(0, Math.PI * 2), r = 3.4 + gauss() * .04, tl = u < .875 ? .5 : -.5; x = r * Math.cos(a); y = r * Math.sin(a) * Math.sin(tl); z = r * Math.sin(a) * Math.cos(tl); }
  set(shapes[4], i, x + gauss() * .015, y + gauss() * .015, z);
}
/* 5 · tunnel   6 · deep field   7 · glowing orb */
for (let i = 0; i < N; i++) { const a = rnd(0, 6.283), r = 3.2 + Math.abs(gauss()) * .9; set(shapes[5], i, r * Math.cos(a), r * Math.sin(a), rnd(-30, 6)); }
for (let i = 0; i < N; i++) set(shapes[6], i, rnd(-22, 22), rnd(-13, 13), rnd(-26, -6));
for (let i = 0; i < N; i++) { const [x, y, z] = onSphere(Math.random() < .6 ? Math.abs(gauss()) * .9 : rnd(1.2, 3.4)); set(shapes[7], i, x, y, z); }

const aR = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) aR[i] = Math.random();
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3));
shapes.forEach((s, k) => geo.setAttribute('p' + k, new THREE.BufferAttribute(s, 3)));
geo.setAttribute('aR', new THREE.BufferAttribute(aR, 4));
geo.setAttribute('aS', new THREE.BufferAttribute(aS, 4));

const U = {
  uTime: { value: 0 }, uStage: { value: 0 }, uPix: { value: DPR * innerHeight * .5 },
  uSize: { value: isMobile ? .055 : .042 }, uHero: { value: new THREE.Vector3() }, uOut: { value: new THREE.Vector3(0, .6, -3) },
  uMouse: { value: new THREE.Vector2() }, uMW: { value: new THREE.Vector3(99, 99, 0) }, uRep: { value: 0 }, uTilt: { value: .5 }, uYaw: { value: 0 }, uG: { value: new THREE.Vector3(isMobile ? 0 : 3.4, 0, -3.5) }
};
const pMat = new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `
  uniform float uTime,uStage,uPix,uSize,uRep,uTilt,uYaw; uniform vec3 uHero,uOut,uMW,uG; uniform vec2 uMouse;
  attribute vec3 p0,p1,p2,p3,p4,p5,p6,p7; attribute vec4 aR,aS;
  varying vec3 vC; varying float vA;
  vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
  vec3 tubeT(vec3 q){ q*=.92; q.xy=rot(q.xy,uTilt); q.xz=rot(q.xz,uYaw); return q+uHero; }
  float creamA=1.;
  vec3 shp(int i){
    vec3 p;
    if(i==0){
      if(aS.x>.5){
        float s=fract(aS.y+uTime*.05);
        vec3 c=vec3(sin(s*2.4)*s*2.6+s*1.4, -2.85-s*3.2+s*s*1.6, sin(s*3.3)*s*1.4);
        float ph=s*30.+aS.z*3.14159+uTime*1.8, r=(.13+s*.30)*(.8+aR.x*.45);
        c+=vec3(cos(ph)*r, sin(ph)*r*.35, sin(ph)*r);
        creamA=smoothstep(0.,.06,s)*(1.-smoothstep(.72,1.,s));
        p=tubeT(c);
      } else p=tubeT(p0);
    }
    else if(i==1){p=p1; p.xz=rot(p.xz,uTime*.18); p.xy=rot(p.xy,.35); p+=uHero*vec3(.85,1.,1.);}
    else if(i==2){p=p2; p.y+=sin(uTime*.7+p.x*.35)*.18; p.x+=cos(uTime*.5+p.y*.4)*.08;}
    else if(i==3){p=p3; p.y+=sin(uTime*1.2+aR.x*6.28)*.05;}
    else if(i==4){p=p4; p.xz=rot(p.xz,uTime*.16); p+=uG;}
    else if(i==5){p=p5; p.z=mod(p.z+uTime*2.6+30.,36.)-30.; p.xy=rot(p.xy,uTime*.06+p.z*.015);}
    else if(i==6){p=p6; p.xy=rot(p.xy,uTime*.012); p.z+=sin(uTime*.3+aR.y*6.28)*.3;}
    else {p=p7; p.xz=rot(p.xz,uTime*.25); p*=1.+sin(uTime*1.3+length(p)*2.)*.04; p+=uOut;}
    return p;
  }
  void main(){
    float st=clamp(uStage,0.,7.); int i0=int(floor(st)); if(i0>6) i0=6;
    float f=st-float(i0);
    float d=aR.x*.38; float ff=smoothstep(d,d+.62,f);
    vec3 a=shp(i0); float ca=creamA; creamA=1.;
    vec3 b=shp(i0+1); ca=mix(ca,creamA,ff);
    vec3 p=mix(a,b,ff);
    float bump=sin(ff*3.14159);
    vec3 rn=normalize(vec3(aR.y-.5,aR.z-.5,aR.w-.5)+1e-4);
    if(i0==0){ p+=rn*bump*2.2; p.xy=uHero.xy+rot(p.xy-uHero.xy,bump*(aR.x-.5)*2.); }
    else if(i0==1){ p+=normalize(p-uHero+1e-4)*bump*3.; }
    else if(i0==2){ p.xy=rot(p.xy,bump*6.283*(aR.x-.3)); }
    else if(i0==3){ p.z-=bump*aR.w*10.; p.xy*=1.+bump*.5; }
    else if(i0==4){ p+=rn*bump*6.; }
    else if(i0==5){ p+=rn*bump*7.; }
    else { p=mix(p,uOut,bump*.55); }
    vec3 dm=p-uMW; float rr=length(dm.xy); float k=smoothstep(1.25,0.,rr)*uRep*.75;
    p.xy+=normalize(dm.xy+1e-4)*k*1.05; p.z+=k*.5;
    p.xy+=uMouse*.22*(1.+aR.z);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float w0=clamp(1.-st,0.,1.), w1=clamp(1.-abs(st-1.),0.,1.), wN=clamp(st-1.,0.,1.);
    gl_PointSize=uSize*(.55+aR.y*1.2)*(1.+bump*.9)*(1.+k*.8)*mix(1.,1.15,w0*aS.x)*uPix/-mv.z;
    vec3 Y=vec3(1.,.86,.30), B=vec3(.24,.46,1.), L=vec3(.80,.90,.26), S=vec3(.74,.78,.84), C=vec3(.95,.97,1.);
    vec3 c0 = aS.x>.5 ? (aS.z>.5?B:Y) : (aS.w>2.5?vec3(.25,.3,.12):(aS.w>1.5?C:(aS.w>.5?L*1.15:S*(.55+aR.y*.4))));
    vec3 c1 = aR.w>.9 ? L : (aS.z>.5?B:Y);
    vec3 cN = aR.w<.34?L:(aR.w<.58?S:(aR.w<.84?B:Y));
    vC=(c0*w0+c1*w1+cN*wN)/(w0+w1+wN+1e-4);
    vC=mix(vC,L,k*.6);
    vA=(.38+.62*aR.z)*smoothstep(32.,6.,-mv.z)*(.8+bump*.4)*(1.+k);
    vA*=mix(1.,ca,w0);
    vA*=mix(1.,1.35,w0+w1*.5); if(aS.x<.5&&aS.w>.5&&aS.w<1.5) vA*=mix(1.,1.5,w0);
  }`,
  fragmentShader: `
  varying vec3 vC; varying float vA;
  void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d); a*=a; gl_FragColor=vec4(vC*1.1,a*vA); }`
});
const points = new THREE.Points(geo, pMat); points.frustumCulled = false; scene.add(points);

/* ---------- cream streaks: ribbons that chase the cursor (or curl out of the nozzle) ---------- */
const NR = isMobile ? 1 : 2, SEG = isMobile ? 70 : 96;
const rU = { uTime: U.uTime, uA: { value: 1 } };
const ribbonMat = new THREE.ShaderMaterial({
  uniforms: rU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  vertexShader: `attribute float aType; varying vec2 vUv; varying float vT; void main(){ vUv=uv; vT=aType; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uTime,uA; varying vec2 vUv; varying float vT;
  void main(){
    float u=vUv.x, v=vUv.y, e=1.-abs(v*2.-1.);
    vec3 Y=vec3(1.,.86,.30), B=vec3(.22,.45,1.), L=vec3(.82,.92,.28), M=vec3(1.,.95,.55);
    float band=fract(v*1.+u*6.-uTime*.35);
    vec3 col = vT<.5 ? mix(Y,B,smoothstep(.42,.58,band)) : mix(L,M,smoothstep(.3,.7,fract(u*6.-uTime*.6)));
    col+=pow(e,10.)*.35;
    float a=(smoothstep(0.,.55,e)*.85+pow(e,.6)*.18)*pow(1.-u,1.35)*smoothstep(0.,.04,u+.02)*uA;
    gl_FragColor=vec4(col*a,a);
  }`
});
const ribbons = [];
for (let r = 0; r < NR; r++) {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(SEG * 2 * 3), uv = new Float32Array(SEG * 2 * 2), ty = new Float32Array(SEG * 2), idx = [];
  const type = r === 1 ? 1 : 0;
  for (let j = 0; j < SEG; j++) { const u = j / (SEG - 1); uv.set([u, 0, u, 1], j * 4); ty[j * 2] = ty[j * 2 + 1] = type; if (j < SEG - 1) { const a = j * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('aType', new THREE.BufferAttribute(ty, 1)); g.setIndex(idx);
  const m = new THREE.Mesh(g, ribbonMat); m.frustumCulled = false; scene.add(m);
  const pts = Array.from({ length: SEG }, () => new THREE.Vector3(3, -2.5, 0));
  ribbons.push({ m, pos, pts, type, w: type ? .035 : .12, sp: type ? 2.4 : 3.4, ph: r * .6, head: new THREE.Vector3(3, -2.5, 0) });
}
const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), fwd = new THREE.Vector3();
const nozzle = new THREE.Vector3();
function tubePoint(out, x, y, z) {   // same transform as tubeT() in the shader
  let px = x * .92, py = y * .92, pz = z * .92;
  const c = Math.cos(U.uTilt.value), s = Math.sin(U.uTilt.value); [px, py] = [c * px - s * py, s * px + c * py];
  const c2 = Math.cos(U.uYaw.value), s2 = Math.sin(U.uYaw.value); [px, pz] = [c2 * px - s2 * pz, s2 * px + c2 * pz];
  return out.set(px, py, pz).add(U.uHero.value);
}
let follow = 0;
function updateRibbons(dt, t, heroW) {
  camera.getWorldDirection(fwd);
  tubePoint(nozzle, 0, -2.9, 0);
  ribbons.forEach((R, r) => {
    const ph = t * .35;
    // idle: one calm loop out of the nozzle (hero) or a slow drift (elsewhere); the lime line trails the cream
    tubePoint(tmpA, Math.sin(ph) * 2.2 + 1.4, -3.4 - Math.cos(ph) * 1.2, Math.sin(ph * 2) * .6);
    tmpB.set(Math.sin(t * .16) * 4.5, Math.cos(t * .13) * 2.2, -1);
    tmpA.lerp(tmpB, 1 - heroW);
    if (follow > .01) { tmpB.copy(mouseW); tmpA.lerp(tmpB, follow); }
    if (R.type) tmpA.y -= .22;
    R.head.lerp(tmpA, 1 - Math.exp(-dt * R.sp));
    const P = R.pts; R.acc = (R.acc || 0) + dt;
    if (R.acc >= 1 / 75) { R.acc = 0; for (let j = SEG - 1; j > 0; j--) P[j].copy(P[j - 1]); }
    P[0].copy(R.head);
    for (let j = 0; j < SEG; j++) {
      const a = P[Math.max(0, j - 1)], b = P[Math.min(SEG - 1, j + 1)];
      tmpB.subVectors(a, b).cross(fwd); const l = tmpB.length() || 1; tmpB.multiplyScalar(1 / l);
      const u = j / (SEG - 1), w = R.w * Math.pow(1 - u, .7) * Math.min(1, u * 14 + .35) ;
      const o = j * 6, p = P[j];
      R.pos[o] = p.x + tmpB.x * w; R.pos[o + 1] = p.y + tmpB.y * w; R.pos[o + 2] = p.z + tmpB.z * w;
      R.pos[o + 3] = p.x - tmpB.x * w; R.pos[o + 4] = p.y - tmpB.y * w; R.pos[o + 5] = p.z - tmpB.z * w;
    }
    R.m.geometry.attributes.position.needsUpdate = true;
  });
}

const haloMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 }, uC: { value: new THREE.Color(.75, .85, .25) } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uA; uniform vec3 uC; varying vec2 vUv; void main(){ float d=length(vUv-.5)*2.; float a=exp(-d*d*5.)*.4; gl_FragColor=vec4(uC*a*uA,a*uA); }` });
const halo = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), haloMat); scene.add(halo);

const K = [
  [[0, 0, 9], [0, 0, 0]], [[0, .3, 9.5], [0, 0, 0]], [[0, 0, 10.5], [0, .2, -1]], [[0, 2.6, 11], [0, -.4, -1]],
  [[0, .6, 9.5], [0, 0, -3.5]], [[0, 0, 7], [0, 0, -10]], [[0, 0, 11], [0, 0, 0]], [[0, .2, 8.5], [0, 0, 0]]
].map(([p, l]) => [new THREE.Vector3(...p), new THREE.Vector3(...l)]);
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
function heroOffset() { const a = innerWidth / innerHeight; return a > 1.1 ? new THREE.Vector3(Math.min(2.9, a * 1.45), .15, 0) : new THREE.Vector3(.6, 1.6, -2.5); }
U.uHero.value.copy(heroOffset());

/* ================= Scroll → stage ================= */
const stageEls = [...document.querySelectorAll('[data-stage]')];
let tops = [];
function measure() { tops = stageEls.map(el => el.getBoundingClientRect().top + scrollY); tops.push(document.documentElement.scrollHeight); }
function computeStage(y) {
  const a = y + innerHeight * .5;
  let i = 0; while (i < stageEls.length - 1 && a >= tops[i + 1]) i++;
  const t = Math.min(1, Math.max(0, (a - tops[i]) / (tops[i + 1] - tops[i])));
  const hold = i === 0 ? .5 : .62;
  return { stage: Math.min(7, i + Math.min(1, Math.max(0, (t - hold) / (1 - hold)))), idx: i, t };
}

/* ================= HUD ================= */
const hudN = document.getElementById('hudN'), hudL = document.getElementById('hudL'), hudBar = document.getElementById('hudBar'), readout = document.getElementById('readout');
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

/* ================= Pointer ================= */
const mouse = new THREE.Vector2(), mouseS = new THREE.Vector2(), ndc = new THREE.Vector2(), mouseW = new THREE.Vector3(99, 99, 0);
const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
let lastMove = -9, hasPointer = false;
addEventListener('pointermove', e => {
  mouse.set(e.clientX / innerWidth - .5, -(e.clientY / innerHeight - .5));
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  lastMove = performance.now() / 1000; hasPointer = true;
});
addEventListener('pointerdown', e => { ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); lastMove = performance.now() / 1000; hasPointer = true; });

/* ================= Loop ================= */
const clock = new THREE.Clock();
const prog = document.getElementById('prog'), topBar = document.getElementById('top');
let stageS = 0;
function frame() {
  const dt = Math.min(clock.getDelta(), .05);
  const t = (U.uTime.value += dt);
  const y = lenis.scroll ?? scrollY;
  const st = computeStage(y);
  stageS += (st.stage - stageS) * Math.min(1, dt * 4.2);
  if (Math.abs(st.stage - stageS) < 1e-4) stageS = st.stage;
  U.uStage.value = stageS;
  setHud(st.idx);
  hudBar.style.transform = `scaleX(${st.t})`;
  const max = document.documentElement.scrollHeight - innerHeight, pct = max > 0 ? y / max : 0;
  prog.style.transform = `scaleX(${pct})`;
  readout.textContent = `SCN ${String(st.idx).padStart(2, '0')} / 07 · ${String(Math.round(pct * 100)).padStart(3, '0')}%`;
  topBar.classList.toggle('solid', y > 40);

  mouseS.lerp(mouse, Math.min(1, dt * 3)); U.uMouse.value.copy(mouseS);
  U.uTilt.value = .52 + Math.sin(t * .4) * .04;
  U.uYaw.value = Math.sin(t * .3) * .2 + mouseS.x * .35;

  const s = Math.min(6.9999, stageS), i0 = Math.floor(s), f = s - i0, e = f * f * (3 - 2 * f);
  camPos.copy(K[i0][0]).lerp(K[i0 + 1][0], e); camLook.copy(K[i0][1]).lerp(K[i0 + 1][1], e);
  camPos.x += mouseS.x * .7; camPos.y += mouseS.y * .45;
  camera.position.copy(camPos); camera.lookAt(camLook); camera.updateMatrixWorld();

  // cursor → world point on a plane facing the camera
  const idle = performance.now() / 1000 - lastMove;
  const active = hasPointer && idle < 2.2 ? 1 : 0;
  follow += (active - follow) * Math.min(1, dt * (active ? 3 : 1.2));
  if (hasPointer) { camera.getWorldDirection(fwd); plane.setFromNormalAndCoplanarPoint(fwd.clone().negate(), camLook); ray.setFromCamera(ndc, camera); ray.ray.intersectPlane(plane, mouseW); }
  U.uMW.value.copy(mouseW); U.uRep.value = follow;

  const heroW = Math.max(0, 1 - stageS * 1.4);
  updateRibbons(dt, t, heroW);
  rU.uA.value = .2 + heroW * .7;

  const h1 = Math.max(0, 1 - Math.abs(stageS - 1) * 1.6), h7 = Math.max(0, (stageS - 6.3) / .7);
  if (h7 > 0) { halo.position.copy(U.uOut.value); halo.scale.setScalar(1.6); haloMat.uniforms.uA.value = h7 * .9; }
  else { halo.position.copy(U.uHero.value); halo.scale.setScalar(1); haloMat.uniforms.uA.value = Math.max(h1, heroW * .6); }
  halo.quaternion.copy(camera.quaternion);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  U.uPix.value = DPR * innerHeight * .5; U.uHero.value.copy(heroOffset());
  fitScenes(); ScrollTrigger.refresh();
});

/* ================= Text helpers ================= */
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
document.querySelectorAll('[data-r="mask"]').forEach(h => { h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(p => `<span class="mask"><span>${p}</span></span>`).join(''); });

function intro() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('[data-hero]', { y: 60, opacity: 0, duration: 1.5, stagger: .12 }, .3)
    .from('#label', { y: 120, rotateX: 40, rotateY: -30, opacity: 0, duration: 1.8 }, .5)
    .from('.top', { y: -30, opacity: 0, duration: 1.2 }, .6)
    .from('.frame i', { opacity: 0, scale: 2.2, duration: 1.4, stagger: .08 }, .6)
    .from('.hud,.readout,.next,.h-meta', { opacity: 0, duration: 1.2 }, 1.1);
  gsap.to('.h-copy', { scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }, y: -120, opacity: 0, filter: 'blur(8px)', ease: 'none' });
  gsap.to('#label', { scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }, y: -200, rotateZ: 8, opacity: 0, ease: 'none' });
  gsap.from(heroChars, { yPercent: 120, rotateX: -90, opacity: 0, filter: 'blur(12px)', duration: 1.4, stagger: .022, ease: 'expo.out', scrollTrigger: { trigger: '#intro', start: 'top 62%' } });
  // product label follows the pointer in 3D
  const lb = document.getElementById('label');
  if (lb && !isMobile) {
    const rx = gsap.quickTo(lb, 'rotationX', { duration: .8, ease: 'power3' }), ry = gsap.quickTo(lb, 'rotationY', { duration: .8, ease: 'power3' });
    gsap.set(lb, { transformPerspective: 900 });
    addEventListener('pointermove', e => { rx((e.clientY / innerHeight - .5) * -16); ry((e.clientX / innerWidth - .5) * 22); });
  }
}

function reveals() {
  gsap.utils.toArray('[data-r="up"]').forEach(el => gsap.from(el, { y: 46, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  gsap.utils.toArray('[data-r="mask"]').forEach(h => gsap.from(h.querySelectorAll('.mask>span'), { yPercent: 110, rotate: 2, duration: 1.3, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: h, start: 'top 86%' } }));
  gsap.from('[data-r="slide"]', { x: -60, opacity: 0, clipPath: 'inset(0 100% 0 0 round 16px)', duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.map', start: 'top 84%' } });
  gsap.from('[data-r="flip"]', { rotateY: -70, rotateX: 15, z: -200, opacity: 0, transformOrigin: '0% 50%', duration: 1.5, ease: 'expo.out', stagger: .14, scrollTrigger: { trigger: '.stats', start: 'top 82%' } });
  document.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, obj = { v: 0 };
    if (el.getBoundingClientRect().top > innerHeight) el.textContent = '0';   // real value stays in the HTML for readers, crawlers and print
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(obj, { v: to, duration: 2, ease: 'power3.out', onUpdate: () => { el.textContent = el.dataset.fmt ? Math.round(obj.v).toLocaleString('ko-KR') : Math.round(obj.v); } }) });
  });
  gsap.utils.toArray('[data-r="scan"]').forEach((el, k) => {
    const line = document.createElement('div'); line.style.cssText = 'position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#D6E64B,transparent);box-shadow:0 0 18px #D6E64B;pointer-events:none;z-index:5'; el.appendChild(line);
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 84%' }, delay: k * .15 });
    tl.fromTo(el, { clipPath: 'inset(0 0 100% 0 round 22px)' }, { clipPath: 'inset(0 0 0% 0 round 22px)', duration: 1.4, ease: 'expo.inOut' })
      .fromTo(line, { top: '0%', opacity: 1 }, { top: '100%', duration: 1.4, ease: 'expo.inOut' }, 0).to(line, { opacity: 0, duration: .3 });
  });
  gsap.from('[data-r="depth"]', { z: -400, rotateX: 25, y: 80, opacity: 0, filter: 'blur(10px)', duration: 1.4, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.prof', start: 'top 84%' } });
  document.querySelectorAll('.tr i').forEach(b => gsap.to(b, { scaleX: +b.dataset.w, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 94%' } }));
  gsap.from('.rd i', { scaleY: 0, duration: 1.4, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.rounds', start: 'top 88%' } });
  gsap.from(outroChars, { opacity: 0, x: () => gsap.utils.random(-200, 200), y: () => gsap.utils.random(-120, 120), rotate: () => gsap.utils.random(-90, 90), scale: () => gsap.utils.random(.3, 1.8), filter: 'blur(14px)', ease: 'power3.out', stagger: { each: .015, from: 'random' },
    scrollTrigger: { trigger: '#contact', start: 'top 85%', end: 'top 25%', scrub: 1 } });
}

/* ================= DEMO 01 · VOC board ================= */
const CATS = [{ n: '배송 문의', c: '#D6E64B' }, { n: '교환·반품', c: '#6E96FF' }, { n: '사용 방법', c: '#F5E56B' }, { n: '성분·피부 반응', c: '#CDD2D9' }, { n: '주문·결제', c: '#9CC0FF' }];
const RECS = [
  ['주문한 지 3일째인데 아직 출고 전이에요', 0, 'KR'], ['Tracking hasn’t updated for 4 days', 0, 'EN'], ['튜브 입구가 눌린 채로 왔어요', 1, 'KR'], ['부스터랑 크림 중 뭘 먼저 바르나요?', 2, 'KR'],
  ['레티날을 처음 써 보는데 괜찮을까요?', 3, 'KR'], ['Do you ship to Canada? How long?', 0, 'EN'], ['Received the wrong item', 1, 'EN'], ['쿠폰이 결제 단계에서 적용되지 않아요', 4, 'KR'],
  ['How often should I use the booster?', 2, 'EN'], ['해외 주소로 선물 배송이 되나요?', 0, 'KR'], ['Can I use it with a vitamin C serum?', 3, 'EN'], ['개봉 전이면 반품 가능한가요?', 1, 'KR']];
const INS = [
  { t: '가장 많은 유형 · 4건 (33%)', b: '배송 문의 → FAQ 맨 위로', p: '출고 예정일·배송 조회 방법을 FAQ 상단에 두고, 해외 배송은 영문 안내를 따로 정리합니다.' },
  { t: '두 번째 · 3건 (25%)', b: '교환·반품 → 한 번에 요청', p: '상품 사진·주문번호처럼 필요한 자료를 첫 답변에서 함께 요청해 재문의를 줄입니다.' },
  { t: '세 번째 · 2건씩', b: '사용 방법·성분 → 공식 기준으로', p: '사용 순서·주기 질문은 브랜드 공식 가이드를 확인해 같은 기준으로 안내하고, 반응 문의는 담당 부서에 전달합니다.' }];
function voc() {
  const board = document.getElementById('board'), cols = document.getElementById('cols'), ins = document.getElementById('insights');
  const T = document.getElementById('boardT'), S = document.getElementById('boardS'), A = document.getElementById('autoS');
  const chips = RECS.map(([txt, c, lg]) => { const el = document.createElement('div'); el.className = 'chip'; el.dataset.c = c; el.innerHTML = `<i></i><span>${txt}</span><span class="lg ${lg === 'EN' ? 'en' : ''}">${lg}</span>`; return el; });
  const colEls = CATS.map(c => { const d = document.createElement('div'); d.className = 'col'; d.innerHTML = `<h4>${c.n}<em>–</em></h4>`; cols.appendChild(d); return d; });
  ins.innerHTML = INS.map(i => `<div class="ins"><div class="t">${i.t}</div><b>${i.b}</b><p>${i.p}</p></div>`).join('');
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const status = (t, on) => { A.textContent = t; A.classList.toggle('run', !!on); };
  const dot = (ch, on) => { const c = CATS[+ch.dataset.c].c, i = ch.firstChild; i.style.background = on ? c : '#5B6470'; i.style.boxShadow = on ? `0 0 10px ${c}` : 'none'; };
  function reset() {
    timers.forEach(clearTimeout); timers = [];
    board.classList.remove('done');
    chips.forEach((ch, k) => { gsap.killTweensOf(ch); gsap.set(ch, { clearProps: 'all' }); dot(ch, false); colEls[(k * 2 + 1) % 5].appendChild(ch); });
    colEls.forEach(c => c.querySelector('em').textContent = '–');
    T.textContent = '국내외 고객 문의 12건'; S.textContent = '가상 데이터 예시 · 실제 셀리맥스 문의가 아닙니다 · KR·EN 같은 기준으로 분류';
  }
  function sort() {
    const first = chips.map(c => c.getBoundingClientRect());
    chips.forEach(ch => colEls[+ch.dataset.c].appendChild(ch));
    chips.forEach((ch, k) => { const l = ch.getBoundingClientRect(); gsap.fromTo(ch, { x: first[k].left - l.left, y: first[k].top - l.top }, { x: 0, y: 0, duration: 1.1, ease: 'expo.inOut', delay: k * .05, onStart: () => dot(ch, true) }); });
    colEls.forEach(c => { const em = c.querySelector('em'), n = c.querySelectorAll('.chip').length, o = { v: 0 }; gsap.to(o, { v: n, duration: 1, delay: .7, onUpdate: () => em.textContent = Math.round(o.v) }); });
    T.textContent = '유형별 분류 결과'; S.textContent = '12건 중 배송 문의가 가장 많아요';
  }
  function run() {
    reset(); status('AUTO · 문의 수집', true);
    later(() => { status('AUTO · 유형별 분류', true); sort(); }, 1200);
    later(() => { status('AUTO · 반영할 점 도출', true); board.classList.add('done'); T.textContent = 'FAQ·응대에 반영할 점'; S.textContent = '많이 묻는 것부터 먼저 고칩니다'; }, 3300);
    later(() => status('AUTO · 완료'), 4300);
  }
  reset(); status('AUTO · 대기');
  ScrollTrigger.create({ trigger: board, start: 'top 72%', once: true, onEnter: run });
  document.getElementById('resetB').addEventListener('click', run);
}

/* ================= DEMO 02 · bilingual replies ================= */
const V = s => `<span class="v">${s}</span>`;
const MSG = [
  { ko: { day: '오늘 · 카카오톡 채널', q: '주문한 지 3일이 지났는데 아직 출고 전이에요. 언제 받을 수 있나요?',
          a: [`<b>${V('[고객명]')}님, 기다리게 해 드려 죄송합니다.</b><br>주문하신 상품은 ${V('[출고 예정일]')}에 출고될 예정이며, 출고 후 ${V('[배송 기간]')} 안에 받아 보실 수 있습니다.`,
              `출고되면 송장번호를 ${V('[안내 채널]')}로 바로 보내 드리겠습니다.<div class="acts"><span>배송 조회하기</span><span class="sub">다른 문의 남기기</span></div>`] },
    en: { day: 'Today · Global site chat', q: 'It’s been 3 days and my order still hasn’t shipped. When will it arrive?',
          a: [`<b>Hi ${V('[Name]')}, we’re sorry for the wait.</b><br>Your order is scheduled to ship on ${V('[ship date]')} and should arrive within ${V('[delivery time]')}.`,
              `We’ll send your tracking number via ${V('[channel]')} as soon as it ships.<div class="acts"><span>Track my order</span><span class="sub">Ask another question</span></div>`] } },
  { ko: { day: '오늘 · 카카오톡 채널', q: '받은 튜브 입구가 눌려 있어요. 교환 가능할까요?',
          a: [`<b>${V('[고객명]')}님, 불편을 드려 죄송합니다.</b><br>빠른 확인을 위해 ${V('[상품 상태 사진]')}과 ${V('[주문번호]')}를 이 채팅으로 보내 주세요.`,
              `확인 후 ${V('[처리 기간]')} 안에 교환 절차를 안내해 드리겠습니다.<div class="acts"><span>사진 보내기</span><span class="sub">교환 절차 미리 보기</span></div>`] },
    en: { day: 'Today · Global site chat', q: 'The tube arrived dented at the tip. Can I get a replacement?',
          a: [`<b>Hi ${V('[Name]')}, we’re sorry about that.</b><br>Could you send ${V('[a photo of the item]')} and your ${V('[order number]')} in this chat?`,
              `Once confirmed, we’ll guide you through the replacement within ${V('[processing time]')}.<div class="acts"><span>Send a photo</span><span class="sub">See the replacement steps</span></div>`] } },
  { ko: { day: '오늘 · 카카오톡 채널', q: '부스터랑 크림 중에 뭘 먼저 발라야 하나요?',
          a: [`<b>${V('[고객명]')}님, 문의 감사합니다.</b><br>제품별 사용 순서는 ${V('[브랜드 공식 사용 가이드]')}를 기준으로 안내해 드리고 있습니다.`,
              `피부 상태에 따른 사용이 걱정되신다면 ${V('[담당 부서 확인 후]')} 다시 연락드리겠습니다.<div class="acts"><span>공식 가이드 보기</span><span class="sub">추가 문의 남기기</span></div>`] },
    en: { day: 'Today · Global site chat', q: 'Which goes first — the booster or the cream?',
          a: [`<b>Hi ${V('[Name]')}, thanks for reaching out.</b><br>We guide the order of use based on ${V('[our official usage guide]')}.`,
              `If you have concerns about your skin, we’ll get back to you ${V('[after checking with our team]')}.<div class="acts"><span>View the guide</span><span class="sub">Ask a follow-up</span></div>`] } }];
let msgRun = 0, cur = 0, lang = 'ko';
function playMsg() {
  const run = ++msgRun, th = document.getElementById('thread'), m = MSG[cur][lang];
  document.getElementById('ibxS').textContent = lang === 'ko' ? '국내 채널 · 예시 화면' : 'Global channel · sample screen';
  const build = () => {
    if (run !== msgRun) return;
    th.innerHTML = `<div class="day">${m.day}</div>`;
    const q = document.createElement('div'); q.className = 'cm'; q.textContent = m.q; th.appendChild(q);
    gsap.from(q, { opacity: 0, x: 30, scale: .9, transformOrigin: '100% 100%', duration: .6, ease: 'back.out(1.6)' });
    let delay = 700;
    m.a.forEach((html, k) => {
      setTimeout(() => {
        if (run !== msgRun) return;
        const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>'; th.appendChild(t);
        gsap.from(t, { opacity: 0, scale: .6, transformOrigin: '0 0', duration: .35, ease: 'back.out(2)' });
        setTimeout(() => {
          if (run !== msgRun) return;
          t.remove(); const a = document.createElement('div'); a.className = 'am'; a.innerHTML = (k === 0 ? `<div class="who">${lang === 'ko' ? 'CX 담당자' : 'CX TEAM'}</div>` : '') + html; th.appendChild(a);
          gsap.from(a, { opacity: 0, scale: .88, y: 14, duration: .6, ease: 'back.out(1.6)' });
          gsap.from(a.querySelectorAll('.v'), { backgroundColor: '#fff', duration: 1, delay: .4, stagger: .12 });
        }, 800);
      }, delay);
      delay += 1500;
    });
  };
  if (th.children.length) gsap.to(th.children, { opacity: 0, y: -16, duration: .25, stagger: .03, onComplete: build }); else build();
}
function reply() {
  const tabs = [...document.querySelectorAll('.tab')], lb = [...document.querySelectorAll('#lang button')];
  tabs.forEach(t => t.addEventListener('click', () => { tabs.forEach(x => x.classList.toggle('on', x === t)); cur = +t.dataset.t; playMsg(); }));
  lb.forEach(b => b.addEventListener('click', () => { lb.forEach(x => x.classList.toggle('on', x === b)); lang = b.dataset.l; gsap.fromTo('#inbox', { rotateY: lang === 'en' ? -12 : 12 }, { rotateY: 0, duration: .9, ease: 'expo.out' }); playMsg(); }));
  ScrollTrigger.create({ trigger: '#reply', start: 'top 55%', once: true, onEnter: playMsg });
  gsap.fromTo('#inbox', { rotateX: 34, rotateY: -20, y: 140, scale: .84, opacity: 0 }, { rotateX: 0, rotateY: 0, y: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '#reply', start: 'top 92%', end: 'top 25%', scrub: 1.2 } });
}

/* ================= AI steps — light each step in turn ================= */
function steps() {
  const st = [...document.querySelectorAll('.step')]; let k = 0, vis = false;
  new IntersectionObserver(es => es.forEach(e => vis = e.isIntersecting), { threshold: .3 }).observe(document.getElementById('steps'));
  setInterval(() => { if (!vis) return; st.forEach((s, j) => s.classList.toggle('on', j === k)); k = (k + 1) % st.length; }, 1500);
}


/* ================= AI tiles — head-count drives the supply bars ================= */
function tiles() {
  const ppl = document.getElementById('ppl'); if (!ppl) return;
  const bars = ['q1', 'q2', 'q3'].map(id => document.getElementById(id)), ratio = [1, .78, .62];
  const seq = [80, 110, 150, 90]; let k = 0, vis = false; const o = { v: 80 };
  const set = n => { bars.forEach((b, j) => b.style.transform = `scaleX(${(n / 150) * ratio[j] * .98 + .02})`); };
  new IntersectionObserver(es => es.forEach(e => vis = e.isIntersecting), { threshold: .2 }).observe(document.getElementById('tiles'));
  set(80);
  setInterval(() => { if (!vis) return; k = (k + 1) % seq.length; const to = seq[k];
    gsap.to(o, { v: to, duration: 1, ease: 'power3.out', onUpdate: () => ppl.textContent = Math.round(o.v) }); set(to); }, 2400);
}

/* ================= Lightbox ================= */
function lightbox() {
  const lb = document.getElementById('lb'), img = lb.querySelector('img'), vid = lb.querySelector('video');
  const open = (src, isVid, alt = '') => {
    lb.classList.toggle('vid', isVid);
    if (isVid) { vid.src = src; vid.muted = false; vid.play().catch(() => { vid.muted = true; vid.play().catch(() => {}); }); } else { img.src = src; img.alt = alt; }
    lb.classList.add('on'); lenis.stop();
  };
  window.__openLB = open;
  document.querySelectorAll('.pf[data-zoom]').forEach(f => f.addEventListener('click', () => open(f.dataset.zoom, false, f.querySelector('img').alt)));
  const close = () => { lb.classList.remove('on'); vid.pause(); vid.removeAttribute('src'); vid.load(); lenis.start(); };
  lb.addEventListener('click', e => { if (e.target !== vid) close(); }); addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('on')) close(); });
}

/* ================= Poster & footage deck ================= */
function deck() {
  const cards = [...document.querySelectorAll('#deck .cd')], cap = document.getElementById('dkCap'), dots = document.getElementById('dots');
  if (!cards.length) return;
  dots.innerHTML = cards.map(() => '<i></i>').join('');
  const di = [...dots.children];
  let cur = 2, vis = false, timer;
  const n = cards.length, step = isMobile ? 40 : 58;
  function lay() {
    cards.forEach((c, k) => {
      let d = k - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      const a = Math.abs(d);
      c.style.transform = `translate(-50%,-50%) translateX(${d * step}%) translateZ(${-a * 160}px) rotateY(${-d * 26}deg) scale(${1 - a * .1})`;
      c.style.opacity = a > 2 ? 0 : 1 - a * .22;
      c.style.filter = a ? `brightness(${1 - a * .28}) saturate(${1 - a * .2})` : 'none';
      c.style.zIndex = 10 - a; c.classList.toggle('on', a === 0);
      const v = c.querySelector('video'); if (v) { if (vis && a <= 1) v.play().catch(() => {}); else v.pause(); }
    });
    di.forEach((x, k) => x.classList.toggle('on', k === cur));
    gsap.fromTo(cap, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }); cap.textContent = cards[cur].dataset.cap;
  }
  const go = d => { cur = (cur + d + n) % n; lay(); restart(); };
  const restart = () => { clearInterval(timer); timer = setInterval(() => { if (vis) { cur = (cur + 1) % n; lay(); } }, 3600); };
  cards.forEach((c, k) => c.addEventListener('click', () => {
    if (k !== cur) { cur = k; lay(); restart(); return; }
    if (c.dataset.zoomVideo) window.__openLB(c.dataset.zoomVideo, true); else window.__openLB(c.dataset.zoom, false, c.querySelector('img').alt);
  }));
  document.getElementById('dkPrev').addEventListener('click', () => go(-1));
  document.getElementById('dkNext').addEventListener('click', () => go(1));
  let sx = 0; const dk = document.getElementById('deck');
  dk.addEventListener('pointerdown', e => sx = e.clientX);
  dk.addEventListener('pointerup', e => { const dx = e.clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); });
  new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; lay(); }), { threshold: .25 }).observe(dk);
  lay(); restart();
  gsap.from(dk, { y: 140, rotateX: 28, opacity: 0, duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: dk, start: 'top 88%' } });
}

/* ================= One scene per scroll (desktop) ================= */
const sceneTops = () => [0, ...document.querySelectorAll('.blk'), document.getElementById('contact')]
  .map(el => el === 0 ? 0 : el.getBoundingClientRect().top + scrollY).sort((a, b) => a - b);
function fitScenes() {
  if (isMobile) return;
  document.querySelectorAll('.blk').forEach(b => {
    b.style.zoom = ''; b.style.minHeight = '0';
    const h = b.offsetHeight; b.style.minHeight = '';
    const z = Math.max(.72, Math.min(1, (innerHeight - 4) / h));
    if (z < 1) { b.style.zoom = z.toFixed(3); b.style.minHeight = (100 / z).toFixed(2) + 'svh'; }
  });
}
function fullpage() {
  if (isMobile || reduce) return;
  let busy = false, quietUntil = 0, lastT = 0;
  const go = dir => {
    const y = lenis.scroll ?? scrollY, list = sceneTops();
    const t = dir > 0 ? list.find(a => a > y + 8) : [...list].reverse().find(a => a < y - 8);
    if (t === undefined) return;
    busy = true;
    const dist = Math.abs(t - y) / innerHeight, dur = Math.min(1.7, .85 + dist * .3);
    lenis.scrollTo(t, { duration: dur, lock: true, force: true, onComplete: () => { busy = false; quietUntil = performance.now() + 380; } });
  };
  addEventListener('wheel', e => {
    if (document.getElementById('lb').classList.contains('on')) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const now = performance.now(), gap = now - lastT; lastT = now;
    if (busy) return;
    if (now < quietUntil && gap < 120) { quietUntil = now + 120; return; }
    if (Math.abs(e.deltaY) < 6) return;
    go(Math.sign(e.deltaY));
  }, { passive: false, capture: true });
  addEventListener('keydown', e => {
    if (document.getElementById('lb').classList.contains('on')) return;
    if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); if (!busy) go(1); }
    if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); if (!busy) go(-1); }
  });
}
function videos() {
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .15 });
  document.querySelectorAll('video:not(.cd video):not(.lb video)').forEach(v => io.observe(v));
}
function nextBtn() {
  const btn = document.getElementById('nextBtn'), t = document.getElementById('nextT'), c = document.getElementById('nextC');
  const nextY = () => { const y = (lenis.scroll ?? scrollY) + 24; return sceneTops().find(a => a > y); };
  btn.addEventListener('click', () => { const y = nextY(); lenis.scrollTo(y === undefined ? 0 : y, { duration: 1.1 }); });
  lenis.on('scroll', () => { const end = nextY() === undefined; t.textContent = end ? 'TOP' : 'NEXT'; c.textContent = end ? '↑' : '↓'; });
}

const vt = document.getElementById('vtrack'); vt.innerHTML += vt.innerHTML;

function start() {
  voc(); reply(); steps(); fitScenes(); lightbox(); deck(); tiles(); videos(); reveals(); nextBtn(); fullpage();
  ScrollTrigger.addEventListener('refresh', measure);
  ScrollTrigger.refresh(); measure();
  requestAnimationFrame(frame);
  document.getElementById('loader').classList.add('done');
  intro();
  window.__lenis = lenis;
}
Promise.all([document.fonts ? document.fonts.ready : 0]).then(() => setTimeout(start, 120));
