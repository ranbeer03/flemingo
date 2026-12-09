# Flemingo International website

Static Astro site. Content lives in `src/data/`; pages in `src/pages/` keep the previous site's URLs.

## Run
```bash
npm install
npm run dev        # http://localhost:4351
npm run build      # static output in dist/
npm run preview    # http://localhost:4352, judge motion and speed here
```

## Deploy
Any static host. Cloudflare Pages: build command `npm run build`, output `dist`, environment variable `NODE_VERSION=22`.

## Where things are
- `src/data/site.ts`: offices, navigation, company, crossings (formats), regions, people, press links, form settings.
- `src/data/*.json`: news, press, allowances, cruise lines, gallery, brands, terms, privacy (extracted from the previous site).
- `src/assets/store/`: Flemingo's store photographs, retouched. `src/assets/gen/`: commissioned imagery for scenes with no store (generation prompt embedded in each file). `pic(name)` looks in store, then gen, then photos. `src/assets/photos/`, `news/`, `press/`, `cruise/`, `gallery/`: Flemingo's own photographs.
- `public/film/`: the opening film in a 16:9 and a 9:16 cut, each with its first frame (shown while it loads) and its last frame with the logo's lights off (swapped in as the logo lifts away). `src/data/film.json`: where the film draws the logo in its last frame, so the vector logo can be laid over it exactly.
- `public/brand/`: logo (`flemingo-logo*.svg`), mark (`flemingo-mark.svg`), the flamingo mask used for image transitions (`bird-mask.svg`).
- `src/scripts/main.ts`: smooth scroll, reveals, parallax, nav theme, menus. `home.ts`: the opening film and the logo's flight to the nav, image openings, crossings, the brand index. `globe.ts`: the 3D globe (three.js, loaded only when it nears the viewport). `allowance.ts`, `forms.ts`.

## Swap points
- **Forms**: set `site.forms.endpoint` and `site.forms.accessKey` (Web3Forms) in `src/data/site.ts`. Empty values keep the forms in preview mode (validated, nothing sent).
- **Imagery**: replace a file in `src/assets/store/` or `src/assets/gen/` with a real photograph of the same name and aspect.
- **Globe markets**: edit `regions` in `src/data/site.ts`, run `npm run bake:globe`, then re-capture `public/globe/globe-still.webp` from the live globe.
- **Allowances**: edit `src/data/allowances.json`.

## Motion and accessibility
Reduced motion gets a complete still page (no smooth scroll, no pinning, the globe renders one still frame). Page changes use cross-document view transitions with the nav held still.
