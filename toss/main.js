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

/* ================= Three.js ================= */
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
const DPR = Math.min(devicePixelRatio, isMobile ? 1.5 : 1.75);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight);
const scene = new THREE.Scene();
const FOV = 50, CAMZ = 9;
const camera = new THREE.PerspectiveCamera(FOV, innerWidth / innerHeight, 0.1, 200);
camera.position.set(0, 0, CAMZ);

const N = isMobile ? 9000 : 18000;
const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const shapes = Array.from({ length: 8 }, () => new Float32Array(N * 3));
const set = (s, i, x, y, z) => { s[i * 3] = x; s[i * 3 + 1] = y; s[i * 3 + 2] = z; };
const onSphere = r => { const u = rnd(-1, 1), t = rnd(0, Math.PI * 2), q = Math.sqrt(1 - u * u); return [r * q * Math.cos(t), r * u, r * q * Math.sin(t)]; };

/* 0 · the word, written in dots (rebuilt on resize) */
const TEXT = { cx: 0, cy: 0, hw: 3 };
let geo = null;
function buildText() {
  const halfH = CAMZ * Math.tan(THREE.MathUtils.degToRad(FOV / 2)), halfW = halfH * innerWidth / innerHeight;
  const worldW = innerWidth < 900 ? halfW * 2 * .84 : Math.min(halfW * 2 * .66, 12.5);
  const c = document.createElement('canvas'), g = c.getContext('2d');
  const fs = 360; c.width = 1500; c.height = 420;
  g.font = `800 ${fs}px "Pretendard Variable", Pretendard, "Helvetica Neue", Arial, sans-serif`;
  if ('letterSpacing' in g) g.letterSpacing = `${fs * .03}px`;
  const tw = g.measureText('TOSS').width;
  g.fillStyle = '#000'; g.textBaseline = 'middle'; g.textAlign = 'center';
  g.fillText('TOSS', c.width / 2, c.height * .53);
  const d = g.getImageData(0, 0, c.width, c.height).data, pts = [];
  for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 140) pts.push([x, y]);
  const sc = worldW / tw;
  TEXT.cx = 0; TEXT.cy = innerWidth < 900 ? .55 : .25; TEXT.hw = worldW / 2;
  const s = shapes[0];
  for (let i = 0; i < N; i++) {
    const q = pts[(Math.random() * pts.length) | 0];
    set(s, i, (q[0] - c.width / 2 + rnd(-1, 1)) * sc, -(q[1] - c.height * .53 + rnd(-1, 1)) * sc + TEXT.cy, gauss() * .06);
  }
  if (geo) geo.attributes.p0.needsUpdate = true;
}

/* 1 & 7 · a precise sphere of dots with three orbit rings */
function orbShape(s) {
  const nS = Math.floor(N * .58), golden = Math.PI * (3 - Math.sqrt(5));
  const rings = [[2.55, .42, .18], [3.05, -.62, .55], [3.6, 1.15, -.35]];
  for (let i = 0; i < N; i++) {
    if (i < nS) { const y = 1 - 2 * (i + .5) / nS, r = Math.sqrt(1 - y * y), t = i * golden, R = 1.85; set(s, i, R * r * Math.cos(t), R * y, R * r * Math.sin(t)); }
    else {
      const [R, ax, az] = rings[i % 3], a = rnd(0, Math.PI * 2);
      const x = R * Math.cos(a), y = gauss() * .025, z = R * Math.sin(a);
      const y1 = y * Math.cos(ax) - z * Math.sin(ax), z1 = y * Math.sin(ax) + z * Math.cos(ax);
      set(s, i, x * Math.cos(az) - y1 * Math.sin(az), x * Math.sin(az) + y1 * Math.cos(az), z1);
    }
  }
}
orbShape(shapes[1]); orbShape(shapes[7]);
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
buildText();
geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3));
shapes.forEach((s, k) => geo.setAttribute('p' + k, new THREE.BufferAttribute(s, 3)));
geo.setAttribute('aR', new THREE.BufferAttribute(aR, 4));

