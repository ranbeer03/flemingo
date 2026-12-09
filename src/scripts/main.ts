// Site-wide behaviour: smooth scroll, reveals, parallax, the nav's light/dark theme, menus.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.config({ force3D: true });

const root = document.documentElement;
// motion is decided before first paint (Base.astro): reduced motion or a hidden document get the still page
export const still = !root.classList.contains('motion');
(window as any).__flReady = true; // the fail-safe in Base.astro stands down

/* ---------- smooth scroll ---------- */
export let lenis: Lenis | null = null;
if (!still) {
  lenis = new Lenis({ lerp: 0.11, autoRaf: false });
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.on('scroll', ScrollTrigger.update);
  (window as any).__lenis = lenis;
}
export const scrollToY = (y: number | HTMLElement, offset = 0) => {
  if (lenis) lenis.scrollTo(y as any, { offset, duration: 1.2, easing: (x: number) => 1 - Math.pow(1 - x, 4) });
  else if (typeof y === 'number') window.scrollTo(0, y + offset);
  else y.scrollIntoView();
};

// same-page anchors glide; claimed in capture so nothing jumps first
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
  const t = document.querySelector<HTMLElement>(decodeURIComponent(a.hash));
  if (!t) return;
  e.preventDefault();
  closeAll();
  scrollToY(t, -90);
  history.replaceState(null, '', a.hash);
  t.focus?.({ preventScroll: true });
}, true);

/* ---------- scroll state + the nav takes the theme of what is under it ---------- */
const navEl = document.querySelector<HTMLElement>('[data-nav]');
const themed = [...document.querySelectorAll<HTMLElement>('[data-nav-theme]')];
let scrollTimer = 0, ticking = false;
const update = () => {
  ticking = false;
  root.classList.toggle('is-scrolled', scrollY > 10);
  if (!navEl) return;
  const probe = navEl.offsetHeight * 0.5;
  let theme = 'light';
  for (const s of themed) { const r = s.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) theme = s.dataset.navTheme || 'light'; }
  if (navEl.dataset.theme !== theme) navEl.dataset.theme = theme;
};
addEventListener('scroll', () => {
  root.classList.add('is-scrolling');
  clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(() => root.classList.remove('is-scrolling'), 160);
  if (!ticking) { ticking = true; requestAnimationFrame(update); }
}, { passive: true });
update();

/* ---------- reveals: one calm entrance per element, played once ---------- */
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((g) => {
  g.querySelectorAll<HTMLElement>('[data-reveal],[data-rise],[data-gate]').forEach((el, i) => el.style.setProperty('--d', `${Math.min(i * 0.08, 0.5)}s`));
});
const splitHeading = (el: HTMLElement) => {
  const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
  gsap.from(split.lines, { yPercent: 108, duration: 1.15, ease: 'expo.out', stagger: 0.09, delay: parseFloat(el.dataset.delay || '0'), onComplete: () => split.revert() });
};
export const reveal = (el: HTMLElement) => {
  if (el.classList.contains('is-in')) return;
  if (el.hasAttribute('data-split') && !still) splitHeading(el);
  el.classList.add('is-in');
};
const targets = document.querySelectorAll<HTMLElement>('[data-reveal],[data-gate],[data-rise],[data-draw],[data-split]');
if (still) targets.forEach((el) => el.classList.add('is-in'));
else {
  document.fonts.ready.then(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { reveal(en.target as HTMLElement); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -12% 0px' });
    targets.forEach((el) => io.observe(el));
    // a throttled tab can stall observers: never leave content hidden
    setTimeout(() => targets.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) { reveal(el); io.unobserve(el); } }), 2800);
  });
}

/* ---------- parallax: photographs drift inside their frames ---------- */
if (!still) document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
  const k = parseFloat(el.dataset.parallax || '0.1') * 100;
  gsap.fromTo(el, { yPercent: -k / 2 }, { yPercent: k / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
});

/* ---------- depth: a piece laid over a photograph travels at its own speed (wide screens, where they overlap) ---------- */
if (!still) gsap.matchMedia().add('(min-width: 960px)', () => {
  document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
    const k = parseFloat(el.dataset.speed || '0');
    gsap.fromTo(el, { y: () => k * innerHeight }, { y: () => -k * innerHeight, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  });
});

/* ---------- navigation: mega panels and the phone sheet ---------- */
const groups = [...document.querySelectorAll<HTMLElement>('[data-group]')];
let hoverTimer = 0;
function setOpen(g: HTMLElement, open: boolean) {
  g.querySelector('[data-top]')!.setAttribute('aria-expanded', String(open));
  const p = g.querySelector<HTMLElement>('[data-panel]')!;
  p.hidden = !open; p.toggleAttribute('data-open', open);
}
function closeAll(except?: HTMLElement) { groups.forEach((g) => g !== except && setOpen(g, false)); }
groups.forEach((g) => {
  const btn = g.querySelector<HTMLButtonElement>('[data-top]')!;
  btn.addEventListener('click', () => { const open = btn.getAttribute('aria-expanded') !== 'true'; closeAll(g); setOpen(g, open); });
  if (matchMedia('(hover: hover)').matches) {
    g.addEventListener('pointerenter', () => { clearTimeout(hoverTimer); hoverTimer = window.setTimeout(() => { closeAll(g); setOpen(g, true); }, 90); });
    g.addEventListener('pointerleave', () => { clearTimeout(hoverTimer); hoverTimer = window.setTimeout(() => setOpen(g, false), 180); });
  }
});
document.addEventListener('click', (e) => { if (!(e.target as Element).closest('[data-group]')) closeAll(); });

const sheet = document.querySelector<HTMLElement>('[data-sheet]');
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
const openSheet = () => {
  if (!sheet || !burger) return;
  sheet.hidden = false; sheet.setAttribute('data-open', '');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden'; lenis?.stop();
  sheet.querySelector<HTMLElement>('summary')?.focus();
};
const closeSheet = () => {
  if (!sheet || !burger) return;
  sheet.hidden = true; sheet.removeAttribute('data-open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = ''; lenis?.start();
  burger.focus();
};
burger?.addEventListener('click', openSheet);
sheet?.querySelector('[data-sheet-close]')?.addEventListener('click', closeSheet);
sheet?.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const f = [...sheet.querySelectorAll<HTMLElement>('a, button, summary')].filter((x) => x.offsetParent);
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = groups.find((g) => g.querySelector('[aria-expanded="true"]'));
  if (open) { setOpen(open, false); open.querySelector<HTMLElement>('[data-top]')!.focus(); }
  if (sheet && !sheet.hidden) closeSheet();
});

// layout settles after images and fonts land; keep triggers measured (deferred: WebKit throws inside RO callbacks)
let lastH = 0;
new ResizeObserver(() => {
  const h = document.body.scrollHeight;
  if (Math.abs(h - lastH) < 2) return;
  lastH = h;
  requestAnimationFrame(() => ScrollTrigger.refresh());
}).observe(document.body);

export { gsap, ScrollTrigger };
