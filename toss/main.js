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
  e.preventDefault(); lenis.scrollTo(t, { duration: 1.3 });
}));

/* ================= Three.js ================= */
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
const DPR = Math.min(devicePixelRatio, isMobile ? 1.25 : 1.5);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight);
const scene = new THREE.Scene();
const FOV = 50, CAMZ = 9;
const camera = new THREE.PerspectiveCamera(FOV, innerWidth / innerHeight, 0.1, 200);
camera.position.set(0, 0, CAMZ);

const N = isMobile ? 6000 : 12000;
const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const shapes = Array.from({ length: 8 }, () => new Float32Array(N * 3));
const set = (s, i, x, y, z) => { s[i * 3] = x; s[i * 3 + 1] = y; s[i * 3 + 2] = z; };
const onSphere = r => { const u = rnd(-1, 1), t = rnd(0, Math.PI * 2), q = Math.sqrt(1 - u * u); return [r * q * Math.cos(t), r * u, r * q * Math.sin(t)]; };

/* 0 · loose dust (the hero itself is a DOM scene; dots fade in as it ends) */
let geo = null;
{ // 0 · the hero floor redrawn as a dotted grid (same perspective) — lines become dots
  const FY = -2.4, step = 1.1;
  for (let i = 0; i < N; i++) {
    if (i % 2) { const k = Math.floor(rnd(-9, 10)); set(shapes[0], i, k * step + gauss() * .012, FY, rnd(-15, 6)); }
    else { const k = Math.floor(rnd(-14, 6)); set(shapes[0], i, rnd(-11, 11), FY, k * step + gauss() * .012); }
  } }

/* 1 · a phone drawn in dots — the app the participant reads */
const rrPoint = (w, h, r) => { // random point on a rounded-rect outline centred at 0
  const hw = w / 2 - r, hh = h / 2 - r, segs = [2 * hw, Math.PI * r / 2, 2 * hh, Math.PI * r / 2, 2 * hw, Math.PI * r / 2, 2 * hh, Math.PI * r / 2];
  let d = Math.random() * segs.reduce((x, y) => x + y), k = 0; while (k < 7 && d > segs[k]) { d -= segs[k]; k++; }
  const arc = (ox, oy, a0) => [ox + r * Math.cos(a0), oy + r * Math.sin(a0)];
  if (k === 0) return [-hw + d, h / 2]; if (k === 1) return arc(hw, hh, Math.PI / 2 - d / r);
  if (k === 2) return [w / 2, hh - d]; if (k === 3) return arc(hw, -hh, -d / r);
  if (k === 4) return [hw - d, -h / 2]; if (k === 5) return arc(-hw, -hh, -Math.PI / 2 - d / r);
  if (k === 6) return [-w / 2, -hh + d]; return arc(-hw, hh, Math.PI - d / r);
};
{ const s1 = shapes[1];
  for (let i = 0; i < N; i++) {
    const u = Math.random(); let x, y, z = gauss() * .015;
    if (u < .3) { [x, y] = rrPoint(2.4, 4.8, .42); if (Math.random() < .5) { x *= .985; y *= .99; } }        // body
    else if (u < .36) { [x, y] = rrPoint(.7, .16, .08); y += 2.12; }                                         // island
    else if (u < .44) { x = rnd(-.95, -.2); y = 1.55 + gauss() * .02; if (Math.random() < .5) { x = rnd(-.95, .05); y = 1.25 + gauss() * .03; } } // title lines
    else if (u < .78) { const k = (Math.random() * 3) | 0, cy = .55 - k * .72; [x, y] = rrPoint(1.9, .56, .14); y += cy;      // three list cards
      if (Math.random() < .35) { const [cx2, cy2] = [-.62, cy], a2 = rnd(0, 6.283); x = cx2 + .14 * Math.cos(a2); y = cy2 + .14 * Math.sin(a2); }
      else if (Math.random() < .3) { x = rnd(-.35, .6); y = cy + (Math.random() < .5 ? .07 : -.1); } }
    else { x = rnd(-.92, .92); y = -1.78 + rnd(-.16, .16); }                                                     // filled button
    set(s1, i, x, y, z);
  } }
/* 7 · a check mark in a circle — "done" */
{ const s7 = shapes[7];
  for (let i = 0; i < N; i++) {
    if (i < N * .55) { const a = rnd(0, 6.283), r = 2 + gauss() * .03; set(s7, i, r * Math.cos(a), r * Math.sin(a), gauss() * .04); }
    else { const t = Math.random(); let x, y;
      if (t < .38) { const q = t / .38; x = -.95 + q * .7; y = .05 - q * .7; } else { const q = (t - .38) / .62; x = -.25 + q * 1.35; y = -.65 + q * 1.4; }
      set(s7, i, x + gauss() * .035, y + gauss() * .035, gauss() * .04); } } }
// 2 · terrain grid
{ const cols = Math.ceil(Math.sqrt(N * 1.6)), rows = Math.ceil(N / cols);
  for (let i = 0; i < N; i++) { const c = i % cols, r = Math.floor(i / cols); set(shapes[2], i, (c / cols - .5) * 22, -1.4, (r / rows - .5) * 14); } }
// 3 · speech-bubble outlines
{ const B = [[-7.5, 3.2, -6, 3.4, 1.6], [-1.5, 4.4, -8, 2.8, 1.3], [5.5, 3.4, -6, 3.6, 1.7], [-6.5, -3.2, -7, 3.0, 1.4], [1.5, -3.8, -9, 3.8, 1.8], [7.5, -2.6, -5.5, 2.6, 1.2]];
  for (let i = 0; i < N; i++) {
    const [cx, cy, cz, w, h] = B[i % B.length], rr = Math.min(w, h) * .38, hw = w / 2 - rr, hh = h / 2 - rr;
    if (Math.random() < .1) { const t = Math.random(); set(shapes[3], i, cx - w / 2 + .55 + t * .15, cy - h / 2 - t * .55, cz); continue; }
    const segs = [2 * hw, Math.PI * rr / 2, 2 * hh, Math.PI * rr / 2, 2 * hw, Math.PI * rr / 2, 2 * hh, Math.PI * rr / 2];
    let d = Math.random() * segs.reduce((a, b) => a + b), k = 0; while (k < 7 && d > segs[k]) { d -= segs[k]; k++; }
    let x, y; const arc = (ox, oy, a) => [ox + rr * Math.cos(a), oy + rr * Math.sin(a)];
    if (k === 0) [x, y] = [-hw + d, h / 2]; else if (k === 1) [x, y] = arc(hw, hh, Math.PI / 2 - d / rr);
    else if (k === 2) [x, y] = [w / 2, hh - d]; else if (k === 3) [x, y] = arc(hw, -hh, -d / rr);
    else if (k === 4) [x, y] = [hw - d, -h / 2]; else if (k === 5) [x, y] = arc(-hw, -hh, -Math.PI / 2 - d / rr);
    else if (k === 6) [x, y] = [-w / 2, -hh + d]; else [x, y] = arc(-hw, hh, Math.PI - d / rr);
    set(shapes[3], i, cx + x + gauss() * .03, cy + y + gauss() * .03, cz + gauss() * .05);
  } }
// 4 · five clusters sized by the demo's reason counts (4,3,2,2,1)
{ const cnt = [4, 3, 2, 2, 1], xs = [-6, -3, 0, 3, 6], cum = []; let c = 0; cnt.forEach(v => { c += v / 12; cum.push(c); });
  for (let i = 0; i < N; i++) { const p = Math.random(); let k = cum.findIndex(v => p <= v); if (k < 0) k = 4;
    const [ox, oy, oz] = onSphere((.55 + Math.sqrt(cnt[k]) * .55) * Math.cbrt(Math.random()));
    set(shapes[4], i, xs[k] + ox, -.6 + oy, oz - 1.5); } }
// 5 · tunnel
for (let i = 0; i < N; i++) { const a = rnd(0, 6.283), r = 3.2 + Math.abs(gauss()) * .9; set(shapes[5], i, r * Math.cos(a), r * Math.sin(a), rnd(-30, 6)); }
// 6 · calm deep field
for (let i = 0; i < N; i++) set(shapes[6], i, rnd(-22, 22), rnd(-13, 13), rnd(-26, -6));

const aR = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) aR[i] = Math.random();
geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3));
shapes.forEach((s, k) => geo.setAttribute('p' + k, new THREE.BufferAttribute(s, 3)));
geo.setAttribute('aR', new THREE.BufferAttribute(aR, 4));

const U = {
  uTime: { value: 0 }, uStage: { value: 0 }, uIntro: { value: 0 }, uPix: { value: DPR * innerHeight * .5 },
  uSize: { value: isMobile ? .05 : .04 }, uHero: { value: new THREE.Vector3() }, uOut: { value: new THREE.Vector3(0, 1.3, -5) },
  uMouse: { value: new THREE.Vector2() }
};
const pMat = new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `
  uniform float uTime,uStage,uIntro,uPix,uSize; uniform vec3 uHero,uOut; uniform vec2 uMouse;
  attribute vec3 p0,p1,p2,p3,p4,p5,p6,p7; attribute vec4 aR;
  varying vec3 vC; varying float vA;
  vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
  vec3 orb(vec3 q,float spd){ q.xz=rot(q.xz,uTime*spd); q.yz=rot(q.yz,.18); return q; }
  vec3 shp(int i){
    vec3 p;
    if(i==0){p=p0; p.z=mod(p.z+15.+uTime*1.1,22.)-15.;}
    else if(i==1){p=p1; p.xz=rot(p.xz,-.42+sin(uTime*.45)*.22); p.yz=rot(p.yz,.08); p.y+=sin(uTime*.9)*.08; p+=uHero;}
    else if(i==2){p=p2; p.y+=sin(p.x*.55+uTime*.9)*.55+cos(p.z*.7+uTime*.65)*.35+sin((p.x+p.z)*.3-uTime*.5)*.25;}
    else if(i==3){p=p3; p.y+=sin(uTime*.7+p.x*.35)*.18; p.x+=cos(uTime*.5+p.y*.4)*.08;}
    else if(i==4){p=p4; p.y+=sin(uTime*1.2+aR.x*6.28)*.05;}
    else if(i==5){p=p5; p.z=mod(p.z+uTime*2.6+30.,36.)-30.; p.xy=rot(p.xy,uTime*.06+p.z*.015);}
    else if(i==6){p=p6; p.xy=rot(p.xy,uTime*.012); p.z+=sin(uTime*.3+aR.y*6.28)*.3;}
    else {p=p7*1.25; p.xz=rot(p.xz,sin(uTime*.4)*.3); p+=uOut;}
    return p;
  }
  void main(){
    float st=clamp(uStage,0.,7.); int i0=int(floor(st)); if(i0>6) i0=6;
    float f=st-float(i0);
    float d=aR.x*.38; float ff=smoothstep(d,d+.62,f);
    vec3 p=mix(shp(i0),shp(i0+1),ff);
    float bump=sin(ff*3.14159);
    vec3 rn=normalize(vec3(aR.y-.5,aR.z-.5,aR.w-.5)+1e-4);
    if(i0==0){ vec2 q=p.xy-uHero.xy; q=rot(q,bump*(.9+aR.x*1.3)); p.xy=uHero.xy+q; p.y+=bump*(1.2+aR.z*1.5); }
    else if(i0==1){ p+=normalize(p-uHero+1e-4)*bump*3.4; p.xz=rot(p.xz,bump*(aR.y-.5)*3.); }
    else if(i0==2){ p.y+=bump*(aR.z-.5)*10.; p.x*=1.-bump*.3; }
    else if(i0==3){ p.xy=rot(p.xy,bump*6.283*(aR.x-.3)); }
    else if(i0==4){ p.z-=bump*aR.w*16.; p.xy*=1.+bump*.6; }
    else if(i0==5){ p+=rn*bump*7.; }
    else { p=mix(p,uOut,bump*.55); }
    p.xy+=uMouse*.25*(1.+aR.z);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float w1=1.-clamp(abs(st-1.),0.,1.);
    gl_PointSize=uSize*(.55+aR.y*1.25)*mix(1.,.7,w1)*(1.+bump*.9)*uPix/-mv.z;
    vec3 c1=vec3(.19,.51,.96), c2=vec3(.55,.76,1.), c3=vec3(.92,.96,1.), c4=vec3(.37,.83,1.);
    vC = aR.w<.45?c1:(aR.w<.75?c2:(aR.w<.92?c4:c3));
    vC = mix(vC,c4,bump*.5);
    vA=(.35+.65*aR.z)*smoothstep(32.,6.,-mv.z)*(.75+bump*.5)*mix(1.,1.7,w1)*mix(1.,1.8,1.-clamp(st,0.,1.));
  }`,
  fragmentShader: `
  varying vec3 vC; varying float vA;
  void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d); a*=a; gl_FragColor=vec4(vC*1.15,a*vA); }`
});
const points = new THREE.Points(geo, pMat);
points.frustumCulled = false;
scene.add(points);

const haloMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uA; varying vec2 vUv; void main(){ float d=length(vUv-.5)*2.; float a=exp(-d*d*5.)*.45; gl_FragColor=vec4(vec3(.15,.42,1.)*a*uA,a*uA); }` });
const halo = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), haloMat); scene.add(halo);

const K = [
  [[0, 2.2, 7], [0, -2.4, -1]], [[0, .2, 9.5], [0, 0, 0]], [[0, 6, 8.5], [0, -1.2, 0]], [[0, 0, 10.5], [0, .2, -1]],
  [[0, 2.6, 11], [0, -.4, -1]], [[0, 0, 7], [0, 0, -10]], [[0, 0, 11], [0, 0, 0]], [[0, .2, 8.5], [0, 0, 0]]
].map(([p, l]) => [new THREE.Vector3(...p), new THREE.Vector3(...l)]);
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
function heroOffset() { const a = innerWidth / innerHeight; return a > 1.1 ? new THREE.Vector3(Math.min(3.6, a * 1.8), -.1, 0) : new THREE.Vector3(0, 2.2, -3); }
U.uHero.value.copy(heroOffset());

/* ================= Scroll → stage ================= */
const stageEls = [...document.querySelectorAll('[data-stage]')];
let tops = [];
function measure() {
  tops = stageEls.map(el => el.getBoundingClientRect().top + scrollY);
  tops.push(document.documentElement.scrollHeight);
}
function computeStage(y) {
  const a = y + innerHeight * .5;
  let i = 0; while (i < stageEls.length - 1 && a >= tops[i + 1]) i++;
  const t = Math.min(1, Math.max(0, (a - tops[i]) / (tops[i + 1] - tops[i])));
  const hold = i === 0 ? .8 : .62;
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
const mouse = new THREE.Vector2(), mouseS = new THREE.Vector2();
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mouse.set(e.clientX / innerWidth - .5, -(e.clientY / innerHeight - .5)); });

/* ================= Loop ================= */
const clock = new THREE.Clock();
const prog = document.getElementById('prog'), topBar = document.getElementById('top');
let stageS = 0;
function frame() {
  const dt = Math.min(clock.getDelta(), .05);
  U.uTime.value += dt;
  heroTick(dt);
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

  const s = Math.min(6.9999, stageS), i0 = Math.floor(s), f = s - i0, e = f * f * (3 - 2 * f);
  camPos.copy(K[i0][0]).lerp(K[i0 + 1][0], e); camLook.copy(K[i0][1]).lerp(K[i0 + 1][1], e);
  if (stageS > 2.4 && stageS < 3.6) camPos.x += Math.sin(U.uTime.value * .2) * 1.2 * (1 - Math.abs(stageS - 3) / .6);
  camPos.x += mouseS.x * .8; camPos.y += mouseS.y * .5;
  camera.position.copy(camPos); camera.lookAt(camLook);

  const h1 = Math.max(0, 1 - Math.abs(stageS - 1) * 1.6), h7 = Math.max(0, (stageS - 6.3) / .7);
  if (h7 > 0) { halo.position.copy(U.uOut.value); halo.scale.setScalar(1.9); haloMat.uniforms.uA.value = h7 * .8; }
  else { halo.position.copy(U.uHero.value); halo.scale.setScalar(1); haloMat.uniforms.uA.value = h1; }
  halo.quaternion.copy(camera.quaternion);
  if (canvas.style.opacity !== '0') renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  U.uPix.value = DPR * innerHeight * .5; U.uHero.value.copy(heroOffset());
  sizeFloor(); fitScenes(); ScrollTrigger.refresh();
});


/* ================= Hero: walking through a blue app world ================= */
const stageEl = document.getElementById('stage'), heroEl = document.getElementById('hero');
const floorC = document.getElementById('floor'), fg = floorC.getContext('2d');
const avC = document.getElementById('avatar'), ag = avC.getContext('2d');
const walker = document.getElementById('walker'), aphone = document.getElementById('aphone'), dim = document.getElementById('dim');
const bbEl = document.querySelector('.billboard'), copyEl = document.querySelector('.h-copy'), bigEl = document.querySelector('.bigtype');
const sprite = new Image(); sprite.src = isMobile ? 'img/walk.webp' : 'img/walk-hd.webp';
const FR = 39, COLS = 13, FW = isMobile ? 256 : 448, FH = isMobile ? 560 : 979;
avC.width = FW; avC.height = FH;
let walkT = 0, floorX = 0, heroP = 0, lastFrame = -1;
function sizeFloor() { const d = Math.min(devicePixelRatio, 1.5); floorC.width = innerWidth * d; floorC.height = innerHeight * d; fg.setTransform(d, 0, 0, d, 0, 0); }
sizeFloor();
const mixC = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
function drawFloor(k, lift, phase, fade) {   // k: darkness, lift: horizon rises, phase: stripes flow down, fade: grid fades out
  const W = innerWidth, H = innerHeight, base = H * (isMobile ? .66 : .62);
  const hz = base + (-H * .12 - base) * lift, vx = W * .5, bend = 26 * (1 - lift);
  fg.clearRect(0, 0, W, H);
  const via = (a, b, c, t) => t < .5 ? mixC(a, b, t * 2) : mixC(b, c, t * 2 - 1);   // white → Toss blue → navy, never grey
  const top = via([242, 245, 255], [58, 104, 255], [9, 20, 58], k), bot = via([255, 255, 255], [31, 69, 255], [5, 10, 24], k);
  const g = fg.createLinearGradient(0, Math.max(0, hz), 0, H); g.addColorStop(0, `rgb(${top})`); g.addColorStop(1, `rgb(${bot})`);
  const edge = () => { fg.beginPath(); fg.moveTo(0, hz + bend * .6); fg.bezierCurveTo(W * .3, hz - bend * .4, W * .7, hz - bend * .4, W, hz + bend * .6); };
  fg.fillStyle = g; edge(); fg.lineTo(W, H); fg.lineTo(0, H); fg.closePath(); fg.fill();
  if (fade < 1) {
    fg.save(); edge(); fg.lineTo(W, H); fg.lineTo(0, H); fg.closePath(); fg.clip();
    const lc = via([31, 69, 255], [255, 255, 255], [90, 160, 255], k), A = (.16 + Math.sin(k * Math.PI) * .3 + k * .14) * (1 - fade);
    fg.strokeStyle = `rgba(${lc},${A})`; fg.lineWidth = 1;
    const step = 110, off = ((floorX % step) + step) % step;
    for (let x = -W * 1.5 - off; x < W * 2.5; x += step) { fg.beginPath(); fg.moveTo(vx + (x - vx) * .06, hz - 30); fg.lineTo(x, H); fg.stroke(); }
    const NL = 10;
    for (let j = 0; j < NL; j++) {                       // horizontal stripes slide toward the viewer as you scroll
      const t = ((j + phase) % NL) / NL, y = hz + (H - hz) * Math.pow(t, 1.8);
      fg.globalAlpha = Math.min(1, t * 3) * (.4 + t * .6); fg.beginPath(); fg.moveTo(0, y); fg.lineTo(W, y); fg.stroke();
    }
    fg.globalAlpha = 1; fg.restore();
  }
  fg.save(); fg.globalAlpha = 1 - lift; fg.strokeStyle = 'rgba(255,255,255,.95)'; fg.lineWidth = 2; edge(); fg.stroke(); fg.restore();
}
// floating app cards — far ones slow and small, near ones fast and large
const IC = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke-width="2"/><path d="M8 3v4M16 3v4M3.5 10h17" stroke-width="2" fill="none" stroke-linecap="round"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z M10 20.5h4" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>',
  user: '<circle cx="9" cy="8" r="3.5" fill="none" stroke-width="2"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M17 11v6M14 14h6" stroke-width="2" fill="none" stroke-linecap="round"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z" fill="none" stroke-width="2" stroke-linejoin="round"/>',
  won: '<path d="M4 7l3 10 3-8 2 0 3 8 3-10M3 11h18M3 14h18" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2.5" fill="none" stroke-width="2"/><path d="M16 10.5l5-3v9l-5-3" fill="none" stroke-width="2" stroke-linejoin="round"/>'
};
const svg = k => `<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
const CARDS = [
  `<div class="card"><span class="ic ok">${svg('check')}</span><span><b>사례비 지급 완료</b><small>참가자 5명 · 방금</small></span></div>`,
  `<div class="card"><span class="ic">${svg('cal')}</span><span><b>인터뷰 일정 확정</b><small>12월 18일(목) 오후 2:00</small></span></div>`,
  `<div class="card"><span class="ic">${svg('bell')}</span><span><b>리마인드 발송</b><small>내일 참여자 8명에게</small></span></div>`,
  `<div class="card"><span class="ic">${svg('user')}</span><span><b>새 참가자 신청 +12</b><small>조건 충족 9명</small></span></div>`,
  `<div class="card"><span class="ic">${svg('chat')}</span><span><b>참가자 문의 답변 완료</b><small>녹화 여부 · 소요 시간 안내</small></span></div>`,
  `<div class="tile">${svg('won')}</div>`, `<div class="tile">${svg('video')}</div>`, `<div class="tile">${svg('cal')}</div>`,
  `<div class="dark"><small class="mono">THIS WEEK</small><b style="font-size:20px">인터뷰 12건 운영</b><div class="bars"><i style="height:40%"></i><i style="height:65%"></i><i style="height:52%"></i><i style="height:88%"></i><i style="height:70%"></i></div></div>`
];
const lanes = [];
function makeLane(el, n, near) {
  for (let k = 0; k < n; k++) {
    const d = document.createElement('div'); d.className = 'fc'; d.innerHTML = CARDS[(k * 3 + (near ? 1 : 0)) % CARDS.length]; el.appendChild(d);
    const depth = near ? rnd(0, .25) : rnd(.35, 1);
    lanes.push({ el: d, depth, o: 1, x: rnd(0, 1.4), y: near ? rnd(.08, .26) : rnd(.12, .5), ry: rnd(-32, -12), rx: rnd(2, 10), bob: rnd(0, 6.28) });
  }
}
makeLane(document.getElementById('laneBack'), isMobile ? 5 : 9, false);
makeLane(document.getElementById('laneFront'), isMobile ? 1 : 3, true);
// the phone in her hand-space: notifications keep arriving
const NOTI = [['✓', '인터뷰 참여가 확정되었어요', '12/18 오후 2시 · 화상'], ['!', '내일 인터뷰가 있어요', '접속 링크를 확인해 주세요'], ['₩', '사례비를 보내드렸어요', '참가자 확인 완료'], ['+', '새 참가자 신청 3건', '조건 확인이 필요해요'], ['?', '문의가 도착했어요', '카메라를 꼭 켜야 하나요?']];
const aList = document.getElementById('aList'), aCount = document.getElementById('aCount');
let notiK = 0;
function pushNoti() {
  const [i, t, sub] = NOTI[notiK++ % NOTI.length];
  const r = document.createElement('div'); r.className = 'a-row'; r.innerHTML = `<i>${i}</i><span>${t}<small>${sub}</small></span>`;
  aList.prepend(r); gsap.from(r, { y: -30, opacity: 0, scale: .9, duration: .7, ease: 'back.out(1.7)' });
  while (aList.children.length > 4) aList.lastChild.remove();
  aCount.textContent = 3 + (notiK % 3);
}
for (let k = 0; k < 3; k++) pushNoti();
setInterval(() => { if (heroP < .9) pushNoti(); }, 1900);

