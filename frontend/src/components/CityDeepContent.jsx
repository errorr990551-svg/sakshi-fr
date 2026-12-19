import { useEffect, useState } from 'react';
import { handleLinkClick, withSlash } from '../utils/router';

// In-depth, researched content for one city, stored in public/city-content/<slug>.json.
// prerender.js embeds the file in that city's HTML (script#city-deep-data) and exposes it
// as globalThis.__CITY_DEEP__ while rendering, so the server HTML and hydration match;
// on client-side navigation the file is fetched instead. Nothing renders without a file.
function initialData(slug) {
  const g = typeof globalThis !== 'undefined' ? globalThis.__CITY_DEEP__ : null;
  if (g && g.slug === slug) return g;
  if (typeof document !== 'undefined') {
    const el = document.getElementById('city-deep-data');
    if (el) {
      try {
        const data = JSON.parse(el.textContent);
        if (data.slug === slug) return data;
      } catch {
        // ignore malformed embed
      }
    }
  }
  return null;
}

const h2Style = { fontSize: '1.9rem', fontWeight: '800', marginTop: 0, marginBottom: '1rem', letterSpacing: '-0.02em' };
const pStyle = { color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: '1.8', marginBottom: '1rem' };

export default function CityDeepContent({ slug }) {
  const [data, setData] = useState(() => initialData(slug));

  useEffect(() => {
    if (data && data.slug === slug) return;
    let cancelled = false;
    fetch(`/city-content/${slug}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => { if (!cancelled) setData(json || { slug, none: true }); })
      .catch(() => { if (!cancelled) setData({ slug, none: true }); });
    return () => { cancelled = true; };
  }, [slug, data]);

  if (!data || data.slug !== slug || data.none) return null;

  return (
    <article style={{ padding: '4.5rem 0', backgroundColor: 'var(--bg-dark-900)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container" style={{ maxWidth: '980px' }}>
        {data.sections.map((section) => (
          <section key={section.heading} style={{ marginBottom: '2.75rem' }}>
            <h2 style={h2Style}>{section.heading}</h2>
            {(section.paragraphs || []).map((p) => <p key={p.slice(0, 40)} style={pStyle}>{p}</p>)}
            {section.bullets && (
              <ul style={{ ...pStyle, paddingLeft: '1.25rem' }}>
                {section.bullets.map((b) => <li key={b.slice(0, 40)} style={{ marginBottom: '0.5rem' }}>{b}</li>)}
              </ul>
            )}
            {section.links && (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {section.links.map((l) => (
                  <li key={l.href}>
                    <a href={withSlash(l.href)} onClick={(e) => handleLinkClick(e, l.href)} style={{ display: 'inline-block', padding: '0.45rem 0.9rem', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.9rem' }}>{l.label}</a>
                  </li>
                ))}
              </ul>
            )}
            {section.map && (
              <div style={{ marginTop: '1.25rem', position: 'relative', paddingBottom: '45%', minHeight: '260px', height: 0, overflow: 'hidden', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <iframe
                  src={`https://www.google.com/maps?q=${encodeURIComponent(section.map)}&output=embed`}
                  title={`Map: ${section.map}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                />
              </div>
            )}
          </section>
        ))}
        {data.sources && data.sources.length > 0 && (
          <section>
            <h2 style={{ ...h2Style, fontSize: '1.2rem' }}>Sources for the local information on this page</h2>
            <ul style={{ ...pStyle, fontSize: '0.9rem', paddingLeft: '1.25rem' }}>
              {data.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>
              ))}
            </ul>
            {data.updated && <p style={{ ...pStyle, fontSize: '0.85rem' }}>Local information last reviewed: {data.updated}</p>}
          </section>
        )}
      </div>
    </article>
  );
}

// Old "industrial-pipe-flange-manufacturer-in-<city>" URLs now land on Indian city pages,
// so those visitors get a short path to the flange and forged-fitting pages.
const FLANGE_LINKS = [
  ['Flanges', '/flanges/'],
  ['Forged fittings', '/forged-fittings/'],
  ['Stainless steel flanges', '/stainless-steel-flanges/'],
  ['Industrial flanges guide', '/blog/industrial-flanges-guide-types-faces-classes/'],
  ['ASME B16.11 fittings guide', '/blog/asme-b16-11-forged-fittings-guide/'],
  ['Weld neck flanges', '/flanges/weld-neck-flanges/'],
  ['Blind flanges', '/flanges/blind-flanges/'],
  ['Forged couplings', '/forged-fittings/coupling/'],
  ['Bull plugs', '/forged-fittings/bull-plug/'],
];

// What each standard covers (from the standards' published scopes); not a statement of stock.
const FLANGE_STANDARDS = [
  ['ASME B16.5', 'Pipe flanges and flanged fittings', 'NPS 1/2 to 24 (Class 2500: NPS 1/2 to 12)', 'Class 150, 300, 400, 600, 900, 1500, 2500'],
  ['ASME B16.47', 'Large-diameter flanges, Series A and B', 'Above NPS 24', 'Named with the series in the RFQ'],
  ['ASME B16.11', 'Forged socket weld and threaded fittings', 'NPS 1/8 to 4', 'Class 2000, 3000, 6000 (threaded); 3000, 6000, 9000 (socket weld)'],
  ['ASTM A182', 'Forged stainless and alloy flanges and fittings', 'Material standard', 'Grades such as F304L, F316L, F321'],
];

// The standards table goes only on the cities whose title leads with flanges (Search Console flange queries), so it is not repeated on every city page.
const FLANGE_FIRST = new Set(['Delhi', 'Indore', 'Ludhiana', 'Visakhapatnam', 'Patna', 'Bhopal', 'Hyderabad']);

export function CityFlangeLinks({ city }) {
  return (
    <section style={{ padding: '3rem 0', backgroundColor: 'var(--bg-dark-900)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container" style={{ maxWidth: '980px' }}>
        <h2 style={{ ...h2Style, fontSize: '1.5rem' }}>Flanges and Forged Fittings for {city}</h2>
        <p style={pStyle}>
          Besides electropolished tube, Sakshi Forge supplies forged flanges and forged fittings to {city} from
          Mumbai: weld neck, slip-on, blind and socket weld flanges, and socket weld and threaded fittings such as
          couplings, plugs and tees, in stainless steel and nickel-alloy grades. Each lot ships with an EN 10204 3.1
          certificate traced to heat number. For a quote within 30 minutes, send the size, pressure class, facing or
          end type, grade and quantity.
        </p>
        {FLANGE_FIRST.has(city) && <div style={{ overflowX: 'auto', marginBottom: '1.25rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
            <caption style={{ textAlign: 'left', ...pStyle, fontSize: '0.9rem', marginBottom: '0.5rem' }}>What each standard covers (name the one on your drawing)</caption>
            <thead>
              <tr>{['Standard', 'Covers', 'Size range', 'Classes'].map((h) => <th key={h} style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {FLANGE_STANDARDS.map((r) => (
                <tr key={r[0]}>{r.map((c) => <td key={c} style={{ padding: '0.5rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>}
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          {FLANGE_LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleLinkClick(e, href)} style={{ display: 'inline-block', padding: '0.45rem 0.9rem', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.9rem' }}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
