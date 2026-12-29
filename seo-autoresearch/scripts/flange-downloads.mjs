// Makes the two free files of the flange chart pages from frontend/src/data/flangeData.json:
//   frontend/public/downloads/asme-b16-5-b16-47-flange-chart.pdf  (A4, one class per page)
//   frontend/public/downloads/asme-b16-5-b16-47-flange-chart.xlsx (flange-chart-xlsx.py, called from here)
// Run from the repo root after a change in the data: node seo-autoresearch/scripts/flange-downloads.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { B165, B1647, BOLTS, CHART_CLASSES, CLASSES, LARGE_CLASSES, LARGE_SIZES, MATERIALS, SIZES, flange, neckPipe, raisedFace, mm1, kg, kg0 } from '../../frontend/src/data/flangeCharts.js';
import { FLANGE_CHART_PAGES } from '../../frontend/src/data/flangeChartPages.js';
import { flangeDrawing } from '../../frontend/src/utils/flangeDrawing.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'frontend/public/downloads/asme-b16-5-b16-47-flange-chart');
const SITE = 'https://steelmanufacturer.in';
const EDITION = 'December 2026';
const or = (v, f = String) => (v == null ? '–' : f(v));

// One row layout for all flanges in the Excel file; B16.5 has one thickness for weld neck and blind
const row = (standard, cls, r) => [standard, Number(cls), r.nps, r.dn, r.od, r.t ?? r.tWn, r.t ?? r.tBl, r.rf, r.pcd, r.n, r.hole, r.bolt, r.studRf, r.studRtj ?? null, r.machine ?? null, r.hubWn ?? r.hub, r.hubSo ?? null, r.kgWn, r.kgSo ?? null, r.kgBl, r.kgBolts];
const json = {
  site: SITE, edition: EDITION, materials: MATERIALS, sizes: [...SIZES, ...LARGE_SIZES].map((s) => s.nps),
  rows: [...CLASSES.flatMap((c) => B165[c].map((r) => row('ASME B16.5', c, r))), ...['A', 'B'].flatMap((s) => LARGE_CLASSES.flatMap((c) => B1647[s][c].map((r) => row(`ASME B16.47 Series ${s}`, c, r))))],
  bolts: FLANGE_CHART_PAGES['flange-bolt-chart'].guide.sections.find((s) => s.h2.startsWith('Flange Bolt Size in mm')).table.rows.map((r) => [...r, ...(BOLTS[r[0]].b7[2] ? [...BOLTS[r[0]].b7, BOLTS[r[0]].b8[2]] : [null, null, null, null])]),
};
execFileSync('python3', [path.join(ROOT, 'seo-autoresearch/scripts/flange-chart-xlsx.py'), `${OUT}.xlsx`], { input: JSON.stringify(json), stdio: ['pipe', 'inherit', 'inherit'] });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const link = (p) => `<a href="${SITE}${p}">steelmanufacturer.in${p}</a>`;
const classPage = (cls) => {
  const machine = cls === '150' || cls === '300';
  const so = cls !== '2500';
  return `<section><h2>ASME B16.5 Class ${cls} flanges, 1/2 to ${B165[cls].at(-1).nps} inch</h2>
  <p>Lengths in mm, bolts in inches, weights in kg (carbon steel, without bolts). Thickness and hub length without the raised face of ${raisedFace(cls)} mm.</p>
  ${table(['NPS', 'DN / NB', 'OD', 'Thick-ness', 'Raised face', 'Bolt circle', 'Holes', 'Hole dia.', 'Bolts', 'Stud RF', 'Stud RTJ', ...(machine ? ['Mach. bolt'] : []), 'Hub WN', ...(so ? ['Hub SO'] : []), 'Weld neck kg', ...(so ? ['Slip-on kg'] : []), 'Blind kg'],
    B165[cls].map((r) => [r.nps, r.dn, r.od, mm1(r.t), mm1(r.rf), mm1(r.pcd), r.n, mm1(r.hole), r.bolt, r.studRf, or(r.studRtj), ...(machine ? [or(r.machine)] : []), r.hubWn, ...(so ? [or(r.hubSo)] : []), kg(r.kgWn), ...(so ? [or(r.kgSo, kg)] : []), kg(r.kgBl)]))}</section>`;
};
const large = (series, cls) => `<h3>Series ${series}, Class ${cls}</h3>${table(['NPS', 'DN / NB', 'OD', 'Thick. WN', 'Thick. blind', 'Raised face', 'Bolt circle', 'Holes', 'Hole dia.', 'Bolts', 'Stud RF', 'Hub', 'Weld neck kg', 'Blind kg'],
  B1647[series][cls].map((r) => [r.nps, r.dn, r.od, mm1(r.tWn), mm1(r.tBl), mm1(r.rf), mm1(r.pcd), r.n, mm1(r.hole), r.bolt, r.studRf, r.hub, kg0(r.kgWn), kg0(r.kgBl)]))}`;
