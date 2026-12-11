import { gsap, ScrollTrigger, SplitText, env, $, $$, pointer, clamp, lenis } from './core';
import { shop } from '../data';

/* ---------- Sound (synthesised, off by default) ---------- */
let ctx: AudioContext | null = null;
export const sound = { on: false };
function ac() { if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)(); return ctx; }
function noise(t0: number, dur: number, freq: number, gain: number) {
  const c = ac(); const len = Math.floor(c.sampleRate * dur); const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
  const g = c.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(c.destination); src.start(t0);
}
export function shutter() { if (!sound.on) return; const c = ac(); const t = c.currentTime; noise(t, .05, 2400, .5); noise(t + .07, .07, 1500, .4); }
export function tick() {
  if (!sound.on) return; const c = ac(); const o = c.createOscillator(); const g = c.createGain();
  o.frequency.value = 1900; o.type = 'sine'; g.gain.setValueAtTime(.05, c.currentTime); g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + .05);
  o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + .06);
}
export function initSound() {
  const b = $('[data-sound]'); if (!b) return;
  b.addEventListener('click', () => {
    sound.on = !sound.on; b.textContent = sound.on ? 'Sound on' : 'Sound off'; b.setAttribute('aria-pressed', String(sound.on));
    if (sound.on) { ac().resume(); shutter(); }
  });
}

/* ---------- Theme ---------- */
export function initTheme() {
  $('[data-theme-toggle]')?.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('blumeberg-theme', root.dataset.theme); } catch {}
    tick();
    dispatchEvent(new Event('themechange'));
  });
}
export const isDark = () => getComputedStyle(document.documentElement).colorScheme.includes('dark');

/* ---------- Clock and open status (London) ---------- */
export function londonNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value || '';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return { h: +get('hour') % 24, m: +get('minute'), day: days.indexOf(get('weekday')), label: `${get('hour')}:${get('minute')}` };
}
export function openState() {
  const n = londonNow(); const idx = (n.day + 6) % 7; // Monday first in data
  const d = shop.hours[idx]; const t = n.h + n.m / 60;
  const fmt = (x: number) => `${Math.floor(x)}:${String(Math.round((x % 1) * 60)).padStart(2, '0')}`;
  if (d.open !== null && t >= d.open && t < d.close!) return { open: true, text: `Open until ${fmt(d.close!)}`, idx };
  return { open: false, text: 'Closed now', idx };
}
export function initClock() {
  const c = $('[data-clock]'); const s = $('[data-status]');
  const run = () => {
    const n = londonNow(); const o = openState();
    if (c) c.textContent = `London ${n.label}`;
    if (s) { s.textContent = o.text; s.classList.toggle('is-open', o.open); }
    $$('[data-open-text]').forEach((e) => (e.textContent = o.text));
  };
  run(); setInterval(run, 15000);
}

/* ---------- Header: hide on fast scroll down, frost, progress ---------- */
export function initHeader() {
  const h = $('#hdr'); const bar = $('.hdr__progress');
  let last = 0;
  const upd = () => {
    const y = scrollY; const max = document.documentElement.scrollHeight - innerHeight;
    h.classList.toggle('is-frost', y > 60);
    if (!document.body.classList.contains('menu-open') && !document.body.classList.contains('panel-open')) h.classList.toggle('is-hidden', y > last + 6 && y > 300);
    if (y < last - 4) h.classList.remove('is-hidden');
    last = y;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  addEventListener('scroll', upd, { passive: true }); upd();
}

/* ---------- Mobile menu (circle wipe from the button) ---------- */
export function initMenu() {
  const b = $('[data-burger]'); const m = $('#menu');
  let open = false;
  const set = (v: boolean) => {
    open = v; b.setAttribute('aria-expanded', String(v)); document.body.classList.toggle('menu-open', v);
    if (v) { m.hidden = false; lenis?.stop(); gsap.fromTo(m, { clipPath: 'circle(0% at calc(100% - 36px) 36px)' }, { clipPath: 'circle(150% at calc(100% - 36px) 36px)', duration: env.reduced ? .2 : .9, ease: 'architect' }); gsap.from($$('#menu nav a'), { yPercent: 60, opacity: 0, duration: .9, ease: 'settle', stagger: .06, delay: .2 }); }
    else { lenis?.start(); gsap.to(m, { clipPath: 'circle(0% at calc(100% - 36px) 36px)', duration: env.reduced ? .2 : .7, ease: 'architect', onComplete: () => { m.hidden = true; } }); }
  };
  b.addEventListener('click', () => set(!open));
  m.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { set(false); b.focus(); } });
}

