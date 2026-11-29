/* --------------------------------------------------------------------------
   Habiba Balti: portfolio interactions
   GSAP + ScrollTrigger + Lenis (vendored in assets/vendor).
   Everything degrades gracefully: without JS, without the libraries, or with
   "reduce motion" turned on, the content is fully readable and static.
   -------------------------------------------------------------------------- */
(() => {
  'use strict';

  const doc = document;
  const html = doc.documentElement;
  const body = doc.body;
  const $ = (s, c = doc) => c.querySelector(s);
  const $$ = (s, c = doc) => Array.from(c.querySelectorAll(s));

  const SITE = window.SITE || {};
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const motion = hasGSAP && !reduceMotion;
  const isHome = body.classList.contains('page-home');

  let lenis = null;

  const markVisited = () => {
    try { sessionStorage.setItem('hb-visited', '1'); } catch (e) { /* private mode */ }
  };

  /* 1. Details from config.js --------------------------------------------- */
  function fillConfig() {
    const email = (SITE.email || '').trim();
    const socials = (SITE.socials || []).filter((s) => s && s.url);
    const primary = email ? `mailto:${email}` : (socials[0] && socials[0].url) || '#contact';
    const external = (a) => { a.target = '_blank'; a.rel = 'noopener'; };

    $$('[data-contact-link]').forEach((a) => {
      a.href = primary;
      if (!email) external(a);
    });
    $$('[data-email]').forEach((a) => {
      if (email) {
        a.textContent = email;
        a.href = `mailto:${email}`;
      } else {
        a.textContent = 'Get in touch ↗';
        a.href = primary;
        external(a);
      }
    });
    $$('[data-socials]').forEach((ul) => {
      ul.textContent = '';
      socials.forEach((s) => {
        const li = doc.createElement('li');
        const a = doc.createElement('a');
        a.href = s.url;
        a.textContent = s.label;
        external(a);
        li.append(a);
        ul.append(li);
      });
    });
    $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
    const cv = (SITE.cv || '').trim();
    $$('[data-cv]').forEach((a) => {
      if (cv) { a.href = cv; external(a); } else a.hidden = true;
    });
    const status = (SITE.status || '').trim();
    $$('[data-status]').forEach((el) => {
      const t = $('[data-status-text]', el);
      if (status && t) t.textContent = status; else el.hidden = true;
    });
  }

  /* 2. Image slots: real screenshots replace mockups when present ---------- */
  function loadShot(fig) {
    const base = fig.dataset.src;
    if (!base || fig.dataset.loaded) return;
    fig.dataset.loaded = '1';
    const tries = /\.(webp|avif|jpe?g|png|gif)$/i.test(base) ? [base] : ['webp', 'jpg', 'png'].map((e) => `${base}.${e}`);
    const attempt = (i) => {
      if (i >= tries.length) return;
      const img = new Image();
      img.decoding = 'async';
      img.className = 'shot__img';
      img.alt = fig.dataset.alt || '';
      img.onload = () => {
        fig.append(img);
        requestAnimationFrame(() => fig.classList.add('has-img'));
      };
      img.onerror = () => attempt(i + 1);
      img.src = tries[i];
    };
    attempt(0);
  }

  function initShots() {
    const figs = $$('.shot[data-src]');
    const lazy = figs.filter((f) => !f.closest('.preview'));
    const eager = figs.filter((f) => f.closest('.preview'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { loadShot(e.target); io.unobserve(e.target); }
        });
      }, { rootMargin: '900px 0px' });
      lazy.forEach((f) => io.observe(f));
    } else {
      lazy.forEach(loadShot);
    }
    window.addEventListener('load', () => setTimeout(() => eager.forEach(loadShot), 1200));
  }

  /* 3. Section themes: the page colour morphs as you scroll ---------------- */
  function initThemes() {
    const sections = $$('[data-theme]').filter((el) => el !== body);
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) body.dataset.theme = e.target.dataset.theme;
      });
    }, { rootMargin: '-49% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  /* 4. Navigation: hide on scroll down, menu overlay, anchor links -------- */
  function initNav() {
    const nav = $('.nav');
    if (!nav) return;
    let last = 0;
    const onScroll = (y) => {
      const d = y - last;
      if (y > 160 && d > 4) nav.classList.add('is-hidden');
      else if (d < -4 || y < 160) nav.classList.remove('is-hidden');
      last = y;
    };
    if (lenis) lenis.on('scroll', (e) => onScroll(e.scroll));
    else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  }

  function initMenu() {
    const btn = $('.nav__menu');
    const menu = $('.menu');
    if (!btn || !menu) return;
    menu.inert = true;
    const set = (open) => {
      menu.classList.toggle('is-open', open);
      menu.inert = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
      if (lenis) open ? lenis.stop() : lenis.start();
    };
    btn.addEventListener('click', () => set(!menu.classList.contains('is-open')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
    doc.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) set(false); });
  }

  function scrollToTarget(target, immediate = false) {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { immediate, force: true, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else target.scrollIntoView({ behavior: immediate || reduceMotion ? 'auto' : 'smooth' });
  }

  function initAnchors() {
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id.length < 2) return;
        const target = id === '#top' ? body : doc.getElementById(id.slice(1));
        if (!target) return;
        e.preventDefault();
        scrollToTarget(target);
        history.replaceState(null, '', id === '#top' ? location.pathname : id);
      });
    });
  }

  /* 5. Smooth scroll -------------------------------------------------------- */
  function initSmoothScroll() {
    if (!window.Lenis) return;
    lenis = new window.Lenis({ lerp: 0.095, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* 6. Text splitting ------------------------------------------------------- */
  function splitChars(el) {
    const text = el.textContent;
    el.textContent = '';
    for (const ch of text) {
      const s = doc.createElement('span');
      s.className = 'c';
      s.textContent = ch === ' ' ? ' ' : ch;
      el.append(s);
    }
    return $$('.c', el);
  }

  function splitWords(el, mask = true) {
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = doc.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(doc.createTextNode(' ')); return; }
            const w = doc.createElement('span');
            w.className = mask ? 'w' : 'w fill-word';
            w.textContent = part;
            if (mask) {
              const m = doc.createElement('span');
              m.className = 'w-mask';
              m.append(w);
              frag.append(m);
            } else frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          walk(n);
        }
      });
    };
    walk(el);
    return $$('.w', el);
  }

  /* 7. Liquid glass lens ---------------------------------------------------- */
  // Builds a displacement map so the lens bends whatever is behind it: a nod to
  // the Liquid Glass work. True refraction runs in Chromium; other browsers get
  // a frosted-glass version of the same lens.
  function buildLensMap(size) {
    const s = Math.max(40, Math.round(size));
    const res = s * 2; // supersampled map = smoother bending at the rim
    const cv = doc.createElement('canvas');
    cv.width = cv.height = res;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(res, res);
    const d = img.data;
    const r0 = res / 2;
    for (let y = 0; y < res; y++) {
      for (let x = 0; x < res; x++) {
        const nx = (x + 0.5 - r0) / r0;
        const ny = (y + 0.5 - r0) / r0;
        const r = Math.hypot(nx, ny);
        let dx = 0;
        let dy = 0;
        if (r < 1) {
          const k = 0.2 + 0.8 * Math.pow(r, 2.4); // gentle magnification, strong bend at the rim
          dx = -nx * k;
          dy = -ny * k;
        }
        const i = (y * res + x) * 4;
        d[i] = 128 + dx * 127;
        d[i + 1] = 128 + dy * 127;
        d[i + 2] = 128;
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const map = doc.getElementById('liquid-map');
    const disp = doc.getElementById('liquid-disp');
    if (!map || !disp) return false;
    map.setAttribute('href', cv.toDataURL());
    map.setAttribute('width', s);
    map.setAttribute('height', s);
    disp.setAttribute('scale', Math.round(s * 0.36));
    return true;
  }

  const lensState = { x: 0, y: 0, tx: 0, ty: 0, scale: 0, auto: true, lastMove: 0 };

  function initLens() {
    const hero = $('.hero');
    const lens = $('.lens');
    const name = $('.hero__name');
    if (!hero || !lens || !name) return;
    if (matchMedia("(hover: none), (max-width: 1024px)").matches) return; // no glass ball on phones and tablets

    const brands = (navigator.userAgentData && navigator.userAgentData.brands) || [];
    const chromium = brands.some((b) => /Chromium|Google Chrome|Microsoft Edge|Opera|Brave/i.test(b.brand));

    let size = 0;
    let box = { cx: 0, cy: 0, w: 0, h: 0 };
    const firstLine = $('.line--1', name) || name; // drift over "Habiba", never over the intro text
    const measure = () => {
      size = lens.offsetWidth;
      const hr = hero.getBoundingClientRect();
      const nr = firstLine.getBoundingClientRect();
      box = { cx: nr.left - hr.left + nr.width / 2, cy: nr.top - hr.top + nr.height / 2, w: nr.width, h: nr.height };
      if (chromium && buildLensMap(size)) lens.classList.add('is-refract');
    };
    measure();
    lensState.x = lensState.tx = box.cx + box.w * 0.2;
    lensState.y = lensState.ty = box.cy;
    window.addEventListener('resize', () => { clearTimeout(measure.t); measure.t = setTimeout(measure, 200); });

    const render = (stretch = 0, angle = 0) => {
      const s = lensState.scale;
      lens.style.opacity = s > 0.01 ? '1' : '0';
      lens.style.transform =
        `translate3d(${lensState.x - size / 2}px, ${lensState.y - size / 2}px, 0) ` +
        `rotate(${angle}deg) scale(${(1 + stretch) * s}, ${(1 - stretch * 0.8) * s}) rotate(${-angle}deg)`;
    };

    if (!motion) {
      lensState.scale = 1;
      render();
      return;
    }

    if (finePointer) {
      hero.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = hero.getBoundingClientRect();
        lensState.tx = e.clientX - r.left;
        lensState.ty = e.clientY - r.top;
        lensState.auto = false;
        lensState.lastMove = performance.now();
      });
    }

    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);

    gsap.ticker.add(() => {
      if (!visible) return;
      const now = performance.now();
      if (!lensState.auto && now - lensState.lastMove > 3500) lensState.auto = true;
      if (lensState.auto) {
        const t = now / 1000;
        lensState.tx = box.cx + Math.sin(t * 0.42) * box.w * 0.36;
        lensState.ty = box.cy + Math.sin(t * 0.71 + 1.2) * box.h * 0.12;
      }
      const ease = lensState.auto ? 0.04 : 0.13;
      const px = lensState.x;
      const py = lensState.y;
      lensState.x += (lensState.tx - lensState.x) * ease;
      lensState.y += (lensState.ty - lensState.y) * ease;
      const vx = lensState.x - px;
      const vy = lensState.y - py;
      const speed = Math.hypot(vx, vy);
      const stretch = Math.min(speed / 90, 0.22);
      const angle = speed > 0.1 ? (Math.atan2(vy, vx) * 180) / Math.PI : 0;
      render(stretch, angle);
    });
  }

  /* 8. Intro: preloader / page curtain, then hero ------------------------- */
  function heroIn() {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.5 } });
    const chars = $$('.hero__name .c');
    if (chars.length) tl.from(chars, { yPercent: 118, rotate: 6, stagger: 0.05 }, 0);
    const words = $$('[data-split="intro"] .w');
    if (words.length) tl.from(words, { yPercent: 140, stagger: 0.07 }, 0);
    const fades = $$('[data-intro]');
    if (fades.length) tl.from(fades, { y: 28, opacity: 0, stagger: 0.07, duration: 1.2 }, 0.35);
    if ($('.lens')) tl.to(lensState, { scale: 1, duration: 1.6, ease: 'elastic.out(1, 0.55)' }, 0.7);
    return tl;
  }

  function curtainOut() {
    const curtain = $('.curtain');
    const tl = gsap.timeline();
    if (!curtain || !html.classList.contains('is-entering')) return tl;
    tl.set(curtain, { scaleY: 1, transformOrigin: '50% 0%' })
      .add(() => html.classList.remove('is-entering'))
      .to(curtain, { scaleY: 0, duration: 1, ease: 'expo.inOut' });
    return tl;
  }

  function intro() {
    const pre = $('.preloader');
    const firstVisit = isHome && pre && !html.classList.contains('is-returning');
    markVisited();

    if (!firstVisit) {
      if (pre) pre.remove();
      const tl = gsap.timeline();
      tl.add(curtainOut(), 0).add(heroIn(), 0.45);
      return;
    }

    if (lenis) lenis.stop();
    window.scrollTo(0, 0);
    const count = $('.preloader__count', pre);
    const bar = $('.preloader__bar', pre);
    const stack = $('.preloader__stack', pre);
    const steps = stack ? stack.children.length : 0;
    const counter = { v: 0 };
    const tl = gsap.timeline();
    tl.to(counter, {
      v: 100,
      duration: 1.6,
      ease: 'power3.inOut',
      onUpdate: () => { if (count) count.textContent = String(Math.round(counter.v)).padStart(3, '0'); },
    }, 0)
      .to(bar, { scaleX: 1, duration: 1.6, ease: 'power3.inOut' }, 0);
    if (stack && steps > 1) {
      for (let i = 1; i < steps; i++) {
        tl.to(stack, { yPercent: (-100 / steps) * i, duration: 0.6, ease: 'expo.inOut' }, 0.1 + i * 0.4);
      }
    }
    tl.to(pre, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 1.75)
      .add(() => { pre.remove(); if (lenis) lenis.start(); })
      .add(heroIn(), 2.05);
  }

  /* 9. Scroll choreography -------------------------------------------------- */
  function initScrollFX() {
    // fade-up reveals
    $$('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 60, opacity: 0, duration: 1.3, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    // words rising from masks
    $$('[data-split="words"]').forEach((el) => {
      const words = splitWords(el);
      gsap.from(words, {
        yPercent: 140, duration: 1.3, ease: 'expo.out', stagger: 0.06,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    // characters rising (footer name etc.)
    $$('[data-split="chars"]').forEach((el) => {
      const chars = splitChars(el);
      gsap.from(chars, {
        yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.035,
        scrollTrigger: { trigger: el, start: 'top 95%', once: true },
      });
    });

    // statement: words light up as you read
    $$('[data-fill]').forEach((el) => {
      const words = splitWords(el, false);
      gsap.fromTo(words, { opacity: 0.14 }, {
        opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true },
      });
    });

    // count-ups
    $$('[data-count]').forEach((el) => {
      const end = parseFloat(el.dataset.count);
      const node = el.firstChild;
      if (!node || node.nodeType !== 3 || Number.isNaN(end)) return;
      const pad = node.nodeValue.trim().length;
      const o = { v: 0 };
      node.nodeValue = '0'.padStart(pad, '0');
      gsap.to(o, {
        v: end, duration: 1.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onUpdate: () => { node.nodeValue = String(Math.round(o.v)).padStart(pad, '0'); },
      });
    });

    // hero: the name pulls apart as you leave
    if ($('.hero')) {
      const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero__name .line--1', { xPercent: -6, ease: 'none', scrollTrigger: st });
      gsap.to('.hero__name .line--2', { xPercent: 5, ease: 'none', scrollTrigger: { ...st } });
      gsap.to('.hero__name .line--3', { xPercent: -3, ease: 'none', scrollTrigger: { ...st } });
      gsap.to('.hero__blob', { yPercent: 35, ease: 'none', scrollTrigger: { ...st } });
    }

    const mm = gsap.matchMedia();

    // work cards stack and recede
    mm.add('(min-width: 761px)', () => {
      const cards = $$('.card');
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const st = {
          trigger: next,
          start: 'top bottom',
          end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
          scrub: true,
          invalidateOnRefresh: true,
        };
        gsap.to(card, { scale: 0.9, ease: 'none', scrollTrigger: st });
        const shade = $('.card__shade', card);
        if (shade) gsap.to(shade, { opacity: 0.55, ease: 'none', scrollTrigger: { ...st } });
      });
    });

    // pinned horizontal tracks (web showcase)
    mm.add('(min-width: 761px)', () => {
      $$('[data-hscroll]').forEach((pin) => {
        const track = $('[data-hscroll-track]', pin);
        if (!track) return;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
      });
    });

    // approach steps rise in sequence
    const steps = $$('.step');
    if (steps.length) {
      gsap.from(steps, {
        y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: steps[0].parentElement, start: 'top 85%', once: true },
      });
    }

    // case-study cover zooms out as it enters
    $$('.case-cover__frame .stage, .case-cover__frame .shot__img').forEach((el) => {
      gsap.fromTo(el, { scale: 1.18 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: el.closest('.case-cover__frame'), start: 'top bottom', end: 'bottom bottom', scrub: true },
      });
    });

    // gallery: images drift slightly inside their frames
    $$('.gallery figure .stage').forEach((el) => {
      gsap.fromTo(el, { yPercent: -5, scale: 1.1 }, {
        yPercent: 5, ease: 'none',
        scrollTrigger: { trigger: el.closest('figure'), start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  }

  /* 10. Cursor --------------------------------------------------------------- */
  function initCursor() {
    const cursor = $('.cursor');
    if (!cursor || !finePointer) return;
    const label = $('.cursor__label', cursor);
    html.classList.add('has-cursor');
    gsap.set(cursor, { x: -100, y: -100 });
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
    window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
    doc.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cursor], a, button');
      cursor.classList.remove('is-link', 'is-label');
      if (!t) return;
      if (t.dataset.cursor) {
        label.textContent = t.dataset.cursor;
        cursor.classList.add('is-label');
      } else {
        cursor.classList.add('is-link');
      }
    });
    html.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
    html.addEventListener('mouseenter', () => cursor.classList.remove('is-hidden'));
  }

  /* 11. Magnetic buttons ---------------------------------------------------- */
  function initMagnetic() {
    if (!finePointer) return;
    $$('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.4)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  /* 12. Delivery index hover preview --------------------------------------- */
  function initPreview() {
    const list = $('.index');
    const preview = $('.preview');
    if (!list || !preview || !finePointer) return;
    const track = $('.preview__track', preview);
    const rows = $$('.index__row', list);
    gsap.set(preview, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.7, ease: 'power3' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.7, ease: 'power3' });
    let warmed = false;
    list.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); });
    rows.forEach((row, n) => {
      const i = row.dataset.i ? Number(row.dataset.i) : n;
      row.addEventListener('pointerenter', () => {
        track.style.transform = `translateY(${-i * 100}%)`;
        preview.classList.add('is-visible');
        if (!warmed) { warmed = true; $$('.shot[data-src]', preview).forEach(loadShot); }
      });
    });
    list.addEventListener('pointerleave', () => preview.classList.remove('is-visible'));
  }

  /* 13. Marquee reacts to scroll speed and direction ------------------------ */
  function initMarquee() {
    if (!lenis) return;
    const anims = $$('.marquee__inner')
      .map((el) => (el.getAnimations ? el.getAnimations()[0] : null))
      .filter(Boolean);
    if (!anims.length) return;
    anims.forEach((a) => { a.currentTime = 1e7; });
    let boost = 0;
    let dir = 1;
    lenis.on('scroll', (e) => {
      boost = Math.min(Math.abs(e.velocity) * 0.18, 6);
      if (e.direction) dir = e.direction;
    });
    gsap.ticker.add(() => {
      boost *= 0.93;
      const rate = (1 + boost) * dir;
      anims.forEach((a) => { if (Math.abs(a.playbackRate - rate) > 0.01) a.playbackRate = rate; });
    });
  }

  /* 14. Page transitions ---------------------------------------------------- */
  function initTransitions() {
    const curtain = $('.curtain');
    if (!curtain) return;
    doc.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page (anchors handled elsewhere)
      e.preventDefault();
      if (lenis) lenis.stop();
      gsap.timeline({ onComplete: () => { location.href = url.href; } })
        .set(curtain, { transformOrigin: '50% 100%', scaleY: 0 })
        .to(curtain, { scaleY: 1, duration: 0.75, ease: 'expo.inOut' });
    });
    window.addEventListener('pageshow', (e) => {
      if (!e.persisted) return;
      gsap.set(curtain, { scaleY: 0 });
      html.classList.remove('is-entering');
      if (lenis) lenis.start();
    });
  }

  /* 15. Before / after compare --------------------------------------------- */
  function initCompare() {
    $$('.compare').forEach((c) => {
      const input = $('input', c);
      if (!input) return;
      const set = () => c.style.setProperty('--pos', `${input.value}%`);
      input.addEventListener('input', set);
      set();
    });
  }

  /* 17. Horizontal scroller (brand websites) -------------------------------- */
  function initHScroll() {
    $$('[data-hs]').forEach((track) => {
      const controls = track.parentElement.querySelector('[data-hs-controls]');
      const bar = controls && $('.hs-progress span', controls);
      const prev = controls && $('[data-hs-prev]', controls);
      const next = controls && $('[data-hs-next]', controls);
      const max = () => Math.max(1, track.scrollWidth - track.clientWidth);
      const update = () => {
        const p = track.scrollLeft / max();
        if (bar) bar.style.transform = `scaleX(${Math.max(0.08, Math.min(1, p))})`;
        if (prev) prev.disabled = track.scrollLeft < 4;
        if (next) next.disabled = track.scrollLeft > max() - 4;
      };
      const step = () => {
        const c = track.firstElementChild;
        return c ? c.getBoundingClientRect().width + 24 : track.clientWidth * 0.8;
      };
      if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
      if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
      track.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();

      // drag to scroll with a mouse (touch and trackpads scroll natively)
      let down = false;
      let moved = false;
      let startX = 0;
      let startLeft = 0;
      track.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
      });
      window.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('is-dragging'); }
        if (moved) track.scrollLeft = startLeft - dx;
      });
      window.addEventListener('pointerup', () => {
        if (!down) return;
        down = false;
        requestAnimationFrame(() => track.classList.toggle('is-dragging', false));
      });
      track.addEventListener('click', (e) => {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      }, true);
      track.addEventListener('dragstart', (e) => e.preventDefault());
    });
  }

  /* 18. Touch devices: brand mockups scroll by themselves on the home page ---- */
  function initAutoScroll() {
    if (reduceMotion || !matchMedia('(hover: none)').matches) return;
    const imgs = $$('.web-show .browser2__view img, .web-show .phone--scroll .phone__screen > img.screen');
    if (!imgs.length) return;
    const measure = (img) => {
      const dist = Math.max(0, img.offsetHeight - img.parentElement.clientHeight);
      img.style.setProperty('--dist', `${dist}px`);
      img.style.setProperty('--dur', `${Math.min(22, Math.max(8, dist / 90)).toFixed(1)}s`);
    };
    imgs.forEach((img) => {
      if (img.complete && img.naturalHeight) measure(img);
      else img.addEventListener('load', () => measure(img), { once: true });
    });
    window.addEventListener('resize', () => imgs.forEach(measure));
    // only animate the cards that are on screen
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.style.setProperty('--play', e.isIntersecting ? 'running' : 'paused'));
    }, { rootMargin: '0px 120px' });
    $$('.web-show .webcard').forEach((c) => io.observe(c));
  }

  /* 16. Project filters --------------------------------------------------- */
  function initFilters() {
    const buttons = $$('.filters [data-filter]');
    if (!buttons.length) return;
    const items = $$('.index li[data-type]');
    buttons.forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.filter;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      items.forEach((li) => { li.hidden = f !== 'all' && li.dataset.type !== f; });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }));
  }

  /* Boot ----------------------------------------------------------------------- */
  fillConfig();
  initCompare();
  initFilters();
  initHScroll();
  initAutoScroll();
  initShots();
  initThemes();

  if (!motion) {
    html.classList.add('no-motion');
    html.classList.remove('is-entering');
    const pre = $('.preloader');
    if (pre) pre.remove();
    markVisited();
    initMenu();
    initAnchors();
    initNav();
    initLens();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  initSmoothScroll();
  initMenu();
  initAnchors();
  initNav();

  const heroName = $$('.hero__name [data-split="hero"]');
  heroName.forEach(splitChars);
  $$('[data-split="intro"]').forEach((el) => splitWords(el));

  initLens();
  initScrollFX();
  initCursor();
  initMagnetic();
  initPreview();
  initMarquee();
  initTransitions();
  intro();

  const refresh = () => ScrollTrigger.refresh();
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(refresh);
  window.addEventListener('load', () => {
    refresh();
    if (location.hash.length > 1) {
      const t = doc.getElementById(location.hash.slice(1));
      if (t) requestAnimationFrame(() => scrollToTarget(t, true));
    }
  });
})();
