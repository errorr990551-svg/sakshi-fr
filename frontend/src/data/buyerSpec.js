// Buyer spec card data: grade identity, computed weight/load tables, a sample PO line and
// delivery checks, built per product from its name and category. No supply claims here:
// availability of any grade is confirmed on the quotation.
// Densities are nominal values (g/cm³) and are shown on the page next to every computed table.

// key: matched in the product name (order matters: longer/more specific first)
export const GRADES = [
  { key: '316ti', re: /316\s?ti/i, name: '316Ti', uns: 'S31635', en: '1.4571', d: 7.98, fam: 'aus', pren: 24, note: 'titanium-stabilised 316: resists sensitisation in the 425–815 °C range after welding' },
  { key: '316l', re: /316\s?l\b|316\/316l/i, name: '316L', uns: 'S31603', en: '1.4404', d: 7.98, fam: 'aus', L: true, pren: 24, b165: '2.3', note: 'low-carbon 316: carbon 0.030% max keeps weld zones free of chromium carbides' },
  { key: '316', re: /\b316\b/i, name: '316', uns: 'S31600', en: '1.4401', d: 7.98, fam: 'aus', pren: 24, b165: '2.2', note: 'about 2–3% molybdenum gives better chloride pitting resistance than 304' },
  { key: '304l', re: /304\s?l\b|304\/304l/i, name: '304L', uns: 'S30403', en: '1.4307', d: 7.93, fam: 'aus', L: true, pren: 19, b165: '2.3', note: 'low-carbon 304: carbon 0.030% max for parts that are welded and not re-annealed' },
  { key: '304', re: /\b304\b/i, name: '304', uns: 'S30400', en: '1.4301', d: 7.93, fam: 'aus', pren: 19, b165: '2.1', note: 'the general-purpose 18Cr-8Ni grade; no molybdenum' },
  { key: '347h', re: /347\s?h/i, name: '347H', uns: 'S34709', en: '1.4912', d: 7.96, fam: 'aus', pren: 18, b165: '2.5', note: 'niobium-stabilised with controlled higher carbon for creep strength at high temperature' },
  { key: '347', re: /\b347\b/i, name: '347', uns: 'S34700', en: '1.4550', d: 7.96, fam: 'aus', pren: 18, b165: '2.5', note: 'niobium-stabilised against sensitisation in the 425–815 °C range' },
  { key: '321', re: /\b321\b/i, name: '321', uns: 'S32100', en: '1.4541', d: 7.92, fam: 'aus', pren: 18, b165: '2.4', note: 'titanium-stabilised 18-8 for welded parts in intermittent high-temperature service' },
  { key: '310s', re: /310\s?s/i, name: '310S', uns: 'S31008', en: '1.4845', d: 7.98, fam: 'aus', pren: 25, note: '25Cr-20Ni heat-resisting grade; the S version has lower carbon' },
  { key: '310', re: /\b310\b/i, name: '310', uns: 'S31000', d: 7.98, fam: 'aus', pren: 25, note: '25Cr-20Ni heat-resisting grade for oxidising atmospheres' },
  { key: '904l', re: /904\s?l/i, name: '904L', uns: 'N08904', en: '1.4539', d: 8.0, fam: 'aus', pren: 34, note: 'high-alloy austenitic with copper, for sulphuric acid and high-chloride duty' },
  { key: '254smo', re: /254\s?smo|6mo/i, name: '254 SMO (6Mo)', uns: 'S31254', en: '1.4547', d: 8.0, fam: 'aus', pren: 43, note: 'a 6% molybdenum austenitic used for seawater and bleach-plant duty' },
  { key: '253ma', re: /253\s?ma/i, name: '253 MA', uns: 'S30815', en: '1.4835', d: 7.8, fam: 'aus', note: 'heat-resisting grade with cerium additions for scaling resistance' },
  { key: '303', re: /\b303\b/i, name: '303', uns: 'S30300', en: '1.4305', d: 7.93, fam: 'aus', note: 'free-machining 18-8 with added sulphur; weaker corrosion resistance and poor weldability' },
  { key: '302', re: /\b302\b/i, name: '302', uns: 'S30200', d: 7.93, fam: 'aus', note: 'higher-carbon 18-8 used mainly in spring and strip tempers' },
  { key: '2507', re: /2507|s32750/i, name: 'Super duplex 2507', uns: 'S32750', en: '1.4410', d: 7.8, fam: 'duplex', pren: 43, note: 'about 25% Cr, 4% Mo with nitrogen; a PREN of 40 or more is the usual super-duplex requirement' },
  { key: 's32760', re: /s32760/i, name: 'Super duplex S32760', uns: 'S32760', en: '1.4501', d: 7.8, fam: 'duplex', pren: 42, note: 'super duplex with copper and tungsten additions' },
  { key: 's32707', re: /s32707|\b2707\b/i, name: 'Hyper duplex S32707', uns: 'S32707', en: '1.4658', d: 7.8, fam: 'duplex', pren: 48, note: 'about 27% Cr, 6.5% Ni, 5% Mo with nitrogen; made mainly as heat-exchanger tube' },
  { key: '2304', re: /2304/i, name: 'Duplex 2304', uns: 'S32304', en: '1.4362', d: 7.8, fam: 'duplex', pren: 26, note: 'a lean duplex with little molybdenum' },
  { key: '2101', re: /2101/i, name: 'Lean duplex 2101', uns: 'S32101', en: '1.4162', d: 7.7, fam: 'duplex', pren: 26, note: 'a lean duplex with manganese replacing much of the nickel' },
  { key: '2205', re: /2205|2250|s31803/i, name: 'Duplex 2205', uns: 'S32205 / S31803', en: '1.4462', d: 7.8, fam: 'duplex', pren: 35, note: 'about 22% Cr, 3% Mo; S32205 is the tighter, higher-nitrogen version of S31803' },
  { key: '17-4', re: /17[\s-]?4\s?ph/i, name: '17-4 PH', uns: 'S17400', en: '1.4542', d: 7.78, fam: 'ph', note: 'martensitic precipitation-hardening grade; strength depends on the heat-treat condition (H900 to H1150)' },
  { key: '15-5', re: /15[\s-]?5\s?ph/i, name: '15-5 PH', uns: 'S15500', en: '1.4545', d: 7.78, fam: 'ph', note: 'precipitation-hardening grade with better transverse toughness than 17-4 PH' },
  { key: '13-8', re: /13[\s-]?8\s?mo/i, name: '13-8 Mo', uns: 'S13800', en: '1.4534', d: 7.76, fam: 'ph', note: 'precipitation-hardening grade for high strength with good toughness' },
  { key: 'c276', re: /c[\s-]?276/i, name: 'Alloy C276', uns: 'N10276', en: '2.4819', d: 8.89, fam: 'ni', note: 'Ni-Mo-Cr alloy for reducing and oxidising acids and wet chlorine' },
  { key: 'c22', re: /c[\s-]?22\b/i, name: 'Alloy C22', uns: 'N06022', en: '2.4602', d: 8.69, fam: 'ni', note: 'Ni-Cr-Mo-W alloy with higher chromium than C276' },
  { key: 'in600', re: /inconel 600/i, name: 'Alloy 600', uns: 'N06600', en: '2.4816', d: 8.47, fam: 'ni', note: 'Ni-Cr alloy for high-temperature and caustic service' },
  { key: 'in601', re: /inconel 601/i, name: 'Alloy 601', uns: 'N06601', en: '2.4851', d: 8.11, fam: 'ni', note: 'Ni-Cr with aluminium for oxidation resistance' },
  { key: 'in625', re: /inconel 625/i, name: 'Alloy 625', uns: 'N06625', en: '2.4856', d: 8.44, fam: 'ni', note: 'Ni-Cr-Mo-Nb alloy for seawater and high-strength corrosion duty' },
  { key: 'in718', re: /inconel 718/i, name: 'Alloy 718', uns: 'N07718', en: '2.4668', d: 8.19, fam: 'ni', note: 'age-hardenable Ni-Cr alloy for high-strength bolting' },
  { key: 'ic800h', re: /incoloy 800h/i, name: 'Alloy 800H', uns: 'N08810', en: '1.4958', d: 7.94, fam: 'ni', note: 'controlled-carbon 800 for creep service' },
  { key: 'ic800', re: /incoloy 800/i, name: 'Alloy 800', uns: 'N08800', en: '1.4876', d: 7.94, fam: 'ni', note: 'Fe-Ni-Cr alloy for high-temperature oxidation resistance' },
  { key: 'ic825', re: /incoloy 825/i, name: 'Alloy 825', uns: 'N08825', en: '2.4858', d: 8.14, fam: 'ni', note: 'Ni-Fe-Cr with Mo and Cu for sulphuric and phosphoric acid' },
  { key: 'k500', re: /monel k\s?500/i, name: 'Alloy K-500', uns: 'N05500', en: '2.4375', d: 8.44, fam: 'ni', note: 'age-hardenable Ni-Cu alloy' },
  { key: 'm400', re: /monel 400/i, name: 'Alloy 400', uns: 'N04400', en: '2.4360', d: 8.8, fam: 'ni', note: 'Ni-Cu alloy for seawater and hydrofluoric acid' },
  { key: 'ni201', re: /nickel 201/i, name: 'Nickel 201', uns: 'N02201', en: '2.4068', d: 8.89, fam: 'ni', note: 'low-carbon commercially pure nickel for use above about 315 °C' },
  { key: 'ni200', re: /nickel 200/i, name: 'Nickel 200', uns: 'N02200', en: '2.4066', d: 8.89, fam: 'ni', note: 'commercially pure nickel for caustic service' },
  { key: 'a20', re: /alloy 20/i, name: 'Alloy 20', uns: 'N08020', en: '2.4660', d: 8.08, fam: 'ni', note: 'Ni-Fe-Cr with Cu and Mo, developed for sulphuric acid' },
  { key: 'ti5', re: /titanium grade 5/i, name: 'Titanium Grade 5', uns: 'R56400', en: '3.7165', d: 4.43, fam: 'ti', note: 'Ti-6Al-4V alloy for high strength at low weight' },
  { key: 'ti2', re: /titanium grade 2/i, name: 'Titanium Grade 2', uns: 'R50400', en: '3.7035', d: 4.51, fam: 'ti', note: 'commercially pure titanium for seawater and chloride service' },
];
export const GRADE_BY_KEY = Object.fromEntries(GRADES.map((g) => [g.key, g]));
const BASE4 = ['304', '304l', '316', '316l'].map((k) => GRADE_BY_KEY[k]);

