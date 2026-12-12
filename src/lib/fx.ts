import { setCovered, onCovered, perf, onTier } from './perf';
import { gsap, ScrollTrigger, SplitText, env, $, $$, pointer, clamp, lenis, fontsReady, scrollPos, place, spot, mainBottom, footerSeen } from './core';
import { shop } from '../data';

/* ---------- Sound (synthesised, on by default) ----------
   Browsers only let audio start after a real gesture (click, tap or key), so the AudioContext is created and resumed
   on the visitor's first one. Until then sounds are skipped silently, never queued. A visitor who turns sound off
   keeps that choice (localStorage). */
let ctx: AudioContext | null = null, out: GainNode | null = null;
const SOUND_KEY = 'blumeberg-sound';
export const sound = { on: (() => { try { return localStorage.getItem(SOUND_KEY) !== 'off'; } catch { return true; } })() };
function unlock() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || (window as any).webkitAudioContext)(); } catch { return; }
    out = ctx.createGain(); out.gain.value = .6; out.connect(ctx.destination);
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
/* null until the first gesture has started audio */
function ac() { return ctx && out && ctx.state === 'running' ? ctx : null; }
function noise(c: AudioContext, t0: number, dur: number, freq: number, gain: number) {
  const len = Math.floor(c.sampleRate * dur); const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
  const g = c.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(out!); src.start(t0);
}
export function shutter() { const c = sound.on && ac(); if (!c) return; const t = c.currentTime; noise(c, t, .05, 2400, .5); noise(c, t + .07, .07, 1500, .4); }
export function tick() {
  const c = sound.on && ac(); if (!c) return; const o = c.createOscillator(); const g = c.createGain();
  o.frequency.value = 1900; o.type = 'sine'; g.gain.setValueAtTime(.05, c.currentTime); g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + .05);
  o.connect(g).connect(out!); o.start(); o.stop(c.currentTime + .06);
}
export function initSound() {
  const b = $('[data-sound]');
  const show = () => { if (!b) return; b.textContent = sound.on ? 'Sound on' : 'Sound off'; b.setAttribute('aria-pressed', String(sound.on)); };
  show();
  /* first gesture anywhere starts audio (capture phase, so it runs before the click's own sound) */
  const gestures = ['pointerdown', 'keydown', 'touchend', 'click'] as const;
  const first = () => { if (!sound.on) return; unlock(); if (ctx?.state === 'running') gestures.forEach((e) => removeEventListener(e, first, true)); };
  gestures.forEach((e) => addEventListener(e, first, { capture: true, passive: true }));
  b?.addEventListener('click', () => {
    sound.on = !sound.on; show();
    try { localStorage.setItem(SOUND_KEY, sound.on ? 'on' : 'off'); } catch {}
    if (sound.on) { unlock(); ctx?.resume().then(() => shutter()).catch(() => {}); }
  });
}

/* ---------- Theme ---------- */
export function initTheme() {
  $('[data-theme-toggle]')?.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('blumeberg-theme', root.dataset.theme); } catch {}
    const meta = document.querySelector<HTMLMetaElement>('meta[name=theme-color]'); if (meta) meta.content = dark ? '#ECEDEA' : '#121416';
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

/* ---------- Header: always pinned at the top (never hides), frost, progress ---------- */
export function initHeader() {
  const h = $('#hdr'); const bar = $('.hdr__progress');
  let max = 0, lastP = '';
  // the page height is measured when it changes, not on every scroll event (reading it after a style write forces a layout)
  const measure = () => { max = document.documentElement.scrollHeight - innerHeight; };
  new ResizeObserver(measure).observe(document.body); addEventListener('resize', measure); measure();
  const upd = () => {
    const y = scrollPos();
    h.classList.toggle('is-frost', y > 60);
    const p = `scale3d(${max > 4 ? clamp(y / max, 0, 1).toFixed(4) : 0}, 1, 1)`;   // a page only a pixel or two taller than the screen shows no progress
    if (bar && p !== lastP) { bar.style.transform = p; lastP = p; }
  };
  addEventListener('scroll', upd, { passive: true }); upd();
}

/* ---------- Mobile menu (circle wipe from the button) ---------- */
export function initMenu() {
  const b = $('[data-burger]'); const m = $('#menu');
  let open = false, coverT = 0;
  const set = (v: boolean) => {
    open = v; clearTimeout(coverT); if (v) coverT = window.setTimeout(() => open && setCovered(true), env.reduced ? 250 : 950); else setCovered(false); b.setAttribute('aria-expanded', String(v)); document.body.classList.toggle('menu-open', v);
    if (v) { m.hidden = false; lenis?.stop(); gsap.fromTo(m, { clipPath: 'circle(0% at calc(100% - 36px) 36px)' }, { clipPath: 'circle(150% at calc(100% - 36px) 36px)', duration: env.reduced ? .2 : .6, ease: 'architect' }); gsap.from($$('#menu nav a'), { yPercent: 60, opacity: 0, duration: .6, ease: 'settle', stagger: .04, delay: .1 }); }
    else { lenis?.start(); gsap.to(m, { clipPath: 'circle(0% at calc(100% - 36px) 36px)', duration: env.reduced ? .2 : .5, ease: 'architect', onComplete: () => { m.hidden = true; } }); }
  };
  b.addEventListener('click', () => set(!open));
  m.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { set(false); b.focus(); } });
}

