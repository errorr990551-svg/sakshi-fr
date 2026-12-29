import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { B165, B1647, BOLTS, CLASSES, CHART_CLASSES, LARGE_CLASSES, LARGE_SIZES, inches, largeFlange, mm1 } from './flangeCharts.js';
import { FLANGE_CHART_PAGES } from './flangeChartPages.js';

const all = [...CLASSES.map((c) => [c, B165[c]]), ...['A', 'B'].flatMap((s) => LARGE_CLASSES.map((c) => [`${s} ${c}`, B1647[s][c]]))];

test('the reviewed dimension chart and the data file give the same sizes', () => {
  const md = fs.readFileSync(new URL('../content/batch1/flange-dimension-chart.md', import.meta.url), 'utf8');
  for (const cls of CHART_CLASSES) {
    const part = md.split(/^## /m).find((s) => s.startsWith(`Class ${cls} Flange Dimensions`));
    const rows = part.split('\n').filter((l) => /^\| \d/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
    const holeInch = (h) => h.replace(/^[\d.]+ \((.+) in\)$/, '$1');
    assert.deepEqual(rows.map(([nps, dn, od, t, rf, pcd, n, hole]) => [nps, dn, od, t, rf, pcd, n, hole.split(' ')[0], inches(holeInch(hole)) - 0.125]),
      B165[cls].map((r) => [r.nps, String(r.dn), String(r.od), mm1(r.t), mm1(r.rf), mm1(r.pcd), String(r.n), mm1(r.hole), inches(r.bolt)]), `Class ${cls}`);
  }
});

test('every flange: bolts in fours, hole 1/8 inch over the bolt, bolt circle between raised face and rim', () => {
  for (const [cls, rows] of all) {
    for (const r of rows) {
      const at = `${cls} ${r.nps}`;
      assert.equal(r.n % 4, 0, at);
      assert.ok(Math.abs(r.hole - (inches(r.bolt) + 0.125) * 25.4) < 0.06, at);
      assert.ok(r.pcd - r.hole > r.rf - 3 && r.pcd + r.hole < r.od, at);
      assert.ok(BOLTS[r.bolt], at);
      assert.ok(r.studRf > 2 * (r.t ?? r.tWn) + 2 * BOLTS[r.bolt].mm, at);
    }
  }
});

test('Series A and B: which is larger and where they bolt together, as the B16.47 page says', () => {
  const same = (a, b) => ['od', 'pcd', 'n', 'hole'].every((k) => a[k] === b[k]);
  for (const cls of LARGE_CLASSES) {
    for (const { nps } of LARGE_SIZES) {
      const a = largeFlange('A', cls, nps);
      const b = largeFlange('B', cls, nps);
      if (!a) { assert.ok(cls === '900' && !b && Number(nps) > 48); continue; }
      const large = Number(nps) >= 38;
      if (large && Number(cls) >= 400) assert.ok(same(a, b), `${cls} ${nps}`);
      else if (large && cls === '300') assert.ok(b.od > a.od && b.pcd > a.pcd, `${cls} ${nps}`);
      else assert.ok(a.od > b.od && a.pcd > b.pcd, `${cls} ${nps}`);
    }
  }
});

test('chart page texts: title and description length, no phone number, no unfinished value', () => {
  for (const [slug, p] of Object.entries(FLANGE_CHART_PAGES)) {
    const text = JSON.stringify(p);
    assert.ok(p.title.length <= 65 && p.description.length >= 70 && p.description.length <= 160, slug);
    assert.doesNotMatch(text, /undefined|NaN|tel:|wa\.me|\+91/, slug);
    for (const s of p.guide.sections) for (const b of [s, ...(s.subsections || [])]) if (b.table) assert.equal(new Set(b.table.rows.map((r) => r[0])).size, b.table.rows.length, `${slug}: ${b.table.caption}`);
  }
});
