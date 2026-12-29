// Flange figures for the chart pages, their finders and drawings, the Excel file and the PDF. Each number is in
// flangeData.json once. Row layouts are the key lists below; lengths are in mm, weights in kg.
//
// Where the numbers come from (sources opened December 2026, listed on the pages):
// - B16.5 outside diameter, thickness, raised face, bolt circle and holes: the approved page
//   src/content/batch1/flange-dimension-chart.md. src/data/flangeCharts.test.js compares the two.
// - Hub lengths, stud lengths and all B16.47 sizes: the ASME metric tables as printed by Wermac, checked row by row
//   against the Engineering ToolBox and, for Series A, MSS SP-44.
// - Weights: our own calculation from these sizes, see the method on /flange-weight-chart/.
// - bolts and pipe: nut, thread and torque tables (Wermac), pipe OD and wall (ASME B36.10M).
import data from './flangeData.json' with { type: 'json' };

const B165_KEYS = ['nps', 'dn', 'od', 't', 'rf', 'pcd', 'n', 'hole', 'bolt', 'studRf', 'studRtj', 'machine', 'hubWn', 'hubSo', 'hubDia', 'kgWn', 'kgSo', 'kgBl', 'kgBolts'];
const B1647_KEYS = ['nps', 'dn', 'od', 'tWn', 'tBl', 'hub', 'hubDia', 'pcd', 'n', 'hole', 'bolt', 'studRf', 'rf', 'kgWn', 'kgBl', 'kgBolts'];
const toRows = (byClass, keys) => Object.fromEntries(Object.entries(byClass)
  .map(([cls, rows]) => [cls, rows.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i]])))]));

export const B165 = toRows(data.b165, B165_KEYS);
export const B1647 = { A: toRows(data.b1647A, B1647_KEYS), B: toRows(data.b1647B, B1647_KEYS) };
export const BOLTS = Object.fromEntries(Object.entries(data.bolts)
  .map(([size, [mm, tpi, spanner, ...nm]]) => [size, { mm, tpi, spanner, b7: nm.slice(0, 3), b8: nm.slice(3) }]));

export const CLASSES = ['150', '300', '400', '600', '900', '1500', '2500'];
export const CHART_CLASSES = CLASSES.filter((c) => c !== '400'); // Class 400 is rare: finders and the Excel file only
export const LARGE_CLASSES = ['150', '300', '400', '600', '900'];
export const SIZES = B165['150'].map(({ nps, dn }) => ({ nps, dn }));
export const LARGE_SIZES = B1647.A['150'].map(({ nps, dn }) => ({ nps, dn }));

export const flange = (cls, nps) => B165[cls].find((r) => r.nps === nps);
export const largeFlange = (series, cls, nps) => B1647[series][cls].find((r) => r.nps === nps);

// Raised face height on top of the thickness tf
export const raisedFace = (cls) => (cls === '150' || cls === '300' ? 1.5 : 6.4);
// Pipe a weld neck is bored for in the weight chart: Standard wall in Class 150 and 300, Schedule 80 up to 900, Schedule 160 above
export function neckPipe(cls, nps) {
  const [od, std, s80, s160] = data.pipe[nps];
  const i = cls === '150' || cls === '300' ? 0 : cls === '1500' || cls === '2500' ? 2 : 1;
  return { od, wall: [std, s80, s160][i], schedule: ['Standard wall', 'Schedule 80', 'Schedule 160'][i] };
}

// Densities in kg/dm3 from the producers' data sheets; the weight chart itself is for carbon steel
export const MATERIALS = [
  ['Carbon steel (A105, LF2)', 7.85], ['Stainless 304 / 304L', 7.93], ['Stainless 316 / 316L', 8.0], ['Duplex 2205', 7.8],
  ['Inconel 625', 8.44], ['Hastelloy C-276', 8.89], ['Monel 400', 8.8], ['Titanium Grade 2', 4.51],
];

