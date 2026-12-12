import { gsap, Flip, ScrollTrigger, env, $, $$, ph, arrow, gbp, pointer, lenis } from '../lib/core';
import { products, kinds, pagePhotos } from '../data';
import { openProduct } from '../lib/panel';
import { tick } from '../lib/fx';
import { field, mountForms } from '../lib/forms';

const bases: Record<string, number> = { '35mm SLR': 140, 'Rangefinder': 900, 'Medium format': 1100, 'Compact': 380, 'Digital body': 520, 'Lens': 160 };

export default {
  title: 'Shop used cameras · Blumeberg Camera Works',
  label: 'Shop',
  render() {
    return `
<header class="page-head">
  <canvas class="dots" data-dots aria-hidden="true"></canvas>
  <span class="ghost" data-ghost data-pan="-26" aria-hidden="true">Shop</span>
  <div class="page-head__row">
    <h1 data-split="chars" data-now data-kinetic>In the <em>cabinet</em></h1>
    <p class="lead" data-words>Every camera here has been <strong>opened, cleaned, timed and test-rolled</strong> on our bench. Prices include warranty. Reserve by phone and <mark class="hl">we hold it for three days</mark>.</p>
  </div>
</header>
<section class="wrap" aria-label="Cameras for sale">
  <div class="shop-bar">
    <div class="chips" role="group" aria-label="Filter by type">${kinds.map((k) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${k === 'All'}">${k}</button>`).join('')}</div>
    <div class="view-toggle" role="group" aria-label="Layout"><span class="pill-bg"></span><button type="button" data-v="grid" data-cursor="Grid" aria-pressed="true">Grid</button><button type="button" data-v="list" data-cursor="List" aria-pressed="false">List</button></div>
  </div>
  <p class="sr" aria-live="polite" data-count-msg></p>
  <div class="pgrid" data-grid>
    ${products.map((p) => `<button class="pcard" type="button" data-id="${p.id}" data-kind="${p.kind}" data-cursor="View" data-flip-id="${p.id}">
      <div style="position:relative" data-r="${['clipB', 'up', 'clipUp', 'grow'][products.indexOf(p) % 4]}">${ph(p.img, { zoom: true })}<span class="glint"></span></div>
      <div class="pcard__meta"><div>${p.name}<small>${p.kind} · ${p.year} · ${p.condition}</small></div><div>${gbp(p.price)}</div></div>
    </button>`).join('')}
  </div>
  <div class="preview" aria-hidden="true" data-preview></div>
</section>

<section class="sec wrap band" id="sell" style="margin-top:14vh" aria-labelledby="sell-h" data-band data-zone="dark">
  <div class="sell">
    <div class="sell__h">
      <h2 class="h2" data-kin id="sell-h" data-split>Sell us the camera in your <em>drawer</em></h2>
      <p class="lead muted" style="margin-top:28px"><strong>We pay the same day</strong>, by bank transfer or cash. <mark class="hl">Store credit is worth 15% more.</mark> Use the slider for a rough figure, then bring it in for a firm offer.</p>
      <div class="est" style="margin-top:40px" aria-live="polite">
        <div class="label muted">Rough offer</div>
        <div class="est__n" data-est>£0</div>
        <div class="muted" style="font-size:14px;margin-top:8px" data-est-credit></div>
      </div>
      <div class="sell__pic" data-drift data-r="clipB">${ph(pagePhotos.drawer, { ratio: '4/3' })}</div>
    </div>
    <form class="sell__form" data-form>
      <div class="form-body" style="display:grid;gap:22px">
        ${field('What is it?', 'type', { options: Object.keys(bases) })}
        <div class="field"><label for="cond">Condition: <span data-cond-l>Works, light wear</span></label><input class="range" id="cond" type="range" min="0" max="4" value="2" step="1"></div>
        ${field('Make and model', 'model', { required: true, empty: 'Tell us the make and model, for example Nikon FM2.', placeholder: 'Nikon FM2' })}
        ${field('Email address', 'email', { type: 'email', required: true, empty: 'Add your email so we can send the offer.', auto: 'email' })}
        <button class="btn" type="submit" style="justify-self:start">Ask for a valuation ${arrow}</button>
      </div>
      <div class="form-ok"><p class="h3">Thanks, we have your details.</p><p class="muted" style="margin-top:8px">Nadia replies with a firm figure within two working days. Bring the camera in any time we are open.</p></div>
    </form>
  </div>
