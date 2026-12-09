// The Flemingo globe: countries baked into one texture (scripts/bake-globe.mjs), every market marked (hover or tap
// for its name), offices pinned and labelled, Dubai kept near the centre when left alone.
import * as THREE from 'three';
import MARKETS from '../data/globe-markets.json';

const OFFICES: { code: string; name: string; lat: number; lon: number; left?: boolean }[] = [
  { code: 'DXB', name: 'Dubai', lat: 25.01, lon: 55.06, left: true }, // labelled to the left, clear of Navi Mumbai
  { code: 'CMB', name: 'Seeduwa', lat: 7.13, lon: 79.88 },
  { code: 'BOM', name: 'Navi Mumbai', lat: 19.07, lon: 73.01 },
];
// three's sphere UVs: u = 0 at lon -180, the texture is equirectangular from -180
const toV = (lat: number, lon: number, r = 1) => {
  const phi = ((90 - lat) * Math.PI) / 180, th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export function mountGlobe(host: HTMLElement, still: boolean) {
  if (!document.createElement('canvas').getContext('webgl2')) return;
  const small = innerWidth < 860;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 2 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0, 5.2);

  // soft, even light: a broad key from the upper left and a warm fill, nothing that glints
  scene.add(new THREE.HemisphereLight('#fff3f0', '#5a0010', 1.9));
  const key = new THREE.DirectionalLight('#ffffff', 1.1); key.position.set(-2.5, 2, 4); scene.add(key);

  const globe = new THREE.Group(); scene.add(globe);
  const tex = new THREE.TextureLoader().load(`/globe/earth-${small ? 2048 : 4096}.webp`, () => {
    host.prepend(renderer.domElement); host.classList.add('is-live'); draw();
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0 })));

  // offices: a pin, one slow ring, an HTML label
  const ringMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const rings: THREE.Mesh[] = [];
  const labels = OFFICES.map((o) => {
    const p = toV(o.lat, o.lon, 1.004);
    const pin = new THREE.Mesh(new THREE.CircleGeometry(0.018, 24), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    pin.position.copy(p); pin.lookAt(p.clone().multiplyScalar(2)); globe.add(pin);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.036, 48), ringMat.clone());
    ring.position.copy(toV(o.lat, o.lon, 1.003)); ring.lookAt(p.clone().multiplyScalar(2)); globe.add(ring); rings.push(ring);
    const el = document.createElement('span'); el.className = 'gl-label'; el.innerHTML = `<b>${o.code}</b><span>${o.name}</span>`; host.appendChild(el);
    return { el, p, w: 0, h: 0, left: !!o.left };
  });

  // markets: a dot and a slow pulse each (none where an office pin already stands), named on hover or tap
  const dotMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.92 });
  const markets = MARKETS.filter((m) => !OFFICES.some((o) => Math.hypot(o.lat - m.lat, o.lon - m.lon) < 4)).map((m, i) => {
    const p = toV(m.lat, m.lon, 1.004), out = p.clone().multiplyScalar(2);
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.011, 20), dotMat); dot.position.copy(p); dot.lookAt(out); globe.add(dot);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.016, 0.02, 40), ringMat.clone());
    ring.position.copy(toV(m.lat, m.lon, 1.003)); ring.lookAt(out); globe.add(ring);
    return { name: m.name, p, ring, phase: (i * 0.137) % 1, x: 0, y: 0, facing: 0 };
  });
  const tip = document.createElement('span'); tip.className = 'gl-tip'; host.appendChild(tip);
  let tipFor: (typeof markets)[number] | null = null, tipUntil = 0;

  // Dubai faces the viewer, at the centre of the disc
  const base = { x: THREE.MathUtils.degToRad(25), y: -((55 + 90) * Math.PI) / 180 };
  let rx = base.x, ry = base.y, vx = 0, vy = 0, dragging = false, moved = 0, lx = 0, ly = 0, lt = 0, idle = 99, t = 0;
  globe.rotation.set(rx, ry, 0);

  let W = 0, H = 0;
  const size = () => {
    const r = host.getBoundingClientRect(); W = r.width; H = r.height;
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    labels.forEach((l) => { l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; });
  };

  const v = new THREE.Vector3(), n = new THREE.Vector3(), camDir = new THREE.Vector3(0, 0, 1);
  const place = () => {
    const taken: { x: number; y: number; w: number; h: number }[] = [];
    labels.forEach((l) => {
      v.copy(l.p).applyMatrix4(globe.matrixWorld); n.copy(v).normalize();
      const facing = n.dot(camDir);
      v.project(camera);
      const x = ((v.x + 1) / 2) * W, y = ((1 - v.y) / 2) * H;
      const toLeft = l.left ? x - 14 - l.w > 0 : x + 14 + l.w > W; // either way, the label stays inside the frame
      const lx = Math.round(toLeft ? x - 14 - l.w : x + 14);
      let ly = Math.round(y - l.h / 2);
      if (facing > 0.2) { // offices close together on screen stack instead of overlapping
        for (const q of taken) if (lx < q.x + q.w && lx + l.w > q.x && ly < q.y + q.h + 4 && ly + l.h + 4 > q.y) ly = q.y + q.h + 4;
        taken.push({ x: lx, y: ly, w: l.w, h: l.h });
      }
      l.el.style.transform = `translate3d(${lx}px, ${ly}px, 0)`;
      l.el.style.opacity = String(THREE.MathUtils.smoothstep(facing, 0.2, 0.45));
    });
    markets.forEach((m) => {
      v.copy(m.p).applyMatrix4(globe.matrixWorld); m.facing = n.copy(v).normalize().dot(camDir);
      v.project(camera); m.x = ((v.x + 1) / 2) * W; m.y = ((1 - v.y) / 2) * H;
    });
    const show = tipFor && tipFor.facing > 0.25 && performance.now() < tipUntil;
    if (show) { tip.textContent = tipFor!.name; tip.style.transform = `translate3d(${Math.round(tipFor!.x + 12)}px, ${Math.round(tipFor!.y - 12)}px, 0)`; }
    tip.classList.toggle('is-on', !!show);
  };
  // the market nearest a point on the globe's face, within reach of a finger
  const near = (px: number, py: number, reach: number) => {
    let best: (typeof markets)[number] | null = null, d = reach;
    markets.forEach((m) => { const k = Math.hypot(m.x - px, m.y - py); if (m.facing > 0.25 && k < d) { d = k; best = m; } });
    return best;
  };
  const draw = () => { globe.rotation.set(rx, ry, 0); globe.updateMatrixWorld(); renderer.render(scene, camera); place(); };

  size();
  document.fonts?.ready.then(() => { size(); draw(); });
  new ResizeObserver(() => { size(); draw(); }).observe(host);
  if (still) return;

  let last = performance.now(), visible = false, raf = 0;
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!dragging) {
      idle += dt; t += dt;
      ry += vy * dt; rx = THREE.MathUtils.clamp(rx + vx * dt, -1.1, 1.3); // a flick keeps turning, then settles
      const k = Math.pow(0.05, dt); vx *= k; vy *= k;
      // left alone for a while, the globe drifts back to sway either side of Dubai, so the headline stays true
      if (idle > 6) {
        const e = Math.min(1, dt * 0.5);
        ry += wrap(base.y + Math.sin(t * 0.16) * 0.55 - ry) * e; rx += (base.x - rx) * e;
      }
    }
    rings.forEach((g, i) => { const k = (now / 2600 + i / 3) % 1; g.scale.setScalar(1 + k * 1.8); (g.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - k); });
    markets.forEach((m) => { const k = (now / 3400 + m.phase) % 1; m.ring.scale.setScalar(1 + k * 1.6); (m.ring.material as THREE.MeshBasicMaterial).opacity = 0.55 * (1 - k); });
    draw();
    if (visible) raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!visible) { visible = true; last = performance.now(); raf = requestAnimationFrame(frame); } };
  const stop = () => { visible = false; cancelAnimationFrame(raf); };

  new IntersectionObserver((es) => (es[0].isIntersecting && document.visibilityState === 'visible' ? start() : stop())).observe(host);
  document.addEventListener('visibilitychange', () => (document.visibilityState === 'visible' ? start() : stop()));
  // drag to turn, both ways. The drag always lets go: on release, on cancel, when capture is lost, when the window blurs.
  host.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault(); // no text selection, no native image drag (which swallowed the release in Safari)
    dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; lt = e.timeStamp; vx = vy = 0;
    host.setPointerCapture(e.pointerId);
  });
  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    if (!dragging) {
      if (e.pointerType === 'mouse') { tipFor = near(e.clientX - r.left, e.clientY - r.top, 16); tipUntil = tipFor ? Infinity : 0; host.style.cursor = tipFor ? 'pointer' : ''; }
      return;
    }
    const dx = e.clientX - lx, dy = e.clientY - ly, dt = Math.max(8, e.timeStamp - lt) / 1000;
    lx = e.clientX; ly = e.clientY; lt = e.timeStamp; moved += Math.abs(dx) + Math.abs(dy);
    ry += dx * 0.006; rx = THREE.MathUtils.clamp(rx + dy * 0.006, -1.1, 1.3);
    vy = THREE.MathUtils.clamp((dx * 0.006) / dt, -6, 6); vx = THREE.MathUtils.clamp((dy * 0.006) / dt, -6, 6); idle = 0; // the flick, in radians a second
  });
  const end = (e?: PointerEvent) => {
    if (!dragging) return;
    dragging = false; idle = 0;
    if (e && e.timeStamp - lt > 80) vx = vy = 0; // held still before letting go: no flick
    if (e && moved < 6) { // a tap or click: name the market under it
      const r = host.getBoundingClientRect();
      tipFor = near(e.clientX - r.left, e.clientY - r.top, 26); tipUntil = performance.now() + 2600;
    }
  };
  host.addEventListener('pointerup', end); host.addEventListener('pointercancel', () => end()); host.addEventListener('lostpointercapture', () => end());
  host.addEventListener('pointerleave', () => { if (!dragging && tipUntil === Infinity) tipFor = null; });
  addEventListener('blur', () => end());
  renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); host.classList.remove('is-live'); });
}
