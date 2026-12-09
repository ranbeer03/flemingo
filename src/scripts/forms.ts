// Designed selects + forms: inline validation on blur, an error summary, and a real or preview submit.
const endpoint = document.documentElement.dataset.formEndpoint || '';
const accessKey = document.documentElement.dataset.formKey || '';

/* ---------- selects ---------- */
document.querySelectorAll<HTMLElement>('[data-select]').forEach((box) => {
  const btn = box.querySelector<HTMLButtonElement>('[data-select-btn]')!;
  const list = box.querySelector<HTMLElement>('[data-select-list]')!;
  const input = box.querySelector<HTMLInputElement>('[data-select-input]')!;
  const label = box.querySelector<HTMLElement>('[data-select-value]')!;
  const opts = [...list.querySelectorAll<HTMLLIElement>('[role="option"]')];
  let active = 0, typed = '', typedAt = 0;
  const mark = (i: number) => {
    active = Math.max(0, Math.min(opts.length - 1, i));
    opts.forEach((o, j) => o.classList.toggle('is-active', j === active));
    list.setAttribute('aria-activedescendant', opts[active].id);
    opts[active].scrollIntoView({ block: 'nearest' });
  };
  const open = () => { list.hidden = false; btn.setAttribute('aria-expanded', 'true'); mark(Math.max(0, opts.findIndex((o) => o.dataset.value === input.value))); list.focus({ preventScroll: true }); };
  const close = (focus = true) => { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus({ preventScroll: true }); };
  const pick = (i: number) => {
    const o = opts[i];
    input.value = o.dataset.value!; label.textContent = o.dataset.value!; label.classList.remove('is-empty');
    opts.forEach((x) => x.setAttribute('aria-selected', String(x === o)));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    validateField(box);
  };
  btn.addEventListener('click', () => (list.hidden ? open() : close()));
  btn.addEventListener('keydown', (e) => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); open(); } });
  list.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); mark(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); mark(active - 1); }
    else if (e.key === 'Home') { e.preventDefault(); mark(0); }
    else if (e.key === 'End') { e.preventDefault(); mark(opts.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(active); close(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === 'Tab') close(false);
    else if (e.key.length === 1) {
      const now = Date.now(); typed = now - typedAt > 700 ? e.key : typed + e.key; typedAt = now;
      const i = opts.findIndex((o) => o.dataset.value!.toLowerCase().startsWith(typed.toLowerCase()));
      if (i >= 0) mark(i);
    }
  });
  list.addEventListener('click', (e) => { const o = (e.target as Element).closest('li'); if (o) { pick(opts.indexOf(o as HTMLLIElement)); close(); } });
  list.addEventListener('pointermove', (e) => { const o = (e.target as Element).closest('li'); if (o) mark(opts.indexOf(o as HTMLLIElement)); });
  document.addEventListener('click', (e) => { if (!list.hidden && !box.contains(e.target as Node)) close(false); });
});

/* ---------- files ---------- */
document.querySelectorAll<HTMLInputElement>('.file input[type="file"]').forEach((f) => {
  f.addEventListener('change', () => {
    const out = f.closest('.file')!.querySelector<HTMLElement>('.file__name');
    const file = f.files?.[0];
    if (out) out.textContent = file ? `${file.name} (${Math.ceil(file.size / 1024)} KB)` : 'No file chosen';
    validateField(f.closest('[data-field]') as HTMLElement);
  });
});

