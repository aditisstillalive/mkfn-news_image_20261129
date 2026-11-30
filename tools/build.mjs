// Build entry.png: design/stories.mjs + design/page.mjs -> build/index.html -> headless Chrome screenshot -> entry.png.
// Run: npm run build   (needs google-chrome and python3 with Pillow for the final size squeeze; network not needed)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, statSync, copyFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { geoEquirectangular, geoMercator, geoPath, geoGraticule10 } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import { renderPage } from '../design/page.mjs';
import data from '../design/stories.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const build = join(root, 'build');
mkdirSync(build, { recursive: true });

// ---- checks on the data before drawing anything ----
const all = [...data.heroes, ...data.stories];
const problems = [];
all.forEach((s, i) => {
  if (!s.sources?.length) problems.push(`#${i + 1} ${s.headline}: no source`);
  for (const src of s.sources ?? []) if (!/^2026-11-(29|30)$/.test(src.date)) problems.push(`#${i + 1} ${s.headline}: source dated ${src.date}`);
  if (!(s.sources ?? []).some((src) => src.date === '2026-11-29')) problems.push(`#${i + 1} ${s.headline}: no source dated 29 Nov`);
  if (!['2+', 'official', 'reported'].includes(s.badge)) problems.push(`#${i + 1} ${s.headline}: badge ${s.badge}`);
  if (s.badge === '2+' && new Set(s.sources.map((x) => x.outlet)).size < 2) problems.push(`#${i + 1} ${s.headline}: badge 2+ with one outlet`);
});
for (const n of data.numbers) if (!n.story) problems.push(`number ${n.value}: not tied to a story`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

// ---- world map: equirectangular, cropped to inhabited latitudes ----
const MAP = data.layout.map; // {w, h}
const world = JSON.parse(readFileSync(join(root, 'node_modules/world-atlas/land-110m.json'), 'utf8'));
const land = feature(world, world.objects.land);
// cropped to where the day's stories are: 128W-180E, 44S-62N
const extent = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[-128, -44], [180, 62]] } };
const projection = geoEquirectangular().fitExtent([[6, 6], [MAP.w - 6, MAP.h - 6]], extent);
const path = geoPath(projection);
// regional insets for hero art use the finer 50m countries
const c50 = JSON.parse(readFileSync(join(root, 'node_modules/world-atlas/countries-50m.json'), 'utf8'));
const land50 = feature(c50, c50.objects.land);
const borders50 = mesh(c50, c50.objects.countries, (a, b) => a !== b);
const map = {
  land: path(land),
  grat: path(geoGraticule10()),
  pin: (lon, lat) => projection([lon, lat]).map((v) => Math.round(v * 10) / 10),
  inset([[lon0, lat0], [lon1, lat1]], w, h) {
    const box = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[lon0, lat0], [lon1, lat1]] } };
    const pr = geoMercator().fitSize([w, h], box).clipExtent([[-2, -2], [w + 2, h + 2]]);
    const pa = geoPath(pr);
    return { land: pa(land50), borders: pa(borders50), p: (lon, lat) => pr([lon, lat]).map((v) => Math.round(v * 10) / 10) };
  },
};

writeFileSync(join(build, 'index.html'), renderPage(data, map));

// ---- screenshot ----
const shot = join(build, 'raw.png');
execFileSync('google-chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1024,1024', `--screenshot=${shot}`, `file://${join(build, 'index.html')}`,
], { stdio: 'ignore', timeout: 90000 });

// ---- squeeze under 1 MiB if needed (palette PNG keeps text crisp) ----
const out = join(root, 'entry.png');
copyFileSync(shot, out);
if (statSync(out).size > 1048576) {
  execFileSync('python3', ['-I', '-c', [
    'import sys; from PIL import Image',
    'im = Image.open(sys.argv[1]).convert("RGB")',
    'im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(sys.argv[2], optimize=True)',
  ].join('\n'), shot, out]);
}
console.log(`entry.png ${statSync(out).size} bytes; ${all.length} stories`);
