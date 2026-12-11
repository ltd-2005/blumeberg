import { gsap, env, $, $$, ph, arrow, gbp, pointer, clamp } from '../lib/core';
import { products, kit, kinds, brandsServiced, heroBg, shop } from '../data';
import type { HeroApi, HeroCard } from '../lib/hero3d';
import { openProduct } from '../lib/panel';
import { cursorLabel, tick, openState } from '../lib/fx';

export function hoursTable() {
  const today = openState().idx;
  const f = (x: number) => { const h = Math.floor(x), m = Math.round((x % 1) * 60); return `${h > 12 ? h - 12 : h}${m ? ':' + String(m).padStart(2, '0') : ''} ${h >= 12 ? 'pm' : 'am'}`; };
  return `<table class="hours"><caption class="sr">Opening hours</caption><tbody>${shop.hours.map((d, i) => `<tr class="${i === today ? 'is-today' : ''}"><td>${d.d}</td><td>${d.open === null ? 'Closed' : `${f(d.open)} - ${f(d.close!)}`}</td></tr>`).join('')}</tbody></table>`;
}

let hero: HeroApi | null = null;

// The home page is the hero and nothing else: one screen, like the reference.
export default {
  title: 'Blumeberg Camera Works · Cameras bought, rented and repaired in Shoreditch',
  label: 'Blumeberg',
  render() {
    return `
<section class="hero" data-hero aria-label="Blumeberg Camera Works">
  <div class="hero__bg" data-hero-bg data-pan="-18">${ph(heroBg, { eager: true, ratio: 'auto' })}</div>
  <canvas class="dots hero__dots" data-dots aria-hidden="true"></canvas>
  <div class="hero__word" aria-hidden="true" data-pan="14">${'BLUMEBERG'.split('').map((c) => `<span>${c}</span>`).join('')}</div>
  <canvas class="hero__canvas" aria-hidden="true"></canvas>
  <div class="hero__fallback" aria-hidden="true">${products.slice(0, 6).map((p, i) => `<div style="left:${[8, 70, 22, 78, 40, 58][i]}%;top:${[18, 14, 62, 58, 10, 70][i]}%;transform:rotate(${[-6, 5, 4, -3, 2, -5][i]}deg)">${ph(p.img)}</div>`).join('')}</div>
  <div class="hero__ui">
    <div class="hero__brands glass" data-pan="8"><p>We service and stock</p><ul data-brands>${brandsServiced.slice(0, 3).map((b) => `<li>${b}</li>`).join('')}</ul></div>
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
      ...products.slice(0, env.mobile ? 8 : 12).map((p) => ({ id: p.id, name: p.name, kind: p.kind, sub: `${gbp(p.price)} · ${p.year}`, img: p.img })),
      ...kit.slice(0, env.mobile ? 3 : 8).map((k) => ({ id: 'kit:' + k.id, name: k.name, kind: 'Rental', sub: `${gbp(k.day)} a day`, img: k.img, land: true })),
    ];
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#C9412F';
    // the 3D code is a separate download that only this page asks for
    let gone = false;
    import('../lib/hero3d').then(({ createHero }) => {
      if (gone) return;
      hero = createHero($('.hero__canvas', root) as HTMLCanvasElement, cards, {
        model: shop.heroModel || undefined, accent,
        onOpen: (c, rect) => { if (c.id.startsWith('kit:')) location.hash = '#/rent'; else openProduct(c.id, rect); },
        onHover: (c) => { cursorLabel(c ? (c.id.startsWith('kit:') ? 'Rent' : 'View') : null); if (c) tick(); },
        onModel: () => tick(),
      });
      hero.intro();
    }).catch(() => document.documentElement.classList.add('no-webgl'));
    cleanups.push(() => { gone = true; hero?.destroy(); hero = null; cursorLabel(null); });


    $$('[data-kind]', root).forEach((b) => b.addEventListener('click', () => {
      $$('[data-kind]', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); hero?.setFilter(b.dataset.kind!); tick();
    }));
    const zg = $('[data-zerog]', root);
    zg.addEventListener('click', () => { const v = zg.getAttribute('aria-pressed') !== 'true'; zg.setAttribute('aria-pressed', String(v)); hero?.setZeroG(v); tick(); });

    // brand ticker: names rise out and new ones rise in
    const ul = $('[data-brands]', root); let bi = 3;
    const bt = setInterval(() => {
      if (env.reduced) return;
      const lis = $$('li', ul);
      gsap.to(lis, { yPercent: -120, opacity: 0, duration: .6, ease: 'architect', stagger: .06, onComplete: () => {
        lis.forEach((li) => { li.textContent = brandsServiced[bi++ % brandsServiced.length]; });
        gsap.fromTo(lis, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .8, ease: 'settle', stagger: .06 });
      } });
    }, 2600);
    cleanups.push(() => clearInterval(bt));

    // giant word: letters widen, thicken and warm toward the pointer
    const letters = $$('.hero__word span', root); let centres: number[] = [];
    const measure = () => { centres = letters.map((l) => { const r = l.getBoundingClientRect(); return r.left + r.width / 2; }); };
    measure(); addEventListener('resize', measure); cleanups.push(() => removeEventListener('resize', measure));
    if (!env.reduced) {
      const st = letters.map(() => ({ v: 0 }));
      const fn = () => {
        const r = heroEl.getBoundingClientRect(); if (r.bottom < 0) return;
        letters.forEach((l, i) => {
          const d = Math.abs(pointer.x - centres[i]) / innerWidth; const t = pointer.moved ? clamp(1 - d * 5, 0, 1) : 0;
          const pv = st[i].v; st[i].v += (t - st[i].v) * .12; const v = st[i].v;
          if (Math.abs(v - pv) < .0004) return;
          l.style.setProperty('--wd', (108 + v * 34).toFixed(1) + '%'); l.style.setProperty('--wg', String(Math.round(640 + v * 260)));
          l.style.setProperty('--mix', (Math.min(1, v * 1.4) * 100).toFixed(0) + '%'); l.style.setProperty('--ly', (-v * 3).toFixed(2) + '%');
        });
      };
      gsap.ticker.add(fn); cleanups.push(() => gsap.ticker.remove(fn));
      gsap.from(letters, { yPercent: 70, opacity: 0, rotate: 6, duration: 1.6, ease: 'settle', stagger: .05, delay: .1, onComplete: measure });
      gsap.from($$('.hero__ui > .glass', root), { y: 28, opacity: 0, scale: .96, duration: 1.2, ease: 'settle', stagger: .08, delay: .7, clearProps: 'scale,opacity' });
      gsap.fromTo($('.hero__bg .ph-in', root), { '--zoom': 1.3 }, { '--zoom': 1.08, duration: 2.4, ease: 'settle' });
    }
    return () => cleanups.forEach((f) => f());
  },
};
