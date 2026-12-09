// Home: the takeoff film runs with the scroll into the founding statement, the crossings open through the flamingo.
import { gsap, ScrollTrigger, still, lenis, scrollToY } from './main';
import film from '../data/film.json';


/* ---------- hero depth: two photographs at two speeds ---------- */
if (!still) document.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
  const k = parseFloat(el.dataset.depth || '0') * 100;
  gsap.to(el, { yPercent: k, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
});

/* ---------- film to section: the takeoff runs with the scroll; the runway's lights become the logo, which rises to head the statement ---------- */
const open = document.querySelector<HTMLElement>('[data-open]');
if (open && !still) {
  const wide = matchMedia('(min-width: 760px)').matches;
  const stage = open.querySelector<HTMLElement>('[data-open-stage]')!;
  const filmBox = open.querySelector<HTMLElement>('[data-open-film]')!;
  const video = filmBox.querySelector('video')!;
  const plate = open.querySelector<HTMLElement>('[data-open-plate]')!;
  const flyer = open.querySelector<HTMLElement>('[data-open-logo]')!;
  const mark = open.querySelector<HTMLElement>('[data-open-mark]')!;
  const lines = open.querySelectorAll<HTMLElement>('[data-open-line]');
  const tag = flyer.querySelector('.logo-tag');
  const tall = matchMedia('(max-aspect-ratio: 1/1)').matches;
  const reg = film[tall ? 'tall' : 'wide']; // where the film draws the logo in its last frame (written by the 3D build)

  // the film loads as the section comes near. WebKit decodes no frames for seeking until it has played, and repaints
  // only after a real seek: play, pause, then always seek once; the film shows once that first seek lands
  let want = 0, ready = false;
  const seek = () => { if (ready && !video.seeking && Math.abs(video.currentTime - want) > 0.02) video.currentTime = want; };
  const prime = () => { video.pause(); ready = true; video.currentTime = Math.max(0.001, want); };
  video.addEventListener('seeked', () => { video.classList.add('is-ready'); seek(); });
  const io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    video.src = (tall ? video.dataset.tall : video.dataset.wide)!;
    video.load();
    video.play().then(prime, () => (video.readyState >= 2 ? prime() : video.addEventListener('loadeddata', prime, { once: true })));
  }, { rootMargin: '150% 0px' });
  io.observe(open);

  // the vector logo laid exactly over the film's last frame (cover-fitted to the stage), and where it lands: the slot over the statement
  const over = () => {
    const W = stage.clientWidth, H = stage.clientHeight, k = Math.max(W / reg.aspect[0], H / reg.aspect[1]);
    const w = reg.aspect[0] * k, h = reg.aspect[1] * k;
    return { x: (W - w) / 2 + (reg.u0 - reg.ku) * w, y: (H - h) / 2 + (reg.v0 - reg.kv) * h, width: 242 * reg.ku * w };
  };
  const land = () => {
    const m = mark.getBoundingClientRect(), st = stage.getBoundingClientRect();
    return { x: m.left - st.left, y: m.top - st.top, scale: m.width / over().width };
  };
  const run = { p: 0 };
  gsap.set(flyer, { autoAlpha: 0 }); // hidden until the lights form it (scrolling back hides it again)
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: open, start: 'top top', end: '+=520%', pin: stage, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true } })
    .fromTo(filmBox, wide ? { '--ct': '16%', '--cb': '16%', '--cx': '24%', '--s': 1.18 } : { '--ct': '9%', '--cb': '9%', '--cx': '7%', '--s': 1.12 },
      { '--ct': '0%', '--cb': '0%', '--cx': '0%', '--s': 1, duration: 0.8 })
    .to(run, { p: 1, duration: 4, onUpdate: () => { want = run.p * Math.max(0, (video.duration || 0) - 0.05); seek(); } })
    // the lights draw together into the logo while the runway under it goes dark: one logo
    .addLabel('form')
    .set(flyer, { x: () => over().x, y: () => over().y, width: () => over().width, scale: 1 }, 'form')
    .to(flyer, { autoAlpha: 1, duration: 0.4 }, 'form')
    .to(plate, { opacity: 1, duration: 0.35 }, 'form+=0.1')
    // then it rises to head the statement, the film gives way to night, and the statement comes in under it
    .addLabel('rise', 'form+=0.6')
    .to(flyer, { x: () => land().x, y: () => land().y, scale: () => land().scale, duration: 1, ease: 'power2.inOut' }, 'rise')
    .to(filmBox, { opacity: 0, duration: 0.8, ease: 'power1.inOut' }, 'rise')
    .to(tag, { opacity: 1, duration: 0.4 }, 'rise+=0.6')
    .fromTo(lines, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out' }, 'rise+=0.6')
    .to({}, { duration: 0.6 }); // a beat to read before the page moves on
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

