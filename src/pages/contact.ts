import { $, arrow } from '../lib/core';
import { shop, pagePhotos } from '../data';
import { photoBand } from '../lib/blocks';
import { mapSvg, mountMap } from '../lib/charts';
import { field, mountForms } from '../lib/forms';
import { hoursTable } from './home';

export default {
  title: 'Visit or contact the shop · Blumeberg Camera Works',
  label: 'Contact',
  render() {
    return `
<header class="page-head">
  <canvas class="dots" data-dots aria-hidden="true"></canvas>
  <span class="ghost" data-ghost data-pan="-26" aria-hidden="true">Visit</span>
  <div class="page-head__row">
    <h1 data-split="chars" data-now data-kinetic>Come to the <em>counter</em></h1>
    <p class="lead" data-words>${shop.street}, ${shop.area}. <strong>Six minutes on foot</strong> from Shoreditch High Street Overground. <mark class="hl">Step-free entrance</mark>, repair bench downstairs.</p>
  </div>
</header>
${photoBand(pagePhotos.walk)}
<section class="wrap" style="padding-bottom:16vh" aria-label="Map and contact form">
  <div class="contact">
    <div class="contact__map">
      <div class="map-wrap" data-r="grow" style="aspect-ratio:4/3"><div class="map-pan" data-pan="-14">${mapSvg()}</div></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:40px;margin-top:48px">
        <div data-r="up"><p class="label muted" style="margin-bottom:12px">Call</p><a class="big-link" href="tel:+442079460381">${shop.phone}</a></div>
        <div data-r="up"><p class="label muted" style="margin-bottom:12px">Write</p><a class="big-link" style="font-size:clamp(18px,1.6vw,26px);word-break:break-all" href="mailto:${shop.email}">${shop.email}</a></div>
      </div>
      <div style="margin-top:48px;max-width:520px" data-r="up"><p class="label muted" style="margin-bottom:8px"><span data-open-text></span></p>${hoursTable()}</div>
    </div>
    <form class="contact__form" data-form>
      <div class="form-body" style="display:grid;gap:22px">
        <h2 class="h3" data-split>Send us a message</h2>
        ${field('Name', 'name', { required: true, empty: 'Add your name so we know who to reply to.', auto: 'name' })}
        ${field('Email address', 'email', { type: 'email', required: true, empty: 'Add your email so we can reply.', auto: 'email' })}
        ${field('About', 'topic', { options: ['Buying a camera', 'Renting kit', 'A repair', 'Selling or trading in', 'Something else'] })}
        ${field('Message', 'msg', { area: true, required: true, empty: 'Write a line or two so we can help.' })}
        <button class="btn" type="submit" style="justify-self:start">Send message ${arrow}</button>
      </div>
      <div class="form-ok"><p class="h3">Thanks, message received.</p><p class="muted" style="margin-top:8px">We answer within one working day. For anything urgent, call the counter.</p></div>
    </form>
  </div>
</section>`;
  },
  mount(root: HTMLElement) { mountMap(root); mountForms(root); $('[data-open-text]', root); },
};
