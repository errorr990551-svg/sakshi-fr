import React, { useMemo, useState } from 'react';
import { buildBuyerSpec } from '../data/buyerSpec.js';
import { addRfq } from '../utils/rfqList';
import { handleLinkClick } from '../utils/router';

const h3 = { fontSize: '1.15rem', margin: '2rem 0 0.75rem', color: 'var(--text-primary)' };
const muted = { color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.9rem' };
const field = { padding: '0.45rem 0.6rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-dark-900)', color: 'var(--text-primary)', fontSize: '0.9rem' };
const btn = { padding: '0.6rem 1rem', borderRadius: '6px', border: '1px solid var(--primary-yellow)', background: 'transparent', color: 'var(--primary-yellow)', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' };

// Computed from the product name and published standards (src/data/buyerSpec.js); no supply claim is made here.
export default function BuyerSpecCard({ product, onEnquireClick }) {
  const spec = useMemo(() => buildBuyerSpec(product), [product]);
  const [msg, setMsg] = useState('');
  const [vals, setVals] = useState(() => Object.fromEntries((spec?.calc?.fields || []).map(([k, , d]) => [k, String(d)])));
  if (!spec) return null;
  const name = product['Product Name'];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(spec.po);
      setMsg('PO line copied.');
    } catch {
      setMsg('Copy failed: select the line and copy it by hand.');
    }
  };
  const add = () => {
    const r = addRfq({ ...spec.rfqItem, note: spec.po });
    setMsg(r.added ? 'Added to your RFQ list.' : r.list.some((x) => x.product === name) ? 'Already in your RFQ list.' : 'Your browser blocked saving the list.');
  };

  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'var(--bg-dark-800)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Buyer's spec card: {name}</h2>
        {spec.spec && <p style={muted}><strong style={{ color: 'var(--text-primary)' }}>Standard to name on the order:</strong> {spec.spec}</p>}
        {spec.gradeLine && <p style={{ ...muted, marginTop: '0.75rem' }}>{spec.gradeLine}</p>}

        {spec.calc && (() => {
          const out = spec.calc.out(vals);
          return (<>
            <h3 style={h3}>{spec.calc.title}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-end' }}>
              {spec.calc.fields.map(([k, label, , opts]) => (
                <label key={k} style={{ ...muted, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {opts ? label : `${label} (mm)`}
                  {opts
                    ? <select value={vals[k]} onChange={(e) => setVals({ ...vals, [k]: e.target.value })} style={field}>{opts.map((o) => <option key={o}>{o}</option>)}</select>
                    : <input type="number" min="0" step="any" inputMode="decimal" value={vals[k]} onChange={(e) => setVals({ ...vals, [k]: e.target.value })} style={{ ...field, width: '7rem' }} />}
                </label>
              ))}
            </div>
            <p aria-live="polite" style={{ ...muted, marginTop: '0.75rem', color: 'var(--text-primary)' }}>
              {out ? <>{name}, {spec.calc.fields.map(([k, label, , opts]) => `${label} ${vals[k]}${opts ? '' : ' mm'}`).join(', ')}: {out.map(([v, u]) => `${v} ${u}`).join(', ')}.</> : 'Enter sizes above zero (wall less than half the OD).'}
            </p>
            <p style={muted}>{spec.calc.note} Other shapes: <a href="/weight-calculator/" onClick={(e) => handleLinkClick(e, '/weight-calculator/')} style={{ color: 'var(--primary-yellow)' }}>weight calculator</a>.</p>
          </>);
        })()}

        <h3 style={h3}>Example PO line</h3>
        <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', background: 'var(--bg-dark-900)', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '1rem', color: 'var(--text-primary)', fontSize: '0.88rem', margin: '0.5rem 0 1rem' }}>{spec.po}</pre>

        <h3 style={h3}>Checks when the material arrives</h3>
        <ul style={{ ...muted, paddingLeft: '1.25rem' }}>
          {spec.checks.map((c) => <li key={c} style={{ marginBottom: '0.4rem' }}>{c}</li>)}
        </ul>
        <p style={muted}><a href="/procurement-tools/#receiving-checks" onClick={(e) => handleLinkClick(e, '/procurement-tools/#receiving-checks')} style={{ color: 'var(--primary-yellow)' }}>Full receiving checklist by product form</a></p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button type="button" style={btn} onClick={copy}>Copy PO line</button>
          <button type="button" style={btn} onClick={add}>Add to RFQ list</button>
          <button type="button" className="btn btn-primary" onClick={() => onEnquireClick?.(name, { message: spec.po })}>Request a quote</button>
          <a href="/procurement-tools/" onClick={(e) => handleLinkClick(e, '/procurement-tools/')} style={{ ...btn, textDecoration: 'none' }}>Open procurement tools</a>
        </div>
        <p role="status" aria-live="polite" style={{ ...muted, minHeight: '1.5rem', marginTop: '0.5rem' }}>{msg}</p>
      </div>
    </section>
  );
}
