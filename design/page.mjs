// The page: one 1024x1024 front page, rendered by tools/build.mjs. Strict hierarchy:
// masthead + date -> day in numbers -> 3 illustrated heroes -> map + UTC timeline + secondary cards -> briefs + date check.
import { art } from './art.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const REGIONS = {
  EUR: { name: 'Europe', color: '#2f5d9e' },
  MEA: { name: 'Middle East & Africa', color: '#b8641c' },
  ASIA: { name: 'Asia-Pacific', color: '#2e8a62' },
  AMER: { name: 'Americas', color: '#9b2f4a' },
  GLOB: { name: 'Global', color: '#5a4b8a' },
};

const BADGE = { '2+': ['2+ OUTLETS', 'b2'], official: ['OFFICIAL', 'bo'], reported: ['REPORTED', 'br'] };
const badge = (s) => `<span class="badge ${BADGE[s.badge][1]}">${BADGE[s.badge][0]}</span>`;
const srcLine = (s) => `${badge(s)}<span class="src">${esc(s.sources.map((x) => x.outlet).join(' · '))}</span>`;
const num = (n, region, cls = '') => `<span class="num ${cls}" style="background:${REGIONS[region].color}">${n}</span>`;

export function renderPage(d, map) {
  const all = [...d.heroes, ...d.stories];
  all.forEach((s, i) => (s.n = i + 1));
  const counts = Object.keys(REGIONS).map((k) => [k, all.filter((s) => s.region === k).length]);
  const second = d.stories.filter((s) => s.tier === 2);
  const briefs = d.stories.filter((s) => s.tier === 3);
  const timed = all.filter((s) => s.time).sort((a, b) => a.time.localeCompare(b.time));

  // pins: start at the true spot, push apart until none overlap, keep inside the map; a tick leads back to the true spot
  const MW = d.layout.map.w, MH = d.layout.map.h;
  const P = all.filter((s) => s.lat != null).map((s) => {
    const [x, y] = map.pin(s.lon, s.lat);
    return { s, x0: x, y0: y, x, y, r: s.n <= 3 ? 9 : 6.5 };
  });
  for (let it = 0; it < 400; it++) {
    let moved = false;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j];
      let dx = b.x - a.x, dy = b.y - a.y;
      const need = a.r + b.r + 1.2, dist = Math.hypot(dx, dy);
      if (dist >= need) continue;
      if (dist < 0.01) { dx = 1; dy = 0.3; }
      const len = Math.hypot(dx, dy), push = (need - dist) / 2 + 0.05;
      a.x -= (dx / len) * push; a.y -= (dy / len) * push;
      b.x += (dx / len) * push; b.y += (dy / len) * push;
      moved = true;
    }
    for (const p of P) {
      p.x = Math.min(MW - p.r - 1, Math.max(p.r + 1, p.x));
      p.y = Math.min(MH - p.r - 1, Math.max(p.r + 1, p.y));
    }
    if (!moved) break;
  }
  const pins = P
    .map((p) => {
      const off = Math.hypot(p.x - p.x0, p.y - p.y0) > 2;
      const tick = off ? `<line x1="${p.x0.toFixed(1)}" y1="${p.y0.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#3b342b" stroke-width=".9"/><circle cx="${p.x0.toFixed(1)}" cy="${p.y0.toFixed(1)}" r="1.6" fill="#3b342b"/>` : '';
      return { tick, pin: `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)})"><circle r="${p.r}" fill="${REGIONS[p.s.region].color}" stroke="#fffaf0" stroke-width="1.4"/>` +
        `<text y="${p.s.n <= 3 ? 3.6 : 2.9}" class="pint${p.s.n <= 3 ? ' big' : ''}">${p.s.n}</text></g>` };
    })
    // ticks under all pins; small pins first, heroes on top
    .reverse();
  const pinSvg = pins.map((p) => p.tick).join('') + pins.map((p) => p.pin).join('');

  const hour = (t) => { const [h, m] = t.split(':').map(Number); return (h + m / 60) / 24; };
  const TLW = d.layout.map.w;
  const tl = timed.map((s, i) => {
    const x = Math.round(hour(s.time) * (TLW - 20) + 10);
    const lane = i % 2;
    return `<g transform="translate(${x},${lane ? 30 : 10})"><line y1="${lane ? -10 : 0}" y2="${lane ? 0 : 10}" stroke="#8b8172"/>` +
      `<circle r="6" fill="${REGIONS[s.region].color}"/><text y="2.6" class="pint">${s.n}</text></g>`;
  }).join('');
  const ticks = [0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => {
    const x = Math.round((h / 24) * (TLW - 20) + 10);
    return `<line x1="${x}" x2="${x}" y1="18" y2="22" stroke="#5b5347"/><text x="${x}" y="44" class="tick">${String(h).padStart(2, '0')}:00</text>`;
  }).join('');

  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1024px;height:1024px;overflow:hidden;background:#f6f1e7;color:#1d1a16;font-family:'Liberation Sans Narrow','Nimbus Sans Narrow',sans-serif}
  .serif{font-family:'C059','Century Schoolbook',serif}
  .page{position:absolute;inset:0;padding:14px 18px}
  header{display:flex;align-items:flex-end;justify-content:space-between;border-bottom:3px double #1d1a16;padding-bottom:6px;height:76px}
  .kicker{font-size:13px;letter-spacing:2.4px;text-transform:uppercase;font-weight:700;color:#7a1f1f}
  h1{font-family:'C059',serif;font-size:44px;line-height:44px;font-weight:700;letter-spacing:-.5px}
  .regions{display:flex;gap:5px;margin-bottom:3px}
  .reg{font-size:11.5px;font-weight:700;color:#fff;padding:3px 6px;border-radius:3px;text-align:center;line-height:13px}
  .reg b{display:block;font-size:17px;line-height:18px}
  .strip{display:flex;gap:0;margin:6px 0 7px;border-bottom:1px solid #b9ae9b;padding-bottom:5px}
  .strip .lab{font-size:12px;line-height:14px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#7a1f1f;border-right:2px solid #7a1f1f;padding-right:8px;margin-right:4px;width:84px;align-self:center}
  .stat{flex:1;padding:0 7px;border-left:1px solid #d3c9b6}
  .stat:first-of-type{border-left:none}
  .stat .v{font-family:'C059',serif;font-size:22px;font-weight:700;line-height:23px;color:#7a1f1f;white-space:nowrap}
  .stat .l{font-size:12px;line-height:13px}
  .stat .l i{font-style:normal;color:#6b6254}
  .heroes{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
  .hero{display:flex;flex-direction:column}
  .hero .art{height:142px;border-radius:4px;overflow:hidden;position:relative}
  .hero .art svg{display:block}
  .hero .art .num{position:absolute;left:6px;top:6px}
  .hero h2{font-family:'C059',serif;font-size:21px;line-height:23px;font-weight:700;margin:6px 0 2px}
  .hero p{font-size:14px;line-height:16px}
  .hero .meta{padding-top:3px}
  .num{display:inline-block;color:#fff;font-weight:700;border-radius:50%;text-align:center;font-family:'Liberation Sans',sans-serif}
  .hero .num{width:26px;height:26px;line-height:26px;font-size:16px;border:2px solid #fffaf0}
  .badge{display:inline-block;font-family:'Liberation Sans',sans-serif;font-size:8.5px;font-weight:700;letter-spacing:.4px;padding:1px 3px;border-radius:2px;margin-right:4px;vertical-align:1px}
  .b2{background:#1f6b45;color:#fff}.bo{background:#24508f;color:#fff}.br{background:#fff;color:#5b5347;border:1px solid #8b8172;padding:0 2px}
  .src{font-size:11px;color:#5b5347;font-style:italic}
  .mid{display:grid;grid-template-columns:${d.layout.map.w}px 1fr;gap:14px;margin-top:8px;border-top:1px solid #b9ae9b;padding-top:8px}
  .sec{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;align-content:start}
  .card{display:grid;grid-template-columns:20px 1fr;gap:0 5px;border-bottom:1px dotted #b9ae9b;padding-bottom:3px}
  .card .num{width:18px;height:18px;line-height:18px;font-size:11px;margin-top:1px}
  .card h3{font-size:14px;line-height:15.5px;font-weight:700}
  .card p{font-size:12px;line-height:13.5px}
  .card .meta{line-height:12px}
  .card .src{font-size:10px}
  .maplab{font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#7a1f1f;margin:2px 0 1px}
  svg text.pint{font:700 9px 'Liberation Sans',sans-serif;fill:#fff;text-anchor:middle}
  svg text.pint.big{font-size:11px}
  svg text.tick{font:9px 'Liberation Sans Narrow',sans-serif;fill:#5b5347;text-anchor:middle}
  .low{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:0 12px;margin-top:6px;border-top:2px solid #1d1a16;padding-top:4px}
  .brief{font-size:11.5px;line-height:13px;padding:2px 0 2px;border-bottom:1px dotted #cfc5b2;display:grid;grid-template-columns:17px 1fr;gap:0 3px}
  .brief .num{width:15px;height:15px;line-height:15px;font-size:9px;margin-top:0}
  .brief b{font-weight:700}
  .brief .src{font-size:9.5px}
  .brief .badge{font-size:7.5px;padding:0 2px}
  .check{position:absolute;left:18px;right:18px;bottom:22px;border:2px solid #7a1f1f;padding:4px 8px;background:#fffaf0;font-size:11.5px;line-height:14px}
  .check h4{display:inline;font-size:11.5px;letter-spacing:1.2px;text-transform:uppercase;color:#7a1f1f;margin-right:4px}
  .check span.x{white-space:nowrap;margin-right:9px}
  .check span.x:before{content:'✕ ';color:#7a1f1f;font-weight:700}
  footer{position:absolute;left:18px;right:18px;bottom:6px;font-size:10px;color:#5b5347;display:flex;justify-content:space-between}
  </style></head><body><div class="page">
  <header>
    <div><div class="kicker">${esc(d.kicker)}</div><h1>${esc(d.title)}</h1></div>
    <div class="regions">${counts.map(([k, c]) => `<div class="reg" style="background:${REGIONS[k].color}"><b>${c}</b>${esc(REGIONS[k].name)}</div>`).join('')}</div>
  </header>
  <div class="strip"><div class="lab">The day in numbers</div>
    ${d.numbers.map((x) => `<div class="stat"><div class="v">${esc(x.value)}</div><div class="l">${esc(x.label)} <i>#${all.find((s) => s.id === x.story).n}</i></div></div>`).join('')}
  </div>
  <section class="heroes">
    ${d.heroes.map((s) => `<article class="hero"><div class="art">${art[s.art](REGIONS[s.region].color, map)}${num(s.n, s.region)}</div>
      <h2>${esc(s.headline)}</h2><p>${esc(s.fact)}</p><div class="meta">${srcLine(s)}</div></article>`).join('')}
  </section>
  <section class="mid">
    <div>
      <svg width="${d.layout.map.w}" height="${d.layout.map.h}" viewBox="0 0 ${d.layout.map.w} ${d.layout.map.h}" style="display:block;background:#e4ebee;border-radius:3px">
        <path d="${map.grat}" fill="none" stroke="#cfd9de" stroke-width=".6"/>
        <path d="${map.land}" fill="#d8cfbd" stroke="#b8ac94" stroke-width=".5"/>
        ${pinSvg}
      </svg>
      <div class="maplab">Timeline, 29 Nov · UTC, approx. · where sources give a time</div>
      <svg width="${TLW}" height="48" viewBox="0 0 ${TLW} 48" style="display:block">
        <line x1="10" x2="${TLW - 10}" y1="20" y2="20" stroke="#5b5347" stroke-width="1.5"/>${ticks}${tl}
      </svg>
    </div>
    <div class="sec">
      ${second.map((s) => `<div class="card">${num(s.n, s.region)}<div><h3>${esc(s.headline)}</h3><p>${esc(s.fact)}</p><div class="meta">${srcLine(s)}</div></div></div>`).join('')}
    </div>
  </section>
  <section class="low">
    ${[0, 1, 2, 3].map((c) => `<div>${briefs.filter((_, i) => Math.floor((i * 4) / briefs.length) === c).map((s) => `<div class="brief">${num(s.n, s.region)}<div><b>${esc(s.headline)}</b> ${esc(s.fact)} ${badge(s)}<span class="src">${esc(s.sources[0].outlet)}${s.sources.length > 1 ? ` +${s.sources.length - 1}` : ''}</span></div></div>`).join('')}</div>`).join('')}
  </section>
  <div class="check"><h4>Date check</h4>${esc(d.dateCheck.intro)} ${d.dateCheck.items.map((x) => `<span class="x">${esc(x)}</span>`).join(' ')}</div>
  <footer><span>${esc(d.footer)}</span><span>${all.length} stories · each with a source dated 29 Nov 2026</span></footer>
  </div></body></html>`;
}