/* ---------- Cursor: viewfinder brackets ---------- */
export function initCursor() {
  if (!env.finePointer || env.reduced) return;
  document.documentElement.classList.add('has-cursor');
  const c = $('.cursor'); const fr = $('.cursor__frame'); const dot = $('.cursor__dot'); const lab = $('.cursor__label');
  let fx = pointer.x, fy = pointer.y, tw = 34, th = 34, w = 34, h = 34, target: HTMLElement | null = null;
  const setDot = gsap.quickSetter(dot, 'css') as any;
  gsap.ticker.add(() => {
    let tx = pointer.x, ty = pointer.y;
    if (target && target.isConnected) {
      const r = target.getBoundingClientRect(); tx = r.left + r.width / 2 + (pointer.x - r.left - r.width / 2) * .12; ty = r.top + r.height / 2 + (pointer.y - r.top - r.height / 2) * .12;
      tw = r.width + 14; th = r.height + 12;
    } else { tw = 34; th = 34; }
    fx += (tx - fx) * .22; fy += (ty - fy) * .22; w += (tw - w) * .2; h += (th - h) * .2;
    fr.style.transform = `translate(${fx}px, ${fy}px) translate(-50%, -50%)`; fr.style.width = w + 'px'; fr.style.height = h + 'px';
    lab.style.left = fx + 'px'; lab.style.top = fy + 'px';
    setDot({ x: pointer.x, y: pointer.y });
  });
  fr.style.transition = 'opacity .3s';
  document.addEventListener('pointerover', (e) => {
    const el = (e.target as HTMLElement).closest('[data-cursor], a, button, [role="button"], label, input[type="range"]') as HTMLElement | null;
    if (!el) { target = null; c.classList.remove('is-label'); return; }
    const l = el.getAttribute('data-cursor');
    if (l) { target = null; lab.textContent = l; c.classList.add('is-label'); }
    else { c.classList.remove('is-label'); target = el.matches('.btn, .chip, .hdr__nav a, [data-roll], .tool, .switch, .arrow, .panel__close, .hero__filter button, .hdr__logo') ? el : null; }
  });
  document.addEventListener('pointerdown', () => c.classList.add('is-down'));
  document.addEventListener('pointerup', () => c.classList.remove('is-down'));
  document.addEventListener('mouseleave', () => (c.style.opacity = '0'));
  document.addEventListener('mouseenter', () => (c.style.opacity = '1'));
}
export function cursorLabel(text: string | null) {
  const c = $('.cursor'); if (!c) return; const lab = $('.cursor__label');
  if (text) { lab.textContent = text; c.classList.add('is-label'); } else c.classList.remove('is-label');
}

/* ---------- Grain baked once ---------- */
export function initGrain() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 160; const g = cv.getContext('2d')!;
  const d = g.createImageData(160, 160); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0); document.documentElement.style.setProperty('--grain', `url(${cv.toDataURL()})`);
}

