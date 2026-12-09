// Home: the takeoff film opens the site, the airfield opens into the statement, the crossings open through the flamingo.
import { gsap, ScrollTrigger, still, lenis, scrollToY } from './main';
import film from '../data/film.json';


/* ---------- intro, every load: the takeoff film, then the runway's logo flies into the nav and the site appears ---------- */
const intro = document.querySelector<HTMLElement>('[data-intro]');
if (intro && !intro.hidden) { // shown by the inline script under it: motion on, not arriving from another page of the site
  scrollTo(0, 0); // always lands on the hero, even after a refresh further down the page
  lenis?.scrollTo(0, { immediate: true, force: true });
  lenis?.stop();
  const root = document.documentElement;
  const filmBox = intro.querySelector<HTMLElement>('[data-intro-film]')!;
  const video = filmBox.querySelector('video')!;
  const flyer = intro.querySelector<HTMLElement>('[data-intro-logo]')!;
  const plate = intro.querySelector<HTMLElement>('[data-intro-plate]')!;
  const navLogo = document.querySelector<SVGElement>('.nav__logo svg')!;
  const reg = film[video.src.includes('-tall') ? 'tall' : 'wide']; // where the film draws the logo (written by the 3D build)
  const off = new AbortController();
  let playing = false;
  // the vector logo laid exactly over the film's last frame; the film is cover-fitted, the SVG box starts at (-1, -1)
  const over = () => {
    const k = Math.max(innerWidth / reg.aspect[0], innerHeight / reg.aspect[1]);
    const w = reg.aspect[0] * k, h = reg.aspect[1] * k;
    return { x: (innerWidth - w) / 2 + (reg.u0 - reg.ku) * w, y: (innerHeight - h) / 2 + (reg.v0 - reg.kv) * h, width: 242 * reg.ku * w };
  };
  const reveal = (fly: boolean) => {
    if (off.signal.aborted) return;
    off.abort();
    const skipBtn = intro.querySelector('[data-intro-skip]');
    const tl = gsap.timeline({ onComplete: () => { navLogo.style.visibility = ''; intro.remove(); lenis?.start(); } });
    if (fly) {
      const a = over(), b = navLogo.getBoundingClientRect(), tag = flyer.querySelector('.logo-tag');
      navLogo.style.visibility = 'hidden';
      gsap.set(flyer, { width: a.width, x: a.x, y: a.y, opacity: 0, visibility: 'visible' });
      gsap.set(tag, { opacity: 0 });
      // the lights draw together into the logo, glowing, while the runway under it goes dark: one logo, and it lifts away
      tl.fromTo(flyer, { opacity: 0, filter: 'drop-shadow(0 0 22px rgba(255, 228, 210, 0.6))' },
          { opacity: 1, duration: 0.32, ease: 'power1.out' })
        .to(plate, { opacity: 1, duration: 0.3, ease: 'none' }, 0.1)
        .to(flyer, { filter: 'drop-shadow(0 0 0px rgba(255, 228, 210, 0))', duration: 0.5, ease: 'power2.out' }, 0.3)
        .set(flyer, { filter: 'none' }, 0.8)
        .addLabel('fly', 0.45)
        .to(flyer, { x: b.left, y: b.top, scale: b.width / a.width, duration: 1.15, ease: 'power3.inOut' }, 'fly')
        .to(filmBox, { opacity: 0, scale: 1.04, duration: 0.85, ease: 'power2.inOut' }, 'fly')
        .to(skipBtn, { autoAlpha: 0, duration: 0.3, ease: 'none' }, 'fly')
        .call(() => root.classList.remove('intro-on'), [], 'fly') // the hero enters as the film lifts
        .to(tag, { opacity: 1, duration: 0.4, ease: 'none' }, 'fly+=0.75');
    } else {
      tl.call(() => root.classList.remove('intro-on')).to([filmBox, skipBtn], { autoAlpha: 0, duration: 0.7, ease: 'power2.inOut' }).set(flyer, { display: 'none' }, 0);
    }
  };
  // skip (the link, a scroll, a key): straight to the film's last frame, then the same landing
  const skip = () => {
    if (off.signal.aborted) return;
    if (video.readyState < 2 || !video.duration) return reveal(false);
    video.pause();
    video.addEventListener('seeked', () => reveal(true), { once: true });
    video.currentTime = video.duration - 0.04;
  };
  const o = { signal: off.signal, passive: true };
  video.addEventListener('playing', () => { playing = true; }, o);
  video.addEventListener('ended', () => reveal(true), o);
  video.addEventListener('error', () => reveal(false), o);
  intro.querySelector('[data-intro-skip]')!.addEventListener('click', skip, o);
  addEventListener('wheel', skip, o);
  addEventListener('touchmove', skip, o);
  addEventListener('keydown', (e) => { if (e.key !== 'Tab' && e.key !== 'Shift') skip(); }, o);
  if (video.error) reveal(false); // failed before this script arrived
  setTimeout(() => { if (!playing) skip(); }, 5000); // a stalled network or blocked autoplay: land without waiting
  setTimeout(skip, 13000);
}

