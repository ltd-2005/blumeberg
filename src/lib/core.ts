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
gsap.config({ force3D: true });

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
  lenis.on('scroll', ScrollTrigger.update);
  // first in every tick: scrolling and ScrollTrigger read positions before any tween writes styles, so the scroll read never forces a layout
  gsap.ticker.add((t) => lenis!.raf(t * 1000), false, true);
  gsap.ticker.lagSmoothing(0);
}
// The scroll position without asking the page (reading window.scrollY after a style write forces a layout).
export const scrollPos = () => (lenis ? lenis.scroll : scrollY);
// Where an element sits on the page, measured once; spot() gives its live screen box from the scroll position alone.
export function place(el: Element) { const r = el.getBoundingClientRect(); return { left: r.left, top: r.top + scrollPos(), width: r.width, height: r.height }; }
export const spot = (pl: { left: number; top: number; width: number; height: number }) => ({ left: pl.left, top: pl.top - scrollPos(), width: pl.width, height: pl.height });
export const stopScroll = () => { lenis?.stop(); document.documentElement.style.overflow = 'hidden'; };
export const startScroll = () => { lenis?.start(); document.documentElement.style.overflow = ''; };
export const scrollTop = () => { lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0); };

// Emphasis inside copy: **words** become bold and ==words== take the accent colour. Used for quotes and paragraphs in data.ts.
export const rich = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/==(.+?)==/g, '<mark class="hl">$1</mark>');

// Real photos. tools/make-photos.py writes public/images/<slot>-<width>.avif|webp and lists them in src/photos.json.
// A slot is the image label turned into a file name, for example "Leica M6, chrome, three quarter view" -> leica-m6-chrome-three-quarter-view.
export const slotOf = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
type Photo = { w: number[]; blur: string; avif?: boolean };
export function photoOf(img: Img) {
  const p = (PHOTOS as Record<string, Photo>)[slotOf(img.label)]; if (!p) return null;
  const base = 'images/' + slotOf(img.label);
  const set = (ext: string) => p.w.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
  return { blur: p.blur, avif: p.avif === false ? '' : set('avif'), webp: set('webp'), url: (min: number) => `${base}-${p.w.find((w) => w >= min) || p.w[p.w.length - 1]}.webp` };
}
// Loading ahead: photos within two screens start at once, the rest follow nearest first after the page has loaded.
let primer: IntersectionObserver | null = null;
export function primeImages(root: ParentNode) {
  primer?.disconnect();
  const lazy = $$<HTMLImageElement>('img[loading="lazy"]', root); if (!lazy.length) return;
  const settle = (img: HTMLImageElement) => new Promise<void>((res) => { const done = () => (img.naturalWidth && img.decode ? img.decode().then(() => res(), () => res()) : res()); if (img.complete) done(); else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', () => res(), { once: true }); } });
  const fetchNow = (img: any) => img._ahead || (img.sizes = Math.ceil((img.closest('.ph') as HTMLElement)?.offsetWidth || 400) + 'px', img.loading = 'eager', img._ahead = settle(img));
  primer = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { primer!.unobserve(e.target); fetchNow(e.target); } }), { rootMargin: '200% 200% 200% 200%' });
  lazy.forEach((i) => primer!.observe(i));
  const c: any = (navigator as any).connection || {}; if (c.saveData || /2g/.test(c.effectiveType || '')) return;
  const go = () => {
    const mid = innerHeight / 2; const q = lazy.map((img) => { const r = img.getBoundingClientRect(); return { img, d: Math.abs(r.top + r.height / 2 - mid) }; }).sort((a, b) => a.d - b.d);
    const next = () => { const j = q.shift(); if (j && j.img.isConnected) fetchNow(j.img).then(next, next); };
    for (let k = 0; k < 3; k++) next();
  };
  const idle = (f: () => void) => ((window as any).requestIdleCallback ? (window as any).requestIdleCallback(f, { timeout: 400 }) : setTimeout(f, 50));
  document.readyState === 'complete' ? idle(go) : addEventListener('load', () => idle(go), { once: true });
}

// Placeholder image block. Caption doubles as the image-prompt heading.
export function ph(img: Img, opts: { ratio?: string; cls?: string; eager?: boolean; zoom?: boolean } = {}) {
  const r = opts.ratio || img.ratio || '4/5';
  const p = photoOf(img); const attrs = `alt="" loading="${opts.eager ? 'eager' : 'lazy'}" ${opts.eager ? 'fetchpriority="high"' : ''} decoding="async" onload="this.classList.add('is-in')" onerror="this.classList.add('is-in')"`;
  const pic = p ? `<picture>${p.avif ? `<source type="image/avif" srcset="${p.avif}" sizes="${opts.eager ? '' : 'auto, '}(max-width: 767px) 92vw, 46vw">` : ''}<img srcset="${p.webp}" sizes="${opts.eager ? '' : 'auto, '}(max-width: 767px) 92vw, 46vw" src="${p.url(800)}" ${attrs}></picture>`
    : img.src ? `<img src="${img.src}" ${attrs}>` : '';
  const has = !!(p || img.src);
  return `<div class="ph ${opts.cls || ''} ${has ? 'has-photo' : ''}" ${opts.zoom ? 'data-hoverzoom' : ''} style="--r:${r};--a:${img.tint[0]};--b:${img.tint[1]}${p ? `;--blur:url(${p.blur})` : ''}" role="img" aria-label="${has ? img.label : 'Photo to come: ' + img.label}"><div class="ph-in">${pic}</div><span class="ph-cap" aria-hidden="true">${img.label}</span></div>`;
}

export const arrow = `<svg class="arr" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
export const gbp = (n: number) => '£' + n.toLocaleString('en-GB');

export function announce(msg: string) { const a = $('#announcer'); if (a) a.textContent = msg; }

// Fonts ready, capped
export const fontsReady = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);

// A page that builds something heavy on mount (the home page's 3D scene) puts its promise here; the router waits for it, briefly, before opening the page.
export const pageReady: { p: Promise<unknown> | null } = { p: null };