const largePage = (series, classes) => `<section><h2>ASME B16.47 Series ${series} flanges, 26 to 60 inch</h2><p>Lengths in mm, bolts in inches, weights in kg. Stud length for two weld necks${series === 'B' ? '; with a blind add the difference in thickness' : ''}.</p>${classes.map((c) => large(series, c)).join('')}</section>`;

const r3 = flange('150', '3');
const p3 = neckPipe('150', '3');
const LIGHT = { '#11141b': '#ffffff', '#f3f4f6': '#111827', '#eef1f5': '#374151', '#a9b1bd': '#4b5563', '#ffc107': '#7a5a00', '#ff8c42': '#b45309' };
const drawing = flangeDrawing({
  id: 'pdf', heading: '3 inch (DN 80, 80 NB) flange, Class 150', sub: 'ASME B16.5 weld neck, to scale, sizes in mm', title: '3 inch Class 150 weld neck flange',
  f: { ...r3, rfH: 1.5, hub: r3.hubWn, pipe: p3.od, bore: p3.od - 2 * p3.wall },
}).replace(/#[0-9a-f]{6}/g, (c) => LIGHT[c] || c);
const boltGuide = FLANGE_CHART_PAGES['flange-bolt-chart'].guide.sections;
const section = (start) => boltGuide.find((s) => s.h2.startsWith(start));

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>ASME B16.5 and B16.47 Flange Chart (${EDITION})</title><style>
  @page { size: A4; margin: 12mm 11mm 15mm; }
  body { font-family: Arial, 'Liberation Sans', sans-serif; color: #1f2937; font-size: 9.5pt; line-height: 1.4; margin: 0; }
  h1 { font-size: 20pt; margin: 0 0 4px; color: #111827; } h2 { font-size: 13pt; margin: 0 0 4px; color: #111827; } h3 { font-size: 10.5pt; margin: 9px 0 3px; }
  p { margin: 0 0 7px; } ul { margin: 0 0 8px; padding-left: 16px; } li { margin: 0 0 3px; } a { color: #7a5a00; }
  section { break-before: page; } .brand { color: #7a5a00; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; font-size: 9pt; }
  table { width: 100%; border-collapse: collapse; font-size: 8.4pt; margin-bottom: 6px; } th, td { border: 1px solid #c9ced6; padding: 7.6px 2px; text-align: center; white-space: nowrap; }
  section h3 + table td, section h3 + table th { padding: 3.5px 2px; font-size: 8pt; }
  section.bolts td, section.bolts th { padding: 3.6px 3px; }
  th { background: #eef0f3; font-size: 7.4pt; white-space: normal; } td:first-child { font-weight: 700; background: #f7f8fa; white-space: nowrap; } tbody tr:nth-child(3n) td { border-bottom-color: #6b7280; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; } svg { width: 100%; height: auto; box-sizing: border-box; border: 1px solid #c9ced6; border-radius: 6px; }
</style></head><body>
<div class="brand">Sakshi Forge, Mumbai</div>
<h1>ASME B16.5 and B16.47 Flange Chart in mm</h1>
<p>Class 150 to 2500, 1/2 to 60 inch: dimensions, bolts, stud lengths and weights. ${EDITION}. The same figures with a size finder: ${link('/flange-dimension-chart/')}</p>
<div class="cols"><div>
<h2>How to read the tables</h2>
<ul>
<li>NPS is the pipe size in inches. DN and NB are the same size in the metric system: DN 80 = 80 NB = 3 inch.</li>
<li>OD: outside diameter of the flange. In B16.5 the figures are the inch sizes converted to mm; other charts may round 152 to 150.</li>
<li>Thickness: minimum thickness without the raised face.</li>
<li>Bolt circle: the diameter through the bolt hole centres, also called PCD.</li>
<li>Stud RF and Stud RTJ: stud bolt length for a raised face and for a ring joint, two nuts, one gasket. Mach. bolt: length of a machine bolt with one nut.</li>
<li>Hub WN and Hub SO: length through the hub of a weld neck and a slip-on flange, without the raised face.</li>
<li>Outside diameter, bolt circle, holes and bolts are the same for every flange type of one size and class.</li>
<li>Class 400 is in the Excel file.</li>
</ul>
<h2>How the weights are made</h2>
<p>We calculated them from the minimum sizes with 7,850 kg/m³ for carbon steel, bolt holes taken out. The weld neck bore fits Standard wall pipe in Class 150 and 300, Schedule 80 in Class 600 and 900, Schedule 160 in Class 1500 and 2500, and a 12.7 mm wall from 26 inch. Real flanges usually weigh a little more.</p>
<p>For other materials multiply by: ${MATERIALS.slice(1).map(([m, d]) => `${m} ${(d / 7.85).toFixed(3)}`).join(', ')}.</p>
<h2>More on the website</h2>
<ul><li>Bolts and torque: ${link('/flange-bolt-chart/')}</li><li>Weights and calculator: ${link('/flange-weight-chart/')}</li><li>26 to 60 inch: ${link('/asme-b16-47-flange-dimensions/')}</li><li>Quotation: ${link('/contact-us/')} or info@steelmanufacturer.in</li></ul>
</div><div>${drawing}</div></div>
${CHART_CLASSES.map(classPage).join('')}
${['A', 'B'].flatMap((s) => [['150', '300'], ['600', '900']].map((c) => largePage(s, c))).join('')}
<section class="bolts"><h2>Bolt sizes, spanners and torque</h2><p>${esc(section('Flange Bolt Torque').paragraphs[0])}</p>
${table(['Bolt (inch)', 'Dia. mm', 'Hole mm', 'Threads per inch', 'Spanner mm', 'B7 step 1, Nm', 'B7 step 2, Nm', 'B7 final, Nm', 'B8 Class 2 final, Nm'], json.bolts.map((r) => r.map((c) => (c == null ? '–' : typeof c === 'number' ? kg0(c) : c))))}
<h2>Usual stud and nut grades</h2>${table(section('Which Stud').table.head, section('Which Stud').table.rows)}
<h2>Sources</h2><p>ASME B16.5 and B16.47 sizes as published by Wermac (wermac.org) and the Engineering ToolBox, checked row by row; Series A also against MSS SP-44 (2010). Weights: our own calculation. If a drawing or the standard says something else, that comes first.</p></section>
</body></html>`;
if (/undefined|NaN|\+91|wa\.me/.test(html)) throw new Error('unfinished value or phone number in the PDF text');

const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
const pdf = await page.pdf({
  path: `${OUT}.pdf`, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
  footerTemplate: '<div style="font-family:Arial,sans-serif;font-size:7.5pt;color:#6b7280;width:100%;padding:0 11mm;display:flex;justify-content:space-between"><span>Sakshi Forge · steelmanufacturer.in/flange-dimension-chart/</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>',
  margin: { top: '12mm', bottom: '15mm', left: '11mm', right: '11mm' },
});
await browser.close();
console.log('pdf pages', (pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length);