// Halftone tile laid over every photo: dots grow toward the bottom right like a printed shadow. Baked once.
export function initHalftone() {
  const W = 600, H = 750, GAP = 13; const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d')!;
  g.fillStyle = 'rgba(12, 14, 16, .9)'; g.beginPath();
  for (let y = 0, row = 0; y < H + GAP; y += GAP * .866, row++) for (let x = row % 2 ? GAP / 2 : 0; x < W + GAP; x += GAP) {
    const v = clamp((x / W) * .5 + (y / H) * .8 - .62, 0, 1); const rad = Math.pow(v / .68, 1.15) * GAP * .56;
    if (rad < .5) continue; g.moveTo(x + rad, y); g.arc(x, y, rad, 0, 6.2832);
  }
  g.fill(); document.documentElement.style.setProperty('--halftone', `url(${cv.toDataURL()})`);
}

/* ---------- Per-page interactive bits ---------- */
export function rollLabels(root: ParentNode = document) {
  $$('[data-roll]', root).forEach((a) => { if (a.querySelector('.roll')) return; const t = a.textContent!.trim(); a.innerHTML = `<span class="roll">${t}</span><span class="roll" aria-hidden="true">${t}</span>`; });
}
export function magnets(root: ParentNode) {
  $$('.btn, [data-magnet]', root).forEach((b) => {
    b.addEventListener('pointerenter', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); b.style.setProperty('--s', String(Math.ceil(Math.hypot(r.width, r.height) / 5))); tick(); });
    b.addEventListener('pointerleave', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); });
    if (!env.finePointer || env.reduced) return;
    const xTo = gsap.quickTo(b, 'x', { duration: .6, ease: 'elastic.out(1,.4)' }); const yTo = gsap.quickTo(b, 'y', { duration: .6, ease: 'elastic.out(1,.4)' });
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); xTo(clamp((e.clientX - r.left - r.width / 2) * .3, -18, 18)); yTo(clamp((e.clientY - r.top - r.height / 2) * .4, -14, 14)); });
    b.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}
export function glints(root: ParentNode) {
  $$('.glint', root).forEach((g) => {
    const p = g.parentElement!; p.addEventListener('pointermove', (e) => { const r = p.getBoundingClientRect(); g.style.setProperty('--gx', e.clientX - r.left + 'px'); g.style.setProperty('--gy', e.clientY - r.top + 'px'); });
  });
}
export function tilts(root: ParentNode) {
  if (!env.finePointer || env.reduced) return;
  $$('[data-tilt]', root).forEach((card) => {
    const t = card.querySelector('.kcard__tilt, .ph') as HTMLElement || card;
    card.addEventListener('pointermove', (e) => { const r = card.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5; const y = (e.clientY - r.top) / r.height - .5; t.style.setProperty('--ry', x * 12 + 'deg'); t.style.setProperty('--rx', -y * 10 + 'deg'); });
    card.addEventListener('pointerleave', () => { t.style.setProperty('--ry', '0deg'); t.style.setProperty('--rx', '0deg'); });
  });
}
// photos drift under the pointer
export function drift(root: ParentNode) {
  if (!env.finePointer || env.reduced) return;
  $$('[data-drift]', root).forEach((el) => {
    const inn = el.querySelector('.ph-in') as HTMLElement; if (!inn) return;
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); gsap.to(inn, { '--px': ((e.clientX - r.left) / r.width - .5) * -24 + 'px', '--py': ((e.clientY - r.top) / r.height - .5) * -24 + 'px', duration: .9, ease: 'settle' }); });
    el.addEventListener('pointerleave', () => gsap.to(inn, { '--px': '0px', '--py': '0px', duration: 1.2, ease: 'settle' }));
  });
}

/* ---------- Reveals ---------- */
const kinds: Record<string, gsap.TweenVars> = {
  up: { y: 60 }, down: { y: -60 }, left: { x: -80 }, right: { x: 80 },
  grow: { scale: .86 }, growUp: { scale: .9, y: 50, transformOrigin: '50% 100%' }, rise: { y: 120, rotate: 3 },
  dropTilt: { y: -80, rotate: -6 }, flipIn: { rotateX: -70, transformPerspective: 900, transformOrigin: '50% 0%' },
  blur: { filter: 'blur(14px)', scale: 1.04 },
};
const clips: Record<string, string> = { clipL: 'inset(0 100% 0 0)', clipR: 'inset(0 0 0 100%)', clipB: 'inset(100% 0 0 0)', clipUp: 'inset(0 0 100% 0)', circle: 'circle(0% at 50% 60%)' };

