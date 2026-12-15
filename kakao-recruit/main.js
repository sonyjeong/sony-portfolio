(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const range = (p, a, b) => clamp((p - a) / (b - a));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- loader ---------- */
  const vids = ['vHero', 'vGlassG', 'vGlassC', 'vWalk'].map(id => document.getElementById(id));
  const bar = $('#loader .lb i');
  let ready = 0;
  const finish = () => { if (bar) bar.style.width = '100%'; setTimeout(() => $('#loader').classList.add('done'), 250); };
  vids.forEach(v => {
    const done = () => { ready++; bar.style.width = (ready / vids.length * 100) + '%'; if (ready === vids.length) finish(); };
    if (v.readyState >= 2) done(); else v.addEventListener('loadeddata', done, { once: true });
  });
  setTimeout(finish, 4500);

  /* iOS: unlock videos for seeking on first touch */
  const unlock = () => {
    vids.concat([document.getElementById('vAv')]).forEach(v => { const p = v.play(); if (p) p.then(() => v.pause()).catch(() => {}); });
    window.removeEventListener('touchstart', unlock);
  };
  window.addEventListener('touchstart', unlock, { passive: true });

  /* ---------- smooth scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(t, { offset: 0, duration: 1.4 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------- progress + nav ---------- */
  const prog = $('.prog'), nav = $('#nav');
  const darkIds = ['hero', 'glass', 'walk', 'nums'];
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { prog.style.width = (s.progress * 100) + '%'; } });
  $$('main > section').forEach(sec => {
    ScrollTrigger.create({
      trigger: sec, start: 'top 60', end: 'bottom 60',
      onToggle: s => { if (s.isActive) nav.classList.toggle('light', !darkIds.includes(sec.id)); }
    });
  });
  const links = $$('.nav ul a');
  links.forEach(a => {
    const t = $(a.getAttribute('href'));
    ScrollTrigger.create({ trigger: t, start: 'top center', end: 'bottom center', onToggle: s => a.classList.toggle('on', s.isActive) });
  });

  /* ---------- scrubbed video helper ---------- */
  function scrubber(v) {
    const o = { v, target: 0 };
    const tick = () => {
      if (v.readyState >= 1 && v.duration) {
        const t = clamp(o.target, 0, v.duration - 0.04);
        if (!v.seeking && Math.abs(v.currentTime - t) > 0.012) {
          v.currentTime = v.currentTime + (t - v.currentTime) * 0.5;
        }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return o;
  }

  /* ---------- HERO ---------- */
  const sHero = scrubber($('#vHero'));
  const heroStage = $('#hero .stage'), hCopy = $('#hero .h-copy'), hQuote = $('#hero .h-quote'), hFlash = $('#hero .flash'), hDim = $('#hero .dim'), hHint = $('#hero .scroll-hint');
  const vHero = $('#vHero');
  ScrollTrigger.create({
    trigger: '#hero', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: s => {
      const p = s.progress;
      if (vHero.duration) sHero.target = range(p, 0, 0.82) * vHero.duration;
      hCopy.style.opacity = 1 - range(p, 0.18, 0.36);
      hCopy.style.transform = `translateY(${-range(p, 0.18, 0.36) * 60}px)`;
      hHint.style.opacity = 1 - range(p, 0.02, 0.1);
      const q = range(p, 0.42, 0.56) - range(p, 0.8, 0.9);
      hQuote.style.opacity = q;
      hDim.style.opacity = q;
      hQuote.style.transform = `scale(${0.94 + q * 0.06})`;
      vHero.style.transform = `scale(${1 + range(p, 0.78, 1) * 0.45})`;
      hFlash.style.opacity = range(p, 0.9, 1);
    }
  });

  /* ---------- GLASS ---------- */
  const sGG = scrubber($('#vGlassG')), sGC = scrubber($('#vGlassC'));
  const vGG = $('#vGlassG'), vGC = $('#vGlassC');
  const gCopy = $('#glass .g-copy'), burst = $('#glass .burst');
  const gFlash = document.createElement('div');
  gFlash.className = 'flash';
  gFlash.style.cssText = 'position:absolute;inset:0;background:#fff;z-index:6;pointer-events:none;opacity:1';
  $('#glass .stage').appendChild(gFlash);
  ScrollTrigger.create({
    trigger: '#glass', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: s => {
      const p = s.progress;
      if (vGG.duration) { const t = range(p, 0.04, 0.78) * vGG.duration; sGG.target = t; sGC.target = t; }
      gFlash.style.opacity = 1 - range(p, 0, 0.08);
      gCopy.style.opacity = range(p, 0.06, 0.16) - range(p, 0.5, 0.62);
      vGC.style.setProperty('--m', (range(p, 0.6, 0.86) * 130) + '%');
      const b = range(p, 0.86, 1);
      burst.style.opacity = b;
      burst.style.transform = `scale(${0.2 + b * 3.2})`;
    }
  });

  /* ---------- WALK ---------- */
  const sWalk = scrubber($('#vWalk'));
  const vWalk = $('#vWalk');
  const pnls = $$('#walk .pnl'), dots = $$('#walk .steps i');
  const ranges = [[0.04, 0.32], [0.36, 0.64], [0.68, 0.97]];
  ScrollTrigger.create({
    trigger: '#walk', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: s => {
      const p = s.progress;
      if (vWalk.duration) sWalk.target = range(p, 0, 0.96) * vWalk.duration;
      pnls.forEach((el, i) => {
        const [a, b] = ranges[i];
        const o = range(p, a, a + 0.06) - (i < 2 ? range(p, b - 0.04, b) : 0);
        el.style.opacity = o;
        el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
        el.style.transform = `translateY(calc(${window.innerWidth > 860 ? '-50%' : '0px'} + ${(1 - o) * 40}px))`;
        dots[i].classList.toggle('on', p >= a && p < b + 0.03);
      });
    }
  });

  /* ---------- reveals ---------- */
  $$('.reveal').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true, onEnter: () => el.classList.add('in') }
    });
  });
  $$('.q').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => el.classList.add('in') }));
  $$('.nc').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => el.classList.add('in') }));

  /* intro words */
  const big = $('#intro .big');
  if (big) {
    gsap.from(big, { y: 60, opacity: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: big, start: 'top 85%', once: true } });
  }

  /* count-up */
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => {
        if (reduce) return;
        const o = { v: 0 };
        gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('ko-KR'); } });
      }
    });
  });

  /* lazy event videos */
  $$('.lazyv').forEach(v => {
    new IntersectionObserver((es) => es.forEach(e => {
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.3 }).observe(v);
  });

  /* ---------- DEMO 1 : scheduler ---------- */
  const times = ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  const off = { '1': ['11:00', '15:00'], '2': ['10:00', '13:00'] };
  const reqs = [
    { id: 'A', t: '10:00', iv: '1' },
    { id: 'B', t: '11:00', iv: '2' },
    { id: 'C', t: '14:00', iv: '1' },
    { id: 'D', t: '14:00', iv: '1', alt: '16:00', why: '면접관 1 일정 중복' },
    { id: 'E', t: '13:00', iv: '2', alt: '14:00', why: '면접관 2 부재 시간' }
  ];
  const gcal = $('#gcal');
  const slotEl = {};
  if (gcal) {
    gcal.insertAdjacentHTML('beforeend', '<div></div><div class="hd">면접관 1</div><div class="hd">면접관 2</div>');
    times.forEach(t => {
      gcal.insertAdjacentHTML('beforeend', `<div class="tm">${t}</div>`);
      ['1', '2'].forEach(iv => {
        const d = document.createElement('div');
        d.className = 'slot' + (off[iv].includes(t) ? ' off' : '');
        d.textContent = off[iv].includes(t) ? '부재' : '';
        gcal.appendChild(d);
        slotEl[iv + '-' + t] = d;
      });
    });
  }
  const sConf = $('#sConf'), sDone = $('#sDone'), sLog = $('#sLog'), logEl = $('#log');
  let runId = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function resetBoard() {
    Object.values(slotEl).forEach(s => s.querySelectorAll('.blk').forEach(b => b.remove()));
    $$('.rq').forEach(r => { r.className = 'rq'; r.querySelector('.st').textContent = '대기'; });
    sConf.textContent = '0'; sDone.textContent = '0/5'; sLog.textContent = '0';
    sConf.className = 'r'; logEl.innerHTML = '';
  }
  function place(iv, t, label, cls = '') {
    const s = slotEl[iv + '-' + t];
    const b = document.createElement('div');
    b.className = 'blk ' + cls;
    b.textContent = label;
    s.appendChild(b);
    requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add('show')));
  }
  function addLog(txt) {
    const d = document.createElement('div');
    d.textContent = txt;
    logEl.appendChild(d);
    requestAnimationFrame(() => d.classList.add('show'));
  }
  async function run(mode) {
    const my = ++runId;
    resetBoard();
    let conf = 0, done = 0, logs = 0;
    const used = {};
    for (const r of reqs) {
      await wait(420);
      if (my !== runId) return;
      const row = $(`.rq[data-r="${r.id}"]`), st = row.querySelector('.st');
      const key = r.iv + '-' + r.t;
      const isOff = off[r.iv].includes(r.t), isDup = !!used[key];
      if (mode === 'auto') {
        if (isDup) { const prev = slotEl[key].querySelector('.blk'); if (prev) prev.classList.add('left'); }
        place(r.iv, r.t, '지원자 ' + r.id, (isOff || isDup) ? (isDup ? 'two' : 'err') : '');
        used[key] = true; done++;
        if (isOff || isDup) { conf++; row.classList.add('bad'); st.textContent = '충돌'; }
        else { row.classList.add('ok'); st.textContent = '확정'; }
      } else {
        if (isOff || isDup) {
          row.classList.add('moved'); st.textContent = '확인 중';
          await wait(520);
          if (my !== runId) return;
          place(r.iv, r.alt, '지원자 ' + r.id);
          used[r.iv + '-' + r.alt] = true;
          st.textContent = `${r.alt} 제안·확정`;
          logs++; addLog(`지원자 ${r.id} ${r.t} → ${r.alt} (${r.why}) · 변경 안내 발송`);
        } else {
          place(r.iv, r.t, '지원자 ' + r.id); used[key] = true;
          row.classList.add('ok'); st.textContent = '확정';
        }
        done++;
      }
      sConf.textContent = conf; sDone.textContent = done + '/5'; sLog.textContent = logs;
    }
    if (mode === 'auto') {
      addLog('자동 확정 완료 — 확인 전까지 충돌을 알 수 없습니다');
      addLog('지원자 D: 14:00 면접관 1 중복 · 지원자 E: 13:00 면접관 2 부재');
    } else {
      sConf.className = 'g';
      addLog('충돌 0건으로 5명 모두 확정, 변경 사항은 기록으로 공유');
    }
  }
  const segBtns = $$('#demo1 .seg button');
  segBtns.forEach(b => b.addEventListener('click', () => {
    segBtns.forEach(x => x.classList.toggle('on', x === b));
    run(b.dataset.mode);
  }));
  ScrollTrigger.create({ trigger: '#demo1 .panel', start: 'top 70%', once: true, onEnter: () => run('auto') });

  /* ---------- DEMO 2 : messages ---------- */
  const v = s => `<span class="v">${s}</span>`;
  const MSG = {
    cand: {
      who: '인재영입 담당자 → 지원자',
      body: `${v('지원자 A')}님, 안녕하세요.\n${v('회사명')} 인재영입 담당자입니다.\n\n1차 인터뷰 일정을 안내드립니다.\n· 일시: ${v('12월 22일(월) 10:00')}\n· 장소: ${v('판교 오피스 / 화상 링크')}\n· 소요 시간: ${v('약 60분')}\n· 준비 사항: ${v('신분증')}\n\n일정 조율이 필요하시면 ${v('12월 19일(금)')}까지 회신 부탁드립니다.\n감사합니다.`,
      pts: [
        ['1', '결론 먼저', '일시·장소·소요 시간을 첫 블록에 모아, 지원자가 가장 궁금한 내용을 바로 확인하게 합니다.'],
        ['2', '바뀌는 값은 변수로', '이름·일시·장소만 바꾸면 누가 보내도 같은 기준으로 안내됩니다.'],
        ['3', '회신 기한 명시', '조율이 필요한 경우를 위해 기한을 적어, 일정 변경도 미리 받습니다.']
      ]
    },
    intv: {
      who: '인재영입 담당자 → 면접관',
      body: `${v('면접관 1')}님, 내일 1차 인터뷰 일정 공유드립니다.\n\n· ${v('10:00')} ${v('지원자 A')} · ${v('포지션명')} · ${v('회의실 A')}\n· ${v('16:00')} ${v('지원자 D')} · ${v('포지션명')} · ${v('화상')}\n\n변경 사항: ${v('지원자 D 14:00 → 16:00 (일정 중복 조정)')}\n서류: ${v('지원서 폴더 링크')}\n\n확인이 필요하시면 회신 부탁드립니다.`,
      pts: [
        ['1', '요점 위주', '시간순 한 줄 요약으로, 바쁜 면접관도 일정과 지원자를 한눈에 확인합니다.'],
        ['2', '변경 사항은 따로', '조정된 일정과 사유를 별도 줄로 표시해 놓치지 않게 합니다.'],
        ['3', '자료는 한 번에', '서류 위치를 함께 전달해, 추가 문의 없이 인터뷰를 준비하실 수 있게 합니다.']
      ]
    }
  };
  const bubble = $('#bubble'), msgWho = $('#msgWho'), msgEx = $('#msgEx');
  function showMsg(k) {
    const m = MSG[k];
    msgWho.textContent = m.who;
    bubble.innerHTML = m.body;
    msgEx.innerHTML = '<h6>작성 기준</h6>' + m.pts.map(p => `<div class="pt"><b>${p[0]}</b><p><strong>${p[1]}</strong>${p[2]}</p></div>`).join('');
    gsap.fromTo(bubble, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
    gsap.fromTo($$('.pt', msgEx), { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' });
  }
  const msgBtns = $$('#msgSeg button');
  msgBtns.forEach(b => b.addEventListener('click', () => { msgBtns.forEach(x => x.classList.toggle('on', x === b)); showMsg(b.dataset.m); }));
  if (bubble) showMsg('cand');

  /* ---------- lightbox ---------- */
  const lb = $('#lb'), lbImg = $('#lb img');
  $$('.certs button').forEach(b => b.addEventListener('click', () => { lbImg.src = b.dataset.src; lb.classList.add('on'); }));
  lb.addEventListener('click', () => lb.classList.remove('on'));
  addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('on'); });

  /* ---------- CONTACT avatar (stacked-alpha video → WebGL) ---------- */
  const av = $('#vAv'), cv = $('#avCanvas'), hi = $('#hi');
  let gl = null, tex = null, drawFn = null;
  try {
    gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true });
  } catch (e) { gl = null; }
  if (gl) {
    const vs = 'attribute vec2 p;varying vec2 uv;void main(){uv=vec2((p.x+1.)/2.,1.-(p.y+1.)/2.);gl_Position=vec4(p,0.,1.);}';
    const fs = 'precision mediump float;varying vec2 uv;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(uv.x,uv.y*.5)).rgb;float a=texture2D(t,vec2(uv.x,.5+uv.y*.5)).r;a=smoothstep(.2,.8,a);gl_FragColor=vec4(c*a,a);}';
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.viewport(0, 0, cv.width, cv.height);
    drawFn = () => {
      if (av.readyState < 2) return;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, av);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
  } else {
    const img = new Image(); img.src = 'media/avatar-last.png'; img.className = 'fallback'; img.alt = '인사하는 정수현 아바타';
    cv.replaceWith(img);
  }
  let avLoop = false;
  const loop = () => { if (drawFn) drawFn(); if (avLoop) requestAnimationFrame(loop); };
  av.addEventListener('loadeddata', () => { if (drawFn) drawFn(); });
  av.addEventListener('seeked', () => { if (drawFn) drawFn(); });
  av.addEventListener('timeupdate', () => { if (av.currentTime > 1.9) hi.classList.add('show'); });
  av.addEventListener('ended', () => { avLoop = false; if (drawFn) drawFn(); });
  if (drawFn) {
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        hi.classList.remove('show');
        av.currentTime = 0;
        const p = av.play();
        avLoop = true; loop();
        if (p) p.catch(() => { avLoop = false; hi.classList.add('show'); });
      } else { av.pause(); avLoop = false; }
    }), { threshold: 0.45 }).observe($('#avWrap'));
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