/* ---------- Cursor: viewfinder brackets ---------- */
/* ---------- Cursor: a circle that becomes a labelled pill over anything clickable. It is the only cursor on fine pointers. ---------- */
let cursorForced: string | null = null; let cursorSync = () => {};
const cursorWord = (t: Element | null): string | null => {
  const el = t && (t.closest('[data-cursor], a[href], button, [role="button"], input, select, textarea, label, summary, .acc__item, .kcard, [data-ba]') as HTMLElement | null);
  if (!el) return null;
  const d = el.getAttribute('data-cursor'); if (d) return d;
  if (el.matches('[disabled], [aria-disabled="true"]')) return null;
  if (el.matches('input[type="range"]') || el.closest('[data-ba]')) return 'Drag';
  if (el.matches('select')) return 'Choose';
  if (el.matches('input[type="checkbox"], input[type="radio"]')) return 'Select';
  if (el.matches('textarea, input')) return 'Type';
  if (el.matches('label')) return el.querySelector('input[type="checkbox"], input[type="radio"]') ? 'Select' : 'Type';
  if (el.matches('.acc__item')) return el.classList.contains('is-open') ? 'Open' : 'Expand';
  if (el.matches('[data-top]')) return 'Top';
  if (el.matches('[data-close]')) return 'Close';
  if (el.matches('[data-burger]')) return el.getAttribute('aria-expanded') === 'true' ? 'Close' : 'Menu';
  if (el.hasAttribute('aria-expanded')) return el.getAttribute('aria-expanded') === 'true' ? 'Close' : 'Expand';
  if (el.matches('[data-theme-toggle], [data-sound], .switch')) return 'Switch';
  if (el.matches('[data-add]')) return el.getAttribute('aria-pressed') === 'true' ? 'Remove' : 'Add';
  if (el.matches('[data-q="-1"], [data-prev]')) return 'Back';
  if (el.matches('[data-q="1"], [data-next]')) return 'Next';
  if (el.hasAttribute('aria-pressed')) return 'Show';
  if (el.matches('[type="submit"]')) return 'Send';
  if (el.matches('a[href^="tel:"]')) return 'Call';
  if (el.matches('a[href^="mailto:"]')) return 'Email';
  if (el.matches('.hdr__logo')) return 'Home';
  if (el.matches('.kcard')) return 'View';
  if (el.matches('a')) return 'Open';
  return 'Select';
};
export function initCursor() {
  if (!env.finePointer) return;
  document.documentElement.classList.add('has-cursor');
  const c = $('.cursor'); const pill = $('.cursor__pill'); const txt = $('.cursor__text');
  let word: string | null = null, under: Element | null = null, held = false, shown = false, lastHost: HTMLElement | null = null, small = false; const widths: Record<string, number> = {}; fontsReady.then(() => { for (const k in widths) delete widths[k]; word = null; });
  const apply = () => {
    const w = held ? 'Drag' : cursorForced || cursorWord(under);
    // pointerover fires on every element the pointer crosses: the label is only rewritten (and measured) when the word changes,
    // because writing it and reading its width forced a full layout of the page on each crossing
    if (w !== word) {
      if (w) { txt.textContent = w; pill.style.setProperty('--w', (widths[w] ??= Math.ceil(txt.scrollWidth) + 30) + 'px'); c.classList.add('is-label'); }
      else c.classList.remove('is-label');
    }
    word = w;
    // over small targets (links, chips, fields) the pill hangs just below the pointer so it never covers what you are about to press
    const host = w && !held && !cursorForced && under ? (under.closest('[data-cursor], a[href], button, input, select, textarea, label, .acc__item, .kcard, [data-ba]') as HTMLElement | null) : null;
    if (host !== lastHost) { lastHost = host; small = !!host && host.offsetHeight < 120; }
    c.classList.toggle('is-small', !!w && !!host && small);
  };
  cursorSync = apply;
  // The cursor sits exactly on the pointer: its position is written straight from each mouse event, with no easing and no catch-up.
  // Only the shape (circle to pill) is animated.
  const place = (e: PointerEvent) => {
    c.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    if (!shown) { shown = true; c.style.opacity = '1'; }
  };
  document.addEventListener('pointermove', place, { passive: true });
  document.addEventListener('pointerdown', place, { passive: true });
  document.addEventListener('pointerover', (e) => { under = e.target as Element; apply(); }, { passive: true });
  // words that depend on state (Expand or Close, Add or Remove) are re-read after a click
  document.addEventListener('click', () => setTimeout(apply, 60));
  document.addEventListener('pointerdown', (e) => { c.classList.add('is-down'); if ((e.target as Element).closest?.('.hero__canvas')) { held = true; setTimeout(() => { if (held) apply(); }, 160); } });
  addEventListener('pointerup', () => { c.classList.remove('is-down'); if (held) { held = false; apply(); } });
  document.addEventListener('mouseleave', () => { c.style.opacity = '0'; shown = false; });
}
export function cursorLabel(text: string | null) { cursorForced = text; cursorSync(); }

