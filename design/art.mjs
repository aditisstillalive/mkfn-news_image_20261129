// Hero illustrations, 320x142 inline SVG each. Drawn from the reported facts only.
const W = 320, H = 142;
// text; a font-family in attrs replaces the default one
const T = (x, y, s, size = 11, attrs = '') =>
  `<text x="${x}" y="${y}"${/font-family=/.test(attrs) ? '' : ' font-family="Liberation Sans Narrow,sans-serif"'} font-size="${size}" ${attrs}>${s}</text>`;

// Spain: the 350-seat Congress as provisionally counted (99.97%): PSOE 116, others 50, PP 132, Vox 52.
function hemicycle() {
  const parties = [
    ['PSOE', 116, '#d6323a'], ['Others', 50, '#a79f92'], ['PP', 132, '#1f5fae'], ['Vox', 52, '#5aa832'],
  ];
  const cx = 160, cy = 118, rows = 9, r0 = 44, r1 = 110;
  const radii = Array.from({ length: rows }, (_, i) => r0 + ((r1 - r0) * i) / (rows - 1));
  const total = 350, sumR = radii.reduce((a, b) => a + b, 0);
  const perRow = radii.map((r) => Math.round((total * r) / sumR));
  perRow[rows - 1] += total - perRow.reduce((a, b) => a + b, 0);
  const seats = [];
  radii.forEach((r, i) => {
    for (let k = 0; k < perRow[i]; k++) {
      const a = Math.PI - (Math.PI * (k + 0.5)) / perRow[i];
      seats.push({ a, x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) });
    }
  });
  seats.sort((p, q) => q.a - p.a); // left to right
  let at = 0;
  const dots = parties.map(([, n, c]) => seats.slice(at, (at += n)).map((s) => `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="3.1" fill="${c}"/>`).join('')).join('');
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#f1e8d6"/>
    ${dots}
    <line x1="${cx}" y1="${cy - r1 - 7}" x2="${cx}" y2="${cy - r0 + 4}" stroke="#1d1a16" stroke-width="1.2" stroke-dasharray="3 2"/>
    ${T(cx, cy - 4, '184', 26, 'font-weight="700" text-anchor="middle" fill="#1f5fae" font-family="C059,serif"')}
    ${T(cx, cy + 10, 'PP + Vox · 176 for majority', 10.5, 'text-anchor="middle" fill="#1d1a16"')}
    ${T(6, 137, '<tspan fill="#d6323a" font-weight="700">PSOE 116</tspan>  <tspan fill="#6b6254">Others 50</tspan>', 11.5)}
    ${T(314, 137, '<tspan fill="#1f5fae" font-weight="700">PP 132</tspan>  <tspan fill="#3d7d1e" font-weight="700">Vox 52</tspan>', 11.5, 'text-anchor="end"')}
  </svg>`;
}

// Gaza: schematic strip (not to scale): sea, the yellow ceasefire line, pilot ISF along it.
function gaza() {
  const strip = 'M58,22 L104,14 L268,118 L262,140 L214,142 L60,48 Z';
  const helmets = [[120, 46], [150, 66], [180, 86], [210, 105]].map(([x, y]) =>
    `<g transform="translate(${x},${y}) scale(1.3)"><path d="M-8,2 A8,8 0 0 1 8,2 Z" fill="#4a90d9" stroke="#fff" stroke-width="1"/><rect x="-9" y="2" width="18" height="2.4" fill="#2a64a8"/></g>`).join('');
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="#e9dfc9"/>
    <path d="M0,0 L58,0 L58,22 L60,48 L214,142 L214,150 L0,150 Z" fill="#bcd3dc"/>
    ${T(14, 120, 'Mediterranean', 11, 'fill="#4b6f7c" font-style="italic"')}
    <path d="${strip}" fill="#d9c8a4" stroke="#8b7a58" stroke-width="1.2"/>
    ${T(306, 66, 'ISRAEL', 11, 'fill="#6b6254" letter-spacing="1.5" text-anchor="end"')}
    ${T(272, 138, 'EGYPT', 10, 'fill="#6b6254" letter-spacing="1.5"')}
    <path d="M96,20 L262,126" stroke="#e6b800" stroke-width="3" stroke-dasharray="6 3"/>
    ${T(222, 84, 'yellow line', 10.5, 'fill="#8a6d00" font-weight="700"')}
    ${helmets}
    ${T(78, 72, 'GAZA', 14, 'font-weight="700" fill="#5b4a2a" letter-spacing="2"')}
    <rect x="160" y="6" width="152" height="44" rx="3" fill="#fffaf0" stroke="#2a64a8"/>
    ${T(166, 21, 'International force (ISF) pilot', 11, 'font-weight="700" fill="#2a64a8"')}
    ${T(166, 34, 'Mission: disarm Hamas', 10.5, 'fill="#1d1a16"')}
    ${T(166, 45, 'Troops expected January', 9.5, 'fill="#5b5347"')}
    ${T(14, 134, 'schematic, not to scale', 8, 'fill="#4b6f7c"')}
  </svg>`;
}

