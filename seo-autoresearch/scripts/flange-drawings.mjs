// Draws the five pictures of the flange chart pages from frontend/src/data/flangeData.json, so a picture never
// shows a number the page does not have. Run from the repo root: node seo-autoresearch/scripts/flange-drawings.mjs
// The DN 80 drawing is also saved as WebP (python3 with Pillow) for image search.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { BOLTS, flange, largeFlange, neckPipe, raisedFace, mm1, kg } from '../../frontend/src/data/flangeCharts.js';
import { flangeDrawing, svg, text, line, dimension, section, plan } from '../../frontend/src/utils/flangeDrawing.js';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../frontend/public/diagrams');
const YEL = '#ffc107', ORG = '#ff8c42', SOFT = '#a9b1bd', INK = '#eef1f5', BG = '#11141b';
const save = (name, s) => fs.writeFileSync(path.join(OUT, name), s);
const neck = (cls, r) => { const p = neckPipe(cls, r.nps); return { ...r, rfH: raisedFace(cls), hub: r.hubWn, pipe: p.od, bore: p.od - 2 * p.wall }; };

// 1. NPS 3 / DN 80 Class 150: the letters of the dimension chart
{
  const r = flange('150', '3');
  const s = flangeDrawing({
    id: 'dn80', heading: `${r.nps} inch (DN ${r.dn}, ${r.dn} NB) flange, Class 150`, sub: 'ASME B16.5 weld neck, to scale, sizes in mm', f: neck('150', r),
    title: `Drawing of a ${r.nps} inch, DN ${r.dn}, Class 150 ASME B16.5 weld neck flange: outside diameter ${r.od} mm, bolt circle (PCD) ${mm1(r.pcd)} mm, ${r.n} holes of ${mm1(r.hole)} mm, raised face ${mm1(r.rf)} mm, thickness ${mm1(r.t)} mm`,
  });
  save('flange-dimensions-dn80-class-150.svg', s);
}

