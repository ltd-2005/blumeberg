import '@fontsource-variable/anybody/standard.css';
import '@fontsource-variable/geist/index.css';
import './styles.css';
import { gsap, ScrollTrigger, env, $, $$, lenis, initScroll, stopScroll, startScroll, scrollTop, announce, fontsReady, fontsAll, arrow, primeImages, pageReady, track, gate, gateProgress } from './lib/core';
import { initSound, initTheme, initClock, initHeader, initMenu, initCursor, initGrain, initTexture, initScrollbar, zones, rollLabels, magnets, glints, tilts, drift, reveals, marquee, pans, kinetic, ditherField, initHalftone } from './lib/fx';
import { irisClose, irisOpen, welcomeShown, welcomeCount, welcomeLift } from './lib/iris';
import { initFrameMonitor, settleFrames } from './lib/perf';
import { initPanel, close as closePanel, openProduct } from './lib/panel';
import { shop } from './data';
import home from './pages/home';
import shopPage from './pages/shop';
import rent from './pages/rent';
import repairs from './pages/repairs';
import about from './pages/about';
import contact from './pages/contact';

type Page = { title: string; label: string; render(): string; mount(root: HTMLElement, sub?: string): void | (() => void) };
const routes: Record<string, Page> = { '': home, shop: shopPage, rent, repairs, about, contact };

const main = $('#main');
let fieldCv: HTMLCanvasElement | null = null;
let current = ''; let ctx: gsap.Context | null = null; let ftrCtx: gsap.Context | null = null; let cleanups: (() => void)[] = []; let navs = 0; let busy = false; let queued = false;