const SKIP_CATS = /electropolish|bronze/i;

export function detectGrade(name) {
  if (/carbon steel|s179|hardox|p11|brass|bronze|1\.4462/i.test(name)) return null;
  return GRADES.find((g) => g.re.test(name)) || null;
}

export function detectForm(cat, name) {
  const s = `${cat} ${name}`.toLowerCase();
  if (/shim/.test(s)) return 'shim';
  if (/coil/.test(s)) return 'coil';
  if (/sheet|plate/.test(s)) return 'sheet';
  if (/\bangle\b/.test(s)) return 'angle';
  if (/u clamp/.test(s)) return null;
  if (/round bar|\brod\b/.test(s)) return 'bar';
  if (/stud bolt/.test(s)) return 'stud';
  if (/fastener|bolt/.test(s)) return 'fastener';
  if (/flange/.test(s)) return 'flange';
  if (/dairy|sms|tri-clover|clamp/.test(s)) return 'dairy';
  if (/forg|socket weld fitting|threaded forged/.test(s)) return 'forged';
  // whole words: "tee" also sits inside "steel", so steel pipe pages used to get the fittings card
  if (/fitting|\b(?:elbow|tee|reducer|cap|stub end|bend|cross)(?:e?s)?\b/.test(s)) return 'buttweld';
  if (/tube/.test(s)) return 'tube';
  if (/pipe/.test(s)) return 'pipe';
  return null;
}

