// Sections shared between pages (moved off the home page when it became hero-only).
import { gsap, env, $, $$, ph, arrow, rich } from './core';
import type { Img } from '../data';
import { statement, statementPills, services, stats, turnaround, months, rentalSteps } from '../data';
import { lineChart } from './charts';
import { tick } from './fx';

export function statementBlock() {
  const words = statement.split(' ').map((w) => { const m = w.match(/^\[p(\d)\]$/); return m ? `<span class="pill" data-pill>${ph(statementPills[+m[1]], { ratio: 'auto' })}</span>` : `<span class="w">${rich(w)}</span>`; }).join(' ');
  return `<section class="sec wrap"><div class="statement" data-statement>${words}</div></section>`;
}
export function mountStatement(root: HTMLElement) {
  const stm = $('[data-statement]', root); if (!stm) return; const ws = $$('.w, .pill', stm);
  if (env.reduced) { $$('.w', stm).forEach((w) => (w.style.opacity = '1')); $$('.pill', stm).forEach((p) => p.style.setProperty('--pill', '1')); return; }
  gsap.timeline({ scrollTrigger: { trigger: stm, start: 'top 75%', end: 'bottom 45%', scrub: .6 } }).to(ws, { stagger: .1, duration: .4, ease: 'none', opacity: 1, '--pill': 1 } as any);
}

export function servicesBlock() {
  return `<section class="sec wrap" aria-labelledby="svc-h" data-zone="dark">
  <h2 class="h2" id="svc-h" data-split data-kin>Four reasons people <em>walk in</em></h2>
  <div class="acc" data-acc>
    ${services.map((s, i) => `<div class="acc__item ${i === 0 ? 'is-open' : ''}" data-r="${['clipB', 'clipUp', 'clipB', 'clipUp'][i]}">
      ${ph(s.img, { ratio: 'auto' })}
      <button class="sr" type="button" aria-expanded="${i === 0}" data-acc-btn>Show ${s.title}</button>
      <div class="acc__body">
        <div class="acc__key">${s.key}</div>
        <div class="acc__more"><div><span class="acc__price">${s.price}</span><p>${rich(s.body)}</p><a class="btn btn--sm" href="${s.link}">${s.cta} ${arrow}</a></div></div>
      </div>
    </div>`).join('')}
  </div>
</section>`;
}
export function mountServices(root: HTMLElement) {
  const items = $$('.acc__item', root);
  const openAcc = (it: HTMLElement) => { items.forEach((x) => { x.classList.toggle('is-open', x === it); x.querySelector('[data-acc-btn]')!.setAttribute('aria-expanded', String(x === it)); }); };
  items.forEach((it) => {
    if (env.finePointer) it.addEventListener('pointerenter', () => { if (!it.classList.contains('is-open')) { openAcc(it); tick(); } });
    it.addEventListener('click', (e) => { if (!(e.target as HTMLElement).closest('a')) openAcc(it); });
    it.querySelector('[data-acc-btn]')!.addEventListener('focus', () => openAcc(it));
  });
}

export function statsBlock() {
  return `<section class="sec wrap" aria-labelledby="stat-h" style="padding-top:0" data-zone="dark">
  <h2 class="h2" id="stat-h" data-split data-kin style="max-width:14ch;margin-bottom:64px">Repairs are getting <em>faster</em></h2>
  <div class="stats">
    <div class="stats__nums">${stats.map((s) => `<div data-r="up"><div class="stat__n" data-count="${s.n}" data-dec="${s.dec || 0}" data-suffix="${s.suffix || ''}">${s.n.toLocaleString('en-GB', { minimumFractionDigits: s.dec || 0 })}${s.suffix || ''}</div><div class="stat__l">${s.label}</div></div>`).join('')}</div>
    <div class="stats__chart" data-r="right">
      <div class="chart-cap"><span>Median working days, drop-off to collection</span><span class="muted">2026</span></div>
      ${lineChart(turnaround, months, 'days')}
      <p class="muted" style="font-size:14px;margin-top:14px">A third bench opened in June. Hover the line for each month.</p>
    </div>
  </div>
</section>`;
}

// A wide photo between two sections: 21:9 on computers, 4:3 on phones
export const photoBand = (img: Img) => `<figure class="pband wrap" data-r="clipB"><div class="pband__f" data-drift>${ph(img, { ratio: 'auto', sizes: '114vw' })}</div></figure>`;

export function stackBlock() {
  return `<section class="sec wrap" aria-labelledby="first-h" style="padding-top:0" data-zone="dark">
  <h2 class="h2" id="first-h" data-split data-kin style="margin-bottom:56px;max-width:16ch">Renting for the <em>first time</em></h2>
  <div class="stack" data-stack>
    ${rentalSteps.map((s, i) => `<article class="stack__card">
      <div class="stack__txt"><div class="stack__num" aria-hidden="true">${i + 1}</div><div><h3 class="h3" style="margin-bottom:14px">${s.t}</h3><p class="muted" style="max-width:38ch">${rich(s.b)}</p></div></div>
      <div data-drift>${ph(s.img, { ratio: 'auto' })}</div><div class="stack__veil"></div>
    </article>`).join('')}
  </div>
</section>`;
}
export function mountStack(root: HTMLElement) {
  if (env.reduced || env.mobile) return;
  const sc = $$('.stack__card', root);
  sc.forEach((c, i) => { if (i === sc.length - 1) return;
    gsap.to(c, { scale: .9, ease: 'none', scrollTrigger: { trigger: sc[i + 1], start: 'top bottom', end: 'top 12%', scrub: true } });
    gsap.to(c.querySelector('.stack__veil'), { opacity: .4, ease: 'none', scrollTrigger: { trigger: sc[i + 1], start: 'top bottom', end: 'top 12%', scrub: true } });
  });
}