/* ---------- Background texture baked once: soft mottling like uneven paper, a few fibres, and fine still grain. Dark and light marks, so it reads on both themes. ---------- */
export function initTexture() {
  const N = 384; const cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d')!;
  // value noise that repeats at the tile edge, three sizes added together
  const layer = (cells: number) => { const v = new Float32Array(cells * cells); for (let i = 0; i < v.length; i++) v[i] = Math.random(); return (x: number, y: number) => {
    const fx = (x / N) * cells, fy = (y / N) * cells; const x0 = Math.floor(fx), y0 = Math.floor(fy); let tx = fx - x0, ty = fy - y0; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
    const at = (i: number, j: number) => v[((j + cells) % cells) * cells + ((i + cells) % cells)];
    return (at(x0, y0) * (1 - tx) + at(x0 + 1, y0) * tx) * (1 - ty) + (at(x0, y0 + 1) * (1 - tx) + at(x0 + 1, y0 + 1) * tx) * ty; }; };
  const a = layer(3), b = layer(7), c = layer(17);
  const d = g.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const v = (a(x, y) * .55 + b(x, y) * .3 + c(x, y) * .15 - .5) * 2; const i = (y * N + x) * 4; const dark = v < 0;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = dark ? 14 : 255; d.data[i + 3] = Math.min(255, Math.abs(v) * (dark ? 46 : 60));
  }
  g.putImageData(d, 0, 0);
  // fibres, drawn again at the tile's neighbours so they cross the edges cleanly
  g.lineWidth = .7; g.lineCap = 'round';
  for (let i = 0; i < 230; i++) {
    const x = Math.random() * N, y = Math.random() * N, an = Math.random() * Math.PI, len = 5 + Math.random() * 22, bend = (Math.random() - .5) * 6;
    g.strokeStyle = i % 3 ? 'rgba(14, 16, 18, .05)' : 'rgba(255, 255, 255, .09)';
    for (const [ox, oy] of [[0, 0], [N, 0], [-N, 0], [0, N], [0, -N]]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + Math.cos(an) * len * .5 + bend, y + oy + Math.sin(an) * len * .5 - bend, x + ox + Math.cos(an) * len, y + oy + Math.sin(an) * len); g.stroke(); }
  }
  const soft = cv.toDataURL();
  const G = 192; const gv = document.createElement('canvas'); gv.width = gv.height = G; const gg = gv.getContext('2d')!; const e = gg.createImageData(G, G);
  for (let i = 0; i < e.data.length; i += 4) { const r = Math.random(); const dark = Math.random() < .6; e.data[i] = e.data[i + 1] = e.data[i + 2] = dark ? 10 : 255; e.data[i + 3] = r * r * (dark ? 34 : 30); }
  gg.putImageData(e, 0, 0);
  bake(`.bgtex { background-image: url(${gv.toDataURL()}), url(${soft}); background-size: ${G}px ${G}px, 960px 960px; }`);
}