const r1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
const r2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
export const barKgM = (dmm, d) => (Math.PI / 4) * dmm * dmm * d / 1000;
export const pipeKgM = (od, t, d) => Math.PI * (od - t) * t * d / 1000;
// coarse-pitch metric thread, ISO 898-1 stress area: As = π/4 (d − 0.9382 p)²
export const stressArea = (dmm, p) => (Math.PI / 4) * (dmm - 0.9382 * p) ** 2;

// ASME B36.19M / B36.10M: NPS, OD mm, Sch 10S wall, Sch 40S wall (Sch 40 = 40S up to NPS 10)
const PIPES = [['1/2', 21.3, 2.11, 2.77], ['3/4', 26.7, 2.11, 2.87], ['1', 33.4, 2.77, 3.38], ['1-1/2', 48.3, 2.77, 3.68], ['2', 60.3, 2.77, 3.91], ['3', 88.9, 3.05, 5.49], ['4', 114.3, 3.05, 6.02], ['6', 168.3, 3.40, 7.11], ['8', 219.1, 3.76, 8.18]];
const THREADS = [['M6', 6, 1.0], ['M8', 8, 1.25], ['M10', 10, 1.5], ['M12', 12, 1.75], ['M16', 16, 2.0], ['M20', 20, 2.5], ['M24', 24, 3.0], ['M30', 30, 3.5], ['M36', 36, 4.0]];

