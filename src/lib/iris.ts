import { env, $, $$ } from './core';

/* An eight-blade aperture that closes over the page and opens on the next one.
   Each blade is a plain box whose inner edge is one side of the octagon: the boxes together cover everything outside it.
   Opening and closing only rotate and slide the boxes (transform), run by the browser's compositor, so the aperture
   stays smooth even while the page underneath is busy building itself. */
const N = 8;
const EASE = { architect: 'cubic-bezier(.76,0,.24,1)', settle: 'cubic-bezier(.16,1,.3,1)', expoInOut: 'cubic-bezier(.87,0,.13,1)' };
const root = () => $('#iris');
const blades = () => $$('.iris__blade', root());
// the side of the octagon sits this far from the centre: shut is a hair past the middle, open clears the corners of the screen
const OPEN = () => Math.hypot(innerWidth, innerHeight) * .56;
const SHUT = -4;
const deg = (a: number) => (a * 180) / Math.PI;
const tf = (i: number, r: number, a: number) => `rotate(${(deg(a) + (i * 360) / N).toFixed(2)}deg) translateX(${r.toFixed(1)}px)`;

function ensure() {
  const el = root(); if (el.childElementCount !== N) el.innerHTML = '<i class="iris__blade"></i>'.repeat(N);
  return blades();
}
function set(r: number, a: number) { gen++; ensure().forEach((b, i) => { b.getAnimations().forEach((x) => x.cancel()); b.style.transform = tf(i, r, a); }); }
// each run gets a number; a run that was cut short by a newer one must not hide the aperture when it ends (see off)
let gen = 0;
function run(r0: number, a0: number, r1: number, a1: number, duration: number, easing: string, delay = 0): Promise<void> {
  const bs = ensure(); let last: Animation | null = null; gen++;
  bs.forEach((b, i) => {
    b.getAnimations().forEach((x) => x.cancel());
    b.style.transform = tf(i, r1, a1);   // the end state stays once the animation is gone
    last = b.animate([{ transform: tf(i, r0, a0) }, { transform: tf(i, r1, a1) }], { duration: duration * 1000, easing, delay: delay * 1000, fill: 'backwards' });
  });
  return last ? (last as Animation).finished.then(() => {}, () => {}) : Promise.resolve();
}
const on = () => { root().classList.add('is-on'); document.documentElement.classList.add('iris-on'); };
const offIf = (g: number) => () => { if (g === gen) off(); };
const off = () => { root().classList.remove('is-on'); document.documentElement.classList.remove('iris-on'); };
const fade = (el: Element, k: Keyframe[], duration: number, easing = 'linear', delay = 0) => { (el as HTMLElement).getAnimations().forEach((x) => x.cancel()); const a = el.animate(k, { duration: duration * 1000, easing, delay: delay * 1000, fill: 'both' }); return a.finished.then(() => {}, () => {}); };

export function irisClose(label: string): Promise<void> {
  const lab = $('#iris-label'); lab.textContent = label;
  if (env.reduced) { set(SHUT, 0); root().style.opacity = '0'; on(); return fade(root(), [{ opacity: 0 }, { opacity: 1 }], .15).then(() => { root().style.opacity = ''; }); }
  set(OPEN(), 0); on();
  const shut = run(OPEN(), 0, SHUT, .9, .5, EASE.architect);
  fade(lab, [{ opacity: 0, transform: 'translateY(40%)' }, { opacity: 1, transform: 'none' }], .4, EASE.settle, .25);
  return shut;
}

export function irisOpen(fast = false): Promise<void> {
  const lab = $('#iris-label');
  if (env.reduced) return fade(root(), [{ opacity: 1 }, { opacity: 0 }], .15).then(() => { off(); fade(lab, [{ opacity: 0 }], 0); root().getAnimations().forEach((x) => x.cancel()); });
  fade(lab, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40%)' }], .3, EASE.architect, fast ? 0 : .08);
  const opening = run(SHUT, .9, OPEN(), 1.9, fast ? .6 : .75, EASE.expoInOut, fast ? 0 : .12); return opening.then(offIf(gen));
}

/* The welcome screen. Its markup and styles are inline in index.html, so it is the first thing the browser paints, before any
   script or stylesheet arrives; everything else stays hidden under html.intro until the aperture has taken over from it.
   The count and the bar are compositor animations (digit strips that slide, a bar that scales), so a busy main thread
   (the 3D scene being built behind the screen) cannot make them stutter. Resolves when the screen is ready to lift. */
