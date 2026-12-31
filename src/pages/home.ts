import { gsap, env, $, $$, ph, arrow, gbp, pointer, clamp, pageReady, place, spot, steps, PHOTO_V } from '../lib/core';
import { products, kit, kinds, heroBg, shop } from '../data';
import type { HeroApi, HeroCard } from '../lib/hero3d';
import { openProduct } from '../lib/panel';
import { cursorLabel, tick, openState } from '../lib/fx';

export function hoursTable() {
  const today = openState().idx;
  const f = (x: number) => { const h = Math.floor(x), m = Math.round((x % 1) * 60); return `${h > 12 ? h - 12 : h}${m ? ':' + String(m).padStart(2, '0') : ''} ${h >= 12 ? 'pm' : 'am'}`; };
  return `<table class="hours"><caption class="sr">Opening hours</caption><tbody>${shop.hours.map((d, i) => `<tr class="${i === today ? 'is-today' : ''}"><td>${d.d}</td><td>${d.open === null ? 'Closed' : `${f(d.open)} - ${f(d.close!)}`}</td></tr>`).join('')}</tbody></table>`;
}

let hero: HeroApi | null = null;

// The shop-floor photo behind the hero, with its blur and muted colour baked in (tools/bake-hero-bg.py): a 4.5 KB picture
// the browser only stretches, instead of a live blur filter re-run on every frame the backdrop drifts with the cursor.
const heroBackdrop = () => `<div class="ph has-photo" style="--r:auto;--a:${heroBg.tint[0]};--b:${heroBg.tint[1]}" role="img" aria-label="${heroBg.label}"><div class="ph-in"><img src="images/hero-bg-soft.webp${PHOTO_V}" alt="" fetchpriority="high" decoding="async" onload="this.classList.add('is-in')" onerror="this.classList.add('is-in')"></div></div>`;

