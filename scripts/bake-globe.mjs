// Bakes the globe texture (public/globe/earth-*.webp): countries and borders, the markets in site.ts lit, a graticule,
// and src/data/globe-markets.json: where each market's marker sits (the centre of its largest landmass).
// Run after the markets change: npm run bake:globe. Then re-capture public/globe/globe-still.webp from the live globe.
import { feature, mesh } from 'topojson-client';
import { geoEquirectangular, geoPath, geoGraticule, geoCentroid, geoArea } from 'd3-geo';
import fs from 'node:fs';
import sharp from 'sharp';
const topo = JSON.parse(fs.readFileSync(new URL('../node_modules/world-atlas/countries-50m.json', import.meta.url)));
const W = new URL('..', import.meta.url).pathname, out = W + 'public/globe';
const src = fs.readFileSync(W + '/src/data/site.ts', 'utf8');
const markets = [...src.matchAll(/places: \[([^\]]+)\]/g)].flatMap((m) => [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]));
const alias = { USA: 'United States of America', 'Cape Verde': 'Cabo Verde', 'St Maarten': 'Sint Maarten' };
const want = new Set(markets.map((m) => alias[m] || m));
const w = 4096, h = 2048;
const proj = geoEquirectangular().scale(w / (2 * Math.PI)).translate([w / 2, h / 2]).precision(0.1);
const path = geoPath(proj);
const countries = feature(topo, topo.objects.countries).features;
const found = countries.filter((c) => want.has(c.properties.name));
const missing = [...want].filter((n) => !found.some((c) => c.properties.name === n));
if (missing.length) throw new Error('missing ' + missing);
const C = { sea: '#9f0a20', land: '#c0253a', market: '#f7e6e8', border: '#ffffff', grat: '#ffffff' };
const borders = mesh(topo, topo.objects.countries, (a, b) => a !== b);
const coast = mesh(topo, topo.objects.countries, (a, b) => a === b);
const islands = found.filter((c) => ['Cabo Verde', 'Mauritius', 'Maldives', 'Sint Maarten', 'Cyprus', 'Lebanon'].includes(c.properties.name)); // too small to see as a fill
const ring = (c) => { const [lon, lat] = geoCentroid(c); const [x, y] = proj([lon, lat]); const k = 1 / Math.cos((lat * Math.PI) / 180); return `<ellipse cx="${x}" cy="${y}" rx="${7 * k}" ry="7" fill="${C.market}"/>`; };
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect width="${w}" height="${h}" fill="${C.sea}"/>
<path d="${path(geoGraticule().step([15, 15])())}" fill="none" stroke="${C.grat}" stroke-opacity=".09" stroke-width="1.6"/>
<path d="${path({ type: 'FeatureCollection', features: countries.filter((c) => !want.has(c.properties.name)) })}" fill="${C.land}"/>
<path d="${path({ type: 'FeatureCollection', features: found })}" fill="${C.market}"/>
<path d="${path(borders)}" fill="none" stroke="${C.border}" stroke-opacity=".34" stroke-width="1.5" stroke-linejoin="round"/>
<path d="${path(coast)}" fill="none" stroke="${C.border}" stroke-opacity=".22" stroke-width="1.3" stroke-linejoin="round"/>
${islands.map(ring).join('')}
</svg>`;
for (const [W2, q] of [[4096, 86], [2048, 84]]) await sharp(Buffer.from(svg), { density: 72 }).resize(W2, W2 / 2).webp({ quality: q, effort: 6 }).toFile(`${out}/earth-${W2}.webp`);
// markers: the largest polygon's centre, so France sits in France and the USA in the mainland, not between territories
const main = (c) => c.geometry.type !== 'MultiPolygon' ? c
  : { type: 'Feature', geometry: { type: 'Polygon', coordinates: c.geometry.coordinates.reduce((a, b) => geoArea({ type: 'Polygon', coordinates: b }) > geoArea({ type: 'Polygon', coordinates: a }) ? b : a) } };
const back = Object.fromEntries(Object.entries(alias).map(([k, v]) => [v, k]));
const markers = found.map((c) => { const [lon, lat] = geoCentroid(main(c)); return { name: back[c.properties.name] || c.properties.name, lat: +lat.toFixed(2), lon: +lon.toFixed(2) }; });
fs.writeFileSync(W + 'src/data/globe-markets.json', JSON.stringify(markers, null, 1) + '\n');
console.log('markets', found.length, 'islands', islands.map((c) => c.properties.name).join(', '));