export const mm1 = (v) => v.toFixed(1);
export const kg = (v) => (v < 100 ? v.toFixed(1) : Math.round(v).toLocaleString('en-US'));
export const kg0 = (v) => Math.round(v).toLocaleString('en-US'); // 26 inch and larger: whole kilograms
export const inches = (size) => size.split('-').reduce((sum, p) => sum + (p.includes('/') ? p.split('/')[0] / p.split('/')[1] : Number(p)), 0);
const DASH = '–';
const or = (v, format = String) => (v == null ? DASH : format(v));

// Tables: { caption, head, rows } with text cells, `dense` for the light chart layout
const dense = (caption, head, rows) => ({ caption, head, rows, dense: true });
const bySize = (cell, classes = CHART_CLASSES) => SIZES.map(({ nps, dn }) => [nps, String(dn), ...classes.map((c) => {
  const r = flange(c, nps);
  return r ? cell(r, c) : DASH;
})]);
const CLASS_HEAD = ['NPS (inch)', 'DN / NB', ...CHART_CLASSES.map((c) => `Class ${c}`)];

export const boltMatrix = () => dense('Bolts per flange: number × diameter in inches, ASME B16.5', CLASS_HEAD, bySize((r) => `${r.n} × ${r.bolt}`));

export function boltTable(cls) {
  const machine = cls === '150' || cls === '300';
  return dense(`Class ${cls}: bolts for one flange joint, lengths in mm`,
    ['NPS (inch)', 'DN / NB', 'Bolts (inch)', 'Hole, mm', 'Stud, raised face', 'Stud, ring joint', ...(machine ? ['Machine bolt, raised face'] : []), 'Stud set, kg'],
    B165[cls].map((r) => [r.nps, String(r.dn), `${r.n} × ${r.bolt}`, mm1(r.hole), String(r.studRf), or(r.studRtj), ...(machine ? [or(r.machine)] : []), kg(r.kgBolts)]));
}

export const weightTable = (type) => dense(
  `${{ kgWn: 'Weld neck', kgSo: 'Slip-on', kgBl: 'Blind' }[type]} flange weight in kg, carbon steel, ASME B16.5`,
  CLASS_HEAD, bySize((r) => or(r[type], kg)));

export const hubTable = (type) => {
  const classes = type === 'hubSo' ? CHART_CLASSES.filter((c) => c !== '2500') : CHART_CLASSES;
  return dense(`${type === 'hubSo' ? 'Slip-on' : 'Weld neck'} flange: length through the hub in mm, ASME B16.5`,
    ['NPS (inch)', 'DN / NB', ...classes.map((c) => `Class ${c}`)], bySize((r) => or(r[type]), classes));
};

export const largeTable = (series, cls) => dense(`Series ${series}, Class ${cls}, 26 to ${B1647[series][cls].slice(-1)[0].nps} inch: sizes in mm, bolts in inches`,
  ['NPS (inch)', 'DN / NB', 'Outside dia.', 'Thickness, weld neck', 'Thickness, blind', 'Raised face dia.', 'Bolt circle', 'Bolts (inch)', 'Hole', 'Stud length', 'Hub length'],
  B1647[series][cls].map((r) => [r.nps, String(r.dn), String(r.od), mm1(r.tWn), mm1(r.tBl), mm1(r.rf), mm1(r.pcd), `${r.n} × ${r.bolt}`, mm1(r.hole), String(r.studRf), String(r.hub)]));

export const largeWeightTable = (series) => dense(`Series ${series}: weight in kg, carbon steel (WN = weld neck, BL = blind)`,
  ['NPS (inch)', 'DN / NB', ...['150', '300', '600', '900'].flatMap((c) => [`${c} WN`, `${c} BL`])],
  LARGE_SIZES.map(({ nps, dn }) => [nps, String(dn), ...['150', '300', '600', '900'].flatMap((c) => {
    const r = largeFlange(series, c, nps);
    return r ? [kg0(r.kgWn), kg0(r.kgBl)] : [DASH, DASH];
  })]));
