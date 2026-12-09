// Custom listbox with filter, arrow keys and type-ahead; fills the allowance slip.
type Row = [string, string];
type Entry = { country: string; rows: Row[] };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

document.querySelectorAll<HTMLElement>('[data-allow]').forEach((root) => {
  const data: Entry[] = JSON.parse(root.querySelector('[data-allow-data]')!.textContent || '[]');
  const btn = root.querySelector<HTMLButtonElement>('[data-lb-btn]')!;
  const value = root.querySelector<HTMLElement>('[data-lb-value]')!;
  const pop = root.querySelector<HTMLElement>('[data-lb-pop]')!;
  const input = root.querySelector<HTMLInputElement>('[data-lb-input]')!;
  const list = root.querySelector<HTMLElement>('[data-lb-list]')!;
  const empty = root.querySelector<HTMLElement>('[data-lb-empty]')!;
  const dest = root.querySelector<HTMLElement>('[data-allow-dest]')!;
  const rows = root.querySelector<HTMLElement>('[data-allow-rows]')!;
  const opts = [...list.querySelectorAll<HTMLLIElement>('[role="option"]')];
  let active = -1;

  const visible = () => opts.filter((o) => !o.hidden);
  const setActive = (i: number) => {
    const v = visible();
    opts.forEach((o) => o.classList.remove('is-active'));
    if (!v.length) { active = -1; input.removeAttribute('aria-activedescendant'); return; }
    active = (i + v.length) % v.length;
    v[active].classList.add('is-active');
    input.setAttribute('aria-activedescendant', v[active].id);
    v[active].scrollIntoView({ block: 'nearest' });
  };
  const open = () => {
    pop.hidden = false; pop.setAttribute('data-open', '');
    btn.setAttribute('aria-expanded', 'true');
    input.value = ''; filter('');
    const sel = visible().findIndex((o) => o.getAttribute('aria-selected') === 'true');
    setActive(Math.max(sel, 0));
    input.focus({ preventScroll: true });
  };
  const close = (focus = true) => {
    pop.hidden = true; pop.removeAttribute('data-open');
    btn.setAttribute('aria-expanded', 'false');
    if (focus) btn.focus({ preventScroll: true });
  };
  const filter = (q: string) => {
    const s = q.trim().toLowerCase();
    opts.forEach((o) => { o.hidden = !!s && !o.dataset.value!.toLowerCase().includes(s); });
    empty.hidden = visible().length > 0;
    setActive(0);
  };
  const choose = (country: string) => {
    const e = data.find((d) => d.country === country);
    if (!e) return;
    opts.forEach((o) => o.setAttribute('aria-selected', String(o.dataset.value === country)));
    value.textContent = country;
    dest.textContent = country;
    dest.classList.remove('is-new'); void dest.offsetWidth; dest.classList.add('is-new');
    rows.innerHTML = e.rows.map(([k, v], i) => {
      const or = /^or\s+/i.test(v);
      return `<div class="pass__row is-new" style="--d:${(i * 0.055).toFixed(3)}s"><dt>${esc(k)}</dt><dd>${or ? '<span class="allow__or">or </span>' : ''}${esc(v.replace(/^or\s+/i, ''))}</dd></div>`;
    }).join('');
    root.dispatchEvent(new CustomEvent('allow:change', { detail: country, bubbles: true }));
  };

  btn.addEventListener('click', () => (btn.getAttribute('aria-expanded') === 'true' ? close() : open()));
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); }
    else if (e.key.length === 1 && /\S/.test(e.key)) { open(); input.value = e.key; filter(e.key); }
  });
  input.addEventListener('input', () => filter(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(visible().length - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); const v = visible()[active]; if (v) { choose(v.dataset.value!); close(); } }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === 'Tab') close(false);
  });
  list.addEventListener('click', (e) => {
    const o = (e.target as Element).closest<HTMLLIElement>('[role="option"]');
    if (o) { choose(o.dataset.value!); close(); }
  });
  list.addEventListener('pointermove', (e) => {
    const o = (e.target as Element).closest<HTMLLIElement>('[role="option"]');
    if (o) { const i = visible().indexOf(o); if (i !== active) setActive(i); }
  });
  document.addEventListener('click', (e) => { if (!pop.hidden && !root.querySelector('[data-lb]')!.contains(e.target as Node)) close(false); });

  // deep link: ?to=Country
  const to = new URLSearchParams(location.search).get('to');
  if (to) { const m = data.find((d) => d.country.toLowerCase() === to.toLowerCase()); if (m) choose(m.country); }
  root.addEventListener('allow:set', (e) => choose((e as CustomEvent).detail));
});
