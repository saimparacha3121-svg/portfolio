(() => {
  'use strict';

  const D = window.PORTFOLIO_DATA || { ICONS: {}, WORKFLOWS: {}, PROJECTS: {} };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const G = window.gsap;
  const ST = window.ScrollTrigger;
  const hasG = !!(G && ST);
  if (hasG) G.registerPlugin(ST);
  const NS = 'http://www.w3.org/2000/svg';
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let lenis = null;
  let menuOpen = false;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  const safe = (fn, name) => { try { fn(); } catch (e) { console.warn('[portfolio] ' + name + ' failed:', e); } };

  
  function splitChars(el) {
    const text = el.textContent;
    el.textContent = '';
    const chars = [];
    for (const ch of text) {
      const w = document.createElement('span');
      w.className = 'char-wrap';
      const c = document.createElement('span');
      c.className = 'char';
      c.textContent = ch === ' ' ? '\u00A0' : ch;
      w.appendChild(c);
      el.appendChild(w);
      chars.push(c);
    }
    return chars;
  }

  function splitWords(el, masked) {
    const words = [];
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = masked ? 'w' : 'word';
            w.textContent = part;
            if (masked) {
              const wrap = document.createElement('span');
              wrap.className = 'w-wrap';
              wrap.appendChild(w);
              frag.appendChild(wrap);
            } else {
              frag.appendChild(w);
            }
            words.push(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          walk(n);
        }
      });
    };
    walk(el);
    return words;
  }

  
  const isTouchOrMobile = window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches;
  function initLenis() {
    lenis = null;
  }

  function scrollToTarget(target) {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: target.id === 'home' ? 0 : -60, duration: 1.5 });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }

  function initAnchors() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      if (menuOpen) toggleMenu(false);
      scrollToTarget(t);
    });
  }

  
  function runPreloader(onReveal) {
    const pre = $('#preloader');
    const done = () => { document.body.classList.remove('is-loading'); if (lenis) lenis.start(); };
    if (!pre) { done(); onReveal(); return; }
    const count = $('#pl-count');
    const bar = $('#pl-bar');
    const status = $('#pl-status');
    const msgs = ['Loading NUST BS AI Profile', 'Initializing SQL & DBMS Engine', 'Compiling Python · Java · C++ · C# · C', 'Connecting n8n & Zapier Agents', 'Mounting Adobe & Corel Studio'];
    const dur = reduced ? 150 : 1350;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      if (count) count.textContent = Math.round(e * 100);
      if (bar) bar.style.transform = `scaleX(${e})`;
      if (status) status.textContent = msgs[Math.min(msgs.length - 1, Math.floor(e * msgs.length))];
      if (t < 1) requestAnimationFrame(tick); else finish();
    };
    const finish = () => {
      if (hasG && !reduced) {
        G.timeline({ onComplete: () => pre.remove() })
          .to('.preloader__inner', { opacity: 0, y: -40, duration: 0.55, ease: 'power3.in' })
          .add(() => { done(); onReveal(); }, '-=0.05')
          .to(pre, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '<');
      } else {
        pre.remove(); done(); onReveal();
      }
    };
    requestAnimationFrame(tick);
  }

  function buildHeroIntro() {
    const chars = [];
    $$('.hero .split-chars').forEach((el) => chars.push(...splitChars(el)));
    if (!hasG || reduced) return () => startCounters();
    const tl = G.timeline({ paused: true, defaults: { ease: 'expo.out' } });
    tl.from(chars, { yPercent: 120, rotate: 5, duration: 1.0, stagger: 0.032 })
      .from('.hero__dot', { scale: 0, duration: 0.7, ease: 'back.out(3)' }, '-=0.65')
      .from('.hero [data-hero-fade]', { y: 26, opacity: 0, duration: 0.8, stagger: 0.05 }, '-=0.85')
      .from('[data-hero-visual]', { scale: 0.9, opacity: 0, duration: 0.9 }, 0.12)
      .from('.float-card', { y: 18, opacity: 0, duration: 0.65, stagger: 0.06 }, 0.22)
      .add(startCounters, '-=0.95')
      .from('.nav', { y: -24, opacity: 0, duration: 0.8 }, 0.1);
    return () => tl.play();
  }

  
  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    $$('[data-count]').forEach((el, i) => {
      const target = parseInt(el.dataset.count, 10) || 0;
      const dur = reduced ? 10 : 1600 + i * 150;
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round((1 - Math.pow(1 - t, 4)) * target);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function initClock() {
    const els = $$('.js-clock');
    if (!els.length) return;
    let fmt = null;
    try { fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); } catch (e) { fmt = null; }
    const update = () => {
      const t = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8);
      els.forEach((el) => { el.textContent = t; });
    };
    update();
    setInterval(update, 1000);
  }

  function initRotator() {
    const r = $('#rotator');
    if (!r) return;
    const items = $$('span', r);
    let i = 0;
    setInterval(() => {
      const cur = items[i];
      i = (i + 1) % items.length;
      const next = items[i];
      cur.classList.remove('is-active');
      cur.classList.add('is-leaving');
      next.classList.remove('is-leaving');
      next.classList.add('is-active');
      setTimeout(() => cur.classList.remove('is-leaving'), 800);
    }, 2600);
  }

  
  function clearCursorState() {
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    const label = $('.cursor-ring__label');
    if (dot) dot.classList.remove('is-hover', 'is-down');
    if (ring) ring.classList.remove('is-hover', 'has-label', 'is-down');
    if (label) label.textContent = '';
  }

  function initCursor() {
    if (!fine || reduced) return;
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    const label = $('.cursor-ring__label');
    if (!ring || !dot) return;
    document.body.classList.add('has-cursor');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, rafId = 0;
    const loop = () => {
      rx += (mx - rx) * 0.28; ry += (my - ry) * 0.28;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      if (Math.abs(mx - rx) > 0.2 || Math.abs(my - ry) > 0.2) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };
    window.addEventListener('mousemove', (e) => {
      if (innerWidth <= 900) return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      document.body.classList.add('cursor-on');
      if (!rafId) rafId = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-on'));
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('[data-cursor], a, button, [role="button"]');
      dot.classList.toggle('is-hover', !!t);
      ring.classList.toggle('is-hover', !!t);
      const txt = t && t.dataset ? t.dataset.cursor : '';
      ring.classList.toggle('has-label', !!txt);
      if (label) label.textContent = txt || '';
    });
    document.addEventListener('mousedown', () => { dot.classList.add('is-down'); ring.classList.add('is-down'); });
    document.addEventListener('mouseup', () => { dot.classList.remove('is-down'); ring.classList.remove('is-down'); });
  }

  function initMagnetic() {
    if (!fine || reduced || !hasG || isTouchOrMobile) return;
    $$('.magnetic').forEach((el) => {
      const s = parseFloat(el.dataset.strength || '0.3');
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        G.to(el, { x: (e.clientX - r.left - r.width / 2) * s, y: (e.clientY - r.top - r.height / 2) * s, duration: 0.6, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => G.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
    });
  }

  function initSpotlight() {
    if (!fine || isTouchOrMobile) return;
    $$('.spot').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - r.left}px`);
        el.style.setProperty('--y', `${e.clientY - r.top}px`);
      });
    });
  }

  function initTilt() {
    if (!fine || reduced || isTouchOrMobile) return;
    $$('[data-tilt]').forEach((el) => {
      const max = parseFloat(el.dataset.tilt) || 8;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
        el.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`);
      });
      el.addEventListener('mouseleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  
  function toggleMenu(open) {
    menuOpen = typeof open === 'boolean' ? open : !menuOpen;
    document.body.classList.toggle('menu-open', menuOpen);
    const b = $('#burger');
    const m = $('#menu');
    if (b) { b.setAttribute('aria-expanded', String(menuOpen)); b.setAttribute('aria-label', menuOpen ? 'Close menu' : 'Open menu'); }
    if (m) m.setAttribute('aria-hidden', String(!menuOpen));
    if (lenis) { menuOpen ? lenis.stop() : lenis.start(); }
    $('#nav').classList.remove('is-hidden');
  }

  function initNav() {
    const nav = $('#nav');
    const links = $$('.nav__links a');
    const ind = $('#nav-indicator');
    const prog = $('#scroll-progress');
    const sections = links.map((l) => document.querySelector(l.getAttribute('href')));
    const contact = $('#contact');
    let last = 0;
    let ticking = false;
    const moveInd = (link) => {
      if (!ind) return;
      if (!link) { ind.style.opacity = '0'; return; }
      ind.style.opacity = '1';
      ind.style.width = `${link.offsetWidth}px`;
      ind.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 30);
      if (!menuOpen) nav.classList.toggle('is-hidden', y > last + 2 && y > 500);
      else nav.classList.remove('is-hidden');
      if (y < last - 2) nav.classList.remove('is-hidden');
      last = y;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      let current = null;
      sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = links[i]; });
      if (contact && contact.getBoundingClientRect().top < innerHeight * 0.4) current = null;
      links.forEach((l) => l.classList.toggle('is-active', l === current));
      moveInd(current);
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
    const burger = $('#burger');
    if (burger) burger.addEventListener('click', () => toggleMenu());
  }

  
  
  
  function initHeroCanvas() {
    if (reduced || isTouchOrMobile || innerWidth <= 1024 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)) return;
    const cv = $('#hero-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0, gap = 52, cols = 0, rows = 0, colColors = [];
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let visible = true, rafId = 0;
    const stops = [[56, 189, 248], [129, 140, 248], [251, 191, 36], [52, 211, 153]];
    const mix = (t) => {
      const seg = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
      const lt = t * (stops.length - 1) - seg;
      const a = stops[seg], b = stops[seg + 1];
      return `rgb(${Math.round(a[0] + (b[0] - a[0]) * lt)},${Math.round(a[1] + (b[1] - a[1]) * lt)},${Math.round(a[2] + (b[2] - a[2]) * lt)})`;
    };
    function resize() {
      const r = cv.parentElement.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.floor(w); cv.height = Math.floor(h);
      gap = 52;
      cols = Math.ceil(w / gap) + 1;
      rows = Math.ceil(h / gap) + 1;
      colColors = Array.from({ length: cols }, (_, i) => mix(i / Math.max(1, cols - 1)));
    }
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      if (!visible) return;
      const r = cv.getBoundingClientRect();
      mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
    }, { passive: true });
    const frame = (now) => {
      if (!visible || document.hidden || innerWidth <= 1024) { rafId = 0; return; }
      rafId = requestAnimationFrame(frame);
      const t = now * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.09;
      mouse.y += (mouse.ty - mouse.y) * 0.09;
      ctx.clearRect(0, 0, w, h);
      const R = 190, R2 = R * R;
      ctx.globalAlpha = 0.22;
      for (let i = 0; i < cols; i++) {
        ctx.fillStyle = colColors[i];
        ctx.beginPath();
        const x = i * gap;
        const sinI = Math.sin(i * 0.36 + t * 1.05);
        for (let j = 0; j < rows; j++) {
          const y = j * gap;
          const wave = sinI * Math.cos(j * 0.32 - t * 0.8);
          const dx = x - mouse.x, dy = y - mouse.y;
          const d2 = dx * dx + dy * dy;
          let px = x, py = y + wave * 3, size = 1.6;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const m = 1 - d / R;
            const push = m * m * 20;
            px += (dx / d) * push;
            py += (dy / d) * push;
            size += m * 2.4;
          }
          ctx.rect(px - size * 0.5, py - size * 0.5, size, size);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const wake = () => { if (visible && !document.hidden && !rafId && innerWidth > 1024) rafId = requestAnimationFrame(frame); };
    if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake(); }).observe(cv);
    document.addEventListener('visibilitychange', wake);
    wake();
  }

  
  function initMarquees() {
    const items = $$('[data-marquee]').map((el) => {
      const track = $('.marquee__track', el);
      const group = $('.marquee__group', el);
      if (!track || !group) return null;
      for (let k = 0; k < 2; k++) { const c = group.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); }
      const dir = el.dataset.dir === 'right' ? 1 : -1;
      return { el, track, group, dir, speed: parseFloat(el.dataset.speed || '1'), x: 0, gw: group.offsetWidth, visible: true };
    }).filter(Boolean);
    if (!items.length) return;
    const measure = () => items.forEach((m) => { m.gw = m.group.offsetWidth || 1; if (m.dir > 0 && m.x === 0) m.x = -m.gw; });
    measure();
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => ents.forEach((en) => { const m = items.find((x) => x.el === en.target); if (m) m.visible = en.isIntersecting; }));
      items.forEach((m) => io.observe(m.el));
    }
    if (reduced) return;
    let vel = 0, lastY = window.scrollY, lastT = performance.now(), rafId = 0;
    const anyVis = () => items.some((m) => m.visible);
    const loop = (now) => {
      if (!anyVis() || document.hidden) { rafId = 0; return; }
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(50, now - lastT); lastT = now;
      const y = window.scrollY;
      const v = (y - lastY) / Math.max(1, dt); lastY = y;
      vel += (v - vel) * 0.1;
      const boost = 1 + Math.min(Math.abs(vel) * 2.2, 6);
      const skew = Math.max(-8, Math.min(8, vel * -3));
      items.forEach((m) => {
        if (!m.visible) return;
        m.x += m.dir * m.speed * boost * dt * 0.05;
        if (m.dir < 0 && m.x <= -m.gw) m.x += m.gw;
        if (m.dir > 0 && m.x >= 0) m.x -= m.gw;
        m.track.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
      });
    };
    const wake = () => { if (anyVis() && !document.hidden && !rafId) { lastT = performance.now(); rafId = requestAnimationFrame(loop); } };
    if ('IntersectionObserver' in window) {
      const io2 = new IntersectionObserver((ents) => { ents.forEach((en) => { const m = items.find((x) => x.el === en.target); if (m) m.visible = en.isIntersecting; }); wake(); });
      items.forEach((m) => io2.observe(m.el));
    }
    document.addEventListener('visibilitychange', wake);
    wake();
  }

  
  
  function initReveals() {
    const statement = $('[data-scrub-words]');
    const showAll = () => {
      $$('[data-reveal]').forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
      $$('.tl').forEach((t) => t.classList.add('is-active'));
      const p = $('.timeline__progress'); if (p) p.style.transform = 'scaleY(1)';
    };
    const mq = window.matchMedia('(max-width: 1023px)');
    if (mq.addEventListener) {
      mq.addEventListener('change', (e) => {
        if (e.matches) showAll();
        else if (hasG) ST.refresh();
      });
    }
    if (!hasG || reduced || isTouchOrMobile || mq.matches) {
      showAll();
      return;
    }
    $$('[data-split]').forEach((h) => {
      const words = splitWords(h, true);
      G.from(words, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: h, start: 'top 88%' } });
    });

    const items = $$('[data-reveal]');
    G.set(items, { y: 50, opacity: 0 });
    ST.batch(items, { start: 'top 92%', once: true, onEnter: (b) => G.to(b, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true }) });

    if (statement) {
      document.documentElement.classList.add('js-scrub');
      const words = splitWords(statement, false);
      G.to(words, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: statement, start: 'top 82%', end: 'bottom 45%', scrub: 0.6 } });
    }

    if ($('.timeline__progress')) {
      G.to('.timeline__progress', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 65%', end: 'bottom 65%', scrub: true } });
    }
    $$('.tl').forEach((t) => ST.create({ trigger: t, start: 'top 68%', onEnter: () => t.classList.add('is-active'), onLeaveBack: () => t.classList.remove('is-active') }));

    if ($('.hero__aurora')) {
      G.to('.hero__aurora', { yPercent: 28, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    const posters = $('#posters');
    const ptrack = $('#posters-track');
    if (posters && ptrack) {
      posters.style.overflow = 'hidden';
      G.fromTo(ptrack, { x: () => innerWidth * 0.15 }, {
        x: () => -(ptrack.scrollWidth - innerWidth * 0.85), ease: 'none',
        scrollTrigger: { trigger: posters, start: 'top bottom', end: 'bottom top', scrub: 1, invalidateOnRefresh: true }
      });
    }

    if ($('.footer__big')) {
      G.from('.footer__big', { opacity: 0.25, ease: 'power2.out', duration: 0.9, scrollTrigger: { trigger: '.footer', start: 'top 98%' } });
    }
  }

  
  function initProjects() {
    const track = $('#projects-track');
    const pin = $('.projects__pin');
    if (!track || !pin) return;
    const cards = $$('.pcard', track);
    const total = $('#proj-total');
    const cur = $('#proj-current');
    const bar = $('#proj-bar');
    if (total) total.textContent = String(cards.length).padStart(2, '0');
    if (!hasG || reduced) return;
    const mm = G.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      document.documentElement.classList.add('has-hscroll');
      const dist = () => Math.max(0, track.offsetWidth - window.innerWidth);
      const tween = G.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: pin, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (self) => {
            if (bar) bar.style.transform = `scaleX(${self.progress})`;
            if (cur) cur.textContent = String(Math.min(cards.length, Math.round(self.progress * (cards.length - 1)) + 1)).padStart(2, '0');
          }
        }
      });
      ST.refresh();
      return () => document.documentElement.classList.remove('has-hscroll');
    });
  }

  
  function initSkills() {
    const meters = $$('.meter');
    meters.forEach((m) => m.style.setProperty('--lvl', (m.dataset.level || 80) + '%'));
    const term = $('[data-terminal]');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: 0.4 });
      meters.forEach((m) => io.observe(m));
    } else meters.forEach((m) => m.classList.add('is-in'));

    if (!term) return;
    const code = $('.terminal__code', term);
    const script = [
      [['mysql> ', 'c'], ['SELECT ', 'k'], ['m.name, ', ''], ['SUM', 'k'], ['(oi.qty) ', ''], ['AS ', 'k'], ['sold', '']],
      [['    -> ', 'c'], ['FROM ', 'k'], ['order_items oi ', ''], ['JOIN ', 'k'], ['menu_items m', '']],
      [['    -> ', 'c'], ['GROUP BY ', 'k'], ['m.name ', ''], ['ORDER BY ', 'k'], ['sold ', ''], ['DESC LIMIT ', 'k'], ['3;', 's']],
      [['Cappuccino        142', 'ok']],
      [['Club Sandwich     118', 'ok']],
      [['Zinger Burger      97', 'ok']],
      [['3 rows in set (0.004 sec)', 'c']]
    ];
    let visible = false, running = false;
    const run = async () => {
      if (running) return;
      running = true;
      while (visible) {
        code.innerHTML = '';
        for (let li = 0; li < script.length && visible; li++) {
          const isResult = li >= 3;
          for (const [txt, cls] of script[li]) {
            const span = document.createElement('span');
            if (cls) span.className = cls;
            code.appendChild(span);
            if (isResult || reduced) { span.textContent = txt; continue; }
            for (const ch of txt) { span.textContent += ch; await wait(26); }
          }
          code.appendChild(document.createTextNode('\n'));
          await wait(isResult ? 160 : 260);
        }
        await wait(3200);
      }
      running = false;
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) run(); }, { threshold: 0.3 }).observe(term);
    } else { visible = true; run(); }
  }

  
  const SIZE = { trigger: [92, 92], node: [92, 92], agent: [230, 92], zap: [320, 62] };
  const box = (n) => (n.kind === 'sub' ? { w: 68, h: 68 } : { w: n.w || (SIZE[n.kind] || SIZE.node)[0], h: n.h || (SIZE[n.kind] || SIZE.node)[1] });
  const rr = (x, y, w, h, r) => {
    const [tl, tr, br, bl] = r;
    return `M${x + tl} ${y}H${x + w - tr}Q${x + w} ${y} ${x + w} ${y + tr}V${y + h - br}Q${x + w} ${y + h} ${x + w - br} ${y + h}H${x + bl}Q${x} ${y + h} ${x} ${y + h - bl}V${y + tl}Q${x} ${y} ${x + tl} ${y}Z`;
  };
  const wrapLines = (text, max) => {
    const out = []; let cur = '';
    String(text).split(' ').forEach((w) => {
      if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
    });
    if (cur) out.push(cur);
    return out.slice(0, 3);
  };
  const escTxt = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const icon = (name, color, size, cx = 0, cy = 0) => {
    const p = (D.ICONS || {})[name] || '';
    return `<g transform="translate(${cx - size / 2} ${cy - size / 2}) scale(${size / 24})" style="color:${color}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</g>`;
  };
  const badges = (x, y) => `<g transform="translate(${x} ${y})"><g class="wf-check"><g class="wf-badge-in"><circle r="10"/><path d="M-4.5 .5l3 3 6-6.5"/></g></g><g class="wf-err"><g class="wf-badge-in"><circle r="10"/><path d="M0 -5v5M0 4.6v.4"/></g></g><g class="wf-skip"><g class="wf-badge-in"><circle r="10"/><path d="M-4.5 0h9"/></g></g></g>`;

  function edgeD(map, e) {
    const a = map[e.from], b = map[e.to];
    const A = box(a), B = box(b);
    if (e.type === 'zap') return `M${a.x} ${a.y + A.h / 2} L${b.x} ${b.y - B.h / 2 - 7}`;
    if (e.type === 'sub') {
      const np = (a.ports || [0, 0, 0]).length;
      const px = a.x - A.w / 2 + (A.w * (e.port + 1)) / (np + 1);
      const py = a.y + A.h / 2 + 5;
      const ey = b.y - 34;
      const dy = (ey - py) / 2;
      return `M${px} ${py} C${px} ${py + dy} ${b.x} ${ey - dy} ${b.x} ${ey}`;
    }
    if (e.type === 'error') {
      const sx = a.x, sy = a.y + A.h / 2, ex = b.x, ey = b.y - B.h / 2;
      const dy = (ey - sy) / 2;
      return `M${sx} ${sy} C${sx} ${sy + dy} ${ex} ${ey - dy} ${ex} ${ey}`;
    }
    const sx = a.x + A.w / 2;
    const sy = e.port != null ? a.y - A.h / 2 + (A.h * (e.port + 1)) / (e.ports + 1) : a.y;
    const ex = b.x - B.w / 2, ey = b.y;
    const dx = Math.max(36, (ex - sx) * 0.5);
    return `M${sx} ${sy} C${sx + dx} ${sy} ${ex - dx} ${ey} ${ex} ${ey}`;
  }

  let wfUid = 0;
  class Workflow {
    constructor(host, variant, opts = {}) {
      this.host = host;
      this.v = variant;
      this.g = variant.graph;
      this.theme = variant.theme || 'n8n';
      this.mini = !!opts.mini;
      this.token = 0;
      this.id = 'wf' + (++wfUid);
      this.map = {};
      this.g.nodes.forEach((n) => { this.map[n.id] = n; });
      this.edges = this.g.edges.slice();
      this.g.nodes.forEach((n) => { if (n.kind === 'sub') this.edges.push({ id: 's-' + n.id, from: n.parent, to: n.id, type: 'sub', port: n.port }); });
      this.render();
    }

    nodeSVG(n) {
      const B = box(n);
      const c = n.color || '#FF6D5A';
      let s = `<g class="wf-node wf-node--${n.kind}" data-id="${n.id}" transform="translate(${n.x} ${n.y})">`;
      if (n.kind === 'zap') {
        s += `<rect class="wf-node__box" x="${-B.w / 2}" y="${-B.h / 2}" width="${B.w}" height="${B.h}" rx="9"/>`;
        s += `<rect x="${-B.w / 2 + 14}" y="${-B.h / 2 + 10}" width="20" height="20" rx="5" fill="${c}"/>` + icon(n.icon, '#FFFFFF', 13, -B.w / 2 + 24, -B.h / 2 + 20);
        s += `<text class="zap-app" x="${-B.w / 2 + 42}" y="${-B.h / 2 + 24}">${escTxt(n.app)}</text>`;
        s += `<text class="zap-step" x="${-B.w / 2 + 14}" y="${B.h / 2 - 12}">${escTxt(n.label)}</text>`;
        return s + badges(B.w / 2 - 20, 0) + '</g>';
      }
      if (n.kind === 'sub') {
        s += '<circle class="wf-node__box" r="34"/>' + icon(n.icon, c, 28);
        s += '<rect class="wf-port-d" x="-5" y="-39" width="10" height="10" transform="rotate(45 0 -34)"/>';
        const lines = wrapLines(n.label, 16);
        lines.forEach((l, i) => { s += `<text class="wf-node__label" y="${54 + i * 15}">${escTxt(l)}</text>`; });
        if (n.sub) s += `<text class="wf-node__sub" y="${56 + lines.length * 15}">${escTxt(n.sub)}</text>`;
        return s + badges(25, -25) + '</g>';
      }
      const radii = n.kind === 'trigger' ? [36, 12, 12, 36] : [12, 12, 12, 12];
      s += `<path class="wf-node__box" d="${rr(-B.w / 2, -B.h / 2, B.w, B.h, radii)}"/>`;
      if (n.kind === 'trigger') s += `<path class="wf-node__bolt" d="M${-B.w / 2 - 14} -12 l-8 13 h7 l-3 11 l11 -15 h-7 l4 -9z"/>`;
      else s += `<circle class="wf-port" cx="${-B.w / 2}" cy="0" r="5"/>`;
      const outs = this.edges.filter((e) => e.from === n.id && (!e.type || e.type === 'main'));
      const nOut = outs.length && outs[0].ports ? outs[0].ports : 1;
      for (let i = 0; i < nOut; i++) s += `<circle class="wf-port" cx="${B.w / 2}" cy="${-B.h / 2 + (B.h * (i + 1)) / (nOut + 1)}" r="5"/>`;
      if (n.kind === 'agent') {
        s += icon('bot', '#E8E8EE', 34, -B.w / 2 + 38, 0);
        s += `<text class="wf-node__inlabel" x="${-B.w / 2 + 68}" y="${n.sub ? -1 : 6}">${escTxt(n.label)}</text>`;
        if (n.sub) s += `<text class="wf-node__insub" x="${-B.w / 2 + 68}" y="17">${escTxt(n.sub)}</text>`;
        (n.ports || []).forEach((p, i, arr) => {
          const px = -B.w / 2 + (B.w * (i + 1)) / (arr.length + 1);
          s += `<rect class="wf-port-d" x="${px - 5}" y="${B.h / 2}" width="10" height="10" transform="rotate(45 ${px} ${B.h / 2 + 5})"/>`;
          s += `<text class="wf-port-label" x="${px}" y="${B.h / 2 + 27}">${escTxt(p)}</text>`;
        });
      } else {
        s += icon(n.icon, c, 40);
        const lines = wrapLines(n.label, 16);
        lines.forEach((l, i) => { s += `<text class="wf-node__label" y="${B.h / 2 + 22 + i * 16}">${escTxt(l)}</text>`; });
        if (n.sub) s += `<text class="wf-node__sub" y="${B.h / 2 + 23 + lines.length * 16}">${escTxt(n.sub)}</text>`;
      }
      return s + badges(B.w / 2 - 12, B.h / 2 - 12) + '</g>';
    }

    render() {
      const [W, H] = this.g.vb;
      let h = `<svg class="wf-svg wf-svg--${this.theme}${this.mini ? ' is-ambient' : ''}" viewBox="0 0 ${W} ${H}" xmlns="${NS}" role="img" aria-label="Workflow diagram">`;
      h += `<defs><marker id="${this.id}-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6B5BFF"/></marker></defs>`;
      (this.g.titles || []).forEach((t) => { h += `<text class="wf-group-title" x="${t.x}" y="${t.y}" text-anchor="middle">${escTxt(t.text)}</text>`; });
      h += '<g class="wf-edges">';
      this.edges.forEach((e) => {
        const d = edgeD(this.map, e);
        const type = e.type || 'main';
        h += `<g class="wf-edge wf-edge--${type}" data-id="${e.id}"><path class="wf-edge__base" d="${d}"${type === 'zap' ? ` marker-end="url(#${this.id}-arr)"` : ''}/><path class="wf-edge__flow" d="${d}"/>`;
        if (e.tag) h += `<g class="wf-edge__tag"><rect rx="5" height="18"/><text style="fill:${e.tagColor || '#fff'}" dy="4">${escTxt(e.tag)}</text></g>`;
        else if (type === 'main') h += '<g class="wf-edge__label"><rect rx="4" x="-23" y="-9" width="46" height="17"/><text dy="3.5">1 item</text></g>';
        h += '</g>';
      });
      h += '</g><g class="wf-nodes">';
      this.g.nodes.forEach((n) => { h += this.nodeSVG(n); });
      h += '</g><g class="wf-packets"></g></svg>';
      this.host.innerHTML = h;
      this.svg = $('svg', this.host);
      this.layer = $('.wf-packets', this.svg);
      this.nodeEls = {};
      $$('.wf-node', this.svg).forEach((el) => { this.nodeEls[el.dataset.id] = el; });
      this.edgeEls = {};
      $$('.wf-edge', this.svg).forEach((el) => {
        this.edgeEls[el.dataset.id] = el;
        const p = $('.wf-edge__base', el);
        el._path = p;
        try { el._len = p.getTotalLength(); } catch (err) { el._len = 0; }
        if (!el._len) return;
        const lab = $('.wf-edge__label', el);
        if (lab) { const m = p.getPointAtLength(el._len / 2); lab.setAttribute('transform', `translate(${m.x.toFixed(1)} ${(m.y - 13).toFixed(1)})`); }
        const tag = $('.wf-edge__tag', el);
        if (tag) {
          const m = p.getPointAtLength(el._len * (el.classList.contains('wf-edge--error') ? 0.5 : 0.6));
          const t = $('text', tag);
          const tw = t.textContent.length * 6.6 + 14;
          const r = $('rect', tag);
          r.setAttribute('width', tw); r.setAttribute('x', -tw / 2); r.setAttribute('y', -9);
          tag.setAttribute('transform', `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`);
        }
      });
    }

    setNode(id, st) {
      const el = this.nodeEls[id];
      if (!el) return;
      el.classList.remove('is-running', 'is-success', 'is-error', 'is-skipped');
      if (st) el.classList.add('is-' + st);
    }

    setEdge(id, st) {
      const el = this.edgeEls[id];
      if (!el) return;
      el.classList.remove('is-active', 'is-done', 'is-error');
      if (st) el.classList.add('is-' + st);
    }

    reset() {
      Object.keys(this.nodeEls).forEach((k) => this.setNode(k, null));
      Object.keys(this.edgeEls).forEach((k) => this.setEdge(k, null));
      if (this.layer) this.layer.innerHTML = '';
    }

    stop() { this.token++; if (this.layer) this.layer.innerHTML = ''; }

    packet(id, color, dur = 540, rev = false) {
      return new Promise((resolve) => {
        const el = this.edgeEls[id];
        if (!el || !el._len) { resolve(); return; }
        const tok = this.token;
        const dot = document.createElementNS(NS, 'circle');
        dot.setAttribute('r', '5.5');
        dot.setAttribute('fill', color);
        dot.setAttribute('class', 'wf-packet');
        dot.style.filter = `drop-shadow(0 0 6px ${color})`;
        this.layer.appendChild(dot);
        const t0 = performance.now();
        const f = (now) => {
          if (tok !== this.token) { dot.remove(); resolve(); return; }
          const t = Math.min(1, (now - t0) / dur);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          const p = el._path.getPointAtLength((rev ? 1 - e : e) * el._len);
          dot.setAttribute('cx', p.x.toFixed(1));
          dot.setAttribute('cy', p.y.toFixed(1));
          if (t < 1) requestAnimationFrame(f); else { dot.remove(); resolve(); }
        };
        requestAnimationFrame(f);
      });
    }

    async run(steps, log) {
      const tok = ++this.token;
      this.reset();
      const alive = () => tok === this.token;
      const t0 = performance.now();
      let items = 0;
      const speed = reduced ? 0.25 : 1;
      for (const st of steps) {
        if (!alive()) return false;
        if (st.before) st.before();
        if (st.node) this.setNode(st.node, 'running');
        if (st.log && log) log(st.log, st.level || 'info', st.who || '');
        if (st.subs) {
          await Promise.all(st.subs.map(async (sid, i) => {
            await wait(i * 170 * speed);
            if (!alive()) return;
            const eid = 's-' + sid;
            this.setEdge(eid, 'active');
            await this.packet(eid, '#B28CFF', 380 * speed);
            if (!alive()) return;
            this.setNode(sid, 'running');
            await wait(230 * speed);
            await this.packet(eid, '#B28CFF', 380 * speed, true);
            if (!alive()) return;
            this.setNode(sid, 'success');
            this.setEdge(eid, 'done');
          }));
        }
        await wait((st.dur != null ? st.dur : 280) * speed);
        if (!alive()) return false;
        if (st.node) { this.setNode(st.node, st.state || 'success'); items++; }
        if (st.after) st.after();
        if (st.out && st.out.length) {
          const err = st.state === 'error';
          const col = err ? '#FF5C5C' : (st.outColor || '#3DDC97');
          st.out.forEach((e) => this.setEdge(e, 'active'));
          await Promise.all(st.out.map((e) => this.packet(e, col, 560 * speed)));
          if (!alive()) return false;
          st.out.forEach((e) => this.setEdge(e, err ? 'error' : 'done'));
        }
      }
      this.lastMs = Math.round(performance.now() - t0);
      this.lastItems = items;
      return true;
    }
  }

  function makeLogger(el) {
    return {
      clear() { if (el) el.innerHTML = ''; },
      line(msg, level = 'info', who = '') {
        if (!el) return;
        const d = new Date();
        const ts = d.toTimeString().slice(0, 8) + '.' + String(d.getMilliseconds()).padStart(3, '0');
        const row = document.createElement('div');
        row.className = 'log log--' + level;
        row.innerHTML = `<span class="log__t">${ts}</span>${who ? `<span class="log__who">${who}</span>` : ''}<span class="log__msg">${msg}</span>`;
        el.appendChild(row);
        el.scrollTop = el.scrollHeight;
        while (el.children.length > 80) el.firstChild.remove();
      }
    };
  }

  function buildChips(el, inputs, active, onPick) {
    if (!el) return;
    el.innerHTML = '';
    (inputs || []).forEach((inp) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tchip' + (inp.key === active ? ' is-active' : '');
      b.style.setProperty('--c', inp.c);
      b.setAttribute('aria-pressed', String(inp.key === active));
      b.innerHTML = `<i></i>${inp.label}`;
      b.addEventListener('click', () => onPick(inp.key));
      el.appendChild(b);
    });
  }

  
  function initPreviews() {
    $$('[data-preview]').forEach((host) => {
      const [key, vid] = host.dataset.preview.split(':');
      const wf = D.WORKFLOWS[key];
      if (!wf) return;
      const v = wf.variants.find((x) => x.id === vid) || wf.variants[0];
      safe(() => new Workflow(host, v, { mini: true }), 'preview ' + key);
    });
  }

  
  function initLab() {
    const host = $('#lab-canvas');
    if (!host || !D.WORKFLOWS.apex) return;
    const v = D.WORKFLOWS.apex.variants[0];
    const wf = new Workflow(host, v);
    const logger = makeLogger($('#lab-console'));
    const status = $('#lab-status');
    const statusWrap = status ? status.parentElement : null;
    const meta = $('#lab-meta');
    const runBtn = $('#lab-run');
    const chips = $('#lab-chips');
    const order = ['hot', 'warm', 'cold', 'invalid'];
    let current = 'hot', auto = true, inView = false, running = false, timer = null;
    const ui = { extra: null, log: (m, l, w) => logger.line(m, l, w) };
    const pick = (k) => { current = k; buildChips(chips, v.inputs, current, (kk) => { auto = false; pick(kk); go(); }); };
    async function go() {
      clearTimeout(timer);
      running = true;
      if (runBtn) runBtn.classList.add('is-busy');
      if (statusWrap) statusWrap.classList.add('is-running');
      if (status) status.textContent = 'Executing…';
      logger.clear();
      const ok = await wf.run(v.steps(current, ui), ui.log);
      if (!ok) return;
      running = false;
      if (runBtn) runBtn.classList.remove('is-busy');
      if (statusWrap) statusWrap.classList.remove('is-running');
      if (status) status.textContent = 'Success';
      if (meta) meta.textContent = `${wf.lastItems} items · ${wf.lastMs} ms`;
      if (auto && inView) timer = setTimeout(() => { pick(order[(order.indexOf(current) + 1) % order.length]); go(); }, 2800);
    }
    if (runBtn) runBtn.addEventListener('click', () => { auto = false; go(); });
    pick('hot');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => {
        inView = en.isIntersecting;
        if (inView && auto && !running) { clearTimeout(timer); timer = setTimeout(go, 700); }
        if (!inView) clearTimeout(timer);
      }, { threshold: 0.35 }).observe(host.closest('.lab'));
    }
  }

  
  let lastFocus = null;
  function openModal(m) {
    if (!m) return;
    clearCursorState();
    lastFocus = document.activeElement;
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (lenis) lenis.stop();
    const c = $('.cmd-input', m) || $('.modal__close', m);
    setTimeout(() => { if (c) c.focus({ preventScroll: true }); }, 60);
  }
  function closeModal(m) {
    if (!m) return;
    clearCursorState();
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    if (m.id === 'wf-modal' && WFM.wf) WFM.wf.stop();
    if (!$('.modal.is-open')) {
      document.body.classList.remove('modal-open');
      if (lenis && !menuOpen) lenis.start();
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  const WFM = { data: null, variant: null, input: null, wf: null };
  function wfmUI() {
    const logger = makeLogger($('#wfm-console'));
    return { extra: $('#wfm-extra'), log: (m, l, w) => logger.line(m, l, w), logger };
  }

  function openWorkflow(key) {
    const data = D.WORKFLOWS[key];
    if (!data) return;
    WFM.data = data;
    const plat = $('#wfm-platform');
    plat.textContent = data.platform === 'zapier' ? 'Zapier' : 'n8n';
    plat.classList.toggle('is-zapier', data.platform === 'zapier');
    $('#wfm-file').textContent = data.file;
    $('#wfm-title').textContent = data.title;
    $('#wfm-subtitle').textContent = data.subtitle;
    $('#wfm-badges').innerHTML = data.badges.join('');
    $('#wfm-metrics').innerHTML = data.metrics.map(([b, s]) => `<div class="metric"><b>${b}</b><span>${s}</span></div>`).join('');
    $('#wfm-summary').textContent = data.summary;
    $('#wfm-built').innerHTML = data.built.map((t) => `<li>${escTxt(t)}</li>`).join('');
    $('#wfm-note').innerHTML = data.note;
    $('#wfm-stack').innerHTML = data.stack.map((t) => `<span>${escTxt(t)}</span>`).join('');
    const tabs = $('#wfm-tabs');
    tabs.innerHTML = '';
    if (data.variants.length > 1) {
      data.variants.forEach((v) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'wfm__tab';
        b.setAttribute('role', 'tab');
        b.dataset.id = v.id;
        b.textContent = v.label;
        b.addEventListener('click', () => selectVariant(v.id, true));
        tabs.appendChild(b);
      });
    }
    openModal($('#wf-modal'));
    const side = $('.wfm__side');
    if (side) side.scrollTop = 0;
    selectVariant(data.variants[0].id, false);
    setTimeout(() => { if ($('#wf-modal').classList.contains('is-open')) runWfm(); }, 750);
  }

  function selectVariant(id, autoRun) {
    const v = WFM.data.variants.find((x) => x.id === id);
    if (!v) return;
    WFM.variant = v;
    $$('.wfm__tab').forEach((t) => { const on = t.dataset.id === id; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
    const stage = $('#wfm-stage');
    stage.classList.toggle('wf-stage--zapier', v.theme === 'zapier');
    stage.classList.toggle('wf-stage--n8n', v.theme !== 'zapier');
    const host = $('#wfm-canvas');
    host.classList.toggle('is-wide', !!v.wide);
    if (WFM.wf) WFM.wf.stop();
    WFM.wf = new Workflow(host, v);
    selectInput(v.inputs[0].key, autoRun);
  }

  function selectInput(key, autoRun) {
    WFM.input = key;
    const v = WFM.variant;
    buildChips($('#wfm-chips'), v.inputs, key, (k) => selectInput(k, true));
    const ui = wfmUI();
    ui.logger.clear();
    if (v.prepare) v.prepare(ui, key);
    if (WFM.wf) { WFM.wf.stop(); WFM.wf.reset(); }
    $('#wfm-meta').textContent = 'ready';
    if (autoRun) runWfm();
  }

  async function runWfm() {
    const v = WFM.variant;
    const wf = WFM.wf;
    if (!v || !wf) return;
    const ui = wfmUI();
    ui.logger.clear();
    if (v.prepare) v.prepare(ui, WFM.input);
    const btn = $('#wfm-run');
    btn.classList.add('is-busy');
    $('#wfm-meta').textContent = 'executing…';
    const ok = await wf.run(v.steps(WFM.input, ui), ui.log);
    if (!ok) return;
    btn.classList.remove('is-busy');
    $('#wfm-meta').textContent = `${wf.lastItems} items · ${wf.lastMs} ms`;
  }

  function openProject(key, card) {
    const p = D.PROJECTS[key];
    if (!p) return;
    $('#pm-meta').innerHTML = `<span>${p.meta[0]}</span><span>${escTxt(p.meta[1])}</span>`;
    $('#pm-title').textContent = p.title;
    $('#pm-lead').textContent = p.lead;
    $('#pm-features').innerHTML = p.features.map((f) => `<li>${escTxt(f)}</li>`).join('');
    $('#pm-metrics').innerHTML = p.metrics.map(([b, s]) => `<div class="metric"><b>${escTxt(b)}</b><span>${escTxt(s)}</span></div>`).join('');
    $('#pm-stack').innerHTML = p.stack.map((t) => `<span>${escTxt(t)}</span>`).join('');
    const arrow = '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    $('#pm-actions').innerHTML = p.actions.map((a) => `<a class="btn ${a.primary ? 'btn--primary' : 'btn--ghost'}" href="${a.href}" ${a.href.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener"'}><span>${escTxt(a.label)}</span>${arrow}</a>`).join('');
    const vis = $('#pm-visual');
    vis.innerHTML = '';
    const svg = card ? $('.pcard__visual svg', card) : null;
    if (svg) {
      vis.style.display = '';
      const clone = svg.cloneNode(true);
      clone.removeAttribute('style');
      vis.appendChild(clone);
    } else {
      vis.style.display = 'none';
    }
    const panel = $('#p-modal .modal__panel');
    if (panel) panel.scrollTop = 0;
    openModal($('#p-modal'));
  }

  function openLightbox(node) {
    const c = $('#lightbox-content');
    c.innerHTML = '';
    const clone = node.cloneNode(true);
    clone.removeAttribute('id');
    clone.removeAttribute('data-tilt');
    clone.removeAttribute('tabindex');
    clone.removeAttribute('role');
    clone.style.removeProperty('--rx');
    clone.style.removeProperty('--ry');
    c.appendChild(clone);
    openModal($('#lightbox'));
  }

  function initModals() {
    $$('.modal').forEach((m) => m.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(m); }));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const open = $$('.modal.is-open').pop();
        if (open) closeModal(open); else if (menuOpen) toggleMenu(false);
      }
    });
    const activate = (el, fn) => {
      el.addEventListener('click', fn);
      if (el.getAttribute('role') === 'button') el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
    };
    $$('[data-open-workflow]').forEach((el) => activate(el, () => openWorkflow(el.dataset.openWorkflow)));
    $$('.pcard[data-project]').forEach((el) => activate(el, () => openProject(el.dataset.project, el)));
    $$('.cert').forEach((el) => activate(el, () => openLightbox(el)));
    const run = $('#wfm-run');
    if (run) run.addEventListener('click', runWfm);
  }

  
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    $('#toast-msg').textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-show'), 2600);
  }
  function initCopy() {
    const email = 'saimparacha3121@gmail.com';
    $$('.js-copy-email').forEach((b) => b.addEventListener('click', async () => {
      let ok = false;
      try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(email); ok = true; } } catch (e) { ok = false; }
      if (!ok) {
        try {
          const ta = document.createElement('textarea');
          ta.value = email; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
          document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove();
        } catch (e) { ok = false; }
      }
      toast(ok ? `Copied ${email}` : email);
    }));
  }

  
  function initPolyglot() {
    const list = D.POLYGLOT || [];
    const tabsEl = $('#polyglot-tabs');
    const fileEl = $('#pg-file');
    const codeEl = $('#pg-code');
    const outEl = $('#pg-stdout');
    const metaEl = $('#pg-meta');
    const statusEl = $('#pg-status');
    const runBtn = $('#pg-run');
    if (!tabsEl || !list.length) return;
    let active = list[0];
    let runToken = 0;

    const renderOut = async (item, animate) => {
      const tok = ++runToken;
      if (!outEl) return;
      if (!animate || reduced) {
        outEl.textContent = item.out;
        if (statusEl) { statusEl.textContent = '● Executed · 0 errors'; statusEl.style.color = 'var(--green)'; }
        return;
      }
      if (statusEl) { statusEl.textContent = '● Compiling & running…'; statusEl.style.color = 'var(--amber)'; }
      outEl.textContent = '';
      const lines = item.out.split('\n');
      for (const ln of lines) {
        if (tok !== runToken) return;
        outEl.textContent += (outEl.textContent ? '\n' : '') + ln;
        await wait(95);
      }
      if (tok === runToken && statusEl) { statusEl.textContent = '● Executed · 0 errors'; statusEl.style.color = 'var(--green)'; }
    };

    const select = (id, animate) => {
      const item = list.find((x) => x.id === id) || list[0];
      active = item;
      $$('.ptab', tabsEl).forEach((b) => {
        const on = b.dataset.id === item.id;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      if (fileEl) fileEl.textContent = item.file;
      if (codeEl) codeEl.innerHTML = item.code;
      if (metaEl) metaEl.innerHTML = item.tags.map((t) => `<span>${escTxt(t)}</span>`).join('');
      renderOut(item, animate);
    };

    list.forEach((item) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ptab';
      b.dataset.id = item.id;
      b.setAttribute('role', 'tab');
      b.style.setProperty('--c', item.color);
      b.innerHTML = `<i></i><span>${escTxt(item.label)}</span>`;
      b.addEventListener('click', () => select(item.id, true));
      tabsEl.appendChild(b);
    });

    if (runBtn) runBtn.addEventListener('click', () => renderOut(active, true));
    select(list[0].id, false);
  }

  function initCommandPalette() {
    const modal = $('#cmd-modal');
    const input = $('#cmd-input');
    const listEl = $('#cmd-list');
    const openBtn = $('#cmd-open');
    if (!modal || !input || !listEl) return;

    const actions = [
      { title: 'NUST Projects Page', hint: 'Open Page', run: () => { window.location.href = 'projects.html'; } },
      { title: 'n8n & Zapier Automations', hint: 'Automations', run: () => scrollToTarget($('#automations')) },
      { title: 'AI & Programming Languages', hint: 'Python · Java · C++ · C# · C · HTML', run: () => scrollToTarget($('#polyglot-tabs')) },
      { title: 'SQL & Databases', hint: 'SQL Master', run: () => scrollToTarget($('#skills')) },
      { title: 'BS AI @ NUST (Education)', hint: 'Education', run: () => scrollToTarget($('#education')) },
      { title: 'Graphic Design (Adobe & Corel)', hint: 'Design Studio', run: () => scrollToTarget($('#design')) },
      { title: 'Certificates & 1st Position', hint: 'Credentials', run: () => scrollToTarget($('#credentials')) },
      { title: 'Contact & Copy Email', hint: 'Copy', run: () => { const c = $('.js-copy-email'); if (c) c.click(); } }
    ];

    const render = (q) => {
      const term = (q || '').trim().toLowerCase();
      const filtered = actions.filter((a) => !term || a.title.toLowerCase().includes(term) || a.hint.toLowerCase().includes(term));
      listEl.innerHTML = '';
      filtered.forEach((a, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd-item' + (idx === 0 ? ' is-active' : '');
        btn.innerHTML = `<span>${escTxt(a.title)}</span><small>${escTxt(a.hint)}</small>`;
        btn.addEventListener('click', () => { closeModal(modal); setTimeout(a.run, 80); });
        listEl.appendChild(btn);
      });
    };

    const show = () => { input.value = ''; render(''); openModal(modal); };
    if (openBtn) openBtn.addEventListener('click', show);
    input.addEventListener('input', () => render(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = $('.cmd-item', listEl);
        if (first) first.click();
      }
    });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.classList.contains('is-open')) closeModal(modal); else show();
      }
    });
    render('');
  }

  
  function initThreePortal() {
    const host = $('#portal-webgl');
    if (!host) return;
    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(host);
    }

    let targetX = 0, targetY = 0;
    window.addEventListener('mousemove', (e) => {
      targetX = (e.clientX / Math.max(1, innerWidth) - 0.5) * 1.1;
      targetY = (e.clientY / Math.max(1, innerHeight) - 0.5) * 1.1;
    }, { passive: true });
    host.addEventListener('touchmove', (e) => {
      if (!e.touches.length) return;
      const t = e.touches[0];
      targetX = (t.clientX / Math.max(1, innerWidth) - 0.5) * 1.2;
      targetY = (t.clientY / Math.max(1, innerHeight) - 0.5) * 1.2;
    }, { passive: true });

    const THREE = window.THREE;
    if (THREE) {
      try {
        const isMobile = innerWidth < 768;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.25));
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
        camera.position.z = 7.4; 

        const root = new THREE.Group();
        scene.add(root);

        
        const heartGeo = new THREE.IcosahedronGeometry(0.46, 1);
        const heartMesh = new THREE.Mesh(
          heartGeo,
          new THREE.MeshBasicMaterial({ color: 0xfb7185, wireframe: true, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending })
        );
        root.add(heartMesh);

        const sparkMesh = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.24, 1),
          new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.92 })
        );
        root.add(sparkMesh);

        
        const innerGeo = new THREE.IcosahedronGeometry(0.96, isMobile ? 1 : 2);
        const innerMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        root.add(innerMesh);

        
        const shellGeo = new THREE.IcosahedronGeometry(1.48, 1);
        const shellEdges = new THREE.EdgesGeometry(shellGeo);
        const shellLine = new THREE.LineSegments(
          shellEdges,
          new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.65 })
        );
        root.add(shellLine);

        const shellVertices = new THREE.Points(
          shellGeo,
          new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.068, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending })
        );
        root.add(shellVertices);

        
        const dCount = isMobile ? 28 : 56;
        const dPos = new Float32Array(dCount * 6);
        const dCol = new Float32Array(dCount * 6);
        const cIn = new THREE.Color(0xfb7185);
        const cOut = new THREE.Color(0x38bdf8);
        for (let i = 0; i < dCount; i++) {
          const u = Math.random(), v = Math.random();
          const th = 2 * Math.PI * u, ph = Math.acos(2 * v - 1);
          const dx = Math.sin(ph) * Math.cos(th);
          const dy = Math.sin(ph) * Math.sin(th);
          const dz = Math.cos(ph);
          const r0 = 0.46, r1 = 1.15 + Math.random() * 0.45;
          dPos[i * 6] = dx * r0; dPos[i * 6 + 1] = dy * r0; dPos[i * 6 + 2] = dz * r0;
          dPos[i * 6 + 3] = dx * r1; dPos[i * 6 + 4] = dy * r1; dPos[i * 6 + 5] = dz * r1;
          dCol[i * 6] = cIn.r; dCol[i * 6 + 1] = cIn.g; dCol[i * 6 + 2] = cIn.b;
          dCol[i * 6 + 3] = cOut.r; dCol[i * 6 + 4] = cOut.g; dCol[i * 6 + 5] = cOut.b;
        }
        const dGeo = new THREE.BufferGeometry();
        dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
        dGeo.setAttribute('color', new THREE.BufferAttribute(dCol, 3));
        const dendrites = new THREE.LineSegments(
          dGeo,
          new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending })
        );
        root.add(dendrites);

        
        const ring1 = new THREE.Mesh(
          new THREE.TorusGeometry(1.76, 0.014, 8, 72),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.82 })
        );
        ring1.rotation.x = Math.PI * 0.36;
        ring1.rotation.y = Math.PI * 0.14;
        root.add(ring1);

        const ring2 = new THREE.Mesh(
          new THREE.TorusGeometry(1.94, 0.013, 8, 72),
          new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.72 })
        );
        ring2.rotation.x = -Math.PI * 0.28;
        ring2.rotation.z = Math.PI * 0.22;
        root.add(ring2);

        const ring3 = new THREE.Mesh(
          new THREE.TorusGeometry(1.62, 0.011, 8, 72),
          new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.52 })
        );
        ring3.rotation.y = Math.PI * 0.42;
        ring3.rotation.x = Math.PI * 0.12;
        root.add(ring3);

        
        const pCount = isMobile ? 220 : 480;
        const pos = new Float32Array(pCount * 3);
        const col = new Float32Array(pCount * 3);
        const palette = [
          new THREE.Color(0x38bdf8),
          new THREE.Color(0x818cf8),
          new THREE.Color(0xfde68a),
          new THREE.Color(0xfb7185),
          new THREE.Color(0x34d399)
        ];
        for (let i = 0; i < pCount; i++) {
          const u = Math.random(), v = Math.random();
          const theta = 2 * Math.PI * u;
          const phi = Math.acos(2 * v - 1);
          const rad = 0.65 + Math.pow(Math.random(), 0.75) * 1.36;
          pos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
          pos[i * 3 + 1] = rad * Math.sin(phi) * Math.sin(theta);
          pos[i * 3 + 2] = rad * Math.cos(phi);
          const c = palette[i % palette.length];
          col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const points = new THREE.Points(
          pGeo,
          new THREE.PointsMaterial({ size: isMobile ? 0.05 : 0.044, vertexColors: true, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending })
        );
        root.add(points);

        host.innerHTML = '';
        host.appendChild(renderer.domElement);

        let surge = 0;
        const portalWrap = host.closest('.hero__portal') || host;
        portalWrap.addEventListener('click', () => { surge = 1; });

        const resize = () => {
          const r = host.getBoundingClientRect();
          const s = Math.max(240, Math.min(r.width || 520, r.height || 520));
          renderer.setSize(s, s, false);
        };
        resize();
        window.addEventListener('resize', resize);

        let rx = 0, ry = 0, rafId = 0;
        const renderFrame = (now) => {
          const t = (now || 0) * 0.001;
          surge *= 0.95;
          rx += (targetY * 0.58 - rx) * 0.06;
          ry += (targetX * 0.58 - ry) * 0.06;
          root.rotation.x = rx + Math.sin(t * 0.4) * 0.12;
          root.rotation.y = t * 0.25 + ry + surge * 0.8;
          const pulse = 1 + Math.sin(t * 3.1) * 0.08 + surge * 0.25;
          heartMesh.scale.setScalar(pulse);
          heartMesh.rotation.y = t * 0.9;
          sparkMesh.rotation.x = -t * 1.4;
          sparkMesh.scale.setScalar(0.95 + Math.cos(t * 4.2) * 0.12);
          innerMesh.rotation.y = -t * 0.45;
          innerMesh.scale.setScalar(1 + Math.sin(t * 2.1) * 0.045);
          dendrites.rotation.y = t * 0.18;
          ring1.rotation.z = t * (0.38 + surge);
          ring2.rotation.y = -t * (0.3 + surge);
          ring3.rotation.x = t * (0.48 + surge);
          points.rotation.y = t * 0.14;
          renderer.render(scene, camera);
        };
        const animate = (now) => {
          if (!visible || document.hidden) { rafId = 0; return; }
          renderFrame(now);
          if (!reduced) rafId = requestAnimationFrame(animate);
        };
        const wake = () => { if (visible && !document.hidden && !rafId && !reduced) rafId = requestAnimationFrame(animate); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake(); }).observe(host);
        }
        document.addEventListener('visibilitychange', wake);
        renderFrame(0);
        wake();
        return;
      } catch (err) {
        
      }
    }

    
    const cv = document.createElement('canvas');
    host.innerHTML = '';
    host.appendChild(cv);
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    let size = 420;
    const resize2d = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const r = host.getBoundingClientRect();
      size = Math.max(240, r.width || 420);
      cv.width = Math.floor(size * dpr);
      cv.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize2d();
    window.addEventListener('resize', resize2d);

    
    const N = 130;
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.3999632;
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, c: i % 5 === 0 ? '#FBBF24' : i % 3 === 0 ? '#818CF8' : '#38BDF8' };
    });

    const draw2d = (now) => {
      requestAnimationFrame(draw2d);
      if (!visible) return;
      const t = (now || 0) * 0.001;
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2, cy = size / 2, rad = size * 0.33;
      const ay = t * 0.45 + targetX * 0.8;
      const ax = Math.sin(t * 0.35) * 0.25 + targetY * 0.6;
      const cy1 = Math.cos(ay), sy1 = Math.sin(ay), cx1 = Math.cos(ax), sx1 = Math.sin(ax);

      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad * 1.15);
      g.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      g.addColorStop(0.5, 'rgba(129, 140, 248, 0.12)');
      g.addColorStop(1, 'rgba(3, 5, 12, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, rad * 1.15, 0, Math.PI * 2); ctx.fill();

      const proj = pts.map((p) => {
        const x1 = p.x * cy1 - p.z * sy1;
        const z1 = p.x * sy1 + p.z * cy1;
        const y2 = p.y * cx1 - z1 * sx1;
        const z2 = p.y * sx1 + z1 * cx1;
        const s = 2.6 / (2.6 - z2 * 0.75);
        return { sx: cx + x1 * rad * s, sy: cy + y2 * rad * s, z: z2, s, c: p.c };
      });

      ctx.lineWidth = 0.8;
      for (let i = 0; i < proj.length; i++) {
        for (let j = i + 1; j < proj.length; j++) {
          const dx = proj[i].sx - proj[j].sx, dy = proj[i].sy - proj[j].sy;
          const d = dx * dx + dy * dy;
          if (d < (size * 0.115) ** 2) {
            const alpha = (1 - Math.sqrt(d) / (size * 0.115)) * 0.28;
            ctx.strokeStyle = `rgba(186, 230, 253, ${alpha.toFixed(3)})`;
            ctx.beginPath(); ctx.moveTo(proj[i].sx, proj[i].sy); ctx.lineTo(proj[j].sx, proj[j].sy); ctx.stroke();
          }
        }
      }

      proj.sort((a, b) => a.z - b.z).forEach((p) => {
        ctx.globalAlpha = Math.max(0.22, (p.z + 1.2) / 2.2);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(1.2, p.s * 2.1), 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };
    draw2d(0);
  }

  
  function initKarezSimulator() {
    const intakeEl = $('#sim-intake');
    const lossEl = $('#sim-loss');
    const splitEl = $('#sim-split');
    if (!intakeEl || !lossEl || !splitEl) return;

    const update = () => {
      const intake = parseFloat(intakeEl.value) || 160;
      const loss = parseFloat(lossEl.value) || 6;
      const splitA = parseFloat(splitEl.value) || 58;
      const eff = 100 - loss;
      const net = intake * (eff / 100);
      const dailyM3 = Math.round((net * 86400) / 1000);
      const zoneA = net * (splitA / 100);
      const zoneB = net - zoneA;

      $('#val-intake').textContent = `${intake} L/s`;
      $('#val-loss').textContent = `${loss.toFixed(1)}%`;
      $('#val-split').textContent = `${splitA}%`;
      $('#kpi-net').textContent = net.toFixed(1);
      $('#kpi-daily').textContent = dailyM3.toLocaleString();
      $('#kpi-eff').textContent = `${eff.toFixed(1)}%`;
      $('#bar-a-txt').textContent = `${zoneA.toFixed(1)} L/s`;
      $('#bar-b-txt').textContent = `${zoneB.toFixed(1)} L/s`;
      $('#bar-a').style.width = `${splitA}%`;
      $('#bar-b').style.width = `${100 - splitA}%`;
      $('#sim-console').textContent = `> KarezSystem(${intake.toFixed(1)}, ${loss.toFixed(1)}) → netOutflow = ${net.toFixed(2)} L/s | Hanna=${zoneA.toFixed(1)} L/s, Sariab=${zoneB.toFixed(1)} L/s`;
    };

    [intakeEl, lossEl, splitEl].forEach((el) => el.addEventListener('input', update));
    update();
  }

  
  function boot() {
    window.scrollTo(0, 0);
    safe(initLenis, 'lenis');
    let playHero = () => {};
    safe(() => { playHero = buildHeroIntro(); }, 'hero intro');
    safe(initAnchors, 'anchors');
    safe(initNav, 'nav');
    safe(initClock, 'clock');
    safe(initRotator, 'rotator');
    safe(initCursor, 'cursor');
    safe(initMagnetic, 'magnetic');
    safe(initSpotlight, 'spotlight');
    safe(initTilt, 'tilt');
    safe(initSkills, 'skills');
    safe(initPolyglot, 'polyglot');
    safe(initKarezSimulator, 'karez-sim');
    safe(initPreviews, 'previews');
    safe(initLab, 'lab');
    safe(initModals, 'modals');
    safe(initCommandPalette, 'cmd');
    safe(initCopy, 'copy');
    safe(initReveals, 'reveals');
    safe(initProjects, 'projects');
    runPreloader(() => {
      safe(initThreePortal, 'three-portal');
      safe(initHeroCanvas, 'canvas');
      safe(initMarquees, 'marquee');
      safe(playHero, 'hero play');
      if (hasG) setTimeout(() => ST.refresh(), 200);
    });
    if (hasG) {
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
      window.addEventListener('load', () => ST.refresh());
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();