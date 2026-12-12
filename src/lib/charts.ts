import { gsap, env, $$ } from './core';

const NS = 'http://www.w3.org/2000/svg';
const trig = (el: Element) => ({ trigger: el, start: 'top 92%', once: true });

/* Line chart with area, dots and hover tooltip */
export function lineChart(values: number[], labels: string[], unit: string) {
  const W = 640, H = 320, P = { l: 34, r: 12, t: 16, b: 30 };
  const max = Math.ceil(Math.max(...values) + 1), min = Math.floor(Math.min(...values) - 1);
  const x = (i: number) => P.l + (i / (values.length - 1)) * (W - P.l - P.r);
  const y = (v: number) => P.t + (1 - (v - min) / (max - min)) * (H - P.t - P.b);
  // smooth path (Catmull-Rom to Bezier)
  let d = `M${x(0)},${y(values[0])}`;
  for (let i = 0; i < values.length - 1; i++) {
    const p0 = [x(i - 1 < 0 ? 0 : i - 1), y(values[Math.max(0, i - 1)])], p1 = [x(i), y(values[i])], p2 = [x(i + 1), y(values[i + 1])], p3 = [x(Math.min(values.length - 1, i + 2)), y(values[Math.min(values.length - 1, i + 2)])];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1},${c2},${p2}`;
  }
  const area = `${d} L${x(values.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`;
  const grid = [min, (min + max) / 2, max].map((v) => `<line class="axis" x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text x="0" y="${y(v) + 4}">${Math.round(v)}</text>`).join('');
  const xl = labels.map((l, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>`).join('');
  const dots = values.map((v, i) => `<circle class="dot" r="4.5" cx="${x(i)}" cy="${y(v)}" data-i="${i}"/>`).join('');
  const hits = values.map((v, i) => `<rect x="${x(i) - 16}" y="${P.t}" width="32" height="${H - P.t - P.b}" fill="transparent" data-tip="${labels[i]}: ${v} ${unit}" data-i="${i}"/>`).join('');
  return `<div style="position:relative" data-chart="line"><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart: ${labels[0]} ${values[0]} ${unit}, falling to ${labels[labels.length - 1]} ${values[values.length - 1]} ${unit}">
    <defs><linearGradient id="areaGrad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".22"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
    ${grid}${xl}<path class="area" d="${area}"/><path class="ln" d="${d}" pathLength="1"/>${dots}<line class="axis cur" x1="0" x2="0" y1="${P.t}" y2="${H - P.b}" style="opacity:0;stroke:var(--ink)"/>${hits}</svg><div class="tip"></div></div>`;
}

/* Vertical bars */
export function barChart(rows: { label: string; n: number }[]) {
  const W = 640, H = 300, P = { l: 4, r: 4, t: 36, b: 54 };
  const max = Math.max(...rows.map((r) => r.n)); const bw = (W - P.l - P.r) / rows.length;
  const bars = rows.map((r, i) => {
    const h = (r.n / max) * (H - P.t - P.b); const x = P.l + i * bw + bw * .16; const w = bw * .68;
    return `<g data-tip="${r.label}: ${r.n.toLocaleString('en-GB')}"><rect class="bar ${i % 2 ? 'alt' : ''}" x="${x}" y="${H - P.b - h}" width="${w}" height="${h}" rx="3" style="transform-origin:${x + w / 2}px ${H - P.b}px"/>
      <text x="${x + w / 2}" y="${H - P.b - h - 8}" text-anchor="middle" style="fill:var(--ink);font-weight:500">${r.n.toLocaleString('en-GB')}</text>
      <text x="${x + w / 2}" y="${H - P.b + 18}" text-anchor="middle">${r.label.split(' ').slice(0, 2).join(' ')}</text>
      <text x="${x + w / 2}" y="${H - P.b + 32}" text-anchor="middle">${r.label.split(' ').slice(2).join(' ')}</text></g>`;
  }).join('');
  return `<div style="position:relative" data-chart="bars"><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of repairs by type">${bars}<line class="axis" x1="0" x2="${W}" y1="${H - P.b}" y2="${H - P.b}"/></svg><div class="tip"></div></div>`;
}

/* Donut */
export const donutColors = ['var(--accent)', 'var(--ink)', 'var(--fixer)', 'var(--graphite)', 'color-mix(in oklab, var(--accent) 45%, var(--paper))', 'color-mix(in oklab, var(--fixer) 45%, var(--paper))'];
export function donut(rows: { label: string; n: number }[]) {
  const total = rows.reduce((a, r) => a + r.n, 0); const R = 120, C = 2 * Math.PI * R; let off = 0;
  const segs = rows.map((r, i) => {
    const len = (r.n / total) * C; const s = `<circle r="${R}" cx="160" cy="160" stroke="${donutColors[i]}" stroke-dasharray="0 ${C}" data-len="${len - 3}" data-off="${-off}" data-i="${i}" transform="rotate(-90 160 160)"/>`; off += len; return s;
  }).join('');
  const list = rows.map((r, i) => `<li data-i="${i}"><i style="background:${donutColors[i]}"></i><span>${r.label}</span><b>${Math.round((r.n / total) * 100)}%</b></li>`).join('');
  return `<div class="donut-wrap" data-chart="donut"><svg class="donut" viewBox="0 0 320 320" role="img" aria-label="Share of repairs by type">${segs}<text x="160" y="158" text-anchor="middle" font-size="46" font-weight="640" data-dn>${total.toLocaleString('en-GB')}</text><text x="160" y="186" text-anchor="middle" font-size="14" style="font-family:var(--f-body);fill:var(--graphite)" data-dl>jobs in 2026</text></svg><ul class="dlist">${list}</ul></div>`;
}

/* Heatmap of rental bookings */
export function heatmap(weeks: number) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  let h = `<div class="heat" role="img" aria-label="Rental room availability for the next ${weeks} weeks"><span></span>${days.map((d) => `<span class="d">${d}</span>`).join('')}`;
  const start = new Date(); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let w = 0; w < weeks; w++) {
    const d0 = new Date(start); d0.setDate(start.getDate() + w * 7);
    h += `<span class="w">${d0.getDate()} ${d0.toLocaleString('en-GB', { month: 'short' })}</span>`;
    for (let d = 0; d < 7; d++) {
      const wk = d >= 3 && d <= 5 ? .35 : 0; const v = Math.min(1, .15 + rnd() * .6 + wk - w * .04);
      const dt = new Date(d0); dt.setDate(d0.getDate() + d);
      const full = v > .92;
      h += `<i style="--o:${(.15 + v * .85).toFixed(2)}" class="${full ? 'is-full' : ''}" data-tip="${dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}: ${full ? 'cinema kits fully booked' : Math.round(v * 100) + '% booked'}"></i>`;
    }
  }
  return h + '</div>';
}

/* Animate and wire every chart inside root */
export function mountCharts(root: HTMLElement) {
  $$('[data-chart="line"]', root).forEach((c) => {
    const ln = c.querySelector('.ln') as SVGPathElement; const area = c.querySelector('.area'); const dots = $$('.dot', c);
    if (!env.reduced) {
      gsap.set(ln, { strokeDasharray: 1, strokeDashoffset: 1 }); gsap.set(area, { opacity: 0 }); gsap.set(dots, { scale: 0, transformOrigin: 'center', transformBox: 'fill-box' } as any);
      const tl = gsap.timeline({ scrollTrigger: trig(c) });
      tl.to(ln, { strokeDashoffset: 0, duration: 1.2, ease: 'architect' }).to(area, { opacity: 1, duration: .6, ease: 'quiet' }, '-=.6').to(dots, { scale: 1, duration: .4, ease: 'back.out(2)', stagger: .04 }, '-=1');
    }
    const tip = c.querySelector('.tip') as HTMLElement; const cur = c.querySelector('.cur') as SVGLineElement; const svg = c.querySelector('svg')!;
    $$('[data-tip]', c).forEach((r) => {
      r.addEventListener('pointerenter', () => {
        const i = +r.getAttribute('data-i')!; const dot = dots[i]; const cx = +dot.getAttribute('cx')!; const cy = +dot.getAttribute('cy')!;
        const k = svg.getBoundingClientRect().width / 640; tip.textContent = r.getAttribute('data-tip'); tip.style.left = cx * k + 'px'; tip.style.top = cy * k + 'px'; tip.classList.add('is-on');
        cur.setAttribute('x1', String(cx)); cur.setAttribute('x2', String(cx)); cur.style.opacity = '.25'; dots.forEach((d, j) => gsap.to(d, { attr: { r: j === i ? 8 : 4.5 }, duration: .3 }));
      });
      r.addEventListener('pointerleave', () => { tip.classList.remove('is-on'); cur.style.opacity = '0'; dots.forEach((d) => gsap.to(d, { attr: { r: 4.5 }, duration: .3 })); });
    });
  });
  $$('[data-chart="bars"]', root).forEach((c) => {
    const bars = $$('.bar', c); const tip = c.querySelector('.tip') as HTMLElement; const svg = c.querySelector('svg')!;
    if (!env.reduced) gsap.fromTo(bars, { scaleY: 0 }, { scaleY: 1, duration: .8, ease: 'settle', stagger: .05, scrollTrigger: trig(c) });
    $$('g[data-tip]', c).forEach((g, i) => {
      g.addEventListener('pointerenter', () => { bars.forEach((b, j) => gsap.to(b, { opacity: j === i ? 1 : .3, duration: .3 })); const r = (bars[i] as unknown as SVGGraphicsElement).getBBox(); const k = svg.getBoundingClientRect().width / 640; tip.textContent = g.getAttribute('data-tip'); tip.style.left = (r.x + r.width / 2) * k + 'px'; tip.style.top = r.y * k + 'px'; tip.classList.add('is-on'); });
      g.addEventListener('pointerleave', () => { bars.forEach((b) => gsap.to(b, { opacity: 1, duration: .3 })); tip.classList.remove('is-on'); });
    });
  });
  $$('[data-chart="donut"]', root).forEach((c) => {
    const segs = $$<SVGCircleElement>('circle', c); const C = 2 * Math.PI * 120; const lis = $$('li', c);
    const dn = c.querySelector('[data-dn]')!; const dl = c.querySelector('[data-dl]')!; const total = dn.textContent!;
    segs.forEach((s) => s.setAttribute('stroke-dashoffset', s.dataset.off!));
    const fill = () => segs.forEach((s, i) => gsap.to(s, { attr: { 'stroke-dasharray': `${s.dataset.len} ${C}` }, duration: .9, ease: 'architect', delay: i * .08 }));
    if (env.reduced) segs.forEach((s) => s.setAttribute('stroke-dasharray', `${s.dataset.len} ${C}`)); else gsap.timeline({ scrollTrigger: trig(c) }).call(fill);
    const hot = (i: number | null) => {
      segs.forEach((s, j) => { s.classList.toggle('is-hot', j === i); s.classList.toggle('is-dim', i !== null && j !== i); });
      if (i === null) { dn.textContent = total; dl.textContent = 'jobs in 2026'; } else { dn.textContent = lis[i].querySelector('b')!.textContent!; dl.textContent = lis[i].querySelector('span')!.textContent!; }
    };
    [...segs, ...lis].forEach((el) => { el.addEventListener('pointerenter', () => hot(+(el as any).dataset.i)); el.addEventListener('pointerleave', () => hot(null)); });
  });
  $$('.heat', root).forEach((hm) => {
    const cells = $$('i', hm);
    if (!env.reduced) gsap.fromTo(cells, { scale: 0, opacity: 0 }, { scale: 1, opacity: (_i: number, el: HTMLElement) => +el.style.getPropertyValue('--o'), duration: .45, ease: 'back.out(2)', stagger: { amount: .35, grid: 'auto', from: 'start' }, scrollTrigger: trig(hm) });
    const tip = document.createElement('div'); tip.className = 'tip'; hm.style.position = 'relative'; hm.appendChild(tip);
    cells.forEach((cell) => {
      cell.addEventListener('pointerenter', () => { tip.textContent = cell.dataset.tip!; const r = cell.getBoundingClientRect(), p = hm.getBoundingClientRect(); tip.style.left = r.left - p.left + r.width / 2 + 'px'; tip.style.top = r.top - p.top + 'px'; tip.classList.add('is-on'); });
      cell.addEventListener('pointerleave', () => tip.classList.remove('is-on'));
    });
  });
}