/* ---------- hero depth: two photographs at two speeds ---------- */
if (!still) document.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
  const k = parseFloat(el.dataset.depth || '0') * 100;
  gsap.to(el, { yPercent: k, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
});

/* ---------- photo to section: the airfield opens to full bleed, the statement rises over it ---------- */
const open = document.querySelector<HTMLElement>('[data-open]');
if (open && !still && matchMedia('(min-width: 760px)').matches) {
  const stage = open.querySelector<HTMLElement>('[data-open-stage]')!;
  const imgBox = open.querySelector<HTMLElement>('[data-open-img]')!;
  const panel = open.querySelector<HTMLElement>('[data-open-panel]')!;
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: open, start: 'top top', end: '+=170%', pin: stage, scrub: 0.6, anticipatePin: 1 } })
    .fromTo(imgBox, { '--ct': '16%', '--cb': '16%', '--cx': '24%', '--s': 1.18 }, { '--ct': '0%', '--cb': '0%', '--cx': '0%', '--s': 1, duration: 1 })
    .fromTo(panel, { '--py': '110%' }, { '--py': '0%', duration: 0.6, ease: 'power2.out' }, 0.95)
    .to({}, { duration: 0.35 });
}

if (open && !still && matchMedia('(max-width: 759px)').matches) {
  const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { open.classList.add('is-open'); io.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' });
  io.observe(open);
}

/* ---------- the crossings: each photograph opens through the flamingo ---------- */
const xing = document.querySelector<HTMLElement>('[data-xing]');
if (xing && !still) {
  const items = [...xing.querySelectorAll<HTMLElement>('[data-xing-item]')];
  const photos = items.map((i) => i.querySelector<HTMLElement>('[data-xing-photo]')!);
  const texts = items.map((i) => i.querySelector<HTMLElement>('.xing__text')!);
  const toc = [...xing.querySelectorAll<HTMLElement>('[data-xing-toc]')];
  const bar = xing.querySelector<HTMLElement>('[data-xing-bar]');
  const n = items.length;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 960px)', () => {
    let current = 0;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: xing, start: 'top top', end: () => `+=${(n - 1) * innerHeight * 0.9}`, pin: xing.querySelector('[data-xing-stage]'),
        scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (s) => {
          const f = s.progress * (n - 1);
          const k = Math.min(n - 1, Math.floor(f + 0.66)); // the list changes with the caption, before the bird holds
          if (k !== current) { current = k; toc.forEach((t, j) => t.classList.toggle('is-on', j === k)); }
          bar?.style.setProperty('--p', String(s.progress));
        },
      },
    });
    // WebKit does not repaint a mask driven by a custom property, so mask-size itself is written each frame
    const sizes = photos.map((el) => {
      const o = { v: 0 };
      const paint = () => { const v = o.v >= 949 ? 'auto' : `${o.v}%`; el.style.webkitMaskSize = v; el.style.maskSize = v; el.style.webkitMaskImage = el.style.maskImage = o.v >= 949 ? 'none' : ''; };
      return { o, paint };
    });
    for (let i = 1; i < n; i++) {
      const at = i - 1;
      const m = sizes[i];
      // the whole flamingo first, held for a beat, then it opens to the full frame
      tl.fromTo(m.o, { v: 0 }, { v: 72, duration: 0.36, ease: 'power2.out', onUpdate: m.paint }, at)
        .to(m.o, { v: 950, duration: 0.5, ease: 'power2.in', onUpdate: m.paint }, at + 0.5)
        .fromTo(photos[i].querySelector('img'), { scale: 1.25 }, { scale: 1, duration: 1 }, at)
        // the caption changes while the bird grows, so it is at full ink while the bird is held
        .to(texts[i - 1], { autoAlpha: 0, y: -12, duration: 0.12 }, at + 0.04)
        .fromTo(texts[i], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.18 }, at + 0.16);
    }
    xing.querySelectorAll<HTMLButtonElement>('[data-xing-go]').forEach((b) => b.addEventListener('click', () => {
      const st = tl.scrollTrigger!;
      scrollToY(st.start + (Number(b.dataset.xingGo) / (n - 1)) * (st.end - st.start) + 2);
    }));
  });
  mm.add('(max-width: 959px)', () => {
    // WebKit drops the end state of an animated custom property: clear the mask once it has opened
    const done = (el: Element) => el.classList.add('is-done');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target; el.classList.add('is-open'); io.unobserve(el);
      el.querySelector('[data-xing-photo]')?.addEventListener('animationend', () => done(el), { once: true });
      setTimeout(() => done(el), 2400);
    }), { rootMargin: '0px 0px -20% 0px' });
    items.forEach((i) => { i.classList.add('will-open'); io.observe(i); });
    return () => io.disconnect();
  });
}