/* ---------- Page scrollbar: one custom bar that is always there. It overlays the page, so nothing shifts when scrolling is locked. ---------- */
export function initScrollbar() {
  const bar = $('.sbar'); if (!bar) return; const track = $('.sbar__track', bar), thumb = $('.sbar__thumb', bar);
  let max = 0, th = 60, trackH = 1, lastY = -1, lastH = -1, drag = false, grab = 0;
  const measure = () => { const doc = document.documentElement; max = Math.max(0, doc.scrollHeight - innerHeight); trackH = track.clientHeight; th = max <= 0 ? trackH : Math.max(44, (trackH * innerHeight) / doc.scrollHeight); bar.classList.toggle('is-still', max <= 0); lastY = -1; };
  new ResizeObserver(measure).observe(document.body); addEventListener('resize', measure); ScrollTrigger.addEventListener('refresh', measure); measure();
  gsap.ticker.add(() => {
    const y = max > 0 ? (clamp((lenis ? lenis.scroll : scrollY) / max, 0, 1) * (trackH - th)) : 0;
    if (Math.abs(th - lastH) > .5) { thumb.style.height = th.toFixed(1) + 'px'; lastH = th; }
    if (Math.abs(y - lastY) > .05) { thumb.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`; lastY = y; }
  });
  const locked = () => document.documentElement.style.overflow === 'hidden';
  const to = (clientY: number) => { if (max <= 0 || locked()) return; const r = track.getBoundingClientRect(); const t = clamp((clientY - r.top - grab) / Math.max(1, trackH - th), 0, 1) * max; lenis ? lenis.scrollTo(t, { immediate: true }) : scrollTo(0, t); };
  bar.addEventListener('pointerdown', (e) => {
    if (max <= 0 || locked()) return; e.preventDefault();
    const tr = thumb.getBoundingClientRect(); grab = e.clientY >= tr.top && e.clientY <= tr.bottom ? e.clientY - tr.top : th / 2;
    drag = true; bar.classList.add('is-drag'); bar.setPointerCapture(e.pointerId); to(e.clientY);
  });
  bar.addEventListener('pointermove', (e) => { if (drag) to(e.clientY); });
  const end = () => { drag = false; bar.classList.remove('is-drag'); };
  bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
}

/* ---------- Dark sections: while one is in the middle of the screen, the whole site glides to the dark colours and back ---------- */
export function zones(root: ParentNode) {
  const els = $$('[data-zone]', root); const html = document.documentElement; if (!els.length) return () => {};
  const on = new Set<Element>(); const sync = () => html.classList.toggle('zone-dark', on.size > 0);
  const sts = els.map((el) => ScrollTrigger.create({ trigger: el, start: 'top 58%', end: 'bottom 42%', onToggle: (st) => { st.isActive ? on.add(el) : on.delete(el); sync(); } }));
  return () => { sts.forEach((st) => st.kill()); on.clear(); sync(); };
}

/* ---------- Marquee of words and photo pills (product window). The hovered item grows, which pushes what follows it to the right. ---------- */
export function wordMarquee(el: HTMLElement) {
  const inn = $('.pmq__in', el); const set = $('.pmq__set', inn); if (!set) return () => {};
  const copy = set.cloneNode(true) as HTMLElement; copy.setAttribute('aria-hidden', 'true'); inn.append(copy);
  if (env.reduced) return () => {};
  let x = 0, w = set.offsetWidth, speed = 1, target = 1;
  const ro = new ResizeObserver(() => { w = set.offsetWidth; }); ro.observe(set);
  el.addEventListener('pointerenter', () => { target = .28; }); el.addEventListener('pointerleave', () => { target = 1; });
  const fn = (_t: number, dt: number) => {
    speed += (target - speed) * Math.min(1, dt / 220);
    x -= (dt / 1000) * 62 * speed; if (w > 0 && -x >= w) x += w;
    inn.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
  };
  gsap.ticker.add(fn); return () => { gsap.ticker.remove(fn); ro.disconnect(); };
}

/* ---------- Grain baked once ---------- */
// Baked images go into a plain style rule. As a custom property on the page root, a 100 KB image string was re-read on every style update of every element.
function bake(rule: string) { const st = document.createElement('style'); st.textContent = rule; document.head.append(st); }
export function initGrain() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 160; const g = cv.getContext('2d')!;
  const d = g.createImageData(160, 160); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0); bake(`.grain { background-image: url(${cv.toDataURL()}); }`);
}

// Halftone tile laid over every photo: dots grow toward the bottom right like a printed shadow. Baked once.
export function initHalftone() {
  const W = 600, H = 750, GAP = 13; const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d')!;
  g.fillStyle = 'rgba(12, 14, 16, .9)'; g.beginPath();
  for (let y = 0, row = 0; y < H + GAP; y += GAP * .866, row++) for (let x = row % 2 ? GAP / 2 : 0; x < W + GAP; x += GAP) {
    const v = clamp((x / W) * .5 + (y / H) * .8 - .62, 0, 1); const rad = Math.pow(v / .68, 1.15) * GAP * .56;
    if (rad < .5) continue; g.moveTo(x + rad, y); g.arc(x, y, rad, 0, 6.2832);
  }
  g.fill(); bake(`.ph-in::after { background-image: url(${cv.toDataURL()}); }`);
}

/* ---------- Per-page interactive bits ---------- */
export function rollLabels(root: ParentNode = document) {
  $$('[data-roll]', root).forEach((a) => { if (a.querySelector('.roll')) return; const t = a.textContent!.trim(); a.innerHTML = `<span class="roll">${t}</span><span class="roll" aria-hidden="true">${t}</span>`; });
}
// Buttons never follow the pointer. This only wraps each label so it can roll on hover; colour, lift and shadow are plain CSS.
export function magnets(root: ParentNode) {
  $$('.btn', root).forEach((b) => {
    if (b.querySelector('.lbl')) return;
    [...b.childNodes].forEach((n) => {
      if (n.nodeType !== 3 || !n.textContent!.trim()) return;
      const t = n.textContent!.trim(); const w = document.createElement('span'); w.className = 'lbl';
      const one = document.createElement('span'); one.textContent = t; const two = document.createElement('span'); two.textContent = t; two.setAttribute('aria-hidden', 'true');
      w.append(one, two); b.replaceChild(w, n);
    });
    b.addEventListener('pointerenter', () => tick());
  });
}
export function glints(root: ParentNode) {
  $$('.glint', root).forEach((g) => {
    const p = g.parentElement!; let pl = place(p); p.addEventListener('pointerenter', () => (pl = place(p)));
    p.addEventListener('pointermove', (e) => { const r = spot(pl); g.style.setProperty('--gx', e.clientX - r.left + 'px'); g.style.setProperty('--gy', e.clientY - r.top + 'px'); });
  });
}
export function tilts(root: ParentNode) {
  if (!env.finePointer || env.reduced) return;
  $$('[data-tilt]', root).forEach((card) => {
    const t = card.querySelector('.kcard__tilt, .ph') as HTMLElement || card;
    let pl = place(card); card.addEventListener('pointerenter', () => (pl = place(card)));
    card.addEventListener('pointermove', (e) => { const r = spot(pl); const x = (e.clientX - r.left) / r.width - .5; const y = (e.clientY - r.top) / r.height - .5; t.style.setProperty('--ry', x * 12 + 'deg'); t.style.setProperty('--rx', -y * 10 + 'deg'); });
    card.addEventListener('pointerleave', () => { t.style.setProperty('--ry', '0deg'); t.style.setProperty('--rx', '0deg'); });
  });
}
// photos drift under the pointer
export function drift(root: ParentNode) {
  if (!env.finePointer || env.reduced) return;
  $$('[data-drift]', root).forEach((el) => {
    const inn = el.querySelector('.ph-in') as HTMLElement; if (!inn) return;
    let pl = place(el); el.addEventListener('pointerenter', () => (pl = place(el)));
    el.addEventListener('pointermove', (e) => { const r = spot(pl); gsap.to(inn, { '--px': ((e.clientX - r.left) / r.width - .5) * -24 + 'px', '--py': ((e.clientY - r.top) / r.height - .5) * -24 + 'px', duration: .9, ease: 'settle', overwrite: true }); });
    el.addEventListener('pointerleave', () => gsap.to(inn, { '--px': '0px', '--py': '0px', duration: 1.2, ease: 'settle', overwrite: true }));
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

// Reveal timing. Everything that enters on scroll starts a little before it reaches the screen, so nothing is caught waiting,
// and a list never staggers for longer than MAX_STAGGER in total however many items it has.
const EARLY = 'top bottom+=80';    // blocks, cards and photos: 80px before they scroll into view
const EARLY_TEXT = 'top 98%';      // headings and paragraphs: just as they appear, so the rise is still seen
const MAX_STAGGER = .3;
const each = (n: number, step: number) => n > 1 ? Math.min(step, MAX_STAGGER / (n - 1)) : 0;
// Safety net: any reveal whose trigger was missed (a jump, a resize, a refresh mid-scroll) but whose element is already on or
// above the screen plays straight away, so nothing is ever left hidden.
let pending: gsap.core.Tween[] = [];
function sweep() {
  if (!pending.length) return;
  const h = innerHeight;
  pending = pending.filter((t) => {
    if (t.progress() > 0 || t.isActive()) return false;
    const st = t.scrollTrigger; const el = st?.trigger as Element | undefined;
    if (!st || !el || !el.isConnected) return false;
    if (el.getBoundingClientRect().top > h) return true;
    st.kill(false, true); t.play(); return false;
  });
}
let swept = false;
function track(t: gsap.core.Tween) {
  pending.push(t);
  if (!swept) { swept = true; ScrollTrigger.addEventListener('scrollEnd', sweep); ScrollTrigger.addEventListener('refresh', () => requestAnimationFrame(sweep)); }
}

export function reveals(root: HTMLElement) {
  pending = [];
  // Split headings: masked lines rise. Accent words (<em>) sit inside the same lines and are moved by the same tween,
  // and keep their accent colour from CSS the whole time (no colour fade after the reveal).
  $$('[data-split]', root).forEach((el) => {
    if (env.reduced) return;
    const mode = el.dataset.split || 'lines';
    const st = SplitText.create(el, { type: mode === 'chars' ? 'lines,chars' : 'lines', mask: 'lines', linesClass: 'line', charsClass: 'char', aria: 'auto' } as any);
    // Whole lines rise flat (no tilt, no per-letter stagger), so the first and last word of a line, black or red, land on the same frame.
    // Page titles are still split into letters for the cursor-driven kinetic type.
    const t = gsap.from(st.lines, {
      yPercent: 135, duration: .75, ease: 'settle', stagger: each(st.lines.length, .06),
      scrollTrigger: el.hasAttribute('data-now') ? undefined : { trigger: el, start: EARLY_TEXT, once: true },
      delay: el.hasAttribute('data-now') ? +(el.dataset.delay || .1) : 0,
    });
    if (t.scrollTrigger) track(t);
  });
  // Words surface from blur
  $$('[data-words]', root).forEach((el) => {
    if (env.reduced) return;
    const st = SplitText.create(el, { type: 'words', aria: 'auto' } as any);
    track(gsap.from(st.words, { opacity: 0, y: 14, filter: env.lowPower ? 'none' : 'blur(6px)', duration: .55, ease: 'settle', stagger: each(st.words.length, .02), scrollTrigger: { trigger: el, start: EARLY_TEXT, once: true } }));
  });
  // Named-direction reveals, siblings staggered
  const groups = new Map<Element, HTMLElement[]>();
  $$('[data-r]', root).forEach((el) => { const p = el.parentElement!; if (!groups.has(p)) groups.set(p, []); groups.get(p)!.push(el); });
  groups.forEach((els) => {
    els.forEach((el, i) => {
      const k = el.dataset.r!;
      if (env.reduced) { gsap.set(el, { opacity: 1 }); return; }
      const delay = Math.min(i, 5) * .04;   // at most .2 s behind the first sibling
      const trig = { trigger: el, start: EARLY, once: true };
      if (k === 'dots') {
        // halftone reveal: the block arrives as a field of dots that swell until they join up
        gsap.set(el, { opacity: 1 }); el.classList.add('dotmask');
        track(gsap.fromTo(el, { '--d': 0 }, { '--d': 1, duration: .5, ease: 'quiet', delay, scrollTrigger: trig, onComplete: () => { el.classList.remove('dotmask'); el.style.removeProperty('--d'); } }));
      } else if (clips[k]) {
        gsap.set(el, { opacity: 1 });
        const inner = el.querySelector('.ph-in');
        track(gsap.fromTo(el, { clipPath: clips[k] }, { clipPath: k === 'circle' ? 'circle(75% at 50% 50%)' : 'inset(0 0% 0 0%)', duration: .5, ease: 'architect', delay, scrollTrigger: trig, clearProps: 'clipPath' }));
        // the settle is a plain transform; the photo's own hover transition is switched off while it runs so the two do not fight
        if (inner) track(gsap.fromTo(inner, { scale: 1.3 }, { scale: 1, duration: .65, ease: 'settle', delay, scrollTrigger: trig, onStart: () => inner.classList.add('is-settling'), onComplete: () => { gsap.set(inner, { clearProps: 'transform' }); inner.classList.remove('is-settling'); } }));
      } else {
        const ease = k === 'dropTilt' ? 'back.out(1.4)' : 'settle';
        const to: gsap.TweenVars = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, duration: .5, ease, delay, scrollTrigger: trig, clearProps: 'transform,willChange' };
        if (k === 'blur') { to.filter = 'blur(0px)'; to.clearProps = 'filter,transform,willChange'; }
        track(gsap.fromTo(el, { opacity: 0, ...kinds[k] }, to));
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
  $$('[data-line]', root).forEach((el) => { gsap.fromTo(el, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .8, ease: 'architect', scrollTrigger: { trigger: el, start: EARLY_TEXT, once: true } }); });
  // Count-ups (final value stays in the HTML)
  $$('[data-count]', root).forEach((el) => {
    const end = +el.dataset.count!; const dec = +(el.dataset.dec || 0); const suf = el.dataset.suffix || ''; const o = { v: 0 };
    if (env.reduced) return;
    el.textContent = (0).toFixed(dec) + suf;
    gsap.to(o, { v: end, duration: 1.2, ease: 'settle', scrollTrigger: { trigger: el, start: EARLY_TEXT, once: true }, onUpdate: () => (el.textContent = o.v.toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf) });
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
  let x = 0, dir = -1, hover = 1, vis = false, w = inn.scrollWidth / 2, lastT = '';
  const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting)); io.observe(el);
  const ro = new ResizeObserver(() => (w = inn.scrollWidth / 2)); ro.observe(inn);
  el.addEventListener('pointerenter', () => gsap.to({ v: hover }, { v: .2, duration: .6, onUpdate() { hover = this.targets()[0].v; } }));
  el.addEventListener('pointerleave', () => gsap.to({ v: hover }, { v: 1, duration: .8, onUpdate() { hover = this.targets()[0].v; } }));
  const fn = (_t: number, dt: number) => {
    if (!vis) return; const v = lenis ? lenis.velocity : 0; if (Math.abs(v) > .5) dir = v > 0 ? -1 : 1;
    x += (dir * (1.1 + Math.abs(v) * .35) * hover * dt) / 16; if (x < -w) x += w; if (x > 0) x -= w;
    const tr = `translate3d(${x.toFixed(2)}px,0,0) skewX(${clamp(-v * .4, -8, 8).toFixed(2)}deg)`; if (tr !== lastT) { inn.style.transform = tr; lastT = tr; }
  };
  gsap.ticker.add(fn); return () => { gsap.ticker.remove(fn); io.disconnect(); ro.disconnect(); };
}

export function refreshSoon() { requestAnimationFrame(() => ScrollTrigger.refresh()); }


/* ---------- Cursor parallax: anything with data-pan shifts by that many pixels with (or against) the cursor ---------- */
export function pans(root: ParentNode) {
  if (!env.finePointer || env.reduced) return () => {};
  const els = $$('[data-pan]', root).map((el) => ({ el, d: +el.dataset.pan!, x: 0, y: 0, on: true, ftr: !!el.closest('.ftr') }));
  if (!els.length) return () => {};
  // elements that are off screen are left alone
  const io = new IntersectionObserver((es) => es.forEach((e) => { const o = els.find((x) => x.el === e.target); if (o) o.on = e.isIntersecting; }), { rootMargin: '10%' });
  els.forEach((o) => io.observe(o.el));
  const fn = () => {
    els.forEach((o) => {
      if (!o.on || perf.covered || (o.ftr && !footerSeen())) return;
      const tx = pointer.moved ? pointer.nx * o.d : 0, ty = pointer.moved ? pointer.ny * o.d * .7 : 0;
      if (Math.abs(tx - o.x) < .01 && Math.abs(ty - o.y) < .01) return;
      // follows the pointer with no delay; only the very first jump (pointer arriving on the page) is eased in
      const far = Math.abs(tx - o.x) > Math.abs(o.d) * .5 || Math.abs(ty - o.y) > Math.abs(o.d) * .5;
      if (far) { o.x += (tx - o.x) * .3; o.y += (ty - o.y) * .3; } else { o.x = tx; o.y = ty; }
      o.el.style.translate = o.x.toFixed(2) + 'px ' + o.y.toFixed(2) + 'px';
    });
  };
  gsap.ticker.add(fn); return () => { gsap.ticker.remove(fn); io.disconnect(); };
}

/* ---------- Kinetic type: letters of a page title widen and thicken under the cursor ---------- */
export function kinetic(root: ParentNode) {
  if (!env.finePointer || env.reduced) return () => {};
  const heads = $$('[data-kinetic]', root).map((h) => ({ h, chars: [] as { el: HTMLElement; cx: number; cy: number; v: number }[], on: true, pl: place(h), busy: true }));
  if (!heads.length) return () => {};
  // letter centres are stored relative to the title, measured at rest
  const measure = () => heads.forEach((o) => {
    const hr = o.h.getBoundingClientRect(); o.pl = place(o.h); o.busy = true;
    o.chars = $$('.char', o.h).map((el) => { const r = el.getBoundingClientRect(); return { el, cx: r.left + r.width / 2 - hr.left, cy: r.top + r.height / 2 - hr.top, v: 0 }; });
  });
  fontsReady.then(() => setTimeout(measure, 1400)); addEventListener('resize', measure); ScrollTrigger.addEventListener('refresh', measure);
  let px = -1, py = -1, ps = -1;
  const io = new IntersectionObserver((es) => es.forEach((e) => { const o = heads.find((x) => x.h === e.target); if (o) o.on = e.isIntersecting; }));
  heads.forEach((o) => io.observe(o.h));
  const fn = (_t: number, dms: number) => {
    // nothing to do while the pointer and the page are still and every letter has settled
    const k = 1 - Math.pow(1 - .16, Math.min(dms, 100) / 16.67);
    const s = scrollPos(); const still = pointer.x === px && pointer.y === py && s === ps; px = pointer.x; py = pointer.y; ps = s;
    heads.forEach((o) => {
      if (!o.on || !o.chars.length || (still && !o.busy) || perf.covered) return;   // nothing under a product window or the menu
      const sp = spot(o.pl); const hr = { left: sp.left, top: sp.top, bottom: sp.top + sp.height };   // from the measured place, no layout read
      let busy = false;
      const near = pointer.moved && pointer.y > hr.top - 160 && pointer.y < hr.bottom + 160;
      o.chars.forEach((c) => {
        const d = Math.hypot(pointer.x - (hr.left + c.cx), (pointer.y - (hr.top + c.cy)) * .6);
        const lin = near ? clamp(1 - d / 260, 0, 1) : 0; const t = lin * lin * (3 - 2 * lin); const v = c.v + (t - c.v) * k;
        if (Math.abs(v - c.v) < .0004 && Math.abs(t - v) < .0004) return;
        c.v = v; busy = true;
        // exact in-between values every frame (no stepping), so the letters swell and thin without visible jumps
        c.el.style.fontStretch = (112 - v * 36).toFixed(2) + '%'; c.el.style.fontWeight = (640 + v * 260).toFixed(1); c.el.style.color = v > .001 ? 'color-mix(in oklab, var(--accent) ' + (v * 100).toFixed(1) + '%, currentColor)' : '';
      });
      o.busy = busy;
    });
  };
  gsap.ticker.add(fn); return () => { gsap.ticker.remove(fn); io.disconnect(); removeEventListener('resize', measure); ScrollTrigger.removeEventListener('refresh', measure); };
}

/* ---------- Halftone field: a grid of dots whose size follows a slow wave and swells around the cursor ---------- */
export function halftoneField(cv: HTMLCanvasElement) {
  const g = cv.getContext('2d'); if (!g) return () => {};
  let W = 0, H = 0, dpr = 1, vis = true, t = 0, mx = -999, my = -999, left = 0, top = 0, ink = '#000', pl = place(cv);
  const GAP = env.mobile ? 15 : 19;
  const draw = (dt: number) => {
    t += dt; const br = spot(pl); left = br.left; top = br.top;
    const tx = pointer.moved ? pointer.x - left : -999, ty = pointer.moved ? pointer.y - top : -999;
    mx = tx; my = ty;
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
  const size = () => { const r = cv.getBoundingClientRect(); pl = place(cv); dpr = Math.min(devicePixelRatio || 1, 1.5); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ink = getComputedStyle(cv).color; draw(0); };
  const ro = new ResizeObserver(size); ro.observe(cv);
  let lastZone = document.documentElement.classList.contains('zone-dark'), lastTheme = document.documentElement.dataset.theme;
  const mo = new MutationObserver(() => { const z = document.documentElement.classList.contains('zone-dark'), th = document.documentElement.dataset.theme; if (z === lastZone && th === lastTheme) return; lastZone = z; lastTheme = th; [0, 250, 500, 950].forEach((ms) => setTimeout(() => { ink = getComputedStyle(cv).color; draw(0); }, ms)); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting)); io.observe(cv);
  const off = () => { ro.disconnect(); io.disconnect(); mo.disconnect(); };
  if (env.reduced || env.lowPower) return off;
  let acc = 0;
  const fn = (_t: number, dms: number) => { if (!vis || document.hidden || perf.covered) return; acc += dms; if (acc < (perf.tier >= 1 ? 50 : 32)) return; draw(acc / 1000); acc = 0; };
  gsap.ticker.add(fn); return () => { gsap.ticker.remove(fn); off(); };
}


/* ---------- Dither field: a soft, drifting light pattern drawn as ordered-dither pixels. It never sits still and it bends toward the cursor. ---------- */
const DITHER_FRAG = `
uniform vec2 uRes; uniform float uT; uniform vec2 uM; uniform float uMv; uniform vec3 uHi; uniform vec3 uLo; uniform float uHiA; uniform float uLoA;
HASH
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= .5; } return v; }
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(.5 * a) * .25 + bayer2(a); }
void main(){
  vec2 px = gl_FragCoord.xy; float asp = uRes.x / uRes.y;
  vec2 p = px / uRes.y;                          // square units, so the pattern is not stretched
  vec2 m = vec2(uM.x * asp, uM.y); vec2 dm = p - m; float d = length(dm);
  float g = exp(-d * d * 9.);                    // soft bump around the cursor
  p -= dm * g * (.08 + uMv * .125);              // the pattern is pulled in toward the cursor, harder when it moves fast (a quarter of the first version)
  float t = uT;
  vec2 q = vec2(fbm(p * 1.15 + vec2(0., t * .055)), fbm(p * 1.15 + vec2(5.2, 1.3 - t * .045)));
  float v = fbm(p * 1.5 + q * 1.9 + vec2(t * .03, -t * .02));
  v += .16 * sin((p.x + p.y) * 2.2 + t * .25 + q.x * 4.);   // long slow folds
  v += g * (.05 + uMv * .14);                    // the glow under the cursor, a quarter of the first version
  v = smoothstep(.2, .8, v);
  float lv = 5.; float qv = clamp(floor(v * lv + bayer8(px)) / lv, 0., 1.);   // five tones, ordered dither between them
  float hi = pow(qv, 1.35) * uHiA, lo = (1. - qv) * (1. - qv) * uLoA;      // white light across every tone, a faint shadow in the darkest
  gl_FragColor = vec4(uHi * hi + uLo * lo, hi + lo);                        // premultiplied
}`;
// The noise needs a hash that gives the same answer for a shared corner on every graphics chip. WebGL2 has whole-number maths for that;
// older WebGL falls back to a float version at the highest precision the chip offers.
const HASH_INT = 'float hash(vec2 p){ uvec2 v = uvec2(ivec2(p) + 4096) * 1664525u + 1013904223u; v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= v >> 16u; v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= v >> 16u; return float((v.x ^ v.y) >> 8u) * (1. / 16777216.); }';
const HASH_FLOAT = 'float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }';
export function ditherField(cv: HTMLCanvasElement) {
  const opts = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' as const };
  const gl2 = cv.getContext('webgl2', opts) as WebGL2RenderingContext | null;
  const gl = (gl2 || cv.getContext('webgl', opts)) as WebGLRenderingContext | null;
  if (!gl) return halftoneField(cv);
  const VERT = gl2 ? '#version 300 es\nin vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }' : 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }';
  const FRAG = gl2
    ? '#version 300 es\nprecision highp float;\nout vec4 outC;\n' + DITHER_FRAG.replace('HASH', HASH_INT).replace('gl_FragColor', 'outC')
    : '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n' + DITHER_FRAG.replace('HASH', HASH_FLOAT);
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!; gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn('dither', gl.getProgramInfoLog(prog)); return () => {}; }
  gl.useProgram(prog); const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const uRes = U('uRes'), uT = U('uT'), uM = U('uM'), uMv = U('uMv'), uHi = U('uHi'), uLo = U('uLo'), uHiA = U('uHiA'), uLoA = U('uLoA');
  cv.classList.add('is-dither');
  const CELL = env.lowPower || env.mobile ? 4 : 3;   // one dither pixel is this many screen pixels
  let W = 1, H = 1, vis = true, t = Math.random() * 40, mx = .5, my = .5, mv = 0, lx = 0, ly = 0, rect: { left: number; top: number; width: number; height: number } = cv.getBoundingClientRect(), pl = place(cv); const ftr = cv.closest('.ftr') as HTMLElement | null; const stuck = !!ftr;
  // footer canvas: its offset inside the footer and the footer's height, measured on resize; its screen position then comes from main's bottom edge
  let cOff = 0, fh = 0;
  // any CSS colour to 0..1 rgb, by painting one pixel (build tools rewrite colours, so the text form cannot be trusted)
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; probe.canvas.width = probe.canvas.height = 1;
  const rgb = (s: string) => { probe.clearRect(0, 0, 1, 1); probe.fillStyle = '#000'; probe.fillStyle = s.trim(); probe.fillRect(0, 0, 1, 1); const d = probe.getImageData(0, 0, 1, 1).data; return [d[0] / 255, d[1] / 255, d[2] / 255]; };
  const colours = () => {
    const cs = getComputedStyle(cv); const hi = rgb(cs.color), lo = rgb(cs.getPropertyValue('--lo') || 'rgb(0,0,0)');
    gl.uniform3f(uHi, hi[0], hi[1], hi[2]); gl.uniform3f(uLo, lo[0], lo[1], lo[2]);
    gl.uniform1f(uHiA, parseFloat(cs.getPropertyValue('--hi-a')) || .8); gl.uniform1f(uLoA, parseFloat(cs.getPropertyValue('--lo-a')) || .1);
  };
  const draw = (dt: number) => {
    // the sticky footer moves against the page while it is revealed, so its field is measured; every other field follows the scroll position
    t += dt; const top = stuck ? (ftr!.style.position === 'relative' ? mainBottom() : innerHeight - fh) + cOff : pl.top - scrollPos();
    const tx = pointer.moved ? (pointer.x - rect.left) / rect.width : .5, ty = pointer.moved ? 1 - (pointer.y - top) / rect.height : .5;
    const sp = Math.hypot(pointer.x - lx, pointer.y - ly) / Math.max(dt, .016) / 1400; lx = pointer.x; ly = pointer.y;
    mx = tx; my = ty; mv += (Math.min(1, sp) - mv) * Math.min(1, dt * 6);
    gl.uniform1f(uT, t); gl.uniform2f(uM, mx, my); gl.uniform1f(uMv, mv); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const size = () => { rect = cv.getBoundingClientRect(); pl = place(cv); if (ftr) { const fr = ftr.getBoundingClientRect(); cOff = rect.top - fr.top; fh = fr.height; } W = Math.max(2, Math.round(rect.width / CELL)); H = Math.max(2, Math.round(rect.height / CELL)); cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); gl.uniform2f(uRes, W, H); colours(); draw(0); };
  const ro = new ResizeObserver(size); ro.observe(cv);
  let lastZone = document.documentElement.classList.contains('zone-dark'), lastTheme = document.documentElement.dataset.theme;
  const mo = new MutationObserver(() => { const z = document.documentElement.classList.contains('zone-dark'), th = document.documentElement.dataset.theme; if (z === lastZone && th === lastTheme) return; lastZone = z; lastTheme = th; [0, 250, 500, 950].forEach((ms) => setTimeout(() => { colours(); draw(0); }, ms)); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) { rect = e.boundingClientRect; pl = { left: rect.left, top: rect.top + scrollPos(), width: rect.width, height: rect.height }; } }); io.observe(cv);
  const off = () => { ro.disconnect(); io.disconnect(); mo.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
  if (env.reduced) return off;
  let acc = 0;
  // about 30 redraws a second; 20 on slower machines. Paused while a window covers the page.
  // While the pointer moves over a field it is redrawn every frame, so the glow never trails the pointer.
  let lpx = -1, lpy = -1;
  const fn = (_t: number, dms: number) => {
    if (!vis || document.hidden || perf.covered || (stuck && !footerSeen())) return; acc += dms;
    const moved = pointer.x !== lpx || pointer.y !== lpy; lpx = pointer.x; lpy = pointer.y;
    if (acc < (moved && perf.tier < 2 ? 0 : perf.tier >= 1 ? 50 : 33)) return; draw(Math.min(acc, 100) / 1000); acc = 0;
  };
  gsap.ticker.add(fn); return () => { gsap.ticker.remove(fn); off(); };
}
