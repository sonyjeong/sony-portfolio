(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const range = (p, a, b) => clamp((p - a) / (b - a));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- film frames (progressive load) ---------- */
  const N = 318;
  const small = Math.min(innerWidth, innerHeight) < 700 || (navigator.connection && /2g|3g/.test(navigator.connection.effectiveType || ''));
  const dir = small ? 'media/seq-m/' : 'media/seq/';
  const frames = new Array(N);
  const bar = $('#loader .lb i');
  let loadedFirst = 0, firstPassN = 0;
  const order = [];
  [16, 8, 4, 2, 1].forEach(st => { for (let i = 0; i < N; i += st) if (!order.includes(i)) order.push(i); });
  if (!order.includes(N - 1)) order.splice(1, 0, N - 1);
  for (let i = 0; i < N; i += 16) firstPassN++;
  let hidden = false;
  const finish = () => { if (hidden) return; hidden = true; bar.style.width = '100%'; setTimeout(() => { $('#loader').classList.add('done'); autoplay(); }, 200); };
  const autoplay = () => { if (scrollY > innerHeight * 0.3 || typeof gsap === 'undefined') return; gsap.to(film, { auto: 105, duration: reduce ? 0 : 4.4, ease: 'none', delay: 0.5 }); };
  setTimeout(finish, 6000);
  let qi = 0, inflight = 0;
  const pump = () => {
    while (inflight < 6 && qi < order.length) {
      const i = order[qi++]; inflight++;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => {
        const ok = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
        ok.then(() => { frames[i] = im; inflight--; if (i % 16 === 0 || i === N - 1) { loadedFirst++; bar.style.width = Math.min(100, loadedFirst / (firstPassN + 1) * 100) + '%'; if (loadedFirst >= firstPassN) finish(); } if (i === 0) film.dirty = true; pump(); });
      };
      im.onerror = () => { inflight--; pump(); };
      im.src = dir + String(i).padStart(4, '0') + '.webp';
    }
  };
  const film = { cur: 0, target: 0, auto: 0, drawn: -1, dirty: true };
  pump();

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
  const darkIds = ['film', 'intro', 'fit', 'nums'];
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

  /* ---------- FILM canvas ---------- */
  const fcv = $('#filmCv'), ctx = fcv.getContext('2d', { alpha: false });
  const sizeCv = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    fcv.width = Math.round(fcv.clientWidth * dpr); fcv.height = Math.round(fcv.clientHeight * dpr);
    film.dirty = true;
  };
  sizeCv(); addEventListener('resize', sizeCv);
  const nearest = i => {
    if (frames[i]) return frames[i];
    for (let d = 1; d < N; d++) { if (frames[i - d]) return frames[i - d]; if (frames[i + d]) return frames[i + d]; }
    return null;
  };
  const draw = () => {
    film.target = Math.max(film.auto, film.sp || 0);
    film.cur += (film.target - film.cur) * 0.22;
    const idx = Math.max(0, Math.min(N - 1, Math.round(film.cur)));
    const im = nearest(idx);
    if (im && (idx !== film.drawn || film.dirty || im !== film.lastIm)) {
      const W = fcv.width, H = fcv.height, iw = im.naturalWidth, ih = im.naturalHeight;
      const cover = Math.max(W / iw, H / ih), contain = Math.min(W / iw, H / ih);
      const sc = Math.min(cover, contain * (W < H ? 1.7 : 1.12));
      const dw = iw * sc, dh = ih * sc;
      ctx.fillStyle = '#16100c'; ctx.fillRect(0, 0, W, H);
      const top = W / H < 1.2 ? H * 0.12 : (H - dh) / 2;
      ctx.drawImage(im, (W - dw) / 2, top, dw, dh);
      film.drawn = idx; film.lastIm = im; film.dirty = false;
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);

  const fShade = $('#film .shade'), fHCopy = $('#film .h-copy'), fCopy = $('#film .g-copy'), fSteps = $('#film .steps');
  const pnls = $$('#film .pnl'), dots = $$('#film .steps i');
  /* frames: 0-105 window (autoplay), 106-210 step out, 211-317 office walk → explain */
  const G1 = 105, G2 = 210;
  const ranges = [[0.45, 0.62], [0.64, 0.8], [0.82, 0.995]];
  ScrollTrigger.create({
    trigger: '#film', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: s => {
      const p = s.progress;
      const sf = p < 0.03 ? range(p, 0, 0.03) * G1 : p < 0.42 ? G1 + range(p, 0.03, 0.42) * (G2 - G1) : G2 + range(p, 0.42, 0.98) * (N - 1 - G2);
      film.sp = sf;
      const h = 1 - range(p, 0.035, 0.07);
      fHCopy.style.opacity = h; fHCopy.style.transform = `translateY(${(1 - h) * -50}px)`;
      const q = range(p, 0.08, 0.12) - range(p, 0.2, 0.25);
      fCopy.style.opacity = q;
      const panelOn = range(p, 0.43, 0.46);
      fShade.style.opacity = Math.max(q, panelOn, h * 0.9);
      fSteps.style.opacity = panelOn;
      pnls.forEach((el, i) => {
        const [a, b] = ranges[i];
        const o = range(p, a, a + 0.025) - (i < 2 ? range(p, b - 0.02, b) : 0);
        el.style.opacity = o;
        el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
        el.style.transform = `translateY(calc(${innerWidth > 860 ? '-50%' : '0px'} + ${(1 - o) * 36}px))`;
        dots[i].classList.toggle('on', p >= a && p < b + 0.01);
      });
    }
  });

  /* ---------- next-scene button ---------- */
  const nextBtn = $('#nextBtn');
  const stops = () => {
    const f = $('#film'), top = f.offsetTop, len = f.offsetHeight - innerHeight;
    const st = [0.06, 0.42, 0.5, 0.68, 0.9].map(p => top + len * p + 2);
    ['#intro', '#fit', '#nums', '#demo1', '#demo2', '#exp', '#profile', '#contact'].forEach(id => st.push(Math.round($(id).getBoundingClientRect().top + scrollY)));
    return st;
  };
  const goNext = () => {
    const y = scrollY, list = stops();
    const nx = list.find(v => v > y + 40);
    const dest = nx === undefined ? 0 : nx;
    lenis ? lenis.scrollTo(dest, { duration: nx === undefined ? 2.2 : 1.8 }) : scrollTo({ top: dest, behavior: 'smooth' });
  };
  nextBtn.addEventListener('click', goNext);
  const atEnd = () => scrollY + innerHeight >= document.documentElement.scrollHeight - 60;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => {
    const end = atEnd();
    nextBtn.classList.toggle('top', end);
    nextBtn.querySelector('.t').textContent = end ? '처음으로' : '다음 장면';
    nextBtn.querySelector('.a').textContent = end ? '↑' : '↓';
  } });

  /* ---------- pull-down blinds ---------- */
  $$('.blind').forEach(bl => {
    const sheet = $('.sheet', bl), bar = $('.bar', bl);
    const st = { u: 0 };
    const set = () => {
      sheet.style.clipPath = `inset(0 0 ${(1 - st.u) * 100}% 0)`;
      bar.style.transform = `translateY(${st.u * sheet.offsetHeight}px)`;
    };
    set();
    ScrollTrigger.create({
      trigger: bl, start: 'top 82%', once: true,
      onEnter: () => {
        gsap.to(st, { u: 1, duration: reduce ? 0 : 1.5, ease: 'power2.inOut', onUpdate: set, onComplete: () => { bl.classList.add('down'); set(); } });
        setTimeout(() => bl.classList.add('down'), reduce ? 0 : 700);
      }
    });
    addEventListener('resize', set);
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
