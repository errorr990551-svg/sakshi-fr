import test from 'node:test';
import assert from 'node:assert/strict';
import { barKgM, pipeKgM, stressArea, detectGrade, buildBuyerSpec, flangeMat, GRADE_BY_KEY } from './buyerSpec.js';
import { rfqCsv, rfqText, landedCost } from '../utils/rfqList.js';

test('weights and stress area match hand calculations', () => {
  assert.equal(barKgM(25, 7.98).toFixed(2), '3.92');
  assert.equal(pipeKgM(60.3, 2.77, 7.93).toFixed(2), '3.97');
  assert.equal(stressArea(16, 2).toFixed(1), '156.7');
  const f = buildBuyerSpec({ Category: 'Fasteners', 'Product Name': 'SS 316 Hex Bolts' });
  assert.deepEqual(f.calc.out({ m: 'M16' }).slice(1).map((x) => x[0]), ['157', '109.9', '125.6']);
  const bar = buildBuyerSpec({ Category: 'SS Round Bars', 'Product Name': 'SS 316L Round Bar' });
  assert.equal(bar.calc.out({ dia: '25' })[0][0], '3.92');
  assert.equal(bar.calc.out({ dia: '0' }), null);
  const pipe = buildBuyerSpec({ Category: 'SS Pipes', 'Product Name': 'SS 304 Seamless Pipe' });
  assert.deepEqual(pipe.calc.out({ nps: '2', sch: '10S' }).map((x) => x[0]), ['60.3 mm', '2.77 mm', '3.97', '23.8']);
  assert.equal(buildBuyerSpec({ Category: 'SS Tubes', 'Product Name': 'SS 316L Tube' }).calc.out({ od: '10', t: '5' }), null);
  assert.match(bar.gradeLine, /^SS 316L Round Bar in 316L: UNS S31603, EN 1\.4404/);
  assert.equal(bar.checks.length, 2);
});

test('grade detection does not guess', () => {
  assert.equal(detectGrade('Grade 1.4462 Super Duplex Round Bars'), null);
  assert.equal(detectGrade('Hastelloy Flanges'), null);
  assert.equal(detectGrade('Super Duplex Fittings'), null);
  assert.equal(detectGrade('SS 316L Round Bar').key, '316l');
  assert.equal(detectGrade('Hastelloy C276 Flanges').key, 'c276');
});

test('alloy-specific order specs', () => {
  assert.match(flangeMat(GRADE_BY_KEY.c276), /B564/);
  const s = buildBuyerSpec({ Category: 'Seamless Pipes', 'Product Name': '254 SMO (6Mo) Seamless Pipe' });
  assert.match(s.po, /UNS S31254/);
  assert.doesNotMatch(s.po, /TP254/);
});

test('no assumed density when the grade is unknown', () => {
  const s = buildBuyerSpec({ Category: 'SS Coil', 'Product Name': 'SS 409M Coil' });
  assert.ok(!s || s.calc === null);
  assert.equal(buildBuyerSpec({ Category: 'Bronze', 'Product Name': 'PB2 Bronze Bar' }), null);
});

test('rfq list export and landed cost', () => {
  const list = [{ product: 'Bar, "316L"', grade: '316L', size: '25 mm', qty: '6', unit: 'm', note: 'a,b' }];
  assert.equal(rfqCsv(list).split('\n')[1], '"Bar, ""316L""",316L,,25 mm,6,m,"a,b"');
  assert.match(rfqText(list), /^1\. Bar, "316L" \| Grade 316L \| Size 25 mm \| Qty 6 m \| a,b$/);
  assert.equal(landedCost({ price: 100, qty: 0 }), null);
  const r = landedCost({ price: 100, qty: 10, freight: 100, packing: 0, gst: 18, creditDays: 365, rate: 10 });
  assert.equal(r.total.toFixed(2), String((1000 + 100 + 198 - 100).toFixed(2)));
});

test('forged-fitting order line follows the fitting named', () => {
  const po = (name) => buildBuyerSpec({ Category: 'Forged Fittings', 'Product Name': name }).po;
  assert.doesNotMatch(po('Coupling'), /elbow/);
  assert.match(po('Coupling'), /B16\.11 Class 3000/);
  assert.match(po('Union'), /MSS SP-83/);
  assert.match(po('Weldolet'), /MSS SP-97/);
  assert.match(po('Bull Plug'), /MSS SP-95/);
  assert.match(po('Swage Nipple (Concentric)'), /MSS SP-95/);
  assert.match(po('Street Elbow'), /male × female/);
});

test('forged-fitting standard follows the fitting named', () => {
  const card = (name) => buildBuyerSpec({ Category: 'Forged Fittings', 'Product Name': name });
  for (const n of ['Coupling', 'Street Elbow', 'Hex Bushing', 'Equal Tee', 'Socket Weld Boss']) assert.equal(card(n).spec, 'ASME B16.11 / ASTM A182', n);
  assert.equal(card('Reducing Union').spec, 'MSS SP-83 / ASTM A182');
  assert.equal(card('Weldolet').spec, 'MSS SP-97 / ASTM A182');
  assert.equal(card('Bull Plug').spec, 'MSS SP-95 / ASTM A182');
  assert.equal(card('Swage Nipple (Eccentric)').rfqItem.standard, 'MSS SP-95 / ASTM A182');
  for (const n of ['Hex Nipple', 'Reducing Nipple', 'Adapter', 'Male Adapter', '180° Return Bend', 'Lateral Tee', 'Spacer Ring']) {
    const c = card(n);
    assert.equal(c.spec, 'ASTM A182', n);
    assert.doesNotMatch(JSON.stringify([c.spec, c.po, c.checks, c.rfqItem]), /B16\.11/, n);
  }
});
