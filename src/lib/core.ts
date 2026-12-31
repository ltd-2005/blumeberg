import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { CustomEase } from 'gsap/CustomEase';
import Lenis from 'lenis';
import type { Img } from '../data';
import PHOTOS from '../photos.json';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase);
CustomEase.create('architect', '.76,0,.24,1');
CustomEase.create('settle', '.16,1,.3,1');
CustomEase.create('quiet', '.45,0,.55,1');
ScrollTrigger.config({ ignoreMobileResize: true });
// 'auto': a tweened element gets its own graphics layer only while it moves, and gives it back when the tween ends
// (true kept a layer per element for good: hundreds of reveal words and photos each holding graphics memory)
gsap.config({ force3D: 'auto' });

export { gsap, ScrollTrigger, SplitText, Flip };

const nav: any = navigator;
export const env = {
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  finePointer: matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches,
  touch: matchMedia('(hover: none)').matches,
  lowPower: (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4 || !!nav.connection?.saveData,
  mobile: matchMedia('(max-width: 767px)').matches,
};
if (env.reduced) document.documentElement.classList.add('reduced');

const gating = () => document.documentElement.classList.contains('intro');   // the welcome screen is up (see the welcome gate below)
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Pointer, shared by everything that reacts to the mouse
export const pointer = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, vx: 0, vy: 0, moved: false };
addEventListener('pointermove', (e) => {
  pointer.vx = e.clientX - pointer.x; pointer.vy = e.clientY - pointer.y;
  pointer.x = e.clientX; pointer.y = e.clientY;
  pointer.nx = (e.clientX / innerWidth) * 2 - 1; pointer.ny = (e.clientY / innerHeight) * 2 - 1;
  pointer.moved = true;
}, { passive: true });

// Smooth scroll
export let lenis: Lenis | null = null;
export function initScroll() {
  if (env.reduced) { addEventListener('scroll', () => ScrollTrigger.update(), { passive: true }); return; }
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
  // One ScrollTrigger pass a frame: while Lenis glides, the browser's own scroll event is stopped before ScrollTrigger hears it, and
  // Lenis reports the position instead (it already runs first in the frame). Before, both called it, so every trigger was checked twice.
  // Nothing else on the site listens to window scroll events (they follow lenis or the frame loop).
  document.addEventListener('scroll', (e) => { if (lenis?.isScrolling === 'smooth') e.stopImmediatePropagation(); }, { capture: true, passive: true });
  lenis.on('scroll', (l: Lenis) => { if (l.isScrolling !== 'native') ScrollTrigger.update(); });
  // first in every tick: scrolling and ScrollTrigger read positions before any tween writes styles, so the scroll read never forces a layout
  gsap.ticker.add((t) => lenis!.raf(t * 1000), false, true);
  gsap.ticker.lagSmoothing(0);
}
// The scroll position without asking the page (reading window.scrollY after a style write forces a layout).
export const scrollPos = () => (lenis ? lenis.scroll : scrollY);
// Where an element sits on the page, measured once; spot() gives its live screen box from the scroll position alone.
export function place(el: Element) { const r = el.getBoundingClientRect(); return { left: r.left, top: r.top + scrollPos(), width: r.width, height: r.height }; }
export const spot = (pl: { left: number; top: number; width: number; height: number }) => ({ left: pl.left, top: pl.top - scrollPos(), width: pl.width, height: pl.height });
// The footer waits behind the page (sticky at the bottom, z-index under main) and is uncovered as main scrolls away, so an
// IntersectionObserver always reports it as on screen. It is really seen only once main's bottom edge is above the bottom of the window.
// Worked out from main's measured place and the scroll position, with no layout read per frame.
let mainPl: ReturnType<typeof place> | null = null;
export function mainBottom() {
  const m = document.querySelector('main'); if (!m) return 0;
  if (!mainPl) { mainPl = place(m); new ResizeObserver(() => { mainPl = place(m); }).observe(m); }
  return mainPl.top + mainPl.height - scrollPos();
}
export const footerSeen = () => mainBottom() < innerHeight + 1;
export const stopScroll = () => { lenis?.stop(); document.documentElement.style.overflow = 'hidden'; };
export const startScroll = () => { lenis?.start(); document.documentElement.style.overflow = ''; };
export const scrollTop = () => { lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0); };