/* ---------- brand rows drift with the scroll, in opposite directions ---------- */
/* ---------- brands, A to Z: one letter at a time, readable; it steps through the alphabet while in view ---------- */
const az = document.querySelector<HTMLElement>('[data-az]');
if (az) {
  const big = az.querySelector<HTMLElement>('[data-az-big]')!;
  const sets = [...az.querySelectorAll<HTMLElement>('[data-az-set]')];
  const keys = [...az.querySelectorAll<HTMLButtonElement>('[data-az-go]')];
  let at = 0, timer = 0, held = false, inView = false;
  const show = (i: number, user = false) => {
    if (i === at) return;
    const from = sets[at], to = sets[i];
    at = i;
    keys.forEach((k, j) => k.setAttribute('aria-pressed', String(j === i)));
    sets.forEach((s) => s.querySelectorAll('a').forEach((a) => (a.tabIndex = s === to ? 0 : -1)));
    if (user) keys[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (still) { from.classList.remove('is-on'); to.classList.add('is-on'); big.textContent = to.dataset.azSet!; return; }
    gsap.killTweensOf([big, from.children, to.children]);
    gsap.timeline()
      .to(big, { yPercent: -60, opacity: 0, duration: 0.28, ease: 'power2.in' })
      .to(from.children, { opacity: 0, y: -10, duration: 0.24, ease: 'power2.in', stagger: 0.012 }, 0)
      .add(() => { from.classList.remove('is-on'); to.classList.add('is-on'); big.textContent = to.dataset.azSet!; })
      .fromTo(big, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out' })
      .fromTo(to.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.03 }, '<0.05');
  };
  const next = () => { if (inView && !held && !document.hidden) show((at + 1) % sets.length); };
  const run = () => { clearInterval(timer); if (!still) timer = window.setInterval(next, 3200); };
  keys.forEach((k, i) => k.addEventListener('click', () => { show(i, true); run(); }));
  // a reader in the list holds it still
  az.addEventListener('pointerenter', () => (held = true)); az.addEventListener('pointerleave', () => (held = false));
  az.addEventListener('focusin', () => (held = true)); az.addEventListener('focusout', (e) => { if (!az.contains(e.relatedTarget as Node)) held = false; });
  new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0.35 }).observe(az);
  run();
}

