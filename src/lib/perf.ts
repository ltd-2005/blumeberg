import { gsap, env } from './core';

/* ---------- Frame monitor ----------
   Watches how long real frames take. When frames keep running long (more than 3 in 10 slower than 25 ms over two seconds, after the first 3 seconds of a page),
   the site drops one quality step and remembers it for the rest of the visit:
     tier 0  everything on
     tier 1  "lite": grain stops moving, background dither redraws less often, the 3D hero renders fewer pixels with lighter smoothing
     tier 2  "low": no frosted-glass blur, colour changes between light and dark sections are quick, the 3D hero at its lightest
   Effects subscribe with onTier() and read perf.tier. perf.covered is true while a full-screen window or the menu hides the page,
   so animations underneath can pause. */
type Sub = (tier: number) => void;
const KEY = 'blumeberg-tier';
const subs = new Set<Sub>();
let stored = 0; try { stored = +(sessionStorage.getItem(KEY) || 0) || 0; } catch {}
const lock = (window as any).__perfLock;   // tests can pin a tier
export const perf = { tier: typeof lock === 'number' ? lock : Math.max(stored, env.lowPower ? 2 : 0), covered: false };

const root = document.documentElement;
const apply = () => { root.classList.toggle('lite', perf.tier >= 1); root.classList.toggle('low', perf.tier >= 2); };
apply();

export function onTier(fn: Sub) { subs.add(fn); fn(perf.tier); return () => { subs.delete(fn); }; }
function setTier(t: number) {
  if (t === perf.tier) return; perf.tier = t; apply(); subs.forEach((f) => f(t));
  try { sessionStorage.setItem(KEY, String(t)); } catch {}
}

// covered: a window or the menu fills the screen. Listeners pause what is hidden underneath.
const coverSubs = new Set<(c: boolean) => void>();
export function setCovered(c: boolean) { if (c === perf.covered) return; perf.covered = c; coverSubs.forEach((f) => f(c)); }
export function onCovered(fn: (c: boolean) => void) { coverSubs.add(fn); return () => { coverSubs.delete(fn); }; }

// frames right after a page change or a tab switch are noisy (new page, decoding, shader compiles), so they are not counted
let quietUntil = performance.now() + 3000;
export function settleFrames(ms = 2500) { quietUntil = Math.max(quietUntil, performance.now() + ms); }
document.addEventListener('visibilitychange', () => settleFrames(1500));

export function initFrameMonitor() {
  if (typeof lock === 'number' || env.reduced) return;
  let n = 0, slow = 0, span = 0;
  gsap.ticker.add((_t: number, dt: number) => {
    const now = performance.now();
    if (now < quietUntil || document.hidden) { n = slow = span = 0; return; }
    if (dt > 1000) return;                       // a one-off stall (tab switch, debugger), not a slow machine
    n++; span += dt; if (dt > 25) slow++;
    if (span < 2000) return;
    if (n >= 4 && slow / n > .3 && perf.tier < 2) { setTier(perf.tier + 1); settleFrames(1500); }
    n = slow = span = 0;
  });
}