// 2. What makes up the stud length: NPS 4 Class 150, raised face, 3 mm compressed gasket
{
  const r = flange('150', '4');
  const b = BOLTS[r.bolt];
  const [free, nut, h, rf, g] = [b.mm / 3, b.mm, r.t, raisedFace('150'), 3];
  const s = 4;
  const ax = 196; // bolt axis
  const top = 74;
  const y = [0, free, free + nut, free + nut + h, free + nut + h + rf, free + nut + h + rf + g]; // from the top end of the stud to the lower raised face
  const L = 2 * (free + nut + h + rf) + g;
  const Y = (mm) => top + mm * s;
  const rim = ax - ((r.od - r.pcd) / 2) * s;
  const rfX = ax + ((r.pcd - r.rf) / 2) * s;
  const end = ax + 40 * s;
  const hole = (r.hole / 2) * s, d = (b.mm / 2) * s, nw = (b.spanner / 2) * s;
  const ring = (a, z, face) => `<path d="M${rim} ${a}H${end}V${face}H${rfX}V${z}H${rim}Z" fill="url(#studh)" stroke="${INK}"/><rect x="${ax - hole}" y="${Math.min(a, z)}" width="${2 * hole}" height="${Math.abs(z - a)}" fill="${BG}" stroke="${INK}"/>`;
  const thread = Array.from({ length: Math.floor((L * s) / 7) }, (_, i) => line(ax - d + 1, top + 4 + i * 7, ax + d - 1, top + 4 + i * 7, { stroke: '#76818f', w: 1 })).join('');
  const nutAt = (a) => `<rect x="${ax - nw}" y="${a}" width="${2 * nw}" height="${nut * s}" rx="4" fill="${YEL}" stroke="#b98900"/>` + line(ax - nw / 2, a, ax - nw / 2, a + nut * s, { stroke: '#b98900' }) + line(ax + nw / 2, a, ax + nw / 2, a + nut * s, { stroke: '#b98900' });
  const label = (a, z, name, value, x, dy = 0) => line(ax + nw + 6, Y(a), x + 6, Y(a), { w: 0.7 }) + line(ax + nw + 6, Y(z), x + 6, Y(z), { w: 0.7 }) + dimension(x, Y(a), x, Y(z))
    + text(x + 12, (Y(a) + Y(z)) / 2 + 5 + dy, `${name} = ${mm1(value)}`, { anchor: 'start', size: 15, fill: YEL, bold: true });
  const X = end + 14;
  const height = Y(L) + 46;
  save('flange-stud-length-4-inch-class-150.svg', svg('stud', Math.round(height), `Section through one bolt of a 4 inch Class 150 raised face joint: free thread, nut, flange, raised face and gasket add up to a stud of about ${Math.round(L)} mm`, [
    text(240, 28, 'What makes up the stud length L', { size: 17, bold: true }), text(240, 50, '4 inch (100 NB) Class 150, raised face, to scale, mm', { size: 14, fill: SOFT }),
    ring(Y(y[2]), Y(y[3]), Y(y[4])), ring(Y(L - y[2]), Y(L - y[3]), Y(L - y[4])),
    `<rect x="${rfX}" y="${Y(y[4])}" width="${end - rfX}" height="${g * s}" fill="${ORG}"/>`,
    `<rect x="${ax - d}" y="${top}" width="${2 * d}" height="${L * s}" fill="#cfd5dd" stroke="${INK}"/>`, thread,
    nutAt(Y(y[1])), nutAt(Y(L - y[2])),
    line(ax, top - 10, ax, Y(L) + 10, { dash: '14 4 3 4' }),
    line(66, top, ax - d - 4, top, { w: 0.8 }), line(66, Y(L), ax - d - 4, Y(L), { w: 0.8 }), dimension(74, top, 74, Y(L)),
    text(44, top + (L * s) / 2 - 2, 'L', { size: 18, fill: YEL, bold: true }), text(38, top + (L * s) / 2 + 18, String(Math.round(L)), { size: 16, fill: YEL, bold: true }),
    label(y[0], y[1], 's', free, X), label(y[1], y[2], 'n', nut, X), label(y[2], y[3], 'h', h, X),
    label(y[3], y[4], 'rf', rf, X, -8), label(y[4], y[5], 'g', g, X, 8),
    text(X + 12, Y(L - y[2]) - 40, 'the same', { anchor: 'start', size: 14, fill: SOFT }), text(X + 12, Y(L - y[2]) - 22, 'again below', { anchor: 'start', size: 14, fill: SOFT }),
    text(240, Y(L) + 30, 'yellow = nuts, orange = gasket, grey = stud', { size: 13, fill: SOFT }),
  ].join('')));
}

// 3. Bolt holes straddle the centre lines
{
  const r = flange('150', '4');
  const f = { ...neck('150', r) };
  const s = 200 / r.od;
  const wrong = plan({ ...f, n: 0 }, 356, 170, s) + Array.from({ length: r.n }, (_, i) => { const a = (2 * Math.PI * i) / r.n; return `<circle cx="${(356 + (r.pcd * s * Math.sin(a)) / 2).toFixed(1)}" cy="${(170 - (r.pcd * s * Math.cos(a)) / 2).toFixed(1)}" r="${((r.hole * s) / 2).toFixed(1)}" fill="${ORG}" stroke="${INK}"/>`; }).join('');
  save('flange-bolt-holes-straddle.svg', svg('strad', 336, 'Two 8-hole flanges: on the left no hole lies on the vertical or horizontal centre line, which is right; on the right holes lie on the centre lines, which is wrong', [
    text(240, 30, 'Bolt holes straddle the centre lines', { size: 17, bold: true }),
    plan(f, 124, 170, s), wrong,
    text(124, 304, 'Right', { fill: YEL, bold: true }), text(124, 323, 'no hole on a centre line', { size: 13, fill: SOFT }),
    text(356, 304, 'Wrong', { fill: ORG, bold: true }), text(356, 323, 'holes on the centre lines', { size: 13, fill: SOFT }),
  ].join('')));
}