// Emphasis inside copy: **words** become bold and ==words== take the accent colour. Used for quotes and paragraphs in data.ts.
export const rich = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/==(.+?)==/g, '<mark class="hl">$1</mark>');

// Real photos. tools/make-photos.py writes public/images/<slot>-<width>.avif|webp and lists them in src/photos.json.
// A slot is the image label turned into a file name, for example "Leica M6, chrome, three quarter view" -> leica-m6-chrome-three-quarter-view.
export const slotOf = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Raise this when photos are replaced under the same names, so nobody keeps seeing the old ones from their browser's store.
export const PHOTO_V = '?v=2';
type Photo = { w: number[]; blur: string; avif?: boolean };
export function photoOf(img: Img) {
  const p = (PHOTOS as Record<string, Photo>)[slotOf(img.label)]; if (!p) return null;
  const base = 'images/' + slotOf(img.label);
  const set = (ext: string) => p.w.map((w) => `${base}-${w}.${ext}${PHOTO_V} ${w}w`).join(', ');
  return { blur: p.blur, avif: p.avif === false ? '' : set('avif'), webp: set('webp'), url: (min: number, ext = 'webp') => `${base}-${p.w.find((w) => w >= min) || p.w[p.w.length - 1]}.${ext}${PHOTO_V}`, hasAvif: p.avif !== false };
}
// The width a photo is drawn at, so the browser picks the right file: the image box, which is 24% larger than its frame.
// Screens sharper than 1.5x get the 1.5x file (Đạt, 2026-12-12: lighter is fine): photos sit under a halftone and a print border,
// so the difference cannot be seen at arm's length, and on a 3x phone the file is a quarter of the size.
// On a slow connection (Save-Data, a 2G/3G reading, or under 3 Mbps measured by the browser) photos first come at 1x, and are
// sharpened to the screen's own sharpness once everything on the page has arrived (see sharpen below).
const conn: any = (navigator as any).connection || {};
export const slowNet = !!conn.saveData || /2g|3g/.test(conn.effectiveType || '') || (conn.downlink > 0 && conn.downlink < 3) || /[?&]slow\b/.test(location.search);
let sharp = !slowNet;
export const DPR_CAP = () => Math.min(devicePixelRatio || 1, sharp ? 1.5 : 1) / (devicePixelRatio || 1);
const setSizes = (img: HTMLImageElement) => {
  // 0.9: a photo a few per cent wider than the next file size down uses that file, an upscale nobody can see, instead of a file twice the size
  const w = Math.ceil((img.offsetWidth || ((img.closest('.ph') as HTMLElement)?.offsetWidth || 400) * 1.24) * DPR_CAP() * .9) + 'px';
  // the <source> first: while the img's own sizes changes away from "auto", a source still on "auto" would briefly pick a bigger file
  const src = img.parentElement?.querySelector('source'); if (src) src.sizes = w; img.sizes = w;
};
// Loading ahead, in three steps so the photos on screen get the whole connection first:
// 1. photos on the first screen start at once, at high priority;
// 2. photos within two screens start once those are in (or after 2.5 s); until then their file lists are held back, because the
//    browser's own lazy loading would otherwise start them all together and split a slow connection between them;
// 3. after the page has loaded, the rest follow nearest first, three at a time.
let primer: IntersectionObserver | null = null;
const HOLD = 'data-hold-srcset';
const hold = (img: HTMLImageElement) => [img, img.parentElement?.querySelector('source')].forEach((el) => { if (el && el.hasAttribute('srcset')) { el.setAttribute(HOLD, el.getAttribute('srcset')!); el.removeAttribute('srcset'); } if (el === img) img.removeAttribute('src'); });
const release = (img: HTMLImageElement) => [img.parentElement?.querySelector('source'), img].forEach((el) => { if (el && el.hasAttribute(HOLD)) { el.setAttribute('srcset', el.getAttribute(HOLD)!); el.removeAttribute(HOLD); } });
export function primeImages(root: ParentNode, all = false): Promise<unknown> {
  primer?.disconnect();
  // behind the welcome screen (all): every photo on the page starts now, at its full size, and the count waits for each to be decoded
  const settleImg = (img: HTMLImageElement) => new Promise<void>((res) => { const done = () => (img.naturalWidth && img.decode ? img.decode().then(() => res(), () => res()) : res()); if (img.complete && (img.hasAttribute('srcset') || img.getAttribute('src'))) done(); else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', () => res(), { once: true }); } });
  const eager = all ? Promise.all($$<HTMLImageElement>('img:not([loading="lazy"])', root).filter((i) => !i.closest('[aria-hidden="true"]') && i.getClientRects().length > 0).map((i) => track(settleImg(i)))) : Promise.resolve();
  // photos inside hidden blocks (the stand-in cards behind the 3D scene) are left alone
  const lazy = $$<HTMLImageElement>('img[loading="lazy"]', root).filter((i) => !i.closest('[aria-hidden="true"]') && i.getClientRects().length > 0); if (!lazy.length) return eager;
  const settle = (img: HTMLImageElement) => new Promise<void>((res) => { const done = () => (img.naturalWidth && img.decode ? img.decode().then(() => res(), () => res()) : res()); if (img.complete && img.hasAttribute('srcset')) done(); else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', () => res(), { once: true }); } });
  const fetchNow = (img: any, high = false) => img._ahead || (setSizes(img), release(img), img.fetchPriority = high ? 'high' : 'low', img.loading = 'eager', img._ahead = settle(img));
  const onScreen = (img: HTMLImageElement) => { const r = (img.closest('.ph') || img).getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  const now = lazy.filter(onScreen); lazy.filter((i) => !now.includes(i)).forEach(hold);
  // behind the welcome screen the rest start straight after the first screen's photos, all of them, and are counted
  // (the browser still serves the high-priority first-screen photos first)
  const everything = all ? Promise.all([eager, ...lazy.map((i) => track(fetchNow(i, now.includes(i))))]) : null;
  const first = Promise.race([Promise.all(now.map((i) => fetchNow(i, true))), new Promise((r) => setTimeout(r, 2500))]);
  primer = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; const img = e.target as HTMLImageElement; primer!.unobserve(img);
    onScreen(img) ? fetchNow(img, true) : first.then(() => fetchNow(img));   // scrolled into view: straight away
  }), { rootMargin: '200% 200% 200% 200%' });
  lazy.forEach((i) => primer!.observe(i));
  const c: any = (navigator as any).connection || {}; if (c.saveData || /2g/.test(c.effectiveType || '')) return everything || first;
  const go = () => {
    const mid = innerHeight / 2; const q = lazy.map((img) => { const r = img.getBoundingClientRect(); return { img, d: Math.abs(r.top + r.height / 2 - mid) }; }).sort((a, b) => a.d - b.d);
    let left = 3;
    const next = () => { const j = q.shift(); if (j && j.img.isConnected) fetchNow(j.img).then(next, next); else if (--left === 0) (slowNet ? sharpen($$<HTMLImageElement>('.ph img', root).filter((i) => !i.closest('[aria-hidden="true"]') && i.getClientRects().length > 0)) : warmOtherPages()); };
    for (let k = 0; k < 3; k++) next();
  };
  const idle = (f: () => void) => ((window as any).requestIdleCallback ? (window as any).requestIdleCallback(f, { timeout: 400 }) : setTimeout(f, 50));
  // eager photos that started at half size (data-up) are brought up to full size once the first screen is in
  first.then(() => { if (!slowNet) $$<HTMLImageElement>('img[data-up]', root).forEach((i) => settle(i).then(() => setSizes(i))); });
  first.then(() => (document.readyState === 'complete' ? idle(go) : addEventListener('load', () => idle(go), { once: true })));
  return everything || first;
}

// Slow connections only: once every photo on the page is in at 1x, swap each to the screen's sharpness, one at a time, nearest first.
// The 1x picture stays up until the sharper one has loaded, so nothing flickers. Save-Data and 2G keep the 1x files.
function sharpen(imgs: HTMLImageElement[]) {
  if (conn.saveData || /2g/.test(conn.effectiveType || '') || (devicePixelRatio || 1) <= 1) return;
  sharp = true;
  const mid = innerHeight / 2; const q = imgs.filter((i) => i.isConnected).map((img) => { const r = img.getBoundingClientRect(); return { img, d: Math.abs(r.top + r.height / 2 - mid) }; }).sort((a, b) => a.d - b.d);
  // the file the browser will pick for a given sizes value: the smallest width at or above sizes x screen sharpness
  const pick = (img: HTMLImageElement) => { const ws = (img.getAttribute('srcset') || '').split(',').map((c) => parseInt(c.trim().split(' ')[1])).filter((n) => n > 0).sort((a, b) => a - b); const need = parseFloat(img.sizes) * (devicePixelRatio || 1); return ws.find((n) => n >= need) || ws[ws.length - 1]; };
  const next = () => {
    const j = q.shift(); if (!j) return; const img = j.img;
    const now = parseInt((img.currentSrc.match(/-(\d+)\.(avif|webp)$/) || [])[1] || '0'); setSizes(img);
    if (!img.complete || pick(img) === now) return void setTimeout(next, 0);   // not loaded yet (it will use the new sizes) or no sharper file
    let done = false; const go = () => { if (!done) { done = true; setTimeout(next, 30); } };
    img.addEventListener('load', go, { once: true }); img.addEventListener('error', go, { once: true }); setTimeout(go, 8000);
  };
  next();
}

// Photos of the other pages, fetched quietly once this page's photos are in, so a page change finds them already downloaded.
// Each is warmed through a detached <picture> with the width the page will ask for, so the browser picks the same format and file.
// The home page's 3D camera is the one download nothing should compete with: the warm-up waits for it (at most 10 s).
export let heroModelDone: () => void = () => {};
const heroModelSettled = new Promise<void>((r) => { heroModelDone = r; });
let warmed = false;
async function warmOtherPages() {
  if (warmed) return; warmed = true;
  const c: any = (navigator as any).connection || {}; if (c.saveData || /2g|3g/.test(c.effectiveType || '')) return;
  if (document.querySelector('.hero')) await Promise.race([heroModelSettled, new Promise((r) => setTimeout(r, 10000))]);
  // slots already on this page (loaded or not) are left to the page, so the same photo is never asked for at two widths
  const slotIn = (u: string) => (u.split(',')[0].trim().split(' ')[0].split('/').pop() || '').replace(/-\d+\.(avif|webp)(\?.*)?$/, '');
  const have = new Set($$<HTMLImageElement>('img').map((i) => slotIn(i.getAttribute('srcset') || i.getAttribute(HOLD) || i.currentSrc || '')));
  const phone = innerWidth < 768;
  const list = Object.entries(PHOTOS as Record<string, Photo>).filter(([slot]) => !have.has(slot)).map(([slot, p]) => {
    const wide = p.w[0] >= 800;   // full-screen and banded photos
    const css = (wide ? innerWidth : innerWidth * (phone ? .92 : .46)) * 1.24;
    return { slot, p, px: Math.ceil(css * DPR_CAP()) };
  });
  const one = (j: (typeof list)[number]) => new Promise<void>((res) => {
    const pic = document.createElement('picture'); const base = 'images/' + j.slot;
    const set = (ext: string) => j.p.w.map((w) => `${base}-${w}.${ext}${PHOTO_V} ${w}w`).join(', ');
    if (j.p.avif !== false) { const s = document.createElement('source'); s.type = 'image/avif'; s.srcset = set('avif'); s.sizes = j.px + 'px'; pic.append(s); }
    const im = document.createElement('img'); im.decoding = 'async'; im.sizes = j.px + 'px'; im.srcset = set('webp'); pic.append(im);
    im.onload = im.onerror = () => res();
  });
  const idle = (f: () => void) => ((window as any).requestIdleCallback ? (window as any).requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 200));
  const next = () => { const j = list.shift(); if (j) idle(() => one(j).then(next, next)); };
  setTimeout(() => { next(); next(); }, 800);   // two at a time, after a short pause so nothing on screen waits
}

// Placeholder image block. Caption doubles as the image-prompt heading.
export function ph(img: Img, opts: { ratio?: string; cls?: string; eager?: boolean; zoom?: boolean; sizes?: string } = {}) {
  const r = opts.ratio || img.ratio || '4/5';
  const p = photoOf(img); if (import.meta.env.DEV && !p && !img.src) console.warn("No photo file for", img.label);
  // behind the welcome screen there is time to wait for the full-size file, so it is asked for straight away
  const up = opts.eager && !!opts.sizes && /^\d+vw$/.test(opts.sizes) && !gating(); const attrs = `alt="" loading="${opts.eager ? 'eager' : 'lazy'}" ${opts.eager ? 'fetchpriority="high"' : ''} ${up ? 'data-up' : ''} decoding="async" onload="this.classList.add('is-in')" onerror="this.classList.add('is-in')"`;
  // sizes: lazy photos let the browser use their real laid-out width ("auto"); the rest give a best guess. Photos sit 24% larger than their frame.
  // an eager photo given in vw is turned into pixels here, with the 1.5x cap (the home page preload in index.html works out the same number)
  // It starts at half that (400 px at most), so the first screen is not held up by one big file, and is brought up to full size once the first screen is in
  // (data-up, see primeImages; on a slow connection the sharpen pass does it).
  const vw = opts.eager && opts.sizes && /^\d+vw$/.test(opts.sizes) ? Math.round(up ? Math.min(400, (parseInt(opts.sizes) / 100) * innerWidth * DPR_CAP() * .5) : (parseInt(opts.sizes) / 100) * innerWidth * DPR_CAP() * .9) + 'px' : '';
  const sz = vw || (opts.eager ? '' : 'auto, ') + (opts.sizes || '(max-width: 767px) 114vw, 57vw');
  const pic = p ? `<picture>${p.avif ? `<source type="image/avif" srcset="${p.avif}" sizes="${sz}">` : ''}<img srcset="${p.webp}" sizes="${sz}" src="${p.url(800)}" ${attrs}></picture>`
    : img.src ? `<img src="${img.src}" ${attrs}>` : '';
  const has = !!(p || img.src);
  return `<div class="ph ${opts.cls || ''} ${has ? 'has-photo' : ''}" ${opts.zoom ? 'data-hoverzoom' : ''} style="--r:${r};--a:${img.tint[0]};--b:${img.tint[1]}${p ? `;--blur:url(${p.blur})` : ''}" role="img" aria-label="${has ? img.label : 'Photo to come: ' + img.label}"><div class="ph-in">${pic}</div><span class="ph-cap" aria-hidden="true">${img.label}</span></div>`;
}

export const arrow = `<svg class="arr" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
export const gbp = (n: number) => '£' + n.toLocaleString('en-GB');

export function announce(msg: string) { const a = $('#announcer'); if (a) a.textContent = msg; }

// Fonts ready, capped
export const fontsReady = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);

/* ---------- Welcome gate ----------
   While the welcome screen shows (first visit), everything the page needs is counted here: fonts, every photo on the page (loaded and
   decoded), and on the home page the 3D code, the camera model, all the card photos painted into their textures and on the graphics
   card, and every shader compiled. The count can only reach 100 once all of it is in (Đạt, 2026-12-17), so nothing pops in, sharpens,
   compiles or uploads after the screen lifts. Each piece of work adds its weight to total and to done when it settles (failed counts as
   settled, so a missing file cannot hold the site forever). Outside the welcome screen this does nothing. */
export const gate = { total: 0, done: 0, sealed: false, subs: new Set<() => void>() };
const emit = () => gate.subs.forEach((f) => f());
export function track<T>(p: Promise<T>, w = 1): Promise<T> {
  if (!gating()) return p;
  gate.total += w; emit(); let once = false; const end = () => { if (!once) { once = true; gate.done += w; emit(); } };
  p.then(end, end); return p;
}
// n steps of one piece of work, ticked off one by one (step()) or all at once (rest()), so the count moves while the 3D scene builds
export function steps(n: number) {
  if (!gating()) return { step() {}, rest() {} };
  let left = n; gate.total += n; emit();
  return { step() { if (left > 0) { left--; gate.done++; emit(); } }, rest() { if (left > 0) { gate.done += left; left = 0; emit(); } } };
}
// until the page has listed all its work (sealed, set by the router once the page is built) the share is kept low, so fonts arriving
// first cannot send the count racing ahead before the photos and the 3D scene are even counted
export const gateProgress = () => Math.min(gate.sealed ? 1 : .15, gate.total ? gate.done / gate.total : 0);
// every font face the page uses, with no time cap (the capped fontsReady above is for later page changes)
export const fontsAll = () => Promise.all(['"Anybody Variable"', '"Geist Variable"'].flatMap((f) => [document.fonts.load(`400 1em ${f}`), document.fonts.load(`800 1em ${f}`)])).then(() => document.fonts.ready).catch(() => {});

// A page that builds something heavy on mount (the home page's 3D scene) puts its promise here; the router waits for it, briefly, before opening the page.
export const pageReady: { p: Promise<unknown> | null } = { p: null };
