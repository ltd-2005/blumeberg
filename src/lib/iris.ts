import { gsap, env, $ } from './core';

// An eight-blade aperture that closes over the page and opens on the next one.
const svg = () => $('#iris') as unknown as SVGSVGElement;
const state = { r: 0, a: 0 };
const N = 8;

function draw() {
  const W = innerWidth, H = innerHeight, cx = W / 2, cy = H / 2;
  const pts: [number, number][] = [];
  for (let i = 0; i < N; i++) { const t = state.a + (i / N) * Math.PI * 2; pts.push([cx + Math.cos(t) * state.r, cy + Math.sin(t) * state.r]); }
  const shade = svg().querySelector('.iris__shade')!;
  shade.setAttribute('d', `M-10 -10H${W + 10}V${H + 10}H-10Z M${pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')} Z`);
  const L = Math.hypot(W, H);
  // the eight blade lines are made once and only their shape is updated each frame
  const g = svg().querySelector('.iris__blades')!;
  if (g.childElementCount !== N) g.innerHTML = '<path/>'.repeat(N);
  pts.forEach((p, i) => { const q = pts[(i + 1) % N]; const dx = q[0] - p[0], dy = q[1] - p[1]; const l = Math.hypot(dx, dy) || 1; g.children[i].setAttribute('d', `M${p[0].toFixed(1)} ${p[1].toFixed(1)} L${(p[0] - (dx / l) * L).toFixed(1)} ${(p[1] - (dy / l) * L).toFixed(1)}`); });
}
const maxR = () => Math.hypot(innerWidth, innerHeight) * .62;

export function irisClose(label: string): Promise<void> {
  const s = svg(); s.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`); s.classList.add('is-on'); document.documentElement.classList.add('iris-on');
  const lab = $('#iris-label'); lab.textContent = label;
  if (env.reduced) { state.r = 0; draw(); return new Promise((res) => gsap.fromTo(s, { opacity: 0 }, { opacity: 1, duration: .15, onComplete: () => res() })); }
  gsap.set(s, { opacity: 1 });
  return new Promise((res) => {
    gsap.timeline({ onComplete: () => res() })
      .fromTo(state, { r: maxR(), a: 0 }, { r: 0, a: .9, duration: .7, ease: 'architect', onUpdate: draw })
      .fromTo(lab, { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, duration: .5, ease: 'settle' }, '-=.25');
  });
}

export function irisOpen(fast = false): Promise<void> {
  const s = svg(); const lab = $('#iris-label');
  if (env.reduced) return new Promise((res) => gsap.to(s, { opacity: 0, duration: .15, onComplete: () => { (s.classList.remove('is-on'), document.documentElement.classList.remove('iris-on')); res(); } }));
  return new Promise((res) => {
    gsap.timeline({ onComplete: () => { (s.classList.remove('is-on'), document.documentElement.classList.remove('iris-on')); res(); } })
      .to(lab, { opacity: 0, yPercent: -40, duration: .35, ease: 'architect' }, fast ? 0 : .15)
      .fromTo(state, { r: 0, a: .9 }, { r: maxR(), a: 1.9, duration: fast ? .75 : .95, ease: 'expo.inOut', onUpdate: draw }, fast ? .05 : .3);
  });
}

// First visit: count to 100 over a closed aperture, then open
export function introLoader(): Promise<void> {
  const loader = $('#loader'); const count = $('.loader__count', loader); const bar = $('.loader__bar i', loader);
  let seen = false; try { seen = sessionStorage.getItem('blumeberg-intro') === '1'; sessionStorage.setItem('blumeberg-intro', '1'); } catch {}
  if (env.reduced || seen) { loader.classList.add('is-done'); return Promise.resolve(); }
  const s = svg(); s.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`); s.classList.add('is-on'); document.documentElement.classList.add('iris-on'); gsap.set(s, { opacity: 1 }); state.r = 0; state.a = 0; draw();
  const o = { v: 0 };
  return new Promise((res) => {
    const imgs = Promise.race([new Promise((r) => (document.readyState === 'complete' ? r(0) : addEventListener('load', r))), new Promise((r) => setTimeout(r, 2600))]);
    gsap.timeline()
      .to(o, { v: 100, duration: 1.3, ease: 'quiet', onUpdate: () => { count.textContent = String(Math.round(o.v)).padStart(2, '0'); bar.style.transform = `scaleX(${o.v / 100})`; } })
      .call(() => { imgs.then(() => {
        gsap.to(count, { yPercent: -60, opacity: 0, duration: .5, ease: 'architect' });
        gsap.to(bar.parentElement, { opacity: 0, duration: .4 });
        setTimeout(() => { loader.classList.add('is-done'); res(); }, 250);
        gsap.fromTo(state, { r: 0, a: 0 }, { r: maxR(), a: 1.4, duration: 1.4, ease: 'expo.inOut', delay: .2, onUpdate: draw, onComplete: () => (s.classList.remove('is-on'), document.documentElement.classList.remove('iris-on')) });
      }); });
  });
}
addEventListener('resize', () => { if (svg()?.classList.contains('is-on')) { svg().setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`); draw(); } });