export function welcomeShown(): boolean { return document.documentElement.classList.contains('intro'); }
export function welcomeCount(ready: Promise<unknown> = Promise.resolve(), progress: () => number = () => 1): Promise<void> {
  const w = $('#loader');
  if (!welcomeShown()) { w.remove(); return Promise.resolve(); }
  const D = 1.5;   // seconds from 00 to 100
  const ease = (t: number) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * .82 + t * .18;   // a soft ease in and out with a steady middle
  // value at time t (0..1) -> keyframes sampled finely enough that the linear segments are invisible
  const S = 48; const vAt = (t: number) => ease(t) * 100;
  const ones = $('.wel__d--1 .wel__strip', w), tens = $('.wel__d--10 .wel__strip', w), hund = $('.wel__d--100 .wel__strip', w);
  // digit strips: the ones run 0-9 ten times and land on 0, the tens 0-9 and back to 0, the hundreds blank then 1
  const fill = (el: HTMLElement, xs: string[]) => { el.innerHTML = xs.map((x) => `<span>${x}</span>`).join(''); };
  fill(ones, Array.from({ length: 101 }, (_, v) => String(v % 10))); fill(tens, Array.from({ length: 11 }, (_, k) => String(k % 10))); fill(hund, ['&nbsp;', '1']);
  const ky = (v: number) => `translateY(${(-v).toFixed(3)}em)`;
  const kOnes: Keyframe[] = [], kTens: Keyframe[] = [], kHund: Keyframe[] = [];
  for (let s = 0; s <= S; s++) {
    const t = s / S, v = vAt(t);
    kOnes.push({ transform: ky(v), offset: t });
  }
  // the tens and hundreds hold still and roll one place quickly as the value crosses each ten, like an odometer
  const tAt = (v: number) => { let lo = 0, hi = 1; for (let j = 0; j < 30; j++) { const m = (lo + hi) / 2; if (vAt(m) < v) lo = m; else hi = m; } return (lo + hi) / 2; };
  const ROLL = .045;
  kTens.push({ transform: ky(0), offset: 0 }); kHund.push({ transform: ky(0), offset: 0 });
  for (let k = 1; k <= 10; k++) {
    const t1 = tAt(k * 10 - .5), t0 = Math.max(kTens[kTens.length - 1].offset as number, t1 - ROLL);
    kTens.push({ transform: ky(k - 1), offset: t0 }, { transform: ky(k), offset: t1 });
  }
  const tH = tAt(99.5); kHund.push({ transform: ky(0), offset: Math.max(0, tH - ROLL) }, { transform: ky(1), offset: tH });
  kTens.push({ transform: ky(10), offset: 1 }); kHund.push({ transform: ky(1), offset: 1 });
  const bar = $('.wel__bar i', w);
  // the bar has been creeping since the page opened; it carries on from wherever it is
  const from = new DOMMatrix(getComputedStyle(bar).transform).a || 0;
  bar.getAnimations().forEach((x) => x.cancel());
  const o = { duration: D * 1000, fill: 'forwards' as FillMode };
  const runs = [ones.animate(kOnes, o), tens.animate(kTens, o), hund.animate(kHund, o)];
  const barRun = bar.animate([{ transform: `scaleX(${from})` }, { transform: 'scaleX(1)' }], { ...o, easing: 'cubic-bezier(.45,0,.55,1)' }); runs.push(barRun);
  w.classList.add('is-counting');
  // The count follows what has really loaded (the welcome gate in core.ts): it runs at its own pace but never past the share of the
  // page that is in, and only reaches 100 once everything is (Đạt, 2026-12-17). It holds just short of 100 (91 at most) until then,
  // which leaves it room to stop in time even if the main thread is busy for a moment. The animations stay on the compositor; only
  // pausing and resuming them is done from here.
  let isReady = false, ceil = 0, raf = 0;
  const hold = () => {
    if (isReady) return;
    ceil = Math.max(ceil, Math.min(91, 6 + 85 * progress()));
    // it stops only on a whole number ending in 4 (or on 91), well clear of the moments the tens roll over, so no digit is left half-turned
    const v = ceil >= 91 ? 91 : Math.max(4, Math.floor((ceil - 4) / 10) * 10 + 4);
    const t = (runs[0].currentTime as number || 0) / (D * 1000), stopAt = tAt(v);
    if (t >= stopAt) runs.forEach((r) => r.playState === 'running' && r.pause());
    else if (stopAt - t > .02) runs.forEach((r) => r.playState === 'paused' && r.play());
    raf = requestAnimationFrame(hold);
  };
  raf = requestAnimationFrame(hold);
  ready.then(() => { isReady = true; cancelAnimationFrame(raf); runs.forEach((r) => r.playState === 'paused' && r.play()); });
  setTimeout(() => { if (!isReady) runs.forEach((r) => r.pause()); }, tAt(91) * D * 1000);
  return barRun.finished.then(() => {}, () => {});
}
/* Hand over from the welcome screen to the aperture (shut, drawn in the same frame), show the page under it, then open. */
export function welcomeLift(onOpen: () => void = () => {}): Promise<void> {
  const w = $('#loader'); const html = document.documentElement;
  if (!html.classList.contains('intro')) { onOpen(); return Promise.resolve(); }
  try { sessionStorage.setItem('blumeberg-intro', '1'); } catch {}
  // the count and bar leave first, over the welcome screen's own background
  const out = Promise.all([
    fade($('.wel__count', w), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-30%)' }], .45, EASE.architect),
    fade($('.wel__bar', w), [{ opacity: 1 }, { opacity: 0 }], .35),
  ]);
  return out.then(() => {
    // same frame: the aperture covers the screen, the page becomes visible under it, the welcome screen goes
    set(SHUT, 0); on(); html.classList.remove('intro'); w.remove(); onOpen();
    const opening = run(SHUT, 0, OPEN(), 1.4, 1.35, EASE.expoInOut, .05); return opening.then(offIf(gen));
  });
}
