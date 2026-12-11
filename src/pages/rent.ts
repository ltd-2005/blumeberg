import { gsap, Flip, env, $, $$, ph, arrow, gbp, lenis, announce } from '../lib/core';
import { kit, lensCompare, lensMetrics, heatWeeks, pagePhotos } from '../data';
import { heatmap, mountCharts } from '../lib/charts';
import { field, mountForms, check } from '../lib/forms';
import { tick } from '../lib/fx';
import { stackBlock, mountStack, photoBand } from '../lib/blocks';

export default {
  title: 'Rent cameras, lenses and lights · Blumeberg Camera Works',
  label: 'Rent',
  render() {
    const groups = ['All', 'Cinema', 'Stills', 'Lenses', 'Light'];
    return `
<header class="page-head">
  <canvas class="dots" data-dots aria-hidden="true"></canvas>
  <span class="ghost" data-ghost data-pan="-26" aria-hidden="true">Rent</span>
  <div class="page-head__row">
    <h1 data-split="chars" data-now data-kinetic>Kit for the <em>weekend</em></h1>
    <p class="lead" data-words>Collect from 9 am, <strong>return by 11 am the next working day</strong>. Friday to Monday is charged as one day. <mark class="hl">Seven days cost the same as four.</mark></p>
  </div>
</header>
<section class="wrap" aria-label="Rental kit">
  <div class="shop-bar"><div class="chips" role="group" aria-label="Filter kit">${groups.map((g) => `<button class="chip" type="button" data-g="${g}" aria-pressed="${g === 'All'}">${g}</button>`).join('')}</div><span class="muted" style="font-size:14px" data-picked>Nothing added yet</span></div>
  <div class="kit-grid" style="padding-top:40px" data-kit>
    ${kit.map((k, i) => `<article class="kcard" data-tilt data-group="${k.group}" data-r="${['up', 'dropTilt', 'growUp'][i % 3]}">
      <div class="kcard__tilt" style="position:relative">${ph(k.img)}<span class="glint"></span></div>
      <div class="kcard__meta"><h3>${k.name}</h3><div class="kcard__price"><b>${gbp(k.day)}</b> / day<br><span class="muted">${gbp(k.week)} / week</span></div></div>
      <p>${k.items}</p>
      <button class="chip add" type="button" data-add="${k.id}" aria-pressed="false">Add to booking</button>
    </article>`).join('')}
  </div>
</section>

${photoBand(pagePhotos.collection)}
<section class="sec wrap" aria-labelledby="busy-h" style="padding-top:0">
  <div class="split">
    <div class="split__a">
      <h2 class="h2" data-kin id="busy-h" data-split>When the room is <em>busy</em></h2>
      <p class="muted" style="margin-top:24px;max-width:36ch">Thursdays to Saturdays fill first, especially cinema kits. <strong>Book two weeks ahead</strong> for those days. Hover a day to see how full it is.</p>
      <div class="legend"><span><i style="background:var(--fixer);opacity:.25"></i>Quiet</span><span><i style="background:var(--fixer)"></i>Busy</span><span><i style="background:var(--accent)"></i>Cinema kits gone</span></div>
    </div>
    <div class="split__b">${heatmap(heatWeeks)}</div>
  </div>
</section>

<section class="sec wrap" aria-labelledby="lens-h" style="padding-top:0">
  <div class="split">
    <div class="split__a">
      <h2 class="h2" data-kin id="lens-h" data-split>Which cinema <em>primes?</em></h2>
      <p class="muted" style="margin-top:24px;max-width:36ch">Scores from our own chart and flare tests on a full frame sensor. Higher is better in every row, so for weight, higher means lighter.</p>
    </div>
    <div class="split__b">
      <div class="cmp-tabs" role="tablist" aria-label="Compare by">${lensMetrics.map(([k, l], i) => `<button class="chip" role="tab" type="button" data-m="${k}" aria-selected="${i === 0}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>
      <div data-hbars role="tabpanel">${lensCompare.map((l) => `<div class="hbar"><span>${l.name}</span><div class="hbar__track"><div class="hbar__fill" style="transform:scaleX(0)" data-l="${l.name}"></div></div><b data-v>0</b></div>`).join('')}</div>
    </div>
  </div>
</section>

${stackBlock()}
<section class="sec wrap" id="book" aria-labelledby="book-h" style="padding-top:0">
  <div class="book">
    <h2 class="h2" data-kin id="book-h" data-split style="text-align:center">Book a <em>rental</em></h2>
    <div class="steps-bar"><i data-steps-bar></i></div>
    <p class="label muted" style="text-align:center" data-step-l>Step 1 of 3</p>
    <form data-form style="margin-top:24px">
      <div class="form-body">
        <div class="book__viewport"><div class="book__track" data-track>
          <fieldset class="book__step is-cur" style="border:0;margin:0">
            <legend class="sr">Dates and kit</legend>
            <div class="two">${field('Collect on', 'from', { type: 'date', required: true, empty: 'Pick the day you want to collect.' })}${field('Return on', 'to', { type: 'date', required: true, empty: 'Pick the day you will bring it back.' })}</div>
            <div class="checks" data-checks>${kit.map((k) => `<label class="check"><input type="checkbox" name="kit" value="${k.id}">${k.name}</label>`).join('')}</div>
          </fieldset>
          <fieldset class="book__step" style="border:0;margin:0">
            <legend class="sr">Your details</legend>
            ${field('Full name', 'name', { required: true, empty: 'Add your name as it appears on your ID.', auto: 'name' })}
            <div class="two">${field('Email address', 'email', { type: 'email', required: true, empty: 'Add your email for the confirmation.', auto: 'email' })}${field('Phone', 'tel', { type: 'tel', required: true, empty: 'Add a number we can call on the day.', auto: 'tel' })}</div>
          </fieldset>
          <fieldset class="book__step" style="border:0;margin:0">
            <legend class="sr">Anything else</legend>
            ${field('Have you rented from us before?', 'before', { options: ['No, this is my first time', 'Yes'] })}
            ${field('Notes for the rental room', 'notes', { area: true, placeholder: 'Shoot type, mounts you need, extra batteries' })}
            <p class="muted" style="font-size:14px" data-summary></p>
          </fieldset>
        </div></div>
        <div class="book__nav"><button class="btn btn--ghost" type="button" data-prev style="visibility:hidden">Back</button><button class="btn" type="button" data-next>Continue ${arrow}</button><button class="btn" type="submit" data-submit hidden>Send booking request ${arrow}</button></div>
      </div>
      <div class="form-ok" style="text-align:center"><p class="h3">Request received.</p><p class="muted" style="margin-top:8px">Priya checks availability and emails you within two hours while we are open. Nothing is charged until you collect.</p></div>
    </form>
  </div>
</section>`;
  },
  mount(root: HTMLElement, sub?: string) {
    // filter
    const cards = $$('.kcard', root);
    $$('[data-g]', root).forEach((b) => b.addEventListener('click', () => {
      $$('[data-g]', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); tick();
      const g = b.dataset.g!; const st = Flip.getState(cards);
      cards.forEach((c) => (c.style.display = g === 'All' || c.dataset.group === g ? '' : 'none'));
      Flip.from(st, { duration: env.reduced ? 0 : .8, ease: 'settle', scale: true, onEnter: (e) => gsap.fromTo(e, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .7, ease: 'settle' }) });
    }));
    // add to booking toggles the matching checkbox
    const picked = $('[data-picked]', root);
    const sync = () => { const n = $$<HTMLInputElement>('[data-checks] input:checked', root); picked.textContent = n.length ? `${n.length} item${n.length > 1 ? 's' : ''} in your booking` : 'Nothing added yet'; $$('[data-add]', root).forEach((b) => { const on = n.some((i) => i.value === b.dataset.add); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Added' : 'Add to booking'; }); };
    $$('[data-add]', root).forEach((b) => b.addEventListener('click', () => { const i = $(`[data-checks] input[value="${b.dataset.add}"]`, root) as HTMLInputElement; i.checked = !i.checked; sync(); tick(); if (!env.reduced) gsap.fromTo(b, { scale: .9 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.4)' }); }));
    $$('[data-checks] input', root).forEach((i) => i.addEventListener('change', sync));

    // lens comparison
    const bars = $$('.hbar__fill', root); const vals = $$('[data-v]', root);
    const show = (m: string) => { lensCompare.forEach((l, i) => { const v = (l as any)[m]; bars[i].style.transform = `scaleX(${v / 100})`; bars[i].style.background = v === Math.max(...lensCompare.map((x) => (x as any)[m])) ? 'var(--accent)' : 'var(--ink)'; const o = { v: +vals[i].textContent! }; gsap.to(o, { v, duration: env.reduced ? 0 : 1, ease: 'settle', onUpdate: () => (vals[i].textContent = String(Math.round(o.v))) }); }); };
    $$('[data-m]', root).forEach((b) => b.addEventListener('click', () => { $$('[data-m]', root).forEach((x) => { x.setAttribute('aria-pressed', String(x === b)); x.setAttribute('aria-selected', String(x === b)); }); show(b.dataset.m!); tick(); }));
    gsap.timeline({ scrollTrigger: { trigger: '[data-hbars]', start: 'top 80%', once: true } }).call(() => show('sharp'));

    // multi-step booking
    const track = $('[data-track]', root); const steps = $$('.book__step', root); let cur = 0;
    const prev = $('[data-prev]', root), next = $('[data-next]', root), submit = $('[data-submit]', root), bar = $('[data-steps-bar]', root), lab = $('[data-step-l]', root);
    const go = (i: number) => {
      cur = i; steps.forEach((s, j) => { s.classList.toggle('is-cur', j === i); (s as any).inert = j !== i; });
      track.style.transform = `translateX(${-i * 100}%)`; bar.style.transform = `scaleX(${(i + 1) / 3})`;
      lab.textContent = `Step ${i + 1} of 3`; announce(`Step ${i + 1} of 3`);
      prev.style.visibility = i ? 'visible' : 'hidden'; next.hidden = i === 2; submit.hidden = i !== 2;
      if (i === 2) { const n = $$<HTMLInputElement>('[data-checks] input:checked', root).map((x) => kit.find((k) => k.id === x.value)!); $('[data-summary]', root).textContent = n.length ? `Your request: ${n.map((k) => k.name).join(', ')}. From ${gbp(n.reduce((a, k) => a + k.day, 0))} a day.` : 'No kit picked yet. You can go back, or tell us what you need in the notes.'; }
      setTimeout(() => (steps[i].querySelector('input, select, textarea') as HTMLElement)?.focus({ preventScroll: true }), 500);
    };
    steps.forEach((s, j) => ((s as any).inert = j !== 0));
    next.addEventListener('click', () => { const bad = $$<HTMLInputElement>('[required]', steps[cur]).filter((i) => !check(i)); if (bad.length) { bad[0].focus(); return; } go(cur + 1); tick(); });
    prev.addEventListener('click', () => { go(cur - 1); tick(); });
    mountForms(root); mountCharts(root); mountStack(root);
    if (sub === 'book') setTimeout(() => { const t = $('#book', root); lenis ? lenis.scrollTo(t, { offset: -60, duration: 1.8 }) : t.scrollIntoView(); }, 600);
  },
};