// The home page is the hero and nothing else: one screen, like the reference.
export default {
  title: 'Blumeberg Camera Works · Cameras bought, rented and repaired in Shoreditch',
  label: 'Blumeberg',
  render() {
    return `
<section class="hero" data-hero aria-label="Blumeberg Camera Works">
  <div class="hero__bg" data-hero-bg data-pan="-18">${heroBackdrop()}</div>
  <canvas class="dots hero__dots" data-dots aria-hidden="true"></canvas>
  <div class="hero__word" aria-hidden="true" data-pan="14">${'BLUMEBERG'.split('').map((c) => `<span>${c}</span>`).join('')}</div>
  <canvas class="hero__canvas" aria-hidden="true"></canvas>
  <div class="hero__fallback" aria-hidden="true">${products.slice(0, 6).map((p, i) => `<div style="left:${[8, 70, 22, 78, 40, 58][i]}%;top:${[18, 14, 62, 58, 10, 70][i]}%;transform:rotate(${[-6, 5, 4, -3, 2, -5][i]}deg)">${ph(p.img)}</div>`).join('')}</div>
  <div class="hero__ui">
    <ul class="hero__filter glass" data-pan="-8" aria-label="Show cameras by type">${kinds.map((k) => `<li><button type="button" data-kind="${k}" aria-pressed="${k === 'All'}">${k === 'All' ? 'Everything in stock' : k}</button></li>`).join('')}</ul>
    <div class="hero__copy glass" data-pan="6">
      <h1 data-split data-now data-delay=".2">Cameras bought, rented and repaired on Redchurch Street.</h1>
      <div class="hero__actions" data-hero-actions>
        <a class="btn" href="#/rent">Book a rental ${arrow}</a>
        <a class="btn btn--ghost" href="#/repairs">Get a repair quote</a>
      </div>
    </div>
    <div class="hero__foot glass glass--pill" data-pan="-6">
      <span>© 2026 Blumeberg Camera Works</span>
      <button class="switch" type="button" aria-pressed="false" data-zerog>Zero gravity <i aria-hidden="true"></i></button>
    </div>
    <div class="hero__hint glass glass--pill" data-hint>Drag around the camera to spin the vortex. Click a card to open it.</div>
  </div>
  <ul class="sr">${products.map((p) => `<li><a href="#/shop/${p.id}">${p.name}, ${gbp(p.price)}</a></li>`).join('')}</ul>
</section>`;
  },

  mount(root: HTMLElement) {
    const cleanups: (() => void)[] = [];
    const heroEl = $('[data-hero]', root);

    /* 3D hero */
    const cards: HeroCard[] = [
      ...products.slice(0, env.mobile ? 6 : 10).map((p) => ({ id: p.id, name: p.name, kind: p.kind, sub: `${gbp(p.price)} · ${p.year}`, img: p.img })),
      ...kit.slice(0, env.mobile ? 3 : 6).map((k) => ({ id: 'kit:' + k.id, name: k.name, kind: 'Rental', sub: `${gbp(k.day)} a day`, img: k.img, land: true })),
    ];
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#C9412F';
    // the 3D code is a separate download that only this page asks for
    let gone = false;
    // the model loader and its meshopt decoder are asked for together with the 3D code, not after it has run: on a slow line they
    // used to queue behind the sixteen card photos and held the camera back by several seconds
    import('three/addons/loaders/GLTFLoader.js'); import('three/addons/libs/meshopt_decoder.module.js');
    // behind the welcome screen the count moves with the scene: the 3D code, the model, each card photo and the shader compile are a step each
    const st = steps(cards.length + 3);
    pageReady.p = import('../lib/hero3d').then(({ createHero }) => {
      st.step(); if (gone) return st.rest();
      hero = createHero($('.hero__canvas', root) as HTMLCanvasElement, cards, {
        model: shop.heroModel || undefined, accent,
        onOpen: (c, rect) => { if (c.id.startsWith('kit:')) location.hash = '#/rent'; else openProduct(c.id, rect); },
        onHover: (c) => { cursorLabel(c ? (c.id.startsWith('kit:') ? 'Rent' : 'View') : null); if (c) tick(); },
        onModel: () => tick(), step: st.step,
      });
      hero.intro();
      return hero.ready;
    }).catch(() => document.documentElement.classList.add('no-webgl')).finally(st.rest);
    cleanups.push(() => { gone = true; hero?.destroy(); hero = null; cursorLabel(null); });


    $$('[data-kind]', root).forEach((b) => b.addEventListener('click', () => {
      $$('[data-kind]', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); hero?.setFilter(b.dataset.kind!); tick();
    }));
    const zg = $('[data-zerog]', root);
    zg.addEventListener('click', () => { const v = zg.getAttribute('aria-pressed') !== 'true'; zg.setAttribute('aria-pressed', String(v)); hero?.setZeroG(v); tick(); });


    // giant word: letters widen, thicken and warm toward the pointer
    const letters = $$('.hero__word span', root); let centres: number[] = [];
    let hpl = place(heroEl);
    const measure = () => { hpl = place(heroEl); centres = letters.map((l) => { const r = l.getBoundingClientRect(); return r.left + r.width / 2; }); };
    measure(); addEventListener('resize', measure); cleanups.push(() => removeEventListener('resize', measure));
    if (!env.reduced) {
      // Every frame gets the exact in-between width and weight (no stepping), eased at the same rate whatever the frame rate,
      // and a letter is only rewritten while it is still moving. The word sits on its own layer, so these redraws never touch the dither behind it.
      const st = letters.map(() => ({ v: 0 }));
      const fn = (_t: number, dms: number) => {
        const r = spot(hpl); if (r.top + r.height < 0) return;
        const k = 1 - Math.pow(1 - .16, Math.min(dms, 100) / 16.67);
        letters.forEach((l, i) => {
          const d = Math.abs(pointer.x - centres[i]) / innerWidth; const lin = pointer.moved ? clamp(1 - d * 5, 0, 1) : 0;
          const t = lin * lin * (3 - 2 * lin);   // smoothstep: no kink where a letter starts to react
          const v = st[i].v + (t - st[i].v) * k;
          if (Math.abs(v - st[i].v) < .0004 && Math.abs(t - v) < .0004) return;
          st[i].v = v;
          l.style.fontStretch = (108 + v * 34).toFixed(2) + '%'; l.style.fontWeight = (640 + v * 260).toFixed(1);
          l.style.color = 'color-mix(in oklab, var(--accent) ' + (Math.min(1, v * 1.4) * 100).toFixed(1) + '%, var(--ink))';
          l.style.translate = '0 ' + (-v * 3).toFixed(3) + '%';   // translate, not transform: the intro tween owns transform
        });
      };
      gsap.ticker.add(fn); cleanups.push(() => gsap.ticker.remove(fn));
      gsap.from(letters, { yPercent: 70, opacity: 0, rotate: 6, duration: 1.1, ease: 'settle', stagger: .04, delay: .1, onComplete: measure });
      gsap.from($$('.hero__ui > .glass', root), { y: 28, opacity: 0, scale: .96, duration: .8, ease: 'settle', stagger: .06, delay: .45, clearProps: 'scale,opacity' });
      gsap.fromTo($('.hero__bg .ph-in', root), { '--zoom': 1.3 }, { '--zoom': 1.08, duration: 1.6, ease: 'settle' });
    }
    return () => cleanups.forEach((f) => f());
  },
};