const parse = () => { const h = location.hash; if (h && !h.startsWith('#/')) return null; const [name = '', sub] = h.replace(/^#\/?/, '').split('/'); return { name: routes[name] ? name : '', sub }; };

function footer() {
  const f = $('#ftr');
  f.innerHTML = `<canvas class="dots ftr__dots" data-dots aria-hidden="true"></canvas><div class="ftr__top">
    <div class="ftr__col"><h3>Visit</h3><p>${shop.street}<br>${shop.area}</p><p style="margin-top:10px"><span data-open-text></span></p><a class="btn btn--sm" style="margin-top:18px;--bg:var(--paper);--fg:var(--ink)" href="#/contact">Plan your visit ${arrow}</a></div>
    <div class="ftr__col"><h3>Shop</h3><a href="#/shop" data-roll>Cameras for sale</a><a href="#/shop/sell" data-roll>Sell or trade in</a><a href="#/rent" data-roll>Rental kit</a><a href="#/repairs" data-roll>Repairs</a></div>
    <div class="ftr__col"><h3>Contact</h3><a href="tel:+442079460381" data-roll>${shop.phone}</a><a href="mailto:${shop.email}" data-roll>Email the counter</a><a href="#/about" data-roll>About us</a></div>
  </div>
  <div class="ftr__big" aria-hidden="true" data-big data-pan="12">${'Blumeberg'.split('').map((c) => `<span>${c}</span>`).join('')}</div>
  <div class="ftr__base"><span>© 2026 Blumeberg Camera Works Ltd. A fictional shop.</span><span>Company no. 09140221 · VAT GB 214 7781 06</span><span>3D camera: <a href="https://sketchfab.com/3d-models/canon-at-1-retro-camera-9de66868d0f240e985da00c9480bfc82" target="_blank" rel="noopener" style="text-decoration:underline">Canon AT-1 Retro Camera</a> by AleixoAlonso, CC BY 4.0</span><button type="button" class="tool" data-top style="color:inherit">Back to top</button></div>`;
  rollLabels(f); magnets(f); pans(f); ditherField($('canvas[data-dots]', f) as HTMLCanvasElement);
  $('[data-top]', f).addEventListener('click', () => { lenis ? lenis.scrollTo(0, { duration: 2.2 }) : scrollTo({ top: 0, behavior: 'smooth' }); });
  const big = $('[data-big]', f);
  const fit = () => {
    big.style.fontSize = '100px'; const w = big.scrollWidth; const target = f.clientWidth - parseFloat(getComputedStyle(f).paddingLeft) * 2;
    big.style.fontSize = (100 * (target * .99) / w) + 'px';
    f.style.position = f.offsetHeight < innerHeight ? 'sticky' : 'relative';
  };
  new ResizeObserver(fit).observe(f); fontsReady.then(fit);
}
function footerAnim() {
  if (env.reduced) return;
  gsap.from($$('[data-big] span', document), { yPercent: 110, rotate: 8, transformOrigin: '0 100%', duration: .8, ease: 'settle', stagger: .025, scrollTrigger: { trigger: document.getElementById('ftr'), start: 'top 92%', toggleActions: 'play none none reverse' } });
}

function setNav(name: string) {
  $$('.hdr__nav a, #menu a').forEach((a) => { const on = a.getAttribute('href') === `#/${name}` || (name === '' && a.getAttribute('href') === '#/'); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
}

// the next frame (or 100 ms, for a tab opened in the background, where frames do not run)
const frame = () => new Promise<void>((r) => { requestAnimationFrame(() => r()); setTimeout(r, 100); });
async function go(first = false) {
  const r = parse(); if (!r) return;
  if (busy) { queued = true; return; }
  const page = routes[r.name];
  // same page: only handle the sub-route
  if (!first && r.name === current) {
    if (r.name === 'shop' && r.sub && r.sub !== 'sell') return openProduct(r.sub);
    if (r.sub === 'book' || r.sub === 'sell') { const t = $(r.sub === 'book' ? '#book' : '#sell'); lenis ? lenis.scrollTo(t, { offset: -60, duration: 1.8 }) : t?.scrollIntoView(); }
    return;
  }
  busy = true; navs++; settleFrames(4000);
  if (!first) { closePanel(); stopScroll(); await irisClose(page.label); }
  // Behind a closed aperture (or the welcome screen) the page's entrance animations are held at their first frame, so they play
  // once it opens instead of running unseen while the page builds. The aperture itself runs on the compositor, not on GSAP.
  const hold = !first || welcomeShown();
  if (hold) gsap.globalTimeline.pause();
  // the old page's animations are stopped, not rewound: rewinding restored the inline styles of hundreds of elements that are thrown
  // away on the next line (up to 140 ms on a page change). The footer's letters live outside the page, so their entrance is rewound.
  cleanups.forEach((f) => f()); cleanups = []; ctx?.kill(false); ftrCtx?.revert(); ScrollTrigger.getAll().forEach((t) => t.kill());
  main.innerHTML = page.render(); document.title = page.title; current = r.name;
  scrollTop(); setNav(r.name); document.body.classList.toggle('is-home', r.name === '');
  // the new page's first style and layout get a frame of their own, so building the page comes in a few shorter pieces
  // instead of one long block (the pointer and anything else on the main thread keep moving in between).
  // Only while the page is covered: on a visible first load the entrance states must be set before anything paints.
  if (hold) await frame();
  ctx = gsap.context(() => {
    const c = page.mount(main, r.sub); if (c) cleanups.push(c);
    reveals(main);
  }, main);
  ftrCtx = gsap.context(footerAnim);
  if (hold) await frame();
  rollLabels(main); magnets(main); glints(main); tilts(main); drift(main);
  $$('[data-marquee]', main).forEach((m) => cleanups.push(marquee(m)));
  // behind the welcome screen every photo on the page is fetched and decoded before the count may reach 100
  const intro = first && welcomeShown();
  cleanups.push(pans(main), kinetic(main), zones(main)); const photosIn = primeImages(main, intro); if (intro) gate.sealed = true;
  // the page's dither field reuses the last page's canvas and its WebGL context (a new context makes the page wait for the graphics card)
  $$<HTMLCanvasElement>('canvas[data-dots]', main).forEach((c) => {
    if (fieldCv) { fieldCv.className = c.className; c.replaceWith(fieldCv); c = fieldCv; } else fieldCv = c;
    cleanups.push(ditherField(c, true));
  });
  ScrollTrigger.refresh();
  // a page that builds something heavy (the home page's 3D scene) gets time to do it while it is covered, so the opening does not stutter:
  // up to 1.2 s behind the aperture. Behind the welcome screen it is waited for in full, with every photo on the page
  // (Đạt, 2026-12-17: everything loaded before the count reaches 100). 45 s is only a safety net for a connection that stalls outright.
  if (intro) await Promise.race([Promise.all([pageReady.p, photosIn]), new Promise((r) => setTimeout(r, 45000))]);
  else if (hold && pageReady.p) await Promise.race([pageReady.p, new Promise((r) => setTimeout(r, 1200))]);
  pageReady.p = null;
  if (!first) { gsap.globalTimeline.resume(); await irisOpen(navs > 3); startScroll(); main.focus({ preventScroll: true }); announce(`${page.label} page`); }
  busy = false;
  if (queued) { queued = false; go(); }
}

async function boot() {
  initGrain(); initTexture(); initHalftone(); initScroll(); initTheme(); initSound(); initClock(); initHeader(); initMenu(); initCursor(); initScrollbar(); initPanel(); initFrameMonitor();
  rollLabels(document); magnets($('#hdr'));
  footer();
  const intro = welcomeShown();
  // the header's entrance is set up before anything can paint it, so it never shows for a frame first (index.html keeps it hidden until here)
  if (intro) gsap.globalTimeline.pause();
  gsap.from('#hdr > *', { y: -30, opacity: 0, duration: .7, ease: 'settle', stagger: .04, delay: intro ? .4 : .2 });
  document.documentElement.classList.add('booted');
  // behind the welcome screen, every font face is counted with no time cap
  const fontsIn = intro ? track(fontsAll(), 2) : fontsReady;
  await fontsReady; document.documentElement.classList.add('ready');
  // first visit: the welcome screen (already on screen from index.html) counts while the page and the 3D scene are built behind it
  let built = () => {}; const builtP = new Promise<void>((r) => (built = r));
  const counted = welcomeCount(builtP, gateProgress);
  await go(true);
  // then two more frames, so the last textures and photos to arrive are drawn once before the screen lifts
  if (intro) { await Promise.race([fontsIn, new Promise((r) => setTimeout(r, 45000))]); await frame(); await frame(); }
  built();
  if (intro) { await counted; welcomeLift(() => gsap.globalTimeline.resume()); }
  else gsap.globalTimeline.resume();
  addEventListener('hashchange', () => go());
  addEventListener('load', () => ScrollTrigger.refresh());
}
boot();

// Keep photos and the 3D camera between visits (public/sw.js). Not inside frames, such as the preview, and only over https or on this machine.
try {
  if ('serviceWorker' in navigator && window.top === window && (location.protocol === 'https:' || location.hostname === 'localhost'))
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}), { once: true });
} catch { /* a blocked frame check or storage: carry on without it */ }
