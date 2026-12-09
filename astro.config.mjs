import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.flemingo-intl.com',
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  // pre-bundled at dev start, so the dev server never serves a stale copy of them (504 Outdated Optimize Dep)
  vite: { optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', 'lenis', 'three'] } },
  redirects: {
    '/our-business/formats': '/our-business',
    '/media/gallery/operation': '/media/gallery',
  },
});
