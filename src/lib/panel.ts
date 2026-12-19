import { gsap, env, $, $$, ph, photoOf, gbp, arrow, rich, stopScroll, startScroll } from './core';
import { products, Product } from '../data';
import { shutter, magnets, cursorLabel, wordMarquee } from './fx';
import { setCovered } from './perf';

// once the window has finished opening it hides the page, so the 3D hero and moving backgrounds underneath pause until it closes.
// The page is also taken out of drawing (body.page-under, visibility: hidden): the window's backdrop is opaque, but the browser still
// composited every layer of the page under it on each frame (the marquee and the cursor make a new frame 60 times a second), about
// 40% of the window's drawing work. Hidden layers are skipped. It comes back the moment the window starts to close.
let coverTimer = 0;
const cover = (v: boolean) => { setCovered(v); document.body.classList.toggle('page-under', v); };

let stopMarquee: (() => void) | null = null;
let current: Product | null = null; let returnFocus: HTMLElement | null = null; let origin: DOMRect | null = null;

const BENCH: [string, [string, string]][] = [
  ['Repair bench, loupe and screwdrivers', ['#B4B8B6', '#373B3B']],
  ['Open shutter assembly under a lamp', ['#C2BDB3', '#3B362F']],
  ['Tomasz at the bench, head down over a shutter', ['#B3B6B5', '#2E3231']],
  ['Repair room downstairs, bench lamp on', ['#8F8A80', '#2A2824']],
];

// The soft backdrop behind the window: the camera's own photo, small and blurred, on paper. It used to be a live frosted blur of the
// page (backdrop-filter), which the browser redid over the whole screen on every frame anything moved in the window (the marquee,
// the cursor): ~60% of each frame, the window ran at about a third of the page's frame rate. This one is a still image the browser
// paints once and reuses, so the window costs no more than the page.
const backdrop = (p: Product) => {
  const f = photoOf(p.img);
  return f ? `<img class="panel__bd" src="${f.url(480)}" alt="" decoding="async" onload="this.classList.add('is-in')" onerror="this.remove()">`
    : `<i class="panel__bd is-in" style="background:linear-gradient(135deg, ${p.img.tint[0]}, ${p.img.tint[1]})"></i>`;
};

const closeSvg = `<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1 1 13" stroke="currentColor" stroke-width="1.6"/></svg>`;

function html(p: Product) {
  const i = products.indexOf(p); const next = products[(i + 1) % products.length];
  // the camera's own photos, then one of the workshop photos (how it was checked). Every label must be one of the 50 real photos:
  // an invented label has no file and stays a halftone placeholder (it did: "<name>, serial plate and condition close-up").
  const bench = BENCH[i % BENCH.length];
  const imgs = [p.img, ...p.gallery, { label: bench[0], tint: bench[1], ratio: '16/10' }];
  // the marquee: what this camera is and what we did to it, with its own photos as pills between the words
  const word = (t: string) => `<span class="pmq__w">${t}</span>`; const pill = (im: typeof p.img) => `<span class="pmq__p">${ph(im, { ratio: 'auto' })}</span>`;
  const mq = [word(p.name), pill(p.img), word(p.year), word(p.condition), pill(imgs[1] || p.img), word('Opened'), word('Cleaned'), word('Timed'), pill(imgs[imgs.length - 1]), word('Test-rolled'), word(gbp(p.price)), pill(p.img), word('On Redchurch Street')];
  return `<div class="panel__scrim" data-close>${backdrop(p)}</div>
  <div class="panel__sheet" role="dialog" aria-modal="true" aria-labelledby="panel-title">
    <div class="panel__info">
      <button class="panel__close" type="button" data-close aria-label="Close">${closeSvg}</button>
      <h2 class="panel__title" id="panel-title">${p.name}</h2>
      <div class="panel__price">${gbp(p.price)}</div>
      <p class="muted">${rich(p.note)}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#/contact" data-close-nav>Reserve at the counter ${arrow}</a><a class="btn btn--ghost" href="#/repairs" data-close-nav>How we test</a></div>
      <dl class="panel__specs"><dt>Made</dt><dd>${p.year}</dd><dt>Condition</dt><dd>${p.condition}</dd>${p.specs.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
    </div>
    <div class="panel__media" data-lenis-prevent>
      ${imgs.map((im, k) => `<div class="pix" data-drift>${ph(im, { ratio: im.ratio || (k === 0 ? '4/3' : '4/3') })}</div>`).join('')}
    </div>
    <button class="btn btn--sm panel__next" type="button" data-next="${next.id}">Next: ${next.name} ${arrow}</button>
    <div class="pmq" data-pmq aria-hidden="true"><div class="pmq__in"><div class="pmq__set">${mq.join('')}</div></div></div>
  </div>`;
}