/* ---------- validation ---------- */
function message(field: HTMLElement): string {
  const label = (field.querySelector('.field__label')?.textContent || 'This field').replace('*', '').trim();
  const radios = field.querySelectorAll<HTMLInputElement>('input[type="radio"]');
  if (radios.length) return field.hasAttribute('data-required') && ![...radios].some((r) => r.checked) ? `Choose an answer for “${label}”.` : '';
  const sel = field.querySelector<HTMLInputElement>('[data-select-input]');
  if (sel) return sel.hasAttribute('data-required') && !sel.value ? `Choose a ${label.toLowerCase()}.` : '';
  const el = field.querySelector<HTMLInputElement | HTMLTextAreaElement>('input:not([type="hidden"]), textarea');
  if (!el) return '';
  const v = el.value.trim();
  if (el.type === 'file') {
    const f = (el as HTMLInputElement).files?.[0];
    if (el.required && !f) return 'Attach your CV as a PDF, DOC or DOCX file.';
    if (f && f.size > 1024 * 1024) return 'That file is over 1 MB. Save a smaller PDF and attach it again.';
    if (f && !/\.(pdf|docx?)$/i.test(f.name)) return 'Attach a PDF, DOC or DOCX file.';
    return '';
  }
  if (el.required && !v) return `Enter your ${label.toLowerCase()}.`;
  if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter an email address like name@company.com.';
  if (v && el.type === 'tel' && !/^[\d\s()+-]{6,}$/.test(v)) return 'Enter a phone number using digits, spaces or +.';
  return '';
}
function validateField(field: HTMLElement | null): boolean {
  if (!field) return true;
  const err = field.querySelector<HTMLElement>('[data-error]');
  const m = message(field);
  field.classList.toggle('is-invalid', !!m);
  const filled = !!field.querySelector<HTMLInputElement>('input:not([type="radio"]):not([type="hidden"]), textarea')?.value;
  field.classList.toggle('is-valid', !m && filled);
  if (err) { err.textContent = m; err.hidden = !m; }
  return !m;
}

document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  submit.disabled = false; // rendered disabled until scripts run, so a late hydrate never submits natively
  form.querySelectorAll<HTMLElement>('[data-field]').forEach((f) => {
    f.addEventListener('focusout', (e) => { if (!f.contains((e as FocusEvent).relatedTarget as Node)) validateField(f); });
    f.addEventListener('input', () => { if (f.classList.contains('is-invalid')) validateField(f); });
    f.addEventListener('change', () => validateField(f));
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll<HTMLElement>('[data-field]')];
    const bad = fields.filter((f) => !validateField(f));
    let summary = form.querySelector<HTMLElement>('.form__summary');
    if (bad.length) {
      if (!summary) { summary = document.createElement('div'); summary.className = 'form__summary'; summary.tabIndex = -1; summary.setAttribute('role', 'alert'); form.prepend(summary); }
      summary.innerHTML = `<strong>${bad.length === 1 ? 'One answer needs' : `${bad.length} answers need`} attention.</strong> ${bad.map((b) => b.querySelector('[data-error]')?.textContent).join(' ')}`;
      summary.focus();
      (bad[0].querySelector('input:not([type="hidden"]), textarea, button') as HTMLElement | null)?.focus({ preventScroll: true });
      return;
    }
    summary?.remove();
    submit.classList.add('is-loading'); submit.setAttribute('aria-busy', 'true');
    const data = new FormData(form);
    const ref = `FL-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    let ok = true, preview = !endpoint;
    try {
      if (endpoint) {
        data.append('access_key', accessKey); data.append('subject', `${form.dataset.form} (${ref})`);
        const r = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        ok = r.ok;
      } else {
        await new Promise((r) => setTimeout(r, 700));
      }
    } catch { ok = false; }
    submit.classList.remove('is-loading'); submit.removeAttribute('aria-busy');
    if (!ok) {
      if (!summary) { summary = document.createElement('div'); summary.className = 'form__summary'; summary.tabIndex = -1; summary.setAttribute('role', 'alert'); form.prepend(summary); }
      summary.innerHTML = '<strong>That did not send.</strong> Check your connection and try again, or call our Dubai head office on +971 4 880 9930.';
      summary.focus();
      return;
    }
    const name = String(data.get('name') || '').split(' ')[0];
    const done = document.createElement('div');
    done.className = 'card form-done'; done.tabIndex = -1; done.setAttribute('role', 'status');
    done.innerHTML = `<p class="form-done__ref">Received · ${ref}</p>
      <p class="h3">${name ? `Thank you, ${name.replace(/[<>&]/g, '')}.` : 'Thank you.'}</p>
      <p>${form.dataset.done || 'The right team will come back to you.'}</p>
      ${preview ? '<p class="field__hint">Preview build: this form is not yet connected to a Flemingo inbox, so nothing was sent.</p>' : ''}`;
    form.replaceWith(done);
    done.focus();
  });
});