// Small per-product calculators: fields with defaults matching the example PO line, out() returns [value, unit] pairs.
const num = (v) => { const x = +v; return x > 0 && Number.isFinite(x) ? x : null; };
function weightCalc(form, g, cs, name = '') {
  const d = cs ? 7.85 : g ? g.d : 7.93;
  const label = cs ? (/hardox/i.test(name) ? 'steel plate' : 'carbon steel') : g ? g.name : '304/304L';
  const note = `Density ${d} g/cm³ (${label}); a budget figure, not an invoice weight.`;
  const tube = /s179/i.test(name) ? [19.05, 2.11] : g?.fam === 'ph' ? [60, 10] : [12.7, 1.24];
  const pipeOut = ({ od, t }) => { od = num(od); t = num(t); if (!od || !t || t >= od / 2) return null; const k = pipeKgM(od, t, d); return [[r2(k), 'kg per metre'], [r1(k * 6), 'kg per 6 m length']]; };
  const sheetT = /hardox/i.test(name) ? 10 : /decorative|gold|linen|ripple|blue/i.test(name) ? 1 : 1.2;
  const F = {
    bar: { fields: [['dia', 'Diameter', 25]], out: ({ dia }) => { dia = num(dia); if (!dia) return null; const k = barKgM(dia, d); return [[r2(k), 'kg per metre'], [r1(100 / k), 'metres per 100 kg']]; } },
    pipe: {
      fields: [['nps', 'NPS', '2', PIPES.map((x) => x[0])], ['sch', 'Schedule', cs ? '40' : '10S', cs ? ['40'] : ['10S', '40S']]],
      out: ({ nps, sch }) => { const x = PIPES.find((r) => r[0] === nps); if (!x) return null; const t = sch === '10S' ? x[2] : x[3]; return [[`${x[1]} mm`, 'OD'], [`${t} mm`, 'wall'], ...pipeOut({ od: x[1], t })]; },
    },
    tube: { fields: [['od', 'OD', tube[0]], ['t', 'Wall', tube[1]]], out: pipeOut },
    sheet: { fields: [['t', 'Thickness', sheetT]], out: ({ t }) => { t = num(t); if (!t) return null; return [[r2(t * d), 'kg per m²'], [r1(t * d * 1.219 * 2.438), 'kg per 1219 × 2438 mm sheet'], [r1(t * d * 1.25 * 2.5), 'kg per 1250 × 2500 mm sheet']]; } },
    shim: { fields: [['t', 'Thickness', 0.1]], out: ({ t }) => { t = num(t); if (!t) return null; return [[r2(t * d), 'kg per m²'], [r2(1 / (t * d)), 'm² per kg']]; } },
    coil: { fields: [['t', 'Thickness', 1.5], ['w', 'Width', 1250]], out: ({ t, w }) => { t = num(t); w = num(w); if (!t || !w) return null; return [[String(Math.round(1e6 / (w * t * d))), 'metres per tonne']]; } },
    // section area (2a − t) × t; the root radius adds a little
    angle: { fields: [['a', 'Leg', 50], ['t', 'Thickness', 6]], out: ({ a, t }) => { a = num(a); t = num(t); if (!a || !t || t >= a) return null; const k = (2 * a - t) * t * d / 1000; return [[r2(k), 'kg per metre'], [r1(k * 6), 'kg per 6 m length']]; } },
  };
  return { title: 'Weight calculator', ...F[form], note };
}

function fastenerCalc(g, generic) {
  const cls = generic ? 'A2-70 / A4-70' : g && g.key.startsWith('316') ? 'A4-70' : g && g.key.startsWith('304') ? 'A2-70' : null;
  return {
    title: 'Thread stress area and breaking load',
    fields: [['m', 'Thread', 'M16', THREADS.map((t) => t[0])]],
    out: ({ m }) => {
      const t = THREADS.find((x) => x[0] === m);
      if (!t) return null;
      // As rounded to 3 significant figures first, as the ISO 898-1 / 3506-1 tables do (M16: 157 mm²)
      const as = Number(stressArea(t[1], t[2]).toPrecision(3));
      const o = [[`${t[2]} mm`, 'pitch'], [String(as), 'mm² stress area']];
      if (cls) o.push([r1(as * 0.7), `kN min. breaking load at class 70 (${cls})`], [r1(as * 0.8), 'kN at class 80']);
      return o;
    },
    note: cls ? 'ISO 3506-1: breaking load = As × 700 MPa (class 70) or 800 MPa (class 80). A2 is the 304 family, A4 the 316 family.' : 'Strength for this alloy comes from its own bolting specification: name it and the heat-treat condition on the order.',
  };
}