export function openProduct(id: string, from?: DOMRect) {
  const p = products.find((x) => x.id === id); if (!p) return;
  const el = $('#panel'); const firstOpen = el.hidden;
  if (firstOpen) returnFocus = document.activeElement as HTMLElement;
  current = p; origin = from || origin;
  const oldBd = firstOpen ? null : $('.panel__bd', el) as HTMLElement | null;
  el.innerHTML = html(p); el.hidden = false;
  // next camera: the old backdrop stays under the new one until the new photo has faded in
  if (oldBd) { const bd = $('.panel__bd', el); bd.before(oldBd); const drop = () => setTimeout(() => oldBd.remove(), 700); if (bd.classList.contains('is-in') || (bd as HTMLImageElement).complete) drop(); else { bd.addEventListener('load', drop); bd.addEventListener('error', drop); } } document.body.classList.add('panel-open'); stopScroll(); shutter(); cursorLabel(null);
  clearTimeout(coverTimer); // the backdrop is opaque once its .4 s fade is done, so the page goes then, not when the whole opening has played: the rest of the opening
  // (the sheet unclipping, the text rising) no longer draws the page underneath on every frame
  coverTimer = window.setTimeout(() => { if (current) cover(true); }, firstOpen && !env.reduced ? 450 : 300);
  magnets(el);
  stopMarquee?.(); stopMarquee = wordMarquee($('[data-pmq]', el));
  const sheet = $('.panel__sheet', el); const scrim = $('.panel__scrim', el);
  if (env.reduced) gsap.from(sheet, { opacity: 0, duration: .2 });
  else if (firstOpen) {
    const r = sheet.getBoundingClientRect(); const o = from || new DOMRect(innerWidth / 2 - 40, innerHeight / 2 - 50, 80, 100);
    const ins = `inset(${o.top - r.top}px ${r.right - o.right}px ${r.bottom - o.bottom}px ${o.left - r.left}px round 6px)`;
    gsap.fromTo(sheet, { clipPath: ins }, { clipPath: 'inset(0px 0px 0px 0px round 18px)', duration: .65, ease: 'architect', clearProps: 'clipPath' });
    gsap.from(scrim, { opacity: 0, duration: .4, ease: 'quiet' });
    // clearProps: a leftover inline transform would override the close button's own hover turn
    gsap.from($$('.panel__info > *', el), { y: 30, opacity: 0, duration: .6, ease: 'settle', stagger: .04, delay: .2, clearProps: 'transform,opacity' });
  } else {
    gsap.from($$('.panel__info > *', el), { y: 24, opacity: 0, duration: .5, ease: 'settle', stagger: .035, clearProps: 'transform,opacity' });
  }
  // pixelated images settle into focus one after another
  const pix = $$('.pix', el); pix.forEach((x, i) => setTimeout(() => x.classList.add('is-in'), (env.reduced ? 0 : 120) + Math.min(i, 5) * 60));
  $$('[data-close]', el).forEach((b) => b.addEventListener('click', close));
  $$('[data-close-nav]', el).forEach((b) => b.addEventListener('click', () => close()));
  $('[data-next]', el).addEventListener('click', () => {
    const nid = ($('[data-next]', el) as HTMLElement).dataset.next!;
    if (env.reduced) return openProduct(nid);
    gsap.to(sheet, { xPercent: -6, opacity: 0, duration: .3, ease: 'architect', onComplete: () => { openProduct(nid); gsap.from($('.panel__sheet'), { xPercent: 6, opacity: 0, duration: .45, ease: 'settle' }); } });
  });
  ($('.panel__close', el) as HTMLElement).focus({ preventScroll: true });
}

export function close() {
  const el = $('#panel'); if (el.hidden) return;
  clearTimeout(coverTimer); cover(false);
  const sheet = $('.panel__sheet', el); const scrim = $('.panel__scrim', el);
  const done = () => { stopMarquee?.(); stopMarquee = null; el.hidden = true; el.innerHTML = ''; document.body.classList.remove('panel-open'); startScroll(); returnFocus?.focus?.({ preventScroll: true }); current = null; };
  if (env.reduced) return done();
  gsap.to(sheet, { scale: .94, opacity: 0, duration: .55, ease: 'architect' });   // no blur filter here: blurring a full-screen sheet every frame cost more than it showed
  gsap.to(scrim, { opacity: 0, duration: .4, ease: 'quiet', onComplete: done });
}

export function initPanel() {
  addEventListener('keydown', (e) => {
    const el = $('#panel'); if (el.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { // trap focus
      const f = $$<HTMLElement>('button, a, [tabindex]:not([tabindex="-1"])', el); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
export const panelOpen = () => !!current;
