import { gsap, env, $$ } from './core';
import { shutter } from './fx';

// Forms on this site are for show: they validate, animate and confirm, but send nothing.
export function mountForms(root: HTMLElement) {
  $$<HTMLFormElement>('form[data-form]', root).forEach((f) => {
    f.noValidate = true;
    $$<HTMLInputElement>('input, select, textarea', f).forEach((i) => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') check(i); }));
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const scope = (f.querySelector('.book__step.is-cur') as HTMLElement) || f;
      const bad = $$<HTMLInputElement>('[required]', scope).filter((i) => !check(i));
      if (bad.length) { bad[0].focus(); return; }
      const btn = f.querySelector('[type="submit"]') as HTMLButtonElement; const txt = btn.innerHTML;
      btn.disabled = true; btn.textContent = 'Sending...';
      setTimeout(() => {
        btn.disabled = false; btn.innerHTML = txt; f.classList.add('is-sent'); shutter();
        const ok = f.querySelector('.form-ok') as HTMLElement; ok.setAttribute('tabindex', '-1'); ok.focus({ preventScroll: true });
        if (!env.reduced) gsap.from(ok.children, { y: 24, opacity: 0, duration: .9, ease: 'settle', stagger: .08 });
      }, 900);
    });
  });
}

export function check(i: HTMLInputElement) {
  const err = document.getElementById(i.getAttribute('aria-describedby') || '');
  let msg = '';
  const v = i.value.trim();
  if (i.required && !v) msg = i.dataset.empty || 'Please fill this in.';
  else if (i.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'That email looks incomplete. Check for the @ and the part after it.';
  else if (i.type === 'tel' && v && v.replace(/\D/g, '').length < 10) msg = 'Add the full number, including the area code.';
  i.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) err.textContent = msg;
  if (msg) { const fld = i.closest('.field') as HTMLElement; fld?.classList.remove('shake'); void fld?.offsetWidth; fld?.classList.add('shake'); }
  return !msg;
}

let uid = 0;
export function field(label: string, name: string, opts: { type?: string; required?: boolean; empty?: string; options?: string[]; area?: boolean; placeholder?: string; auto?: string } = {}) {
  const id = `f${++uid}`; const req = opts.required ? 'required' : '';
  const attrs = `id="${id}" name="${name}" ${req} aria-describedby="${id}e" ${opts.empty ? `data-empty="${opts.empty}"` : ''} ${opts.auto ? `autocomplete="${opts.auto}"` : ''} ${opts.placeholder ? `placeholder="${opts.placeholder}"` : ''}`;
  const ctl = opts.options ? `<select ${attrs}>${opts.options.map((o) => `<option>${o}</option>`).join('')}</select>` : opts.area ? `<textarea ${attrs}></textarea>` : `<input type="${opts.type || 'text'}" ${attrs}>`;
  return `<div class="field"><label for="${id}">${label}</label>${ctl}<span class="err" id="${id}e" aria-live="polite"></span></div>`;
}