export function reveals(root: HTMLElement) {
  // Split headings: masked lines rise
  $$('[data-split]', root).forEach((el) => {
    if (env.reduced) return;
    const mode = el.dataset.split || 'lines';
    const st = SplitText.create(el, { type: mode === 'chars' ? 'lines,chars' : 'lines', mask: 'lines', linesClass: 'line', charsClass: 'char', aria: 'auto' } as any);
    const targets = mode === 'chars' ? st.chars : st.lines;
    gsap.from(targets, {
      yPercent: 112, rotate: mode === 'chars' ? 8 : 2.5, transformOrigin: '0 100%', duration: 1.15, ease: 'settle', stagger: mode === 'chars' ? .022 : .09,
      scrollTrigger: el.hasAttribute('data-now') ? undefined : { trigger: el, start: 'top 88%', once: true },
      delay: el.hasAttribute('data-now') ? +(el.dataset.delay || .1) : 0,
      onComplete: () => { $$('em', el).forEach((e) => gsap.fromTo(e, { color: 'var(--ink)' }, { color: 'var(--accent)', duration: .8, ease: 'quiet' })); },
    });
  });
  // Words surface from blur
  $$('[data-words]', root).forEach((el) => {
    if (env.reduced) return;
    const st = SplitText.create(el, { type: 'words', aria: 'auto' } as any);
    gsap.from(st.words, { opacity: 0, y: 14, filter: env.lowPower ? 'none' : 'blur(6px)', duration: .9, ease: 'settle', stagger: .025, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  // Named-direction reveals, siblings staggered
  const groups = new Map<Element, HTMLElement[]>();
  $$('[data-r]', root).forEach((el) => { const p = el.parentElement!; if (!groups.has(p)) groups.set(p, []); groups.get(p)!.push(el); });
  groups.forEach((els) => {
    els.forEach((el, i) => {
      const k = el.dataset.r!;
      if (env.reduced) { gsap.set(el, { opacity: 1 }); return; }
      const delay = (i % 6) * .09;
      const trig = { trigger: el, start: 'top 90%', once: true };
      if (k === 'dots') {
        // halftone reveal: the block arrives as a field of dots that swell until they join up
        gsap.set(el, { opacity: 1 }); el.classList.add('dotmask');
        gsap.fromTo(el, { '--d': 0 }, { '--d': 1, duration: 1.5, ease: 'quiet', delay, scrollTrigger: trig, onComplete: () => { el.classList.remove('dotmask'); el.style.removeProperty('--d'); } });
      } else if (clips[k]) {
        gsap.set(el, { opacity: 1 });
        const inner = el.querySelector('.ph-in');
        gsap.fromTo(el, { clipPath: clips[k] }, { clipPath: k === 'circle' ? 'circle(75% at 50% 50%)' : 'inset(0 0% 0 0%)', duration: 1.25, ease: 'architect', delay, scrollTrigger: trig, clearProps: 'clipPath' });
        if (inner) gsap.fromTo(inner, { '--zoom': 1.3 }, { '--zoom': 1, duration: 1.7, ease: 'settle', delay, scrollTrigger: trig, clearProps: '--zoom' });
      } else {
        const ease = k === 'dropTilt' ? 'back.out(1.4)' : 'settle';
        gsap.fromTo(el, { opacity: 0, ...kinds[k] }, { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, filter: 'blur(0px)', duration: 1.1, ease, delay, scrollTrigger: trig, clearProps: 'filter' });
      }
    });
  });
  // Parallax
  if (!env.reduced) $$('[data-parallax]', root).forEach((el) => {
    // scroll parallax: each marked block travels at its own speed, so layers slide past one another
    const f = +(el.dataset.parallax || .1);
    gsap.fromTo(el, { y: f * 300 }, { y: -f * 300, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // Kinetic section heads: the type stretches out to full width as it scrolls into place
  if (!env.reduced) $$('[data-kin]', root).forEach((el) => {
    gsap.fromTo(el, { '--kin': 62 }, { '--kin': 112, ease: 'none', scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 48%', scrub: .6 } });
  });
  // Ghost words behind page heads slide sideways and lag the scroll
  if (!env.reduced) $$('[data-ghost]', root).forEach((el) => {
    gsap.fromTo(el, { xPercent: 0, y: 0 }, { xPercent: -18, y: 240, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
  });
  // Hairlines
  $$('[data-line]', root).forEach((el) => { gsap.fromTo(el, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 1.4, ease: 'architect', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }); });
  // Count-ups (final value stays in the HTML)
  $$('[data-count]', root).forEach((el) => {
    const end = +el.dataset.count!; const dec = +(el.dataset.dec || 0); const suf = el.dataset.suffix || ''; const o = { v: 0 };
    if (env.reduced) return;
    el.textContent = (0).toFixed(dec) + suf;
    gsap.to(o, { v: end, duration: 2, ease: 'settle', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = o.v.toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf) });
  });
  // Soft filter bands: images sharpen as they reach centre
  if (!env.reduced && !env.lowPower) $$('[data-soft]', root).forEach((el) => {
    const inner = el.querySelector('.ph-in');
    gsap.fromTo(inner, { filter: 'blur(8px) saturate(.5)' }, { filter: 'blur(0px) saturate(1)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center 60%', scrub: true } });
  });
}

/* Velocity marquee */
export function marquee(el: HTMLElement) {
  const inn = el.querySelector('.marquee__in') as HTMLElement; inn.innerHTML += inn.innerHTML;
  if (env.reduced) return () => {};
  let x = 0, dir = -1, hover = 1, vis = false;
  const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting)); io.observe(el);
  el.addEventListener('pointerenter', () => gsap.to({ v: hover }, { v: .2, duration: .6, onUpdate() { hover = this.targets()[0].v; } }));
  el.addEventListener('pointerleave', () => gsap.to({ v: hover }, { v: 1, duration: .8, onUpdate() { hover = this.targets()[0].v; } }));
  const fn = (_t: number, dt: number) => {
    if (!vis) return; const v = lenis ? lenis.velocity : 0; if (Math.abs(v) > .5) dir = v > 0 ? -1 : 1;
    x += (dir * (1.1 + Math.abs(v) * .35) * hover * dt) / 16; const w = inn.scrollWidth / 2; if (x < -w) x += w; if (x > 0) x -= w;
    inn.style.transform = `translate3d(${x}px,0,0) skewX(${clamp(-v * .4, -8, 8)}deg)`;
  };
  gsap.ticker.add(fn); return () => { gsap.ticker.remove(fn); io.disconnect(); };
}

export function refreshSoon() { requestAnimationFrame(() => ScrollTrigger.refresh()); }


/* ---------- Cursor parallax: anything with data-pan shifts by that many pixels with (or against) the cursor ---------- */
export function pans(root: ParentNode) {
  if (!env.finePointer || env.reduced) return () => {};
  const els = $$('[data-pan]', root).map((el) => ({ el, d: +el.dataset.pan!, x: 0, y: 0 }));
  if (!els.length) return () => {};
  const fn = () => {
    els.forEach((o) => {
      const tx = pointer.moved ? pointer.nx * o.d : 0, ty = pointer.moved ? pointer.ny * o.d * .7 : 0;
      if (Math.abs(tx - o.x) < .01 && Math.abs(ty - o.y) < .01) return;
      o.x += (tx - o.x) * .07; o.y += (ty - o.y) * .07;
      o.el.style.translate = o.x.toFixed(2) + 'px ' + o.y.toFixed(2) + 'px';
    });
  };
  gsap.ticker.add(fn); return () => gsap.ticker.remove(fn);
}

/* ---------- Kinetic type: letters of a page title widen and thicken under the cursor ---------- */
export function kinetic(root: ParentNode) {
  if (!env.finePointer || env.reduced) return () => {};
  const heads = $$('[data-kinetic]', root); if (!heads.length) return () => {};
  const state = new Map<HTMLElement, number>();
  const fn = () => {
    heads.forEach((h) => {
      const hr = h.getBoundingClientRect(); if (hr.bottom < -100 || hr.top > innerHeight + 100) return;
      const near = pointer.moved && pointer.y > hr.top - 160 && pointer.y < hr.bottom + 160;
      const chars = $$('.char', h); if (!chars.length) return;
      const rects = chars.map((c) => c.getBoundingClientRect());
      chars.forEach((c, i) => {
        const r = rects[i]; const d = Math.hypot(pointer.x - (r.left + r.width / 2), (pointer.y - (r.top + r.height / 2)) * .6);
        const t = near ? clamp(1 - d / 260, 0, 1) : 0; const prev = state.get(c) || 0; const v = prev + (t * t - prev) * .14;
        if (v < .002 && prev < .002) return;
        state.set(c, v);
        c.style.fontStretch = (112 - v * 36).toFixed(1) + '%'; c.style.fontWeight = String(Math.round(640 + v * 260)); c.style.color = v > .02 ? 'color-mix(in oklab, var(--accent) ' + Math.round(v * 100) + '%, currentColor)' : '';
      });
    });
  };
  gsap.ticker.add(fn); return () => gsap.ticker.remove(fn);
}

/* ---------- Halftone field: a grid of dots whose size follows a slow wave and swells around the cursor ---------- */
export function halftoneField(cv: HTMLCanvasElement) {
  const g = cv.getContext('2d'); if (!g) return () => {};
  let W = 0, H = 0, dpr = 1, vis = true, t = 0, mx = -999, my = -999, left = 0, top = 0, ink = '#000';
  const GAP = env.mobile ? 15 : 19;
  const draw = (dt: number) => {
    t += dt; const br = cv.getBoundingClientRect(); left = br.left; top = br.top;
    const tx = pointer.moved ? pointer.x - left : -999, ty = pointer.moved ? pointer.y - top : -999;
    mx += (tx - mx) * .14; my += (ty - my) * .14;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = ink;
    const cx = W / 2, cy = H / 2, maxD = Math.hypot(cx, cy);
    g.beginPath();
    for (let y = GAP / 2, row = 0; y < H; y += GAP * .866, row++) {
      for (let x = (row % 2 ? GAP / 2 : 0) + GAP / 2; x < W; x += GAP) {
        // shading: darker toward the corners, a slow diagonal wave, and a swell around the cursor
        const edge = Math.hypot(x - cx, y - cy) / maxD;
        const wave = .5 + .5 * Math.sin(x * .006 + y * .011 - t * .7);
        const dm = Math.hypot(x - mx, y - my); const near = dm < 240 ? 1 - dm / 240 : 0;
        const v = edge * edge * edge * .9 + wave * edge * .22 + near * near * .55;
        const rad = Math.min(GAP * .5, v * GAP * .5);
        if (rad < .4) continue;
        g.moveTo(x + rad, y); g.arc(x, y, rad, 0, 6.2832);
      }
    }
    g.fill();
  };
  const size = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 1.5); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ink = getComputedStyle(cv).color; draw(0); };
  const ro = new ResizeObserver(size); ro.observe(cv);
  const mo = new MutationObserver(() => { requestAnimationFrame(() => { ink = getComputedStyle(cv).color; draw(0); }); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting)); io.observe(cv);
  const off = () => { ro.disconnect(); io.disconnect(); mo.disconnect(); };
  if (env.reduced || env.lowPower) return off;
  let acc = 0;
  const fn = (_t: number, dms: number) => { if (!vis || document.hidden) return; acc += dms; if (acc < 32) return; draw(acc / 1000); acc = 0; };
  gsap.ticker.add(fn); return () => { gsap.ticker.remove(fn); off(); };
}
