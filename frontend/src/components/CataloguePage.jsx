import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, ArrowRight, BookOpen, Layers } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';
import CategoryGuide from './CategoryGuide';
import { CATALOGUE_GUIDE, CATALOGUE_CRUMBS, CATALOGUE_PDF as PDF } from '../data/catalogueGuide';
import { handleLinkClick } from '../utils/router';

// The PDF is made by seo-autoresearch/scripts/catalogue-pdf.cjs; the text below describes it, so update both together.

const parts = [
  { title: 'Products, standards and grades', page: 'Page 1', details: 'Six electropolished product lines in one table: sanitary tube, instrument tube, welded tube for heat exchangers, process pipe, acid and chloride service, and fittings. Each row gives the governing standard, the grades and the finish options, and links to the product page on this site.' },
  { title: 'Finishes we quote', page: 'Page 1', details: 'The two ASME BPE designations we supply, SF1 mechanically polished (Ra 0.51 µm / 20 µin maximum) and SF4 electropolished (Ra 0.38 µm / 15 µin maximum), and how a stated maximum Ra is used for ASTM A312 pipe, where ASME BPE designations are not used.' },
  { title: 'Documents with every order', page: 'Page 1', details: 'EN 10204 3.1 certificate traced to the heat number of each length, chemical analysis by a NABL-accredited laboratory, PMI on every length and an internal Ra report for each electropolished lot, issued under our ISO 9001:2015 quality system.' },
  { title: 'Standard sizes', page: 'Page 2', details: 'ASME BPE tube from 1/4 in to 6 in OD with wall, ID and mass per metre, and ASME B36.19M pipe from NPS 1/4 to 12 in schedules 5S, 10S, 40S and 80S. These are standard dimension series, not a stock list.' },
  { title: 'What to include in your enquiry', page: 'Page 3', details: 'Five points that let us quote in one pass: standard and grade, sizes and metres, ID and OD finish, extra tests and certificate type, and delivery location. Our address, phone and email follow.' },
];

const linkStyle = { color: 'var(--primary-yellow)', fontWeight: '600' };

export default function CataloguePage({ onEnquireClick }) {
  const [downloadRequested, setDownloadRequested] = useState(false);

  return (
    <div style={{ backgroundColor: 'var(--bg-dark-900)', color: 'var(--text-primary)', paddingBottom: '5rem', paddingTop: '5.5rem' }}>
      <Breadcrumbs items={CATALOGUE_CRUMBS} />

      <section style={{
        background: 'linear-gradient(rgba(11, 12, 16, 0.85), rgba(18, 21, 28, 0.95)), url("/hero_forge.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '4rem 0 3rem 0',
        borderBottom: '1px solid var(--border-color)',
        textAlign: 'center'
      }}>
        <div className="container">
          <span style={{
            backgroundColor: 'var(--primary-yellow-glow)',
            color: 'var(--primary-yellow)',
            border: '1px solid var(--primary-yellow-solid-glow)',
            fontSize: '0.8rem',
            fontWeight: '700',
            padding: '0.4rem 1rem',
            borderRadius: '50px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            PDF specification sheet
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '1rem 0', lineHeight: '1.2' }}>
            Electropolished Pipe and Tube <span>Catalogue (PDF)</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '750px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            A three-page sheet for buyers and engineers who need the electropolished stainless steel range on paper: what we quote, to which standard and finish, the documents that come with it, the standard size tables and the details we need to price your order.
          </p>
        </div>
      </section>

      {/* Main Download Card */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <div style={{
            backgroundColor: 'var(--bg-dark-800)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            padding: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
            gap: '2.5rem',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-yellow)', fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                <BookOpen size={18} /> PDF · 3 pages · A4 · November 2026 edition
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', lineHeight: '1.3', marginBottom: '1rem' }}>
                Electropolished Pipes and Tubes: Product and Specification Sheet
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {[
                  'ASTM A270, A269, A249, A312 and ASME BPE products in 304/304L and 316/316L, with 904L supplied electropolished',
                  'SF1 and SF4 finish limits in µm and µin',
                  'EN 10204 3.1, PMI and Ra report with every order',
                  'Tube OD and pipe schedule tables with mass per metre',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.925rem' }}>
                    <CheckCircle2 size={16} style={{ color: '#4ade80', flexShrink: 0, marginTop: '0.2rem' }} /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ backgroundColor: 'var(--bg-dark-900)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <FileText size={48} style={{ color: 'var(--primary-yellow)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Download the PDF</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Free download • No registration required
              </p>

              <a
                href={PDF}
                download
                onClick={() => setDownloadRequested(true)}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', justifyContent: 'center', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Download size={18} /> Download the PDF
              </a>

              {downloadRequested && (
                <div style={{ marginTop: '1rem', color: '#4ade80', fontSize: '0.85rem', fontWeight: '600' }}>
                  Download started. If nothing appears, <a href={PDF} target="_blank" rel="noopener" style={{ color: '#4ade80', textDecoration: 'underline' }}>open the PDF in a new tab</a>.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What each part of the PDF covers */}
      <section style={{ padding: '3.5rem 0', backgroundColor: 'var(--bg-dark-800)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '2.5rem', textAlign: 'center' }}>
            What Each Part of the Sheet Covers
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '1.5rem' }}>
            {parts.map((c) => (
              <div key={c.title} style={{ backgroundColor: 'var(--bg-dark-900)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <Layers size={20} style={{ color: 'var(--primary-yellow)' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary-yellow)', fontWeight: '700', backgroundColor: 'rgba(255,180,0,0.1)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                    {c.page}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.5rem' }}>{c.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
                  {c.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CategoryGuide guide={CATALOGUE_GUIDE} />

      {/* Scope of the sheet and where the rest lives */}
      <section style={{ padding: '3.5rem 0' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '700', marginBottom: '1rem' }}>Other Products and the Full Size Tables</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1rem' }}>
            The sheet covers electropolished pipes and tubes and the fittings made to match them. For flanges, bars or any other product on this site, send your specification through the <a href="/contact-us/" onClick={(e) => handleLinkClick(e, '/contact-us/')} style={linkStyle}>contact page</a> and we reply with a quotation within 30 minutes of a complete enquiry.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
            The full tube and pipe tables, with the method behind the weights, are on the <a href="/resources/ep-pipe-size-chart/" onClick={(e) => handleLinkClick(e, '/resources/ep-pipe-size-chart/')} style={linkStyle}>EP pipe size chart</a>.
          </p>
          <button onClick={() => onEnquireClick('Catalogue Page Quote')} className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            Request a Quote <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