const alloyB = (g, what) => g && (g.fam === 'ni' || g.fam === 'ti') ? `the ASTM B ${what} specification for ${g.name}` : '';
// ASTM A312 names N08904 by its UNS number only: there is no "TP904L"
const tp = (g) => /^\d{3}[A-Za-z]*$/.test(g.name) && g.key !== '904l' ? 'TP' + g.name : 'UNS ' + g.uns.split(' / ')[0];
export function flangeMat(g) {
  if (!g) return 'ASTM A182 grade __';
  if (g.fam === 'aus') return /^\d{3}[A-Za-z]*$/.test(g.name) ? 'ASTM A182 F' + g.name : 'ASTM A182, UNS ' + g.uns;
  if (g.key === '2205') return 'ASTM A182 F51 (S31803) or F60 (S32205)';
  if (g.key === '2507') return 'ASTM A182 F53';
  if (g.key === 's32760') return 'ASTM A182 F55';
  if (g.fam === 'ni') return 'ASTM B564, ' + g.name;
  return g.name + ' to the purchaser\'s forging specification';
}
const fittingMat = (g) => !g ? 'ASTM A403 WP316L-S' : g.fam === 'aus' ? (/^\d{3}[A-Za-z]*$/.test(g.name) ? `ASTM A403 WP${g.name}-S` : `ASTM A403, UNS ${g.uns}`) : g.fam === 'duplex' ? `ASTM A815, UNS ${g.uns}` : `${g.name} to the purchaser's specification`;

// ASME B16.11 lists elbows, tees, crosses, couplings, caps, plugs, bushings and bosses. Outlets, unions, swage nipples
// and bull plugs have their own MSS standard; nipples, adapters, return bends, laterals and rings have no B16.11 table.
const forgedStd = (n) => /olet|outlet/i.test(n) ? 'MSS SP-97' : /union/i.test(n) ? 'MSS SP-83' : /swage|bull plug/i.test(n) ? 'MSS SP-95'
  : /nipple|adapter|return bend|lateral|\bring\b/i.test(n) ? '' : 'ASME B16.11';

// No ASTM pipe standard lists the PH grades: pipe shapes are bought as hollow bar or bored bar to a bar specification.
const PH_BAR = { '17-4': 'ASTM A564 Type 630 (bar) or AMS 5643', '15-5': 'ASTM A564 Type XM-12 (bar) or AMS 5659', '13-8': 'ASTM A564 (bar) or AMS 5629' };

const SPEC = {
  bar: (g) => g?.fam === 'duplex' ? 'ASTM A276 / A479' : g?.fam === 'ph' ? 'ASTM A564' : g?.fam === 'ni' || g?.fam === 'ti' ? 'the ASTM B bar specification for this alloy' : 'ASTM A276 (general) or A479 (pressure parts)',
  pipe: (g, n = '') => /carbon/i.test(n) ? 'ASTM A106' : g?.fam === 'duplex' || /duplex/i.test(n) ? 'ASTM A790' : g?.fam === 'ph' ? PH_BAR[g.key] : 'ASTM A312',
  sheet: (g, n = '') => /hardox/i.test(n) ? 'SSAB data sheet for Hardox 400 (no ASTM standard)' : alloyB(g, 'plate/sheet') || (g?.fam === 'ph' ? 'ASTM A693' : 'ASTM A240'), coil: (g) => alloyB(g, 'strip/coil') || (g?.fam === 'ph' ? 'ASTM A693' : 'ASTM A240'), shim: () => 'ASTM A240 / A666', angle: () => 'ASTM A276',
  flange: (g) => g?.fam === 'ni' ? 'ASME B16.5 / ASTM B564' : 'ASME B16.5 / ASTM A182', forged: (g, n) => [forgedStd(n), 'ASTM A182'].filter(Boolean).join(' / '),
  buttweld: (g) => g?.fam === 'duplex' ? 'ASME B16.9 / ASTM A815' : 'ASME B16.9 / ASTM A403',
  dairy: () => 'ASME BPE or the drawing standard', fastener: (g) => g?.uns === 'N08904' ? 'ISO 4014/4017 dimensions; material UNS N08904, bar to ASTM A276 or A479' : g && g.fam !== 'aus' ? 'ISO 4014/4017 or ASME B18.2.1 dimensions; material to the alloy\'s own specification' : 'ISO 3506-1 / ASTM F593', stud: () => 'ASTM A193 / A194', tube: (g, n = '') => /s179/i.test(n) ? 'ASTM A179' : 'ASTM A269 / A213',
};

