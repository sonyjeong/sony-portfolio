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
  const dir = small ? '../kakao-recruit/media/seq-m/' : '../kakao-recruit/media/seq/';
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
  const darkIds = ['film','demo1','demo2','proof'];
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { prog.style.width = (s.progress * 100) + '%'; } });
  $$('main > section').forEach(sec => {
    ScrollTrigger.create({
      trigger: sec, start: 'top 60', end: 'bottom 60',
      onToggle: s => { if (s.isActive) { nav.classList.toggle('light', !darkIds.includes(sec.id)); document.body.classList.toggle('on-y', ['contact'].includes(sec.id)); } }
    });

  });
  const ySecs = ['#contact'].map(q => $(q)).filter(Boolean);
  const btnTone = () => {
    const y = innerHeight - 50;
    document.body.classList.toggle('btn-y', ySecs.some(el => { const r = el.getBoundingClientRect(); return r.top < y && r.bottom > y; }));
  };
  addEventListener('scroll', btnTone, { passive: true }); btnTone();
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

  const fShade = $('#film .shade'), fHCopy = $('#film .h-copy'), fCopy = $('#film .g-copy'), jd = $('#film .jdcard');
  const jrs = $$('#film .jr');
  /* frames: 0-105 window (autoplay), 106-210 step out, 211-317 office walk → explain */
  const G1 = 105, G2 = 210;
  ScrollTrigger.create({
    trigger: '#film', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: s => {
      const p = s.progress;
      film.sp = p < 0.04 ? range(p, 0, 0.04) * G1 : p < 0.5 ? G1 + range(p, 0.04, 0.5) * (G2 - G1) : G2 + range(p, 0.5, 0.97) * (N - 1 - G2);
      const h = 1 - range(p, 0.04, 0.09);
      fHCopy.style.opacity = h; fHCopy.style.transform = `translateY(${(1 - h) * -40}px)`;
      const q = range(p, 0.08, 0.13) - range(p, 0.3, 0.36);
      fCopy.style.opacity = q;
      const c = range(p, 0.46, 0.52);
      jd.style.opacity = c; jd.style.visibility = c > 0.01 ? 'visible' : 'hidden';
      jd.style.transform = `translateY(${(1 - c) * 24}px)`;
      const act = p < 0.6 ? 0 : p < 0.72 ? 1 : p < 0.84 ? 2 : 3;
      jrs.forEach((r, i) => r.classList.toggle('on', c > 0.5 && i <= act));
      jd.classList.toggle('all', p > 0.9);
      fShade.style.opacity = Math.max(q, c, h * 0.9);
    }
  });

  /* ---------- next-scene button ---------- */
  const nextBtn = $('#nextBtn');
  const stops = () => {
    const f = $('#film'), top = f.offsetTop, len = f.offsetHeight - innerHeight;
    const st = [[0.99, 6.5]].map(([p, d]) => [top + len * p + 2, d]);
    ['#demo1', '#demo2', '#exp', '#proof', '#record', '#contact'].forEach(id => st.push([Math.round($(id).getBoundingClientRect().top + scrollY), 1.6]));
    return st;
  };
  const goNext = () => {
    const y = scrollY, nx = stops().find(v => v[0] > y + 40);
    const dest = nx ? nx[0] : 0, dur = nx ? nx[1] : 2.2;
    if (lenis) lenis.scrollTo(dest, { duration: dur, easing: t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) });
    else scrollTo({ top: dest, behavior: 'smooth' });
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

  /* ---------- DEMO 1 : counseling scheduler (real CULCOM rules) ---------- */
  const LN = { en: '영어', jp: '일본어', fx: '외국인' }, CAP = { en: 3, jp: 3, fx: 1 };
  const CHN = { insta: '인스타그램', kakao: '카카오톡', naver: '네이버플레이스', walk: '워크인', phone: '전화' };
  const DAYS = {
    mon: { label: '12월 21일(월) 상담 예약', times: ['11:00', '15:00', '16:00', '17:30', '19:00', '20:00'],
      slots: { en: ['11:00', '15:00', '16:00', '19:00', '20:00'], jp: ['19:00', '20:00'], fx: ['17:30'] },
      reqs: [
        { id: 'A', ch: 'naver', l: 'en', t: '19:00' }, { id: 'B', ch: 'insta', l: 'en', t: '19:00' },
        { id: 'C', ch: 'kakao', l: 'jp', t: '15:00', alt: '19:00', why: '일본어는 19·20시만 상담' },
        { id: 'D', ch: 'phone', l: 'en', t: '19:00' },
        { id: 'E', ch: 'naver', l: 'en', t: '19:00', alt: '20:00', why: '19:00 영어 정원 3명 초과' },
        { id: 'F', ch: 'walk', l: 'fx', t: '17:30' },
        { id: 'G', ch: 'insta', l: 'fx', t: '17:30', alt: '화 17:30', why: '외국인은 한 타임 1명' }
      ] },
    sat: { label: '12월 26일(토) 상담 예약', times: ['13:00', '14:00'],
      slots: { en: ['13:00', '14:00'], jp: [], fx: ['14:00'] },
      reqs: [
        { id: 'A', ch: 'phone', l: 'en', t: '14:00' },
        { id: 'B', ch: 'walk', l: 'fx', t: '14:00', alt: '월 17:30', why: '토 14시에 다른 상담자 있음' },
        { id: 'C', ch: 'naver', l: 'en', t: '13:00' },
        { id: 'D', ch: 'kakao', l: 'jp', t: '13:00', alt: '월 19:00', why: '토요일은 일본어 상담 없음' },
        { id: 'E', ch: 'insta', l: 'en', t: '13:00' }
      ] }
  };
  const gcal = $('#gcal'), rqList = $('#rqList'), dayLbl = $('#dayLbl');
  const sConf = $('#sConf'), sDone = $('#sDone'), sLog = $('#sLog'), logEl = $('#log');
  let day = 'mon', mode = 'auto', runId = 0, cells = {}, count = {};
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function build() {
    const D = DAYS[day];
    dayLbl.textContent = D.label;
    gcal.innerHTML = '<div></div>' + ['en', 'jp', 'fx'].map(l => `<div class="hd">${LN[l]}<small>정원 ${CAP[l]}명</small></div>`).join('');
    cells = {}; count = {};
    D.times.forEach(t => {
      gcal.insertAdjacentHTML('beforeend', `<div class="tm">${t}</div>`);
      ['en', 'jp', 'fx'].forEach(l => {
        const d = document.createElement('div');
        const open = D.slots[l].includes(t);
        d.className = 'slot cap' + (open ? '' : ' off');
        d.innerHTML = open ? `<span class="cp">0/${CAP[l]}</span>` : '<span class="na">상담 없음</span>';
        gcal.appendChild(d); cells[l + '-' + t] = d; count[l + '-' + t] = 0;
      });
    });
    rqList.innerHTML = D.reqs.map(r => `<div class="rq" data-r="${r.id}"><div>문의자 ${r.id}<small><em class="lg-${r.l}">${LN[r.l]}</em> · 희망 ${r.t} · <span class="chn">${CHN[r.ch]}</span></small></div><span class="st">대기</span></div>`).join('');
    sConf.textContent = '0'; sConf.className = 'r'; sDone.textContent = '0/' + D.reqs.length; sLog.textContent = '0';
    logEl.innerHTML = '<div class="empty show">버튼을 누르시면 확정 방식을 비교하실 수 있습니다.</div>';
  }
  function chip(key, label, cls) {
    const c = cells[key]; if (!c) return;
    const e = document.createElement('span'); e.className = 'chip ' + (cls || ''); e.textContent = label;
    c.appendChild(e); count[key]++;
    const l = key.split('-')[0], cp = c.querySelector('.cp');
    if (cp) { cp.textContent = count[key] + '/' + CAP[l]; c.classList.toggle('full', count[key] >= CAP[l]); if (count[key] > CAP[l]) c.classList.add('over'); }
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('show')));
  }
  function addLog(txt) {
    const em = logEl.querySelector('.empty'); if (em) em.remove();
    const d = document.createElement('div'); d.textContent = txt; logEl.appendChild(d);
    requestAnimationFrame(() => d.classList.add('show'));
  }
  function problem(r) {
    const D = DAYS[day], key = r.l + '-' + r.t;
    if (!D.slots[r.l].includes(r.t)) return true;
    if (count[key] >= CAP[r.l]) return true;
    if (day === 'sat' && r.l === 'fx' && r.t === '14:00' && (count['en-14:00'] || 0) > 0) return true;
    return false;
  }
  async function run() {
    const my = ++runId; build();
    const D = DAYS[day]; let conf = 0, done = 0, logs = 0; const bads = [];
    for (const r of D.reqs) {
      await wait(380); if (my !== runId) return;
      const row = $(`.rq[data-r="${r.id}"]`), st = row.querySelector('.st');
      const bad = problem(r);
      if (mode === 'auto') {
        chip(r.l + '-' + r.t, r.id, bad ? 'err' : '');
        done++;
        if (bad) { conf++; row.classList.add('bad'); st.textContent = '충돌'; bads.push(`${r.id}: ${r.why}`); }
        else { row.classList.add('ok'); st.textContent = '확정'; }
      } else {
        if (bad) {
          row.classList.add('moved'); st.textContent = '확인 중';
          await wait(480); if (my !== runId) return;
          if (D.times.includes(r.alt)) chip(r.l + '-' + r.alt, r.id, 'mv');
          st.textContent = `${r.alt} 제안·확정`;
          logs++; addLog(`문의자 ${r.id} ${r.t} → ${r.alt} (${r.why}) · 인트라넷 반영 · 안내 문자 재발송 · 캘린더 수정`);
        } else { chip(r.l + '-' + r.t, r.id); row.classList.add('ok'); st.textContent = '확정'; }
        done++;
      }
      sConf.textContent = conf; sDone.textContent = done + '/' + D.reqs.length; sLog.textContent = logs;
    }
    if (mode === 'auto') { addLog('자동 확정 완료: 확인 전까지 충돌을 알 수 없습니다'); bads.forEach(t => addLog(t)); }
    else { sConf.className = 'g'; addLog(`충돌 0건으로 ${D.reqs.length}명 모두 확정 · 구글 캘린더 저장 · 상담 전 리마인더 문자 예약`); }
  }
  if (gcal) {
    build();
    $$('#daySeg button').forEach(b => b.addEventListener('click', () => { $$('#daySeg button').forEach(x => x.classList.toggle('on', x === b)); day = b.dataset.day; run(); }));
    $$('#modeSeg button').forEach(b => b.addEventListener('click', () => { $$('#modeSeg button').forEach(x => x.classList.toggle('on', x === b)); mode = b.dataset.mode; run(); }));
    ScrollTrigger.create({ trigger: '#demo1 .panel', start: 'top 70%', once: true, onEnter: () => run() });
  }

  /* ---------- DEMO 2 : messages ---------- */
  const v = s => `<span class="v">${s}</span>`;
  const MSG = {
    cand: {
      who: '조교 → 문의자',
      body: `${v('문의자 A')}님, 안녕하세요.\n영어회화 스터디 ${v('컬컴 신촌점')}입니다.\n\n레벨테스트·상담 일정을 안내드립니다.\n· 일시: ${v('12월 21일(월) 19:00')}\n· 장소: ${v('신촌점 데스크')}\n· 소요 시간: ${v('약 30분')}\n· 준비 사항: ${v('없음')}\n\n일정 변경이 필요하시면 ${v('12월 20일(일)')}까지 회신 부탁드립니다.\n감사합니다.`,
      pts: [
        ['1', '결론 먼저', '일시·장소·소요 시간을 첫 블록에 모아, 문의자가 가장 궁금한 내용을 바로 확인하게 합니다.'],
        ['2', '바뀌는 값은 변수로', '이름·일시·장소만 바꾸면 어느 조교가 보내도 같은 기준으로 안내됩니다.'],
        ['3', '회신 기한 명시', '변경이 필요한 경우를 위해 기한을 적어, 일정 조정도 미리 받습니다.']
      ]
    },
    intv: {
      who: '조교 → 상담 조교·매니저',
      body: `${v('매니저')}님, 오늘 상담 일정 공유드립니다.\n\n· ${v('19:00')} ${v('문의자 A')} · ${v('영어')} · ${v('상담 조교')}\n· ${v('20:00')} ${v('문의자 E')} · ${v('영어')} · ${v('상담 조교')}\n\n변경 사항: ${v('문의자 E 19:00 → 20:00 (정원 3명 초과)')}\n문의 내용: ${v('상담 시트 링크')}\n\n확인이 필요하시면 말씀 부탁드립니다.`,
      pts: [
        ['1', '요점 위주', '시간순 한 줄 요약으로, 상담 담당자가 일정과 문의자를 한눈에 확인할 수 있습니다.'],
        ['2', '변경 사항은 따로', '조정된 일정과 사유를 별도 줄로 표시해 놓치지 않게 합니다.'],
        ['3', '자료는 한 번에', '문의 내용이 적힌 시트 위치를 함께 전달해, 추가 확인 없이 상담을 준비하게 합니다.']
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

  /* ops calculator */
  const opsN = $('#opsN');
  if (opsN) {
    const vals = [80, 110, 150], sbs = $$('.ops .sb i');
    let k = 0;
    const tick = () => { const n = vals[k++ % 3]; opsN.textContent = n; const r = n / 150; sbs[0].style.width = (r * 96) + '%'; sbs[1].style.width = (r * 74) + '%'; sbs[2].style.width = (r * 60) + '%'; };
    tick(); setInterval(tick, 1800);
  }

  /* ---------- lightbox (certs + brochure) ---------- */
  const lb = $('#lb'), lbImg = $('#lb img'), cnt = $('#lb .cnt');
  const pages = Array.from({ length: 23 }, (_, i) => `../kakao-recruit/assets/brochure/p-${String(i + 1).padStart(2, '0')}.jpg`);
  let pi = -1;
  const showPage = i => { pi = (i + pages.length) % pages.length; lbImg.src = pages[pi]; cnt.textContent = `${pi + 1} / ${pages.length}`; };
  const close = () => { lb.classList.remove('on', 'book-on'); pi = -1; };
  $$('.certs button').forEach(b => b.addEventListener('click', () => { lbImg.src = b.dataset.src; lb.classList.add('on'); }));
  const book = $('#book');
  if (book) book.addEventListener('click', () => { lb.classList.add('on', 'book-on'); showPage(0); });
  $('#lb .prev').addEventListener('click', e => { e.stopPropagation(); showPage(pi - 1); });
  $('#lb .next').addEventListener('click', e => { e.stopPropagation(); showPage(pi + 1); });
  lbImg.addEventListener('click', e => { if (pi >= 0) { e.stopPropagation(); showPage(pi + 1); } });
  lb.addEventListener('click', close);
  addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (pi >= 0 && e.key === 'ArrowRight') showPage(pi + 1);
    if (pi >= 0 && e.key === 'ArrowLeft') showPage(pi - 1);
  });

  /* ---------- CONTACT oval avatar ---------- */
  const av = $('#vAv'), oval = $('#oval'), avWrap = $('#avWrap');
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { av.currentTime = 0; av.play().catch(() => {}); } else av.pause();
  }), { threshold: 0.45 }).observe(avWrap);
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    avWrap.addEventListener('pointermove', e => {
      const r = avWrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      oval.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
    });
    avWrap.addEventListener('pointerleave', () => { oval.style.transform = ''; });
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