</section>`;
  },
  mount(root: HTMLElement, sub?: string) {
    const grid = $('[data-grid]', root); const cards = $$('.pcard', grid);
    cards.forEach((c) => c.addEventListener('click', () => openProduct(c.dataset.id!, c.querySelector('.ph')!.getBoundingClientRect())));

    // filters with Flip
    const msg = $('[data-count-msg]', root);
    $$('[data-f]', root).forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.f!; $$('[data-f]', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); tick();
      const st = Flip.getState(cards); const grid = cards[0].parentElement as HTMLElement; grid.style.minHeight = grid.offsetHeight + 'px';
      cards.forEach((c) => c.classList.toggle('is-hidden', k !== 'All' && c.dataset.kind !== k));
      Flip.from(st, { duration: env.reduced ? 0 : .6, ease: 'settle', absolute: true, scale: true, onComplete: () => { grid.style.minHeight = ''; ScrollTrigger.refresh(); }, onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .45, ease: 'settle' }), onLeave: (els) => gsap.to(els, { opacity: 0, scale: .8, duration: .25 }) });
      const n = cards.filter((c) => !c.classList.contains('is-hidden')).length; msg.textContent = `${n} items shown`;
    }));

    // grid / list with a sliding pill
    const vt = $('.view-toggle', root); const pill = $('.pill-bg', vt);
    const place = (b: HTMLElement) => { pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'; };
    const vb = $$('[data-v]', vt); requestAnimationFrame(() => place(vb[0]));
    vb.forEach((b) => b.addEventListener('click', () => {
      vb.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); place(b); tick();
      const st = Flip.getState(cards.map((c) => c.querySelector('.pcard__meta')!));
      grid.classList.toggle('is-list', b.dataset.v === 'list');
      Flip.from(st, { duration: env.reduced ? 0 : .55, ease: 'settle', stagger: Math.min(.02, .3 / Math.max(1, cards.length - 1)) });
      dispatchEvent(new Event('resize'));
    }));

    // floating preview in list view, lagging and tilting after the pointer
    const pv = $('[data-preview]', root); let on = false, x = 0, y = 0, rot = 0;
    cards.forEach((c) => {
      c.addEventListener('pointerenter', () => { if (!grid.classList.contains('is-list') || !env.finePointer) return; const p = products.find((q) => q.id === c.dataset.id)!; pv.innerHTML = ph(p.img); pv.classList.add('is-on'); on = true; gsap.fromTo(pv, { scale: .7 }, { scale: 1, duration: .4, ease: 'settle' }); });
      c.addEventListener('pointerleave', () => { pv.classList.remove('is-on'); on = false; });
    });
    const fn = () => { if (!on) return; const tx = pointer.x + 30, ty = pointer.y - 160; rot += ((tx - x) * .08 - rot) * .2; x += (tx - x) * .14; y += (ty - y) * .14; pv.style.translate = `${x}px ${y}px`; pv.style.rotate = `${Math.max(-12, Math.min(12, rot))}deg`; };
    gsap.ticker.add(fn);

    // valuation estimator
    const sel = $('select', root) as HTMLSelectElement; const rng = $('#cond', root) as HTMLInputElement; const est = $('[data-est]', root); const cred = $('[data-est-credit]', root); const cl = $('[data-cond-l]', root);
    const conds = ['Not working', 'Works, heavy wear', 'Works, light wear', 'Very good', 'Like new'], mult = [.25, .55, .8, 1, 1.2];
    const o = { v: 0 };
    const upd = () => { const v = Math.round(bases[sel.value] * mult[+rng.value]); cl.textContent = conds[+rng.value]; gsap.to(o, { v, duration: env.reduced ? 0 : .8, ease: 'settle', onUpdate: () => { est.textContent = gbp(Math.round(o.v)); } }); cred.textContent = `or ${gbp(Math.round(v * 1.15))} in store credit`; };
    sel.addEventListener('change', upd); rng.addEventListener('input', upd); upd();
    mountForms(root);
    if (!env.reduced) gsap.fromTo($('[data-band]', root), { clipPath: 'inset(8% 6% 0% 6% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: $('[data-band]', root), start: 'top bottom', end: 'top 35%', scrub: true } });

    if (sub === 'sell') setTimeout(() => { const t = $('#sell', root); lenis ? lenis.scrollTo(t, { offset: -40, duration: 1.6 }) : t.scrollIntoView(); }, 600);
    else if (sub && products.find((p) => p.id === sub)) setTimeout(() => openProduct(sub), 500);
    return () => gsap.ticker.remove(fn);
  },
};