export function poLine(p, form, g) {
  const n = p['Product Name'];
  const gn = g ? g.name : 'grade __';
  const cert = 'EN 10204 3.1 certificate';
  switch (form) {
    case 'bar': return `${n}: ${SPEC.bar(g)}, ${gn}, Ø 25 mm, tolerance h9 (bright) or h11, 3 m random lengths, solution annealed, ${cert}, qty __ kg.`;
    case 'pipe': {
      if (/carbon/i.test(n)) return `${n}: ASTM A106 Gr. B, seamless, NPS 2 Sch 40, 6 m random lengths, plain ends, ${cert}, qty __ m.`;
      if (g?.fam === 'ph') return `${n}: UNS ${g.uns}, hollow bar or bored bar to ${SPEC.pipe(g, n)}, OD __ × wall __ mm, length __ mm, condition __ (for example H1025), ${cert}, qty __ pcs.`;
      return `${n}: ${SPEC.pipe(g, n)}, ${g && /aus|duplex/.test(g.fam) ? tp(g) : gn}, ${/seamless/i.test(n) ? 'seamless' : /erw|welded/i.test(n) ? 'welded' : 'seamless or welded (state which)'}, NPS 2 Sch 10S, 6 m random lengths, plain ends, pickled, ${cert}, qty __ m.`;
    }
    case 'tube': return /s179/i.test(n) ? `${n}: ASTM A179, seamless cold-drawn, 19.05 mm OD × 2.11 mm wall, 6 m lengths, ${cert}, qty __ pcs.` : `${n}: ${SPEC.tube()}, ${gn}, 12.7 mm OD × 1.24 mm wall, bright annealed, 6 m lengths, ${cert}, qty __ m.`;
    case 'sheet': return /hardox/i.test(n) ? `${n}: 10 mm × 2000 × 6000 mm, the brand's own data sheet and inspection certificate, qty __ plates.` : /decorative|gold|linen|ripple|blue/i.test(n) ? `${n}: ${gn}, 1.0 mm × 1219 × 2438 mm (4 × 8 ft), colour/pattern __, PVC film on the face side, qty __ sheets.` : `${n}: ${SPEC.sheet(g)}, ${gn}, 1.2 mm × 1250 × 2500 mm, 2B finish, PVC film one side, ${cert}, qty __ sheets.`;
    case 'coil': return `${n}: ${SPEC.coil(g)}, ${gn}, 1.5 mm × 1250 mm, 2B finish, mill or slit edge (state which), coil ID 508 or 610 mm, max coil weight __ t, ${cert}.`;
    case 'shim': return `${n}: ${SPEC.shim()}, ${gn}, 0.10 mm thick, width __ mm, temper annealed / half hard / full hard (state which), thickness tolerance __ mm, ${cert}.`;
    case 'angle': return `${n}: ASTM A276, ${gn}, 50 × 50 × 6 mm equal angle, 6 m lengths, hot rolled and pickled, ${cert}, qty __ m.`;
    case 'flange': return `${n}: ASME B16.5, ${flangeMat(g)}, weld neck, NPS 4 Class 150 RF, bore to match Sch 10S, ${cert}, qty __ pcs.`;
    case 'forged': {
      // The standard and ends follow the fitting named, so a coupling or union page never prints an elbow line.
      const m = g ? flangeMat(g) : 'ASTM A182 F316L';
      if (/olet|outlet/i.test(n)) return `${n}: MSS SP-97, ${m}, run NPS __ × branch NPS __, butt weld, socket weld or threaded outlet (state which), ${cert}, qty __ pcs.`;
      if (/union/i.test(n)) return `${n}: MSS SP-83 Class 3000, ${m}, socket weld or NPT threaded (state which), 1", ${cert}, qty __ pcs.`;
      if (/swage/i.test(n)) return `${n}: MSS SP-95, ${m}, 2" × 1", end types: plain, bevelled or threaded (state each end), ${cert}, qty __ pcs.`;
      if (/bull plug/i.test(n)) return `${n}: MSS SP-95, ${m}, NPS 2, solid or hollow, plain, bevelled or threaded end (state which), ${cert}, qty __ pcs.`;
      if (/plug|bushing/i.test(n)) return `${n}: ASME B16.11, ${m}, NPT threaded, ${/bushing/i.test(n) ? '1" × 1/2"' : '1"'}, ${cert}, qty __ pcs.`;
      if (/nipple|adapter/i.test(n)) return `${n}: ${m}, 1", end types and length __ mm (state both), ${cert}, qty __ pcs.`;
      if (/street/i.test(n)) return `${n}: ASME B16.11 Class 3000, ${m}, NPT threaded, male × female, 1", ${cert}, qty __ pcs.`;
      if (/elbow|tee|cross|coupling|cap|socket weld fitting|threaded forged/i.test(n) && !/lateral|return/i.test(n)) return `${n}: ASME B16.11 Class 3000, ${m}, socket weld or NPT threaded (state which), ${/reducing/i.test(n) ? '1" × 1/2"' : '1"'}, ${cert}, qty __ pcs.`;
      return `${n}: ${m}, size __, end type and class or drawing __ (state which), ${cert}, qty __ pcs.`;
    }
    case 'buttweld': return `${n}: ASME B16.9, ${fittingMat(g)}, 90° long-radius elbow, NPS 2 Sch 10S, bevelled ends to ASME B16.25, ${cert}, qty __ pcs.`;
    case 'dairy': return `${n}: ${g ? g.name : '316L'}, 38.1 mm OD × 1.65 mm wall (1.5"), ends as per drawing, internal finish SF1 or SF4 (ASME BPE), ${cert}, qty __ pcs.`;
    case 'fastener': return `${n}: hex bolt ISO 4014 (part thread) or ISO 4017 (full thread), M16 × 80, ${g && g.key.startsWith('304') ? 'A2-70' : g && g.key.startsWith('316') ? 'A4-70' : gn}, with ISO 4032 nut, ${cert}, qty __ sets.`;
    case 'stud': return `${n}: ASTM A193 B8M Class 1, 3/4" UNC × 120 mm, with 2 × ASTM A194 8M heavy hex nuts, ${cert}, qty __ sets.`;
    default: return `${n}: ${gn}, size __, standard __, ${cert}, qty __.`;
  }
}

