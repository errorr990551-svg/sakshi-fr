import React, { useEffect, useMemo, useState } from 'react';
import { GRADES, CHECKS } from '../data/buyerSpec.js';
import { loadRfq, saveRfq, rfqText, rfqCsv, landedCost, RFQ_EVENT, RFQ_KEY } from '../utils/rfqList';
import { handleLinkClick } from '../utils/router';
import { trackEvent } from '../utils/analytics';

const wrap = { maxWidth: '1000px' };
const card = { background: 'var(--bg-dark-800)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '1.5rem', marginBottom: '2.5rem' };
const p = { color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1rem' };
const h2 = { fontSize: '1.6rem', margin: '0 0 0.75rem', color: 'var(--text-primary)' };
const btn = { padding: '0.55rem 0.95rem', borderRadius: '6px', border: '1px solid var(--primary-yellow)', background: 'transparent', color: 'var(--primary-yellow)', cursor: 'pointer', fontWeight: 600, fontSize: '0.88rem' };
const th = { textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid var(--border-color)', color: 'var(--primary-yellow)', fontSize: '0.85rem' };
const td = { padding: '0.45rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.88rem', verticalAlign: 'top' };
const inp = { width: '100%', minWidth: '5.5rem', padding: '0.4rem', background: 'var(--bg-dark-900)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.88rem' };
const FAM = { aus: 'Austenitic stainless', duplex: 'Duplex stainless', ph: 'Precipitation-hardening stainless', ni: 'Nickel alloy', ti: 'Titanium' };
const money = (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

function RfqList({ onEnquireClick }) {
  const [list, setList] = useState([]);
  const [line, setLine] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(() => {
    const sync = () => setList(loadRfq());
    const onStorage = (e) => { if (e.key === RFQ_KEY) sync(); };
    sync();
    window.addEventListener(RFQ_EVENT, sync);
    window.addEventListener('storage', onStorage);
    return () => { window.removeEventListener(RFQ_EVENT, sync); window.removeEventListener('storage', onStorage); };
  }, []);
  const update = (next) => { setList(next); if (!saveRfq(next)) setMsg('Your browser blocked saving; the list lasts until you leave this page.'); };
  const edit = (i, k, v) => update(list.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const addLine = (e) => {
    e.preventDefault();
    const t = line.trim();
    if (!t) return;
    update([...list, { product: t, grade: '', standard: '', size: '', qty: '', unit: '', note: '' }]);
    setLine('');
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(rfqText(list)); setMsg('List copied as text.'); } catch { setMsg('Copy failed: your browser blocked the clipboard.'); }
  };
  const csv = () => {
    const url = URL.createObjectURL(new Blob([rfqCsv(list)], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'rfq-list.csv'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent('rfq_list_csv', { items: list.length });
  };
  const send = () => { trackEvent('rfq_list_send', { items: list.length }); onEnquireClick?.('', { message: rfqText(list) }); };

  return (
    <div style={card} id="rfq-list">
      <h2 style={h2}>1. RFQ list builder</h2>
      <p style={p}>Collect every line of an indent in one place. Use "Add to RFQ list" on any product page, or type a line below, then fill in size and quantity. Copy the list into an email, download it as a CSV for your ERP or comparison sheet, or send it to us for a quote. The list stays in this browser only; nothing is sent until you press "Send for quote".</p>
      <form onSubmit={addLine} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <label htmlFor="rfq-line" className="sr-only">Product</label>
        <input id="rfq-line" style={{ ...inp, flex: '1 1 16rem' }} value={line} onChange={(e) => setLine(e.target.value)} placeholder="e.g. 316L EP tube, ASTM A270, SF4" />
        <button type="submit" style={btn}>Add line</button>
      </form>
      {list.length === 0 ? <p style={p}>Your list is empty.</p> : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <caption className="sr-only">Your RFQ lines</caption>
            <thead><tr>{['#', 'Product', 'Size', 'Qty', 'Unit', 'Note', ''].map((h) => <th key={h} scope="col" style={th}>{h}</th>)}</tr></thead>
            <tbody>
              {list.map((x, i) => (
                <tr key={i}>
                  <td style={td}>{i + 1}</td>
                  <td style={{ ...td, minWidth: '12rem' }}>{x.product}{x.grade && <div style={{ fontSize: '0.8rem' }}>Grade {x.grade}</div>}{x.standard && <div style={{ fontSize: '0.8rem' }}>{x.standard}</div>}</td>
                  {['size', 'qty', 'unit', 'note'].map((k) => (
                    <td key={k} style={td}><input aria-label={`${k} for line ${i + 1}`} style={inp} value={x[k] || ''} inputMode={k === 'qty' ? 'decimal' : undefined} onChange={(e) => edit(i, k, e.target.value)} /></td>
                  ))}
                  <td style={td}><button type="button" style={{ ...btn, padding: '0.3rem 0.6rem' }} aria-label={`Remove line ${i + 1}`} onClick={() => update(list.filter((_, j) => j !== i))}>✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1rem' }}>
        <button type="button" style={btn} disabled={!list.length} onClick={copy}>Copy as text</button>
        <button type="button" style={btn} disabled={!list.length} onClick={csv}>Download CSV</button>
        <button type="button" style={btn} disabled={!list.length} onClick={() => { if (window.confirm('Clear all lines?')) update([]); }}>Clear list</button>
        <button type="button" className="btn btn-primary" disabled={!list.length} onClick={send}>Send for quote</button>
      </div>
      <p role="status" aria-live="polite" style={{ ...p, minHeight: '1.5rem', marginTop: '0.5rem', marginBottom: 0 }}>{msg}</p>
    </div>
  );
}

const EMPTY = { name: '', price: '', qty: '', freight: '', packing: '', gst: '', creditDays: '', rate: '' };
const FIELDS = [['name', 'Supplier', 'text'], ['price', 'Unit price (₹ per unit)'], ['qty', 'Quantity (same unit)'], ['freight', 'Freight to your site (₹ total)'], ['packing', 'Packing / other charges (₹ total)'], ['gst', 'GST % (0 if you claim input credit)'], ['creditDays', 'Credit days'], ['rate', 'Your cost of money (% per year)']];

function QuoteCompare() {
  const [q, setQ] = useState([{ ...EMPTY }, { ...EMPTY }, { ...EMPTY }]);
  const res = q.map(landedCost);
  const valid = res.map((r, i) => (r ? { i, v: r.perUnit } : null)).filter(Boolean);
  const best = valid.length > 1 ? valid.reduce((a, b) => (b.v < a.v ? b : a)).i : -1;
  const set = (i, k, v) => setQ(q.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <div style={card} id="quote-compare">
      <h2 style={h2}>2. Landed-cost quote comparison</h2>
      <p style={p}>The lowest unit price is not always the cheapest quote. Enter up to three quotes for the same item and quantity: freight, packing, GST and credit terms are added or taken off to give the real cost per unit at your site. Credit is valued at your own cost of money: unit price × quantity × rate × credit days ÷ 365 is taken off the total. All figures are yours; nothing is stored or sent.</p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <caption className="sr-only">Quote inputs and landed cost</caption>
          <thead><tr><th scope="col" style={th}>Input</th>{q.map((_, i) => <th key={i} scope="col" style={th}>Quote {String.fromCharCode(65 + i)}</th>)}</tr></thead>
          <tbody>
            {FIELDS.map(([k, label, type]) => (
              <tr key={k}>
                <th scope="row" style={{ ...td, fontWeight: 400, minWidth: '11rem' }}>{label}</th>
                {q.map((x, i) => <td key={i} style={td}><input aria-label={`${label}, quote ${String.fromCharCode(65 + i)}`} style={inp} type={type || 'number'} min={type ? undefined : 0} step="any" value={x[k]} onChange={(e) => set(i, k, e.target.value)} /></td>)}
              </tr>
            ))}
            <tr>
              <th scope="row" style={{ ...td, fontWeight: 700, color: 'var(--text-primary)' }}>Landed total (₹)</th>
              {res.map((r, i) => <td key={i} style={td}>{r ? money(r.total) : '–'}</td>)}
            </tr>
            <tr>
              <th scope="row" style={{ ...td, fontWeight: 700, color: 'var(--text-primary)' }}>Landed cost per unit (₹)</th>
              {res.map((r, i) => <td key={i} style={{ ...td, fontWeight: 700, color: i === best ? 'var(--primary-yellow)' : 'var(--text-primary)' }}>{r ? `${money(r.perUnit)}${i === best ? ' ✓ lowest' : ''}` : '–'}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ ...p, fontSize: '0.88rem', marginTop: '1rem', marginBottom: 0 }}>Compare like with like: the same grade, standard, size, finish and test documents on every quote. A quote without a 3.1 certificate or with a looser tolerance is a different product, whatever its price.</p>
    </div>
  );
}

function GradeFinder() {
  const [s, setS] = useState('');
  const rows = useMemo(() => {
    const t = s.trim().toLowerCase().replace(/\s+/g, '');
    if (!t) return GRADES;
    return GRADES.filter((g) => [g.name, g.uns, g.en || '', FAM[g.fam]].some((v) => v.toLowerCase().replace(/\s+/g, '').includes(t)));
  }, [s]);
  return (
    <div style={card} id="grade-finder">
      <h2 style={h2}>3. Grade equivalent finder</h2>
      <p style={p}>Drawings and old POs name the same alloy in different ways: AISI or trade name, UNS number, or EN material number. Type any of them to see the others, with nominal density (for weight) and typical PREN (for chloride pitting). The list is a naming reference, not a list of grades we stock: we confirm 304, 304L, 316 and 316L; for other grades, ask in your RFQ.</p>
      <label htmlFor="grade-q" className="sr-only">Search a grade</label>
      <input id="grade-q" style={{ ...inp, maxWidth: '24rem', marginBottom: '1rem' }} value={s} onChange={(e) => setS(e.target.value)} placeholder="e.g. 1.4404, S31803, 904L" />
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <caption className="sr-only">Grade names and equivalents</caption>
          <thead><tr>{['Grade', 'UNS', 'EN', 'Family', 'Density (g/cm³)', 'Typical PREN', 'Note'].map((h) => <th key={h} scope="col" style={th}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((g) => (
              <tr key={g.key}>
                <td style={{ ...td, color: 'var(--text-primary)', fontWeight: 600, whiteSpace: 'nowrap' }}>{g.name}</td>
                <td style={td}>{g.uns}</td>
                <td style={td}>{g.en || '–'}</td>
                <td style={td}>{FAM[g.fam]}</td>
                <td style={td}>{g.d}</td>
                <td style={td}>{g.pren ? `≈ ${g.pren}` : '–'}</td>
                <td style={{ ...td, minWidth: '16rem' }}>{g.note}</td>
              </tr>
            ))}
            {!rows.length && <tr><td style={td} colSpan={7}>No match. Check the spelling, or ask us in your RFQ.</td></tr>}
          </tbody>
        </table>
      </div>
      <p style={{ ...p, fontSize: '0.88rem', marginTop: '1rem', marginBottom: 0 }}>PREN = %Cr + 3.3 × %Mo + 16 × %N, from typical chemistry; it is a ranking aid, not a guarantee in any one service. EN numbers are the nearest European equivalents; chemistry limits differ slightly, so confirm with your engineer before you substitute.</p>
    </div>
  );
}

const FORMS = { pipe: 'Pipe', tube: 'Tube', buttweld: 'Buttweld fittings', forged: 'Forged fittings', flange: 'Flanges', bar: 'Round bar', angle: 'Angles', sheet: 'Sheet and plate', coil: 'Coil', shim: 'Shim stock', fastener: 'Bolts and nuts', stud: 'Stud bolts', dairy: 'Dairy and hygienic fittings' };

export default function ProcurementToolsPage({ onEnquireClick }) {
  return (
    <main style={{ padding: '4rem 0 5rem', backgroundColor: 'var(--bg-dark-900)' }}>
      <div className="container" style={wrap}>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.2 }}>Procurement Tools for Steel Pipe, Fitting & Flange Buyers</h1>
        <p style={p}>Three free tools for purchase managers and stores teams buying stainless pipe, tube, fittings, flanges, bars and sheet: build a clean RFQ list, compare quotes on landed cost, and decode grade names. Each product page also has a buyer's spec card with the standard to name on the PO, a small weight calculator and a check to run when the material arrives. For weights of any size, use the <a href="/weight-calculator/" onClick={(e) => handleLinkClick(e, '/weight-calculator/')} style={{ color: 'var(--primary-yellow)' }}>metal weight calculator</a>.</p>
        <nav aria-label="Tools on this page" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', margin: '1.5rem 0 2.5rem' }}>
          {[['#rfq-list', 'RFQ list builder'], ['#quote-compare', 'Quote comparison'], ['#grade-finder', 'Grade finder'], ['#receiving-checks', 'Receiving checks']].map(([h, t]) => <a key={h} href={h} style={{ ...btn, textDecoration: 'none' }}>{t}</a>)}
        </nav>
        <RfqList onEnquireClick={onEnquireClick} />
        <QuoteCompare />
        <GradeFinder />
        <div style={card} id="receiving-checks">
          <h2 style={h2}>4. Receiving checks by product form</h2>
          <p style={p}>What stores and QC should check before accepting the material, beyond matching the heat number on the EN 10204 3.1 certificate to the marking. For low-carbon L grades, also check that carbon on the certificate is 0.030% or less.</p>
          {Object.entries(FORMS).map(([k, label]) => (
            <div key={k}>
              <h3 style={{ fontSize: '1.05rem', margin: '1.25rem 0 0.5rem', color: 'var(--text-primary)' }}>{label}</h3>
              <ul style={{ ...p, paddingLeft: '1.25rem', marginBottom: 0 }}>{CHECKS[k].map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          ))}
        </div>
        <div style={card}>
          <h2 style={h2}>Writing an indent that gets a correct quote first time</h2>
          <ul style={{ ...p, paddingLeft: '1.25rem' }}>
            <li>Name the product standard and the grade together, e.g. "ASTM A312 TP316L", not just "SS 316L pipe". The standard fixes tolerances, tests and marking.</li>
            <li>Give size the way the standard does: NPS and schedule for pipe, OD × wall for tube, diameter and tolerance class for bar, thickness × width × length for sheet.</li>
            <li>State the finish and end type: SF1 or SF4 for hygienic tube, plain, bevelled or threaded ends for pipe, face type for flanges.</li>
            <li>Ask for the test document you need, usually EN 10204 3.1 traced to the heat number, and any extra test (PMI, Ra report) in the PO itself.</li>
            <li>Write quantity in the unit you will receive and pay for: metres, pieces or kg. If you budget in kg but buy in metres, the weight calculator on each product page converts it.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