function heroTick(dt) {
  const r = heroEl.getBoundingClientRect(), span = heroEl.offsetHeight - innerHeight;
  heroP = Math.min(1, Math.max(0, -r.top / span));
  const p = heroP, ease = x => x * x * (3 - 2 * x);
  const speed = 1 + ease(Math.min(1, p / .7)) * 3.2;
  if (r.bottom > 0) {
    walkT += dt * speed; floorX += dt * 150 * speed;
    const kDark = ease(Math.min(1, Math.max(0, (p - .4) / .45)));
    const lift = ease(Math.min(1, Math.max(0, (p - .42) / .45)));
    drawFloor(kDark, lift, p * 14, ease(Math.min(1, Math.max(0, (p - .86) / .14))));
    const f = Math.floor(walkT * 30) % FR;
    if (f !== lastFrame && sprite.complete) { lastFrame = f; ag.clearRect(0, 0, FW, FH); ag.imageSmoothingQuality = 'high'; ag.drawImage(sprite, (f % COLS) * FW, Math.floor(f / COLS) * FH, FW, FH, 0, 0, FW, FH); }
    const bob = Math.abs(Math.sin(walkT * 30 / FR * Math.PI * 2)) * 4;
    const out = ease(Math.min(1, Math.max(0, (p - .45) / .4)));
    walker.style.transform = `translate3d(${out * innerWidth * .55}px, ${-bob}px, 0) scale(${1 + p * .15})`;
    walker.style.opacity = 1 - Math.max(0, (p - .7) / .25);
    aphone.style.transform = `rotateY(${-26 + mouseS.x * 14}deg) rotateX(${6 + mouseS.y * 8}deg) translateY(${-bob * .6}px)`;
    const W = innerWidth, H = innerHeight;
    lanes.forEach(c => {
      const sp = (.05 + (1 - c.depth) * .09) * speed;
      c.x -= dt * sp; if (c.x < -.35) { c.x = 1.15 + Math.random() * .3; c.y = c.depth < .3 ? rnd(.08, .26) : rnd(.12, .5); }
      const sc = (1.15 - c.depth * .6) * (1 + p * (1 - c.depth) * 1.2);
      const spread = 1 + p * (1 - c.depth) * .8;
      const x = W * .5 + (c.x * W - W * .5) * spread, y = H * .5 + (c.y * H - H * .5) * spread + Math.sin(U.uTime.value * .8 + c.bob) * 8;
      c.el.style.transform = `translate3d(${x}px,${y}px,0) rotateY(${c.ry + mouseS.x * 10}deg) rotateX(${c.rx}deg) scale(${sc})`;
      const inCopy = (isMobile ? c.y < .44 : (c.x < .47 && c.y < .52)) ? .1 : 1;  // keep the headline clean
      c.o = (c.o ?? 1) + (inCopy - (c.o ?? 1)) * Math.min(1, dt * 5);
      c.el.style.opacity = Math.min(1, (1 - c.depth * .35)) * (1 - out) * c.o;
      c.el.style.filter = c.depth > .7 ? `blur(${(c.depth - .7) * 4}px)` : '';
    });
    stageEl.style.setProperty('--p', p);
    bbEl.style.opacity = 1 - out;
    bbEl.style.transform = `translate3d(${-p * innerWidth * .35}px,${p * 40}px,0) rotateY(${-22 + mouseS.x * 8}deg) rotateX(4deg) translateY(${Math.sin(U.uTime.value * .9) * 8}px) scale(${1 + p * .3})`;
    copyEl.style.transform = `translate3d(0,${-p * 120}px,0)`;
    copyEl.style.opacity = 1 - ease(Math.min(1, p / .45));
    dim.style.opacity = ease(Math.min(1, Math.max(0, (p - .38) / .45)));
    bigEl.style.opacity = 1 - kDark * .85;
    document.body.classList.toggle('on-blue', p < .62);
  }
  if (r.bottom <= 0) document.body.classList.remove('on-blue');
  const go = Math.min(1, Math.max(0, (p - .55) / .3)); canvas.style.opacity = go > 0 ? go.toFixed(3) : '0';
  stageEl.style.opacity = (1 - Math.min(1, Math.max(0, (p - .74) / .22))).toFixed(3);
}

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
  tl.from('#avatar,.shadow', { x: -260, opacity: 0, duration: 1.8 }, .2)
    .from('.ascreen', { scale: .6, opacity: 0, duration: 1.4 }, .9)
    .from('.bb,.bb-shadow', { y: 220, opacity: 0, duration: 1.8, stagger: .1 }, .4)
    .from('.lane', { opacity: 0, duration: 1.6 }, .5)
    .from('[data-hero]', { y: 40, opacity: 0, duration: 1.4, stagger: .12 }, .5)
    .from('.bigtype', { opacity: 0, x: 120, duration: 2 }, .3)
    .from('.top', { y: -30, opacity: 0, duration: 1.2 }, .6)
    .from('.frame i', { opacity: 0, scale: 2.2, duration: 1.4, stagger: .08 }, .6)
    .from('.hud,.readout,.next', { opacity: 0, duration: 1.2 }, 1.2);
  gsap.from(heroChars, { yPercent: 120, rotateX: -90, opacity: 0, filter: 'blur(12px)', duration: 1.5, stagger: .026, ease: 'expo.out', scrollTrigger: { trigger: '#intro', start: 'top 62%' } });
  gsap.to('#intro .hero-in', { scrollTrigger: { trigger: '#intro', start: '55% top', end: 'bottom top', scrub: true }, yPercent: -14, opacity: 0, filter: 'blur(6px)', ease: 'none' });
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
  gsap.utils.toArray('[data-r="scan"]').forEach((el, k) => {
    const line = document.createElement('div'); line.className = 'scanline'; el.appendChild(line);
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%' }, delay: k * .15 });
    tl.fromTo(el, { clipPath: 'inset(0 0 100% 0 round 18px)' }, { clipPath: 'inset(0 0 0% 0 round 18px)', duration: 1.4, ease: 'expo.inOut' })
      .fromTo(line, { top: '0%', opacity: 1 }, { top: '100%', duration: 1.4, ease: 'expo.inOut' }, 0)
      .to(line, { opacity: 0, duration: .3 });
  });
  gsap.from('[data-r="depth"]', { z: -400, rotateX: 25, y: 80, opacity: 0, filter: 'blur(10px)', duration: 1.4, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.prof', start: 'top 82%' } });
  document.querySelectorAll('.tr i').forEach(b => gsap.to(b, { scaleX: +b.dataset.w, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 92%' } }));
  ScrollTrigger.create({ trigger: '.sc.after', start: 'top 80%', once: true, onEnter: () => document.querySelectorAll('.scr').forEach((el, k) => setTimeout(() => scramble(el), k * 260)) });
  gsap.from(outroChars, { opacity: 0, x: () => gsap.utils.random(-200, 200), y: () => gsap.utils.random(-120, 120), rotate: () => gsap.utils.random(-90, 90), scale: () => gsap.utils.random(.3, 1.8), filter: 'blur(14px)', ease: 'power3.out', stagger: { each: .015, from: 'random' },
    scrollTrigger: { trigger: '#contact', start: 'top 85%', end: 'top 25%', scrub: 1 } });
}

// GUIDE — phone + messages
const MSG = [
  { day: '오늘', items: [
    `<b><span class="v">[이름]</span>님, 사용자 인터뷰 참여가 확정되었어요.</b><ul><li>일시: <span class="v">[12월 18일(목) 오후 2시]</span>, 약 <span class="v">[60분]</span></li><li>방식: <span class="v">[온라인 화상]</span> · 접속 링크는 하루 전에 보내드려요</li><li>사례비: 인터뷰가 끝난 뒤 <span class="v">[지급 방식]</span>으로 드려요</li></ul>궁금한 점은 이 대화방에 남겨 주세요.<div class="acts"><span>참여 확정하기</span><span class="sub">일정 변경 요청하기</span></div>`] },
  { day: '인터뷰 하루 전', items: [
    `<b>내일 <span class="v">[오후 2시]</span> 인터뷰가 있어요.</b><br>시작 5분 전에 아래 링크로 접속해 카메라와 마이크를 확인해 주세요.`,
    `참여가 어려워지셨다면 미리 알려 주세요. <b>다음 참가자께 기회를 드릴 수 있어요.</b><div class="acts"><span>접속 링크 열기</span><span class="sub">참여 취소 요청하기</span></div>`] },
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

// OPS — classification plays by itself when the board comes into view
const CATS = [{ n: '리마인드 미확인', c: '#5ED3FF' }, { n: '일정 충돌', c: '#3182F6' }, { n: '접속 문제', c: '#9CC8FF' }, { n: '연락 두절', c: '#7C8CFF' }, { n: '개인 사정', c: '#C4D3EA' }];
const RECS = [
  ['A님 · 전날 안내 문자 미확인', 0], ['B님 · 회사 회의와 일정 중복', 1], ['C님 · 화상 링크 접속 오류', 2], ['D님 · 당일 연락 두절', 3],
  ['E님 · 날짜를 다음 주로 오인', 0], ['F님 · 출장 일정 발생', 1], ['G님 · 마이크 권한 설정 지연', 2], ['H님 · 가족 행사 일정', 4],
  ['I님 · 리마인드 메일 스팸함 분류', 0], ['J님 · 시간대를 오전으로 오인', 0], ['K님 · 확정 후 무응답', 3], ['L님 · 다른 일정과 시간 중복', 1]];
const INS = [
  { t: '가장 많은 사유 · 4건 (33%)', b: '리마인드 미확인', p: '전날 안내에 더해, 당일 오전에 한 줄짜리 확인 메시지를 한 번 더 보냅니다.' },
  { t: '두 번째 · 3건 (25%)', b: '일정 충돌', p: '확정 안내에 ‘일정 변경 요청하기’ 버튼을 넣어, 겹치는 일정을 미리 조정합니다.' },
  { t: '세 번째 · 2건 (17%)', b: '접속 문제', p: '접속 링크와 함께 카메라·마이크 점검 방법을 전날 미리 안내합니다.' }];
function ops() {
  const board = document.getElementById('board'), pool = document.getElementById('pool'), cols = document.getElementById('cols'), ins = document.getElementById('insights');
  const resetB = document.getElementById('resetB'), T = document.getElementById('boardT'), S = document.getElementById('boardS'), A = document.getElementById('autoS');
  const chips = RECS.map(([txt, c]) => { const el = document.createElement('div'); el.className = 'chip'; el.dataset.c = c; el.innerHTML = `<i style="background:${CATS[c].c};box-shadow:0 0 10px ${CATS[c].c}"></i>${txt}`; return el; });
  const colEls = CATS.map(c => { const d = document.createElement('div'); d.className = 'col'; d.innerHTML = `<h4>${c.n}<em>0</em></h4>`; cols.appendChild(d); return d; });
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const status = (t, on) => { A.textContent = t; A.classList.toggle('run', !!on); };
  function reset() {
    timers.forEach(clearTimeout); timers = [];
    board.classList.remove('sorted'); ins.style.display = 'none'; ins.innerHTML = '';
    pool.innerHTML = ''; chips.forEach(ch => { gsap.killTweensOf(ch); gsap.set(ch, { clearProps: 'all' }); pool.appendChild(ch); });
    colEls.forEach(c => c.querySelector('em').textContent = '0');
    T.textContent = '불참·일정 변경 기록 12건'; S.textContent = '가상 데이터로 만든 예시입니다'; resetB.style.display = 'none';
  }
  function sort() {
    const first = chips.map(c => c.getBoundingClientRect());
    board.classList.add('sorted');
    chips.forEach(ch => colEls[+ch.dataset.c].appendChild(ch));
    chips.forEach((ch, k) => { const l = ch.getBoundingClientRect(); gsap.fromTo(ch, { x: first[k].left - l.left, y: first[k].top - l.top, rotate: gsap.utils.random(-12, 12) }, { x: 0, y: 0, rotate: 0, duration: 1.2, ease: 'expo.inOut', delay: k * .04 }); });
    colEls.forEach(c => { const em = c.querySelector('em'), n = c.querySelectorAll('.chip').length, o = { v: 0 }; gsap.to(o, { v: n, duration: 1.2, delay: .6, onUpdate: () => em.textContent = Math.round(o.v) }); });
    T.textContent = '사유별 분류 결과'; S.textContent = '12건 중 리마인드 미확인이 가장 많아요';
    ScrollTrigger.refresh();
  }
  function insights() {
    ins.innerHTML = INS.map(i => `<div class="ins"><div class="t">${i.t}</div><b>${i.b} → 이렇게 바꿉니다</b><p>${i.p}</p></div>`).join('');
    ins.style.display = 'grid';
    gsap.from(ins.children, { opacity: 0, y: 40, rotateX: -30, transformOrigin: '50% 0', duration: 1, ease: 'expo.out', stagger: .14 });
    T.textContent = '다음 모집에 반영할 점'; S.textContent = '기록이 쌓일수록 안내가 정확해집니다';
    ScrollTrigger.refresh();
  }
  function run() {
    reset();
    status('AUTO · 기록 수집', true);
    gsap.from(chips, { opacity: 0, y: 30, scale: .7, duration: .8, ease: 'back.out(1.8)', stagger: { each: .07, from: 'random' } });
    later(() => { status('AUTO · 사유별 분류', true); sort(); }, 1900);
    later(() => { status('AUTO · 반영할 점 도출', true); insights(); }, 4000);
    later(() => { status('AUTO · 완료'); resetB.style.display = ''; }, 5200);
  }
  reset(); status('AUTO · 대기');
  ScrollTrigger.create({ trigger: board, start: 'top 72%', once: true, onEnter: run });
  resetB.addEventListener('click', run);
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

let lbList = [], lbI = 0;
function lightbox() {
  const lb = document.getElementById('lb'), img = lb.querySelector('img'), cnt = document.getElementById('lbC');
  const show = () => { img.src = lbList[lbI]; cnt.textContent = lbList.length > 1 ? `${lbI + 1} / ${lbList.length}` : ''; };
  const open = (list, i, alt) => { lbList = list; lbI = i; img.alt = alt || ''; lb.classList.toggle('multi', list.length > 1); show(); lb.classList.add('on'); lenis.stop(); };
  const close = () => { lb.classList.remove('on'); lenis.start(); };
  const step = d => { lbI = (lbI + d + lbList.length) % lbList.length; show(); };
  document.querySelectorAll('[data-zoom]').forEach(f => f.addEventListener('click', () => open([f.dataset.zoom], 0, f.querySelector('img').alt)));
  const BOOK = Array.from({ length: 23 }, (_, i) => `../assets/brochure/p-${String(i + 1).padStart(2, '0')}.jpg`);
  document.getElementById('book').addEventListener('click', () => open(BOOK, 0, 'Visme 영문 브로슈어'));
  document.getElementById('lbPrev').addEventListener('click', e => { e.stopPropagation(); step(-1); });
  document.getElementById('lbNext').addEventListener('click', e => { e.stopPropagation(); step(1); });
  lb.addEventListener('click', close);
  addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight' && lbList.length > 1) step(1); if (e.key === 'ArrowLeft' && lbList.length > 1) step(-1); });
}

/* ================= Guest Connect Mission simulation ================= */
function guestSim() {
  const sim = document.getElementById('sim'), bar = document.getElementById('simbar'), cap = document.getElementById('simCap'), icoEl = document.getElementById('simIco'), tix = document.getElementById('tix'), linesEl = document.getElementById('simLines');
  const SUITS = ['♠', '♥', '♦', '♣', '★', '●'], guests = [];
  for (let i = 0; i < 12; i++) { const g = document.createElement('div'); g.className = 'guest'; g.textContent = '?'; sim.appendChild(g); guests.push(g); }
  const r0 = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const I = { card: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M12 8l2 3-2 3-2-3z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .6 3.3 2.4 3.5 5.5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>', repeat: '<path d="M4 9a7 7 0 0 1 12-3l2 2M20 15a7 7 0 0 1-12 3l-2-2M18 4v4h-4M6 20v-4h4"/>' };
  const STEPS = [
    { i: 'card', n: '입장', c: '입장할 때 회차 테마 그림 카드를 한 장씩 받습니다.' },
    { i: 'users', n: '행사 플로어', c: '처음 만난 사람들 사이에서 같은 그림 카드를 가진 짝을 찾아 말을 겁니다.' },
    { i: 'heart', n: '짝 인증', c: '같은 그림끼리 짝이 되면 함께 미니게임 존으로 이동합니다.' },
    { i: 'star', n: '미니게임', c: '사격·링 던지기를 통과하면 스태프가 인증하고 응모권을 줍니다.' },
    { i: 'repeat', n: '재참여', c: '같은 그림 카드를 여러 장 나눠, 새 파트너를 계속 찾으며 교류합니다. 참여할수록 당첨 확률이 올라갑니다.' }];
  STEPS.forEach((st, k) => { const b = document.createElement('button'); b.innerHTML = `<i>0${k + 1}</i>${st.n}`; b.onclick = () => { lock = performance.now(); go(k); }; bar.appendChild(b); });
  let cur = -1, lock = 0, tn = 0, visible = false;
  function go(k) {
    if (k === cur) return; cur = k;
    [...bar.children].forEach((b, j) => b.classList.toggle('on', j === k));
    cap.textContent = STEPS[k].c; icoEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[STEPS[k].i]}</svg>`;
    ['zEnt', 'zFloor', 'zGame', 'zDraw'].forEach((z, j) => document.getElementById(z).classList.toggle('on', [[0], [1, 2], [2], [3], [1, 3]][k].includes(j)));
    const shuffle = k === 4; let lines = '';
    guests.forEach((g, i) => {
      let x, y; const p = shuffle ? ((i + 3) % 6) : (i % 6), m = i < 6 ? 0 : 1;
      g.className = 'guest s' + (k === 0 ? 'x' : p) + (k === 3 ? ' ok' : ''); g.textContent = k === 0 ? '?' : SUITS[p];
      if (k === 0) { x = 7 + (i % 2) * 7; y = 14 + Math.floor(i / 2) * 14; }
      else if (k === 1) { x = 26 + r0(i + 1) * 36; y = 16 + r0(i + 7) * 72; }
      else if (k === 2 || k === 4) { const c = p % 3, r = Math.floor(p / 3); x = 30 + c * 13 + (m ? 4 : -4); y = 30 + r * 40; }
      else { const c = p % 3, r = Math.floor(p / 3); x = 73 + c * 8.5; y = (r ? 36 : 20) + (m ? 6 : 0); }
      g.style.left = x + '%'; g.style.top = y + '%'; g.dataset.x = x; g.dataset.y = y;
    });
    if (k >= 2) for (let q = 0; q < 6; q++) {
      const a = guests.find((g, i) => (shuffle ? ((i + 3) % 6) : (i % 6)) === q && i < 6), b = guests.find((g, i) => (shuffle ? ((i + 3) % 6) : (i % 6)) === q && i >= 6);
      lines += `<line x1="${a.dataset.x}" y1="${a.dataset.y}" x2="${b.dataset.x}" y2="${b.dataset.y}" stroke="#5ED3FF" stroke-width="2" stroke-dasharray="4 3" vector-effect="non-scaling-stroke" opacity=".85"/>`;
    }
    linesEl.innerHTML = ''; if (k >= 2) setTimeout(() => { if (cur === k) linesEl.innerHTML = lines; }, 900);
    const target = k < 3 ? 0 : k === 3 ? 12 : 24, o = { v: tn };
    gsap.to(o, { v: target, duration: .9, onUpdate: () => { tn = Math.round(o.v); tix.textContent = tn; } });
  }
  go(0);
  new IntersectionObserver(es => es.forEach(e => visible = e.isIntersecting), { threshold: .4 }).observe(sim);
  setInterval(() => { if (visible && performance.now() - lock > 6000) go((cur + 1) % 5); }, 2600);
}

/* ================= One scene per scroll (desktop) + fit each scene to the screen ================= */
const sceneTops = () => [0, document.getElementById('intro'), ...document.querySelectorAll('.blk'), document.getElementById('contact')]
  .map(el => el === 0 ? 0 : el.getBoundingClientRect().top + scrollY).sort((a, b) => a - b);
function fitScenes() {
  if (isMobile) return;
  document.querySelectorAll('.blk').forEach(b => {
    b.style.zoom = ''; b.style.minHeight = '';
    const prev = b.style.minHeight; b.style.minHeight = '0'; const h = b.offsetHeight; b.style.minHeight = prev;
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
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;          // leave sideways scrolling (proof strip) alone
    e.preventDefault(); e.stopImmediatePropagation();
    const now = performance.now(), gap = now - lastT; lastT = now;
    if (busy) return;
    if (now < quietUntil && gap < 120) { quietUntil = now + 120; return; }   // swallow trackpad inertia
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
  document.querySelectorAll('video').forEach(v => io.observe(v));
}


/* ================= Next-scene button ================= */
function nextBtn() {
  const btn = document.getElementById('nextBtn'), t = document.getElementById('nextT'), c = document.getElementById('nextC');
  const anchors = sceneTops;
  const nextY = () => { const y = (lenis.scroll ?? scrollY) + 24; return anchors().find(a => a > y); };
  btn.addEventListener('click', () => { const y = nextY(); lenis.scrollTo(y === undefined ? 0 : y, { duration: 1.1 }); });
  lenis.on('scroll', () => { const end = nextY() === undefined; t.textContent = end ? 'TOP' : 'NEXT'; c.textContent = end ? '↑' : '↓'; });
}

const vt = document.getElementById('vtrack'); vt.innerHTML += vt.innerHTML;

function start() {
  fitScenes(); guide(); ops(); coverflow(); lightbox(); guestSim(); videos(); reveals(); nextBtn(); fullpage();
  ScrollTrigger.addEventListener('refresh', measure);
  ScrollTrigger.refresh(); measure();
  requestAnimationFrame(frame);
  document.getElementById('loader').classList.add('done');
  intro();
  window.__lenis = lenis;
}
Promise.all([document.fonts ? document.fonts.ready : 0, sprite.decode ? sprite.decode().catch(() => {}) : 0]).then(() => setTimeout(start, 120));