// Red Sea: Houthi missiles intercepted, coalition strikes on Ras Isa, Houthi claim on Jeddah (unconfirmed).
function redsea(_c, map) {
  const m = map.inset([[33, 11.5], [56, 27]], W, H);
  const [rx, ry] = m.p(42.85, 15.22), [jx, jy] = m.p(39.19, 21.49), [sx, sy] = m.p(46.68, 24.71), [hx, hy] = m.p(44.2, 15.35);
  const burst = (x, y) => `<g transform="translate(${x},${y})">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) =>
    `<line x2="${(9 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" y2="${(9 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" stroke="#c0392b" stroke-width="2"/>`).join('')}<circle r="4" fill="#f39c12"/></g>`;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="#bcd3dc"/>
    <path d="${m.land}" fill="#e9dfc9" stroke="#a99a7a" stroke-width=".6"/>
    <path d="${m.borders}" fill="none" stroke="#a99a7a" stroke-width=".6" stroke-dasharray="2 1.5"/>
    ${T(...m.p(46.8, 21.4), 'SAUDI ARABIA', 11, 'fill="#6b6254" letter-spacing="1.5" text-anchor="middle"')}
    ${T(...m.p(44.6, 17.0), 'YEMEN', 10.5, 'fill="#6b6254" letter-spacing="1.5"')}
    ${T(...m.p(37.6, 18.5), 'Red Sea', 10.5, 'fill="#4b6f7c" font-style="italic"')}
    <path d="M${hx},${hy} Q${(hx + jx) / 2 + 26},${(hy + jy) / 2} ${jx + 4},${jy + 5}" fill="none" stroke="#7a1f1f" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#ah)"/>
    <defs><marker id="ah" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#7a1f1f"/></marker></defs>
    <circle cx="${jx}" cy="${jy}" r="3" fill="#1d1a16"/>${T(jx - 6, jy + 3, 'Jeddah', 11, 'text-anchor="end" font-weight="700"')}
    ${T(jx - 6, jy + 14, 'Houthis claim hit', 9.5, 'text-anchor="end" fill="#7a1f1f"')}
    <circle cx="${sx}" cy="${sy}" r="3" fill="#1d1a16"/>${T(sx + 5, sy + 4, 'Riyadh', 10.5)}
    ${burst(rx, ry)}${T(rx - 12, ry + 4, 'Ras Isa', 11.5, 'text-anchor="end" font-weight="700"')}
    ${T(rx - 12, ry + 15, 'coalition strikes', 9.5, 'text-anchor="end" fill="#c0392b"')}
    <rect x="188" y="92" width="128" height="46" rx="3" fill="#fffaf0" stroke="#7a1f1f"/>
    ${T(194, 106, 'Coalition says it downed', 10.5)}${T(194, 119, '3 cruise missiles + 1 drone', 10.5, 'font-weight="700"')}${T(194, 131, 'and hit 5 targets at the port', 10.5)}
  </svg>`;
}

export const art = { hemicycle, gaza, redsea };
