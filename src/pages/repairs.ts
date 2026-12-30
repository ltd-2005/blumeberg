import { gsap, env, $, $$, ph, arrow, rich, photoOf } from '../lib/core';
import { repairSteps, repairPrices, beforeAfter, repairMix, brandsServiced, pagePhotos } from '../data';
import { donut, barChart, mountCharts } from '../lib/charts';
import { field, mountForms } from '../lib/forms';
import { tick } from '../lib/fx';
import { statsBlock, photoBand } from '../lib/blocks';

export default {
  title: 'Camera repair and servicing · Blumeberg Camera Works',
  label: 'Repairs',
  render() {
    return `
<header class="page-head">
  <canvas class="dots" data-dots aria-hidden="true"></canvas>
  <span class="ghost" data-ghost data-pan="-26" aria-hidden="true">Repair</span>
  <div class="page-head__row">
    <h1 data-split="chars" data-now data-kinetic>Back on the <em>bench</em></h1>
    <p class="lead" data-words>Three technicians, a shutter tester, a collimator and a darkroom for test rolls. <strong>Free assessment at the counter</strong>, <mark class="hl">written quote within two working days</mark>.</p>
  </div>
</header>
${photoBand(pagePhotos.repairRoom)}
<section class="sec wrap" data-proc aria-labelledby="proc-h" style="padding-top:4vh">
  <h2 class="h2" data-kin id="proc-h" data-split style="margin-bottom:72px;max-width:16ch">Ten working days, <em>start to finish</em></h2>
  <div class="proc">
    <div class="proc__line"><i data-proc-line></i></div>
    <ol class="proc__list">${repairSteps.map((s) => `<li>${photoOf(s.img) ? `<div class="proc__pic" data-drift>${ph(s.img)}</div>` : ''}<span class="label">${s.d}</span><h3>${s.t}</h3><p>${rich(s.b)}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="sec wrap" aria-labelledby="ba-h" style="padding-top:0">
  <div class="split">
    <div class="split__a"><h2 class="h2" data-kin id="ba-h" data-split>Fungus out, <em>contrast back</em></h2><p class="muted" style="margin-top:24px;max-width:34ch">A Pentax Takumar that came in with a web of fungus between the third and fourth elements. Drag the handle to compare.</p></div>
    <div class="split__b">
      <div class="ba" data-ba data-r="dots">
        ${ph(beforeAfter.before, { ratio: 'auto' })}
        <div class="ba__after" style="position:absolute;inset:0">${ph(beforeAfter.after, { ratio: 'auto' })}</div>
        <span class="ba__tag" style="left:16px">Before</span><span class="ba__tag" style="right:16px">After</span>
        <div class="ba__handle"><span>Drag</span></div>
        <input type="range" min="0" max="100" value="50" aria-label="Compare before and after cleaning">
      </div>
    </div>
  </div>
</section>

${statsBlock()}
<section class="sec wrap" aria-labelledby="price-h" style="padding-top:0">
  <h2 class="h2" data-kin id="price-h" data-split style="margin-bottom:48px">What it <em>costs</em></h2>
  <div class="prices" data-prices>
    ${repairPrices.map((p, i) => `<div class="price ${i === 1 ? 'is-open' : ''}" data-r="up">
      <button type="button" aria-expanded="${i === 1}"><span class="price__t">${p.t}</span><span class="price__p">from ${p.p}</span><span class="price__x" aria-hidden="true"></span></button>
      <div class="price__body"><div><p><span>${p.b}</span><span><b>Usually ready in</b> ${p.time}</span></p></div></div>
    </div>`).join('')}
  </div>
</section>

<section class="sec wrap" aria-labelledby="mix-h" style="padding-top:0">
  <h2 class="h2" data-kin id="mix-h" data-split style="margin-bottom:56px;max-width:18ch">What comes <em>through the door</em></h2>
  ${donut(repairMix)}
  <div style="margin-top:96px"><div class="chart-cap"><span>Jobs by type, 2026 so far</span><span class="muted">Hover a bar</span></div>${barChart(repairMix)}</div>
</section>

<section class="marquee" data-marquee aria-label="Brands we repair"><div class="marquee__in">${brandsServiced.map((b) => `<span>${b}</span>`).join('')}</div></section>

<section class="sec wrap" aria-labelledby="q-h">
  <div class="split">
    <div class="split__a"><h2 class="h2" data-kin id="q-h" data-split>Get a repair <em>quote</em></h2><p class="muted" style="margin-top:24px;max-width:34ch">Describe the fault and Tomasz replies with a likely price and a date. For anything with a shutter, bringing it in is quicker.</p></div>
    <form class="split__b" data-form style="display:grid;gap:22px">
      <div class="form-body" style="display:grid;gap:22px">
        ${field('Camera or lens', 'model', { required: true, empty: 'Tell us the make and model.', placeholder: 'Olympus OM-1' })}
        ${field('What is wrong?', 'fault', { area: true, required: true, empty: 'A sentence is enough, for example "shutter sticks at 1/1000".' })}
        ${field('Email address', 'email', { type: 'email', required: true, empty: 'Add your email so we can send the quote.', auto: 'email' })}
        <button class="btn" type="submit" style="justify-self:start">Send for a quote ${arrow}</button>
      </div>
      <div class="form-ok"><p class="h3">Got it.</p><p class="muted" style="margin-top:8px">Tomasz reads every request himself. Expect a reply within two working days.</p></div>
    </form>
  </div>
</section>`;
  },
  mount(root: HTMLElement) {
    // process line fills with scroll, stops light as the line reaches them
    const line = $('[data-proc-line]', root); const lis = $$('.proc__list li', root);
    const vertical = matchMedia('(max-width: 860px)').matches;
    if (env.reduced) { line.style.transform = 'none'; lis.forEach((l) => l.classList.add('is-lit')); }
    else gsap.to(line, { [vertical ? 'scaleY' : 'scaleX']: 1, ease: 'none', scrollTrigger: { trigger: '[data-proc]', start: 'top 60%', end: vertical ? 'bottom 70%' : 'bottom 55%', scrub: .6,
      onUpdate: (s) => lis.forEach((l, i) => { const on = s.progress >= i / (lis.length - 1) - .02; if (on !== l.classList.contains('is-lit')) { l.classList.toggle('is-lit', on); if (on) tick(); } }) } });
    if (vertical) gsap.set(line, { scaleX: 1, scaleY: 0 });
    if (!env.reduced) gsap.from(lis, { y: 50, opacity: 0, duration: .6, ease: 'settle', stagger: Math.min(.07, .3 / Math.max(1, lis.length - 1)), scrollTrigger: { trigger: '[data-proc]', start: 'top 88%', once: true } });

    // before / after
    const ba = $('[data-ba]', root); const rng = $('input', ba) as HTMLInputElement;
    const setCut = (v: number) => ba.style.setProperty('--cut', v + '%');
    rng.addEventListener('input', () => setCut(+rng.value));
    if (!env.reduced) { const o = { v: 85 }; gsap.to(o, { v: 50, duration: 1.1, ease: 'elastic.out(1,.5)', delay: .2, scrollTrigger: { trigger: ba, start: 'top 85%', once: true }, onUpdate: () => { setCut(o.v); rng.value = String(o.v); } }); }

    // price accordion
    $$('.price', root).forEach((p) => p.querySelector('button')!.addEventListener('click', () => {
      const open = !p.classList.contains('is-open'); p.classList.toggle('is-open', open); p.querySelector('button')!.setAttribute('aria-expanded', String(open)); tick();
    }));
    mountCharts(root); mountForms(root);
  },
};