export const CHECKS = {
  bar: ['Diameter and tolerance class (h9, h11) measured at both ends and the middle.', 'Bright bars: surface free of scale and pits; black bars: decide before ordering whether peeling or turning allowance is needed.', 'Ultrasonic test report, if the order asked for one, names the standard and acceptance class.'],
  pipe: ['Marking on each length shows the specification, grade, size or schedule, heat number and whether it is seamless or welded.', 'Wall thickness checked at the ends: ASTM A312 and A790 pipe may be up to 12.5% under the nominal wall.', 'Ends cut square and deburred, or bevelled if the order says so.'],
  tube: ['OD and wall checked against the tolerance table of the tube specification named on the order.', 'Tubes ordered as minimum wall are checked against minimum, not average, wall.', 'Bright annealed tubes: bore is clean and free of discolouration.'],
  sheet: ['Thickness measured away from the edges, where rolled thickness is most even.', 'Finish (2B, BA, No. 4, coloured) matches the sample or the finish code on the order.', 'Protective film is on the face side and sheets are not scratched at the corners.'],
  coil: ['Thickness checked at several points across the width.', 'Edge condition (mill or slit) and coil ID as ordered.', 'Coil weight on the tag matches the weighbridge figure.'],
  shim: ['Thickness measured with a micrometer at several points, not with vernier callipers.', 'Temper (annealed, half hard, full hard) matches the order: it decides whether the shim can be cut and formed.', 'Flatness and burr-free cut edges.'],
  angle: ['Leg length and thickness measured on several pieces.', 'Straightness and twist over the full length.', 'Surface finish (hot rolled pickled or bright) as ordered.'],
  flange: ['Marking shows the maker, material grade, class, size and, for ring-joint faces, the ring number (ASME B16.5).', 'Raised-face finish is the serrated 3.2–6.3 µm Ra (125–250 µin) of B16.5, unless the order asks otherwise.', 'Bore matches the pipe schedule for weld neck flanges.'],
  forged: ['Marking shows the maker, ASTM A182 grade, class and size.', 'Socket bore and depth, or thread length, checked against ASME B16.11.', 'No forging laps or cracks on the outside surface.'],
  buttweld: ['Marking shows the maker, grade (with the WP class), schedule and size.', 'Ends bevelled to ASME B16.25 (37.5°) unless the order says plain ends.', 'For welded fittings, the A403 class (WP-S, WP-W, WP-WX, WP-WU) tells you what weld testing was done.'],
  dairy: ['OD, wall and length match the drawing.', 'Internal surface finish report shows Ra against the SF1 or SF4 limit ordered.', 'Ends and gaskets match the system they join (the clamp or union standard on the drawing).'],
  fastener: ['Bolt heads carry the property class (for example A4-70) and the maker\'s mark, as ISO 3506-1 requires.', 'Nuts are of a matching class.', 'Thread fit checked with a go/no-go gauge on a sample.'],
  stud: ['Studs and nuts carry the grade marks B8M / 8M (or the grade ordered).', 'Length measured end to end, including any chamfered points.', 'Nut count per stud matches the order.'],
};

