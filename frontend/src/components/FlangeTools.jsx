import { useId, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { ChartTable } from './CategoryGuide';
import { flangeDrawing } from '../utils/flangeDrawing';
import { trackEvent } from '../utils/analytics';
import {
  B165, B1647, BOLTS, CLASSES, LARGE_CLASSES, SIZES, LARGE_SIZES, MATERIALS, flange, largeFlange, neckPipe, raisedFace, mm1, kg, kg0,
} from '../data/flangeCharts';

// Size finders and calculators of the flange chart pages. All figures come from src/data/flangeCharts.js.
const sizeName = ({ nps, dn }) => `${nps} inch (DN ${dn}, ${dn} NB)`;
const classLabel = (cls) => `Class ${cls} (${cls}#)`;

function Select({ label, value, onChange, children }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>{children}</select>
    </div>
  );
}
const SizeOptions = ({ sizes = SIZES, prefix = '' }) => sizes.map((s) => <option key={s.nps} value={prefix + s.nps}>{sizeName(s)}</option>);

function Quantity({ label, value, onChange }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" inputMode="numeric" min="1" max="99999" step="1" value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 5))} />
    </div>
  );
}
const count = (v) => Math.max(1, parseInt(v, 10) || 1);

function QuoteButton({ onEnquireClick, product, message, children }) {
  if (!onEnquireClick) return null;
  return (
    <button type="button" className="btn btn-primary" onClick={() => onEnquireClick(product, { message })} style={{ marginTop: '1.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
      {children} <ArrowRight size={18} />
    </button>
  );
}

const Facts = ({ rows }) => (
  <dl className="tool-facts">{rows.filter(Boolean).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);

// /flange-dimension-chart/: one size, every class side by side, and a drawing to scale of the chosen class
export function FlangeFinder({ onEnquireClick }) {
  const [nps, setNps] = useState('2');
  const [picked, setPicked] = useState('150');
  const rows = CLASSES.map((cls) => ({ cls, ...flange(cls, nps) })).filter((r) => r.nps);
  const cls = rows.some((r) => r.cls === picked) ? picked : '150';
  const r = flange(cls, nps);
  const pipe = neckPipe(cls, nps);
  const name = sizeName(r);
  const drawing = flangeDrawing({
    id: 'finder', heading: `${nps} inch (DN ${r.dn}) flange, Class ${cls}`, sub: 'ASME B16.5 weld neck, to scale, sizes in mm',
    title: `Drawing of a ${name} Class ${cls} weld neck flange with its main sizes`,
    f: { ...r, rfH: raisedFace(cls), hub: r.hubWn, pipe: pipe.od, bore: pipe.od - 2 * pipe.wall },
  });
  return (
    <section className="flange-tool" id="find-size">
      <h2>Find One Size: All Classes Side by Side</h2>
      <p>Choose the pipe size in inches, DN or NB. DN and NB are the same number, so a 50 NB flange is DN 50 and 2 inch.</p>
      <div className="tool-fields"><Select label="Flange size" value={nps} onChange={setNps}><SizeOptions /></Select></div>
      <p aria-live="polite"><strong>{name}:</strong> pipe outside diameter {mm1(pipe.od)} mm, raised face diameter {mm1(r.rf)} mm in every class.</p>
      <ChartTable table={{
        caption: `${name} flange dimensions in mm, Class ${rows[0].cls} to ${rows[rows.length - 1].cls}, ASME B16.5`,
        head: ['Class', 'Outside dia. (OD)', 'Thickness, tf', 'Bolt circle (PCD)', 'Bolt holes', 'Bolts (inch)', 'Stud, raised face', 'Hub, weld neck'],
        rows: rows.map((f) => [f.cls, String(f.od), mm1(f.t), mm1(f.pcd), `${f.n} × ${mm1(f.hole)}`, `${f.n} × ${f.bolt}`, String(f.studRf), String(f.hubWn)]),
      }} />
      <div className="tool-split">
        <div>
          <div className="tool-picks" role="group" aria-label="Class shown in the drawing">
            {rows.map((f) => <button key={f.cls} type="button" aria-pressed={f.cls === cls} onClick={() => setPicked(f.cls)}>{f.cls}</button>)}
          </div>
          <div className="tool-drawing" dangerouslySetInnerHTML={{ __html: drawing }} />
        </div>
        <div>
          <h3>{nps} inch Class {cls}: the Full Set</h3>
          <Facts rows={[
            ['Outside diameter (OD)', `${r.od} mm`],
            ['Thickness without raised face', `${mm1(r.t)} mm`],
            ['Raised face', `${mm1(r.rf)} mm wide, ${raisedFace(cls)} mm high`],
            ['Bolt circle (PCD)', `${mm1(r.pcd)} mm`],
            ['Bolt holes', `${r.n} of ${mm1(r.hole)} mm`],
            ['Stud bolts', `${r.n} of ${r.bolt} inch × ${r.studRf} mm (raised face)`],
            r.studRtj && ['For a ring joint', `${r.n} of ${r.bolt} inch × ${r.studRtj} mm`],
            ['Hub length', `weld neck ${r.hubWn} mm${r.hubSo ? `, slip-on ${r.hubSo} mm` : ''}`],
            ['Weight, carbon steel', `weld neck ${kg(r.kgWn)} kg${r.kgSo ? `, slip-on ${kg(r.kgSo)} kg` : ''}, blind ${kg(r.kgBl)} kg`],
          ]} />
          <QuoteButton onEnquireClick={onEnquireClick} product={`${nps} inch Class ${cls} flange`} message={`${name} flange, Class ${cls}, ASME B16.5. Type, facing, material and quantity: `}>Get a quote for this flange</QuoteButton>
        </div>
      </div>
    </section>
  );
}

// One select for all sizes: "2" is ASME B16.5, "A:36" and "B:36" are ASME B16.47 Series A and B
const SizeGroups = () => (
  <>
    <optgroup label="ASME B16.5"><SizeOptions /></optgroup>
    <optgroup label="ASME B16.47 Series A"><SizeOptions sizes={LARGE_SIZES} prefix="A:" /></optgroup>
    <optgroup label="ASME B16.47 Series B"><SizeOptions sizes={LARGE_SIZES} prefix="B:" /></optgroup>
  </>
);
function lookUp(size, wantedClass) {
  const [series, large] = size.includes(':') ? size.split(':') : [null, null];
  const find = series ? (c) => largeFlange(series, c, large) : (c) => flange(c, size);
  const classes = Object.keys(series ? B1647[series] : B165).filter(find);
  const order = (series ? LARGE_CLASSES : CLASSES).filter((c) => classes.includes(c));
  const cls = order.includes(wantedClass) ? wantedClass : order[0];
  const standard = series ? `ASME B16.47 Series ${series}` : 'ASME B16.5';
  const note = cls !== wantedClass && `${standard} has no Class ${wantedClass} flange in ${large || size} inch. This is Class ${cls}.`;
  return { series, classes: order, cls, r: find(cls), standard, note };
}
const Note = ({ children }) => children && <span className="tool-note">{children}</span>; // said when the wanted class or type does not exist
const ClassSelect = ({ classes, value, onChange }) => <Select label="Pressure class" value={value} onChange={onChange}>{classes.map((c) => <option key={c} value={c}>{classLabel(c)}</option>)}</Select>;

// /flange-bolt-chart/: bolts for one joint and for the whole job
export function BoltFinder({ onEnquireClick }) {
  const [size, setSize] = useState('4');
  const [wanted, setWanted] = useState('150');
  const [joints, setJoints] = useState('1');
  const { classes, cls, r, standard, series, note } = lookUp(size, wanted);
  const b = BOLTS[r.bolt];
  const n = count(joints);
  const total = r.kgBolts * n;
  const name = `${sizeName(r)} Class ${cls}`;
  return (
    <section className="flange-tool" id="find-bolts">
      <h2>Find the Bolts for Your Flange</h2>
      <div className="tool-fields">
        <Select label="Flange size" value={size} onChange={setSize}><SizeGroups /></Select>
        <ClassSelect classes={classes} value={cls} onChange={setWanted} />
        <Quantity label="Number of joints" value={joints} onChange={setJoints} />
      </div>
      <p aria-live="polite" className="tool-answer">
        <Note>{note}</Note>
        <strong>{name}: {r.n} stud bolts of {r.bolt} inch × {r.studRf} mm</strong> for one raised face joint, with {2 * r.n} heavy hex nuts.
        {n > 1 && ` For ${n} joints: ${(r.n * n).toLocaleString('en-US')} studs and ${(2 * r.n * n).toLocaleString('en-US')} nuts.`}
      </p>
      <Facts rows={[
        ['Bolt diameter', `${r.bolt} inch = ${mm1(b.mm)} mm`],
        ['Bolt hole', `${mm1(r.hole)} mm`],
        ['Bolt circle (PCD)', `${mm1(r.pcd)} mm`],
        r.studRtj && ['Stud length, ring joint', `${r.studRtj} mm`],
        r.machine && ['Machine bolt length, raised face', `${r.machine} mm`],
        ['Spanner for the heavy hex nut', `${b.spanner} mm`],
        ['Weight of the studs and nuts', `about ${kg(total)} kg${n > 1 ? ` for ${n} joints` : ' for one joint'}`],
        ['Standard', standard],
      ]} />
      {series === 'B' && r.tBl > r.tWn && <p>This length is for two weld neck flanges. For a weld neck against a blind, add {mm1(r.tBl - r.tWn)} mm.</p>}
      <QuoteButton onEnquireClick={onEnquireClick} product={`Stud bolts for ${name} flanges`} message={`${(r.n * n).toLocaleString('en-US')} stud bolts ${r.bolt} inch × ${r.studRf} mm with 2 heavy hex nuts each, for ${n} raised face joint${n > 1 ? 's' : ''} of ${name}, ${standard}. Material: `}>Get a quote for these bolts</QuoteButton>
    </section>
  );
}

const TYPES = [['kgWn', 'Weld neck'], ['kgSo', 'Slip-on'], ['kgBl', 'Blind']];

// /flange-weight-chart/: weight of one flange and of the whole order
export function FlangeWeightCalculator({ onEnquireClick }) {
  const [size, setSize] = useState('4');
  const [wanted, setWanted] = useState('150');
  const [type, setType] = useState('kgWn');
  const [material, setMaterial] = useState(MATERIALS[0][0]);
  const [qty, setQty] = useState('1');
  const { classes, cls, r, standard, series, note } = lookUp(size, wanted);
  const types = TYPES.filter(([k]) => r[k] != null);
  const t = types.some(([k]) => k === type) ? type : 'kgWn';
  const typeName = TYPES.find(([k]) => k === t)[1];
  const typeNote = t !== type && `${standard} has no ${TYPES.find(([k]) => k === type)[1].toLowerCase()} flange in this size and class. This is the weld neck.`;
  const each = (r[t] * MATERIALS.find(([m]) => m === material)[1]) / 7.85;
  const n = count(qty);
  const show = series ? kg0 : kg;
  const name = `${typeName.toLowerCase()} flange, ${sizeName(r)}, Class ${cls}`;
  return (
    <section className="flange-tool" id="calculate">
      <h2>Flange Weight Calculator in kg</h2>
      <div className="tool-fields">
        <Select label="Flange type" value={t} onChange={setType}>{types.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</Select>
        <Select label="Flange size" value={size} onChange={setSize}><SizeGroups /></Select>
        <ClassSelect classes={classes} value={cls} onChange={setWanted} />
        <Select label="Material" value={material} onChange={setMaterial}>{MATERIALS.map(([m]) => <option key={m}>{m}</option>)}</Select>
        <Quantity label="Quantity" value={qty} onChange={setQty} />
      </div>
      <p aria-live="polite" className="tool-answer">
        <Note>{note}</Note>
        <Note>{typeNote}</Note>
        <strong>About {show(each)} kg each</strong>{n > 1 && <>, <strong>{kg(each * n)} kg for {n.toLocaleString('en-US')} pieces</strong></>}: {name}, {material.toLowerCase().startsWith('carbon') ? 'carbon steel' : material}, {standard}.
      </p>
      <p>Without bolts. The studs and nuts for one joint of this flange weigh about {kg(r.kgBolts)} kg; see the <a href="/flange-bolt-chart/">flange bolt chart</a>.</p>
      <QuoteButton onEnquireClick={onEnquireClick} product={`${typeName} flange ${r.nps} inch Class ${cls}`} message={`${n.toLocaleString('en-US')} pcs ${name}, ${standard}, ${material}. Facing and pipe schedule: `}>Get a quote for this flange</QuoteButton>
    </section>
  );
}

// /asme-b16-47-flange-dimensions/: one size, both series and every class
export function LargeFlangeFinder({ onEnquireClick }) {
  const [nps, setNps] = useState('36');
  const size = LARGE_SIZES.find((s) => s.nps === nps);
  const rows = ['A', 'B'].flatMap((series) => LARGE_CLASSES.map((cls) => ({ series, cls, ...largeFlange(series, cls, nps) }))).filter((r) => r.nps);
  return (
    <section className="flange-tool" id="find-size">
      <h2>Find One Size: Series A and Series B Side by Side</h2>
      <div className="tool-fields"><Select label="Flange size" value={nps} onChange={setNps}><SizeOptions sizes={LARGE_SIZES} /></Select></div>
      <div aria-live="polite">
        <ChartTable table={{
          caption: `${sizeName(size)} flanges to ASME B16.47: sizes in mm, bolts in inches, weights in kg`,
          head: ['Series and class', 'Outside dia. (OD)', 'Bolt circle (PCD)', 'Bolts (inch)', 'Hole', 'Thickness, weld neck', 'Thickness, blind', 'Stud length', 'Weld neck, kg', 'Blind, kg'],
          rows: rows.map((r) => [`${r.series} ${r.cls}`, String(r.od), mm1(r.pcd), `${r.n} × ${r.bolt}`, mm1(r.hole), mm1(r.tWn), mm1(r.tBl), String(r.studRf), kg0(r.kgWn), kg0(r.kgBl)]),
        }} />
      </div>
      <QuoteButton onEnquireClick={onEnquireClick} product={`${nps} inch flange, ASME B16.47`} message={`${sizeName(size)} flange, ASME B16.47. Series (A or B), class, weld neck or blind, facing, material and quantity: `}>Get a quote for this size</QuoteButton>
    </section>
  );
}

const FILES = [
  ['/downloads/asme-b16-5-b16-47-flange-chart.xlsx', 'Excel file', 'all classes with Class 400, weights, bolts and ASME B16.47'],
  ['/downloads/asme-b16-5-b16-47-flange-chart.pdf', 'PDF to print', 'one class per A4 page, then the 26 to 60 inch flanges'],
];
export function ChartDownloads() {
  return (
    <section className="flange-tool" id="download">
      <h2>Free Flange Chart: Excel and PDF</h2>
      <p>The same figures as on this page, for the site office or the workshop wall. No registration.</p>
      <ul className="tool-files">
        {FILES.map(([href, label, note]) => (
          <li key={href}><a href={href} download className="btn btn-secondary" onClick={() => trackEvent('file_download', { file_name: href.slice(11), link_url: href })}><Download size={18} /> {label}</a> <span>{note}</span></li>
        ))}
      </ul>
    </section>
  );
}