const U = {
  uTime: { value: 0 }, uStage: { value: 0 }, uIntro: { value: 0 }, uPix: { value: DPR * innerHeight * .5 },
  uSize: { value: isMobile ? .05 : .04 }, uHero: { value: new THREE.Vector3() }, uOut: { value: new THREE.Vector3(0, 1.1, -6) },
  uMouse: { value: new THREE.Vector2() }, uMW: { value: new THREE.Vector3(99, 99, 0) }, uTC: { value: new THREE.Vector2() }
};
const pMat = new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `
  uniform float uTime,uStage,uIntro,uPix,uSize; uniform vec3 uHero,uOut,uMW; uniform vec2 uMouse,uTC;
  attribute vec3 p0,p1,p2,p3,p4,p5,p6,p7; attribute vec4 aR;
  varying vec3 vC; varying float vA;
  vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
  vec3 orb(vec3 q,float spd){ q.xz=rot(q.xz,uTime*spd); q.yz=rot(q.yz,.18); return q; }
  vec3 shp(int i){
    vec3 p;
    if(i==0){
      p=p0;
      p.xy+=vec2(sin(uTime*1.3+aR.x*6.28),cos(uTime*1.1+aR.y*6.28))*.012;
      vec3 sc=vec3(rot(vec2(aR.y-.5,aR.z-.5)*16.,aR.w*6.28),(aR.x-.5)*10.);
      p=mix(sc,p,smoothstep(aR.x*.55,aR.x*.55+.45,uIntro));
      vec2 d=p.xy-uMW.xy; float r=length(d); float f=smoothstep(1.25,0.,r);
      p.xy+=d/(r+1e-3)*f*.8; p.z+=f*.9;
    }
    else if(i==1){p=orb(p1,.16)+uHero;}
    else if(i==2){p=p2; p.y+=sin(p.x*.55+uTime*.9)*.55+cos(p.z*.7+uTime*.65)*.35+sin((p.x+p.z)*.3-uTime*.5)*.25;}
    else if(i==3){p=p3; p.y+=sin(uTime*.7+p.x*.35)*.18; p.x+=cos(uTime*.5+p.y*.4)*.08;}
    else if(i==4){p=p4; p.y+=sin(uTime*1.2+aR.x*6.28)*.05;}
    else if(i==5){p=p5; p.z=mod(p.z+uTime*2.6+30.,36.)-30.; p.xy=rot(p.xy,uTime*.06+p.z*.015);}
    else if(i==6){p=p6; p.xy=rot(p.xy,uTime*.012); p.z+=sin(uTime*.3+aR.y*6.28)*.3;}
    else {p=orb(p7,-.1)*1.6+uOut;}
    return p;
  }
  void main(){
    float st=clamp(uStage,0.,7.); int i0=int(floor(st)); if(i0>6) i0=6;
    float f=st-float(i0);
    float d=aR.x*.38; float ff=smoothstep(d,d+.62,f);
    vec3 p=mix(shp(i0),shp(i0+1),ff);
    float bump=sin(ff*3.14159);
    vec3 rn=normalize(vec3(aR.y-.5,aR.z-.5,aR.w-.5)+1e-4);
    if(i0==0){ vec2 c=mix(uTC,uHero.xy,ff); vec2 q=p.xy-c;
      q=rot(q,bump*(3.2+aR.x*4.5))*(1.-bump*.25); p.xy=c+q; p.z+=bump*(aR.y-.5)*3.5; }
    else if(i0==1){ p+=normalize(p-uHero+1e-4)*bump*3.4; p.xz=rot(p.xz,bump*(aR.y-.5)*3.); }
    else if(i0==2){ p.y+=bump*(aR.z-.5)*10.; p.x*=1.-bump*.3; }
    else if(i0==3){ p.xy=rot(p.xy,bump*6.283*(aR.x-.3)); }
    else if(i0==4){ p.z-=bump*aR.w*16.; p.xy*=1.+bump*.6; }
    else if(i0==5){ p+=rn*bump*7.; }
    else { p=mix(p,uOut,bump*.55); }
    float w0=1.-clamp(st,0.,1.);
    p.xy+=uMouse*.25*(1.+aR.z)*(1.-w0);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float w1=1.-clamp(abs(st-1.),0.,1.);
    gl_PointSize=uSize*(.55+aR.y*1.25)*mix(1.,.82,w0)*mix(1.,.65,w1*.6)*(1.+bump*.9)*uPix/-mv.z;
    vec3 c1=vec3(.19,.51,.96), c2=vec3(.55,.76,1.), c3=vec3(.92,.96,1.), c4=vec3(.37,.83,1.);
    vC = aR.w<.45?c1:(aR.w<.75?c2:(aR.w<.92?c4:c3));
    vC = mix(vC,c4,bump*.5);
    vC = mix(vC,mix(vec3(.62,.8,1.),vec3(1.),aR.z*.6),w0*.75);
    vA=(.35+.65*aR.z)*smoothstep(32.,6.,-mv.z)*(.75+bump*.5)*mix(1.,2.3,w0);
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
  [[0, 0, 9], [0, 0, 0]], [[0, .2, 9.5], [0, 0, 0]], [[0, 6, 8.5], [0, -1.2, 0]], [[0, 0, 10.5], [0, .2, -1]],
  [[0, 2.6, 11], [0, -.4, -1]], [[0, 0, 7], [0, 0, -10]], [[0, 0, 11], [0, 0, 0]], [[0, .2, 8.5], [0, 0, 0]]
].map(([p, l]) => [new THREE.Vector3(...p), new THREE.Vector3(...l)]);
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
function heroOffset() { const a = innerWidth / innerHeight; return a > 1.1 ? new THREE.Vector3(Math.min(3.8, a * 1.9), 0, 0) : new THREE.Vector3(0, 2.4, -2); }
U.uHero.value.copy(heroOffset()); U.uTC.value.set(TEXT.cx, TEXT.cy);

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
const mouse = new THREE.Vector2(), mouseS = new THREE.Vector2(), mw = new THREE.Vector3(99, 99, 0), mwT = new THREE.Vector3(99, 99, 0);
let lastMove = -1e9;
const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3(), ndc = new THREE.Vector2();
addEventListener('pointermove', e => {
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  if (e.pointerType === 'mouse') mouse.set(e.clientX / innerWidth - .5, -(e.clientY / innerHeight - .5));
  ray.setFromCamera(ndc, camera); if (ray.ray.intersectPlane(plane, hit)) { mwT.copy(hit); lastMove = performance.now(); }
});

/* ================= Loop ================= */
const clock = new THREE.Clock();
const prog = document.getElementById('prog'), topBar = document.getElementById('top');
let stageS = 0, introT = 0;
function frame() {
  const dt = Math.min(clock.getDelta(), .05), now = performance.now();
  U.uTime.value += dt;
  introT = Math.min(1, introT + dt / 2.6); U.uIntro.value = 1 - Math.pow(1 - introT, 3);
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

  if (now - lastMove > 1800) { const tt = U.uTime.value; mwT.set(Math.sin(tt * .5) * TEXT.hw * 1.1, TEXT.cy + Math.sin(tt * 1.25) * .45, 0); }
  mw.lerp(mwT, Math.min(1, dt * 6)); U.uMW.value.copy(mw);
  mouseS.lerp(mouse, Math.min(1, dt * 3)); U.uMouse.value.copy(mouseS);

  const s = Math.min(6.9999, stageS), i0 = Math.floor(s), f = s - i0, e = f * f * (3 - 2 * f);
  camPos.copy(K[i0][0]).lerp(K[i0 + 1][0], e); camLook.copy(K[i0][1]).lerp(K[i0 + 1][1], e);
  if (stageS > 2.4 && stageS < 3.6) camPos.x += Math.sin(U.uTime.value * .2) * 1.2 * (1 - Math.abs(stageS - 3) / .6);
  const pw = Math.min(1, stageS); camPos.x += mouseS.x * .8 * pw; camPos.y += mouseS.y * .5 * pw;
  camera.position.copy(camPos); camera.lookAt(camLook);

  const h1 = Math.max(0, 1 - Math.abs(stageS - 1) * 1.6), h7 = Math.max(0, (stageS - 6.3) / .7);
  if (h7 > 0) { halo.position.copy(U.uOut.value); halo.scale.setScalar(1.9); haloMat.uniforms.uA.value = h7 * .8; }
  else { halo.position.copy(U.uHero.value); halo.scale.setScalar(1); haloMat.uniforms.uA.value = h1; }
  halo.quaternion.copy(camera.quaternion);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
let lastW = innerWidth;
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  U.uPix.value = DPR * innerHeight * .5; U.uHero.value.copy(heroOffset());
  if (Math.abs(innerWidth - lastW) > 40) { lastW = innerWidth; buildText(); U.uTC.value.set(TEXT.cx, TEXT.cy); }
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
  tl.from('[data-hero]', { y: 30, opacity: 0, duration: 1.4, stagger: .15 }, 1.2)
    .from('.top', { y: -30, opacity: 0, duration: 1.2 }, .8)
    .from('.frame i', { opacity: 0, scale: 2.2, duration: 1.4, stagger: .08 }, .6)
    .from('.cross,.hud,.readout', { opacity: 0, duration: 1.2 }, 1.4);
  gsap.to('.hero-top,.hero-bot,.cross', { scrollTrigger: { trigger: '#hero', start: 'top top', end: '60% top', scrub: true }, opacity: 0, y: -40, ease: 'none' });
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

// OPS — classification plays by itself when the board comes into view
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

function lightbox() {
  const lb = document.getElementById('lb'), img = lb.querySelector('img');
  const close = () => { lb.classList.remove('on'); lenis.start(); };
  document.querySelectorAll('[data-zoom]').forEach(f => f.addEventListener('click', () => { img.src = f.dataset.zoom; img.alt = f.querySelector('img').alt; lb.classList.add('on'); lenis.stop(); }));
  lb.addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

function videos() {
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .15 });
  document.querySelectorAll('video').forEach(v => io.observe(v));
}

const vt = document.getElementById('vtrack'); vt.innerHTML += vt.innerHTML;

function start() {
  guide(); ops(); coverflow(); lightbox(); videos(); reveals();
  ScrollTrigger.addEventListener('refresh', measure);
  ScrollTrigger.refresh(); measure();
  requestAnimationFrame(frame);
  document.getElementById('loader').classList.add('done');
  intro();
  window.__lenis = lenis;
}
const fontReady = document.fonts ? Promise.all([document.fonts.ready, document.fonts.load('800 100px "Pretendard Variable"', 'TOSS').catch(() => {})]) : Promise.resolve();
fontReady.then(() => { buildText(); U.uTC.value.set(TEXT.cx, TEXT.cy); setTimeout(start, 120); });