// Pages where the check picked from the list of the form would not fit the product
const OWN_CHECK = [[/hardox/i, CHECKS.sheet[0]], [/s179/i, CHECKS.tube[1]]];

export function buildBuyerSpec(p) {
  const cat = p.Category || '';
  const name = p['Product Name'] || '';
  if (SKIP_CATS.test(cat) || /brass|bronze/i.test(name)) return null;
  const form = detectForm(cat, name);
  if (!form) return null;
  const g = detectGrade(name);
  const cs = /carbon steel|s179|hardox/i.test(name);
  const generic = !g && !cs && !/\d{3}|alloy|inconel|monel|incoloy|nickel|titanium|hastelloy|duplex|p11|1\.4462/i.test(name);
  const grades = g ? [g] : generic ? BASE4 : [];
  const b165 = form === 'flange' && g && g.b165 ? `, ASME B16.5 material group ${g.b165} (the group picks the pressure–temperature rating table)` : '';
  const gradeLine = g ? `${name} in ${g.name}: UNS ${g.uns}${g.en ? `, EN ${g.en}` : ''}${g.pren ? `, PREN about ${g.pren}` : ''}${b165}. ${g.note[0].toUpperCase()}${g.note.slice(1)}.`
    : generic ? `Core grades and their other names: ${BASE4.map((x) => `${x.name} = UNS ${x.uns} / EN ${x.en}`).join('; ')}.` : '';
  const spec = SPEC[form] ? SPEC[form](g, name) : '';
  const checks = form === 'forged' && !/B16\.11/.test(spec) ? CHECKS.forged.map((c) => c.replace('ASME B16.11', 'the standard or drawing named on the order')) : CHECKS[form];
  let calc = null;
  // no grade named and not a generic page: no density can be assumed
  if ((g || generic || cs) && ['bar', 'pipe', 'tube', 'sheet', 'shim', 'coil', 'angle'].includes(form)) calc = weightCalc(form === 'pipe' && g?.fam === 'ph' ? 'tube' : form, g, cs, name); // PH grades: OD × wall, not NPS
  if (form === 'fastener') calc = fastenerCalc(g, generic && /stainless/i.test(name));
  return {
    form,
    grade: g,
    spec,
    gradeLine,
    calc,
    po: poLine(p, form, g),
    // one form check per page, picked by name, so pages of one form don't all repeat the same list; the full list is on /procurement-tools/
    checks: [g && g.L ? `Carbon on the 3.1 certificate of the ${name} is 0.030% or less, as ${g.name} requires.` : `Heat number on the 3.1 certificate matches the marking or tag on each ${name} piece.`, OWN_CHECK.find(([re]) => re.test(name))?.[1] || checks[[...name].reduce((h, c) => h + c.charCodeAt(0), 0) % checks.length]],
    rfqItem: { product: name, grade: g ? g.name : '', standard: spec, size: '', qty: '', unit: ['bar', 'pipe', 'tube', 'angle'].includes(form) ? 'm' : ['sheet', 'shim', 'coil'].includes(form) ? 'kg' : 'pcs' },
  };
}