// 4. ASME B16.47: 36 inch Class 300, Series A above Series B, same scale
{
  const parts = [];
  const s = 380 / largeFlange('A', '300', '36').od;
  let top = 92;
  for (const series of ['A', 'B']) {
    const r = largeFlange(series, '300', '36');
    const f = { ...r, t: r.tWn, rfH: 1.5, pipe: 914.4, bore: 914.4 - 25.4 };
    const sec = section('ab', f, 240, top, s, { axis: false });
    const half = (r.od * s) / 2;
    const pcd = (r.pcd * s) / 2;
    parts.push(
      text(240, top + 4, `Series ${series}`, { size: 18, fill: series === 'A' ? YEL : ORG, bold: true }),
      text(240, top + 26, `${r.n} bolts of ${r.bolt} inch`, { size: 15 }), text(240, top + 46, `weld neck about ${kg(r.kgWn)} kg`, { size: 15 }),
      sec.body,
      line(240 - pcd, sec.front + 9, 240 - pcd, sec.face + 38, { w: 0.8 }), line(240 + pcd, sec.front + 9, 240 + pcd, sec.face + 38, { w: 0.8 }),
      dimension(240 - pcd, sec.face + 32, 240 + pcd, sec.face + 32, `bolt circle ${mm1(r.pcd)} mm`, { size: 15 }),
      line(240 - half, sec.front + 3, 240 - half, sec.face + 66, { w: 0.8 }), line(240 + half, sec.front + 3, 240 + half, sec.face + 66, { w: 0.8 }),
      dimension(240 - half, sec.face + 60, 240 + half, sec.face + 60, `outside diameter ${r.od} mm`, { size: 15 }),
    );
    top = sec.face + 116;
  }
  const a = largeFlange('A', '300', '36'), b = largeFlange('B', '300', '36');
  save('asme-b16-47-series-a-b-36-inch.svg', svg('ab', Math.round(top - 28), `36 inch Class 300 weld neck flanges in section: Series A is ${a.od} mm across with ${a.n} bolts of ${a.bolt} inch, Series B is ${b.od} mm across with ${b.n} bolts of ${b.bolt} inch`, [
    text(240, 30, '36 inch (DN 900), Class 300: A and B', { size: 17, bold: true }), text(240, 52, 'ASME B16.47 weld neck flanges, both to the same scale', { size: 14, fill: SOFT }), ...parts,
  ].join('')));
}

// 5. One size, three types, three weights: NPS 4 Class 150
{
  const r = flange('150', '4');
  const s = 136 / r.od;
  const wn = neck('150', r);
  const items = [
    ['Weld neck', wn, r.kgWn, 'long hub'], ['Slip-on', { ...wn, hub: r.hubSo, pipe: r.hubDia - 6, bore: 114.3 + 1.8 }, r.kgSo, 'short hub, wide bore'], ['Blind', { ...wn, hub: 0, bore: 0 }, r.kgBl, 'no bore'],
  ];
  const base = 92 + r.hubWn * s;
  save('flange-weight-by-type-4-inch.svg', svg('wt', 218, `4 inch Class 150 flanges in section: weld neck about ${kg(r.kgWn)} kg, slip-on ${kg(r.kgSo)} kg, blind ${kg(r.kgBl)} kg`, [
    text(240, 30, 'One size, three types, three weights', { size: 17, bold: true }), text(240, 52, '4 inch (100 NB) Class 150, carbon steel, to scale', { size: 14, fill: SOFT }),
    ...items.flatMap(([name, f, w, note], i) => {
      const cx = 82 + i * 158;
      return [section('wt', f, cx, base - Math.max(f.hub, f.t) * s, s).body, text(cx, base + 34, name, { size: 15, bold: true }), text(cx, base + 56, `${kg(w)} kg`, { size: 18, fill: YEL, bold: true }), text(cx, base + 74, note, { size: 12.5, fill: SOFT })];
    }),
  ].join('')));
}

// WebP of the first drawing, 1280 px wide
{
  const { chromium } = createRequire(import.meta.url)('playwright');
  const src = fs.readFileSync(path.join(OUT, 'flange-dimensions-dn80-class-150.svg'), 'utf8');
  const [, w, h] = src.match(/width="(\d+)" height="(\d+)"/).map(Number);
  const png = path.join(OUT, 'tmp.png');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await page.setContent(`<body style="margin:0;background:${BG}">${src}</body>`);
  await page.screenshot({ path: png });
  await browser.close();
  execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=88,method=6)', png, path.join(OUT, 'flange-dimensions-dn80-class-150.webp')]);
  fs.unlinkSync(png);
  console.log('webp', w * 2, h * 2);
}
