import type { ImageMetadata } from 'astro';
const all = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,jpeg,png,webp}', { eager: true });
/** Image by path under src/assets, e.g. img('gen/hero-boutique.jpg'). */
export function img(path: string): ImageMetadata {
  const m = all[`../assets/${path}`];
  if (!m) throw new Error(`Missing image: ${path}`);
  return m.default;
}
/** Commissioned imagery (generated, illustrative) */
export const gen = (name: string) => img(`gen/${name}.jpg`);
/** By name: the client's retouched store photographs (store/), else commissioned imagery (gen/), else their original photos (photos/). */
export const pic = (name: string) => (all[`../assets/store/${name}.jpg`] ?? all[`../assets/gen/${name}.jpg`] ?? all[`../assets/photos/${name}.jpg`] ?? { default: img(`gen/${name}.jpg`) }).default;
/** The client's own photographs from the previous site */
export const photo = (name: string) => img(`photos/${name}.jpg`);
/** Responsive widths that never upscale the source. */
export const widthsFor = (i: ImageMetadata, want = [480, 768, 1080, 1440, 1920, 2400]) => {
  const w = want.filter((x) => x < i.width);
  return [...w, i.width];
};
