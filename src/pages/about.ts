import { gsap, env, $, $$, ph, rich, photoOf } from '../lib/core';
import { timeline, team, quotes, shop } from '../data';
import { tick } from '../lib/fx';
import { statementBlock, mountStatement, servicesBlock, mountServices } from '../lib/blocks';

const growImg = { label: 'The shop front on Redchurch Street at opening time', tint: ['#BDBFBA', '#34383A'] as [string, string] };

export default {
  title: 'About the shop · Blumeberg Camera Works',
  label: 'About',
  render() {
    const yr = String(timeline[0].y);
    return `
<section class="grow" data-grow aria-label="Since 2014">
  <div class="grow__stage">
    <div class="grow__w" data-gw="l">Since</div>
    <div class="grow__pic" data-gpic>${ph(growImg, { ratio: 'auto', eager: true, sizes: '124vw' })}</div>
    <div class="grow__w" data-gw="r">${shop.since}</div>
    <p class="grow__cap" data-gcap><strong>Twelve years</strong> of buying, fixing and lending cameras on <mark class="hl">one street in east London</mark>.</p>
  </div>
</section>
${statementBlock()}
${servicesBlock()}
<section class="sec wrap" aria-labelledby="tl-h" style="padding-top:0">
  <h2 class="h2" data-kin id="tl-h" data-split style="margin-bottom:8vh;max-width:14ch">From a market table to <em>three benches</em></h2>
  <div class="tl">
    <div class="tl__year" aria-hidden="true" data-year><span>${yr}</span></div>
    <div class="tl__items">${timeline.map((t) => `<article class="tl__item" data-y="${t.y}"><p class="label muted" style="margin-bottom:12px">${t.y}</p><h3>${t.t}</h3><p>${rich(t.b)}</p>${photoOf(t.img) ? `<div class="tl__pic" data-drift>${ph(t.img)}</div>` : ''}</article>`).join('')}</div>
  </div>
</section>

<section class="sec wrap" aria-labelledby="team-h" style="padding-top:0">
  <h2 class="h2" data-kin id="team-h" data-split style="margin-bottom:64px">Who is <em>behind the counter</em></h2>
  <div class="team">${team.map((m, i) => `<figure data-r="${['clipB', 'dots', 'clipUp', 'dots'][i]}" data-parallax="${[.05, -.05, .08, -.03][i]}"><div data-drift>${ph(m.img, { zoom: true })}</div><figcaption><b style="font-weight:500">${m.n}</b><span>${m.r}</span></figcaption></figure>`).join('')}</div>
</section>

<section class="sec wrap" aria-roledescription="carousel" aria-label="What customers say">
  <div class="quotes" data-quotes>
    ${quotes.map((q, i) => `<figure class="quote ${i === 0 ? 'is-on' : ''}" aria-roledescription="slide" aria-label="${i + 1} of ${quotes.length}"><blockquote>${rich(q.q)}</blockquote><figcaption><b style="font-weight:500">${q.n}</b> <span>${q.r}</span></figcaption></figure>`).join('')}
  </div>
  <div class="qnav"><button class="arrow" type="button" data-q="-1" aria-label="Previous quote"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button><button class="arrow" type="button" data-q="1" aria-label="Next quote"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button><span class="label" data-qn>1 of ${quotes.length}</span></div>
</section>`;
  },
  mount(root: HTMLElement) {
    mountStatement(root); mountServices(root);
    // split-word grow: the picture opens between the two words until it fills the screen
    const pic = $('[data-gpic]', root); const [l, r] = $$('[data-gw]', root); const cap = $('[data-gcap]', root);
    if (env.reduced) { gsap.set(pic, { scale: 1 }); cap.style.opacity = '1'; }
    else {
      const startScale = () => Math.min(.22, 260 / innerWidth);
      gsap.set(pic, { scale: startScale() });
      gsap.timeline({ scrollTrigger: { trigger: '[data-grow]', start: 'top top', end: 'bottom bottom', scrub: .8, invalidateOnRefresh: true } })
        .fromTo(pic, { scale: startScale, borderRadius: 40 }, { scale: 1, borderRadius: 0, ease: 'power2.in', duration: 1 }, 0)
        .fromTo($('.ph-in', pic), { scale: 1.4 }, { scale: 1, ease: 'none', duration: 1 }, 0)
        .to(l, { xPercent: -140, ease: 'power2.in', duration: .8 }, 0)
        .to(r, { xPercent: 140, ease: 'power2.in', duration: .8 }, 0)
        .to(cap, { opacity: 1, duration: .15 }, .85);
      gsap.from([l, r], { yPercent: 100, opacity: 0, duration: .85, ease: 'settle', stagger: .08, delay: .1 });
    }

    // odometer year
    const yb = $('[data-year]', root); let shown = timeline[0].y;
    const setYear = (y: number) => {
      if (y === shown) return; const dir = y > shown ? 1 : -1; shown = y;
      const old = yb.lastElementChild as HTMLElement; const nu = document.createElement('span'); nu.textContent = String(y); yb.appendChild(nu);
      if (env.reduced) { old.remove(); return; }
      gsap.fromTo(nu, { yPercent: 100 * dir }, { yPercent: 0, duration: .6, ease: 'settle' });
      gsap.to(old, { yPercent: -100 * dir, duration: .6, ease: 'settle', onComplete: () => old.remove() });
    };
    $$('.tl__item', root).forEach((it) => {
      gsap.timeline({ scrollTrigger: { trigger: it, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) { setYear(+it.dataset.y!); tick(); } } } });
      if (!env.reduced) gsap.from(it.children, { y: 40, opacity: 0, duration: .6, ease: 'settle', stagger: .05, scrollTrigger: { trigger: it, start: 'top 95%', once: true } });
    });

    // quotes with directional swaps
    const qs = $$('.quote', root); let qi = 0; const qn = $('[data-qn]', root);
    const show = (dir: number) => {
      const from = qs[qi]; qi = (qi + dir + qs.length) % qs.length; const to = qs[qi]; qn.textContent = `${qi + 1} of ${qs.length}`; tick();
      if (env.reduced) { from.classList.remove('is-on'); to.classList.add('is-on'); return; }
      gsap.to(from, { xPercent: -8 * dir, opacity: 0, filter: 'blur(8px)', duration: .35, ease: 'architect', onComplete: () => { from.classList.remove('is-on'); gsap.set(from, { clearProps: 'all' }); to.classList.add('is-on'); gsap.fromTo(to, { xPercent: 8 * dir, opacity: 0, filter: 'blur(8px)' }, { xPercent: 0, opacity: 1, filter: 'blur(0px)', duration: .6, ease: 'settle' }); } });
    };
    $$('[data-q]', root).forEach((b) => b.addEventListener('click', () => show(+b.dataset.q!)));
  },
};