/* Self-drawing street map of the area around the shop */
export function mapSvg() {
  return `<svg class="map" viewBox="0 0 800 600" role="img" aria-label="Map: the shop is on Redchurch Street, a six minute walk from Shoreditch High Street station">
    <rect class="park" x="590" y="420" width="170" height="130" rx="10" data-draw-fill/>
    <path class="rail" d="M-20 150 C 200 140 420 170 820 120" data-draw/>
    <path class="road" stroke-width="9" d="M300 -20 L 330 640" data-draw/>
    <path class="road" stroke-width="7" d="M-20 360 L 820 300" data-draw/>
    <path class="road" stroke-width="5" d="M320 250 L 820 210" data-draw/>
    <path class="road" stroke-width="5" d="M100 -20 L 160 640" data-draw/>
    <path class="road" stroke-width="5" d="M560 -20 C 540 200 600 400 580 640" data-draw/>
    <path class="road minor" stroke-width="3" d="M-20 480 L 820 450" data-draw/>
    <path class="road minor" stroke-width="3" d="M-20 70 L 300 60" data-draw/>
    <path class="road minor" stroke-width="3" d="M440 -20 L 460 640" data-draw/>
    <path class="road minor" stroke-width="3" d="M700 -20 L 720 640" data-draw/>
    <path class="road minor" stroke-width="3" d="M160 210 L 320 200" data-draw/>
    <text x="340" y="590" transform="rotate(-87 340 590)">Shoreditch High St</text>
    <text x="620" y="225" transform="rotate(-4.5 620 225)">Redchurch St</text>
    <text x="40" y="350" transform="rotate(-4 40 350)">Bethnal Green Rd</text>
    <text x="40" y="474">Old Nichol St</text>
    <text x="612" y="490">Arnold Circus</text>
    <text x="380" y="140">Overground</text>
    <path class="walk" id="walkpath" d="M318 160 L 324 252 L 470 240 L 520 236"/>
    <g class="station" transform="translate(318 160)"><circle r="12" fill="var(--paper)" stroke="var(--fixer)" stroke-width="3"/><circle r="4" fill="var(--fixer)"/></g>
    <circle class="walker" r="6" cx="318" cy="160"/>
    <g class="pin" transform="translate(520 236)"><circle class="ring" r="10" stroke-width="2"/><circle r="9"/><circle r="3" fill="var(--paper)"/></g>
    <g transform="translate(520 236)"><rect x="16" y="-42" width="172" height="34" rx="17" fill="var(--ink)"/><text x="102" y="-20" text-anchor="middle" style="fill:var(--paper);font-weight:500">Blumeberg, no. 14</text></g>
  </svg>`;
}
export function mountMap(root: HTMLElement) {
  $$('.map', root).forEach((m) => {
    const roads = $$<SVGPathElement>('[data-draw]', m); const walk = m.querySelector('#walkpath') as SVGPathElement; const walker = m.querySelector('.walker') as SVGCircleElement;
    const ring = m.querySelector('.ring');
    const pulse = () => gsap.fromTo(ring, { attr: { r: 10 }, opacity: 1 }, { attr: { r: 34 }, opacity: 0, duration: 1.8, ease: 'quiet', repeat: -1 });
    if (env.reduced) { walker.setAttribute('cx', '520'); walker.setAttribute('cy', '236'); return; }
    roads.forEach((r) => { const l = r.getTotalLength(); r.style.strokeDasharray = r.classList.contains('rail') ? '10 6' : `${l}`; if (!r.classList.contains('rail')) r.style.strokeDashoffset = `${l}`; });
    const tl = gsap.timeline({ scrollTrigger: { trigger: m, start: 'top 90%', once: true } });
    tl.to(roads.filter((r) => !r.classList.contains('rail')), { strokeDashoffset: 0, duration: 1.1, ease: 'architect', stagger: .05 })
      .from(m.querySelector('.rail'), { opacity: 0, duration: .5 }, .25)
      .from(m.querySelector('.park'), { opacity: 0, scale: .8, transformOrigin: 'center', duration: .6, ease: 'settle' }, .35)
      .from($$('text', m), { opacity: 0, y: 6, duration: .4, stagger: .03 }, .6)
      .from(m.querySelector('.pin'), { scale: 0, transformOrigin: 'center', duration: .5, ease: 'back.out(2.2)' }, .85)
      .call(pulse);
    const len = walk.getTotalLength(); const o = { t: 0 };
    tl.to(o, { t: 1, duration: 3.2, ease: 'quiet', repeat: -1, repeatDelay: 1.2, onUpdate: () => { const p = walk.getPointAtLength(o.t * len); walker.setAttribute('cx', String(p.x)); walker.setAttribute('cy', String(p.y)); } }, 1.8);
  });
}
