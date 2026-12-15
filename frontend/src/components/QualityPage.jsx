import React from 'react';
import { ShieldCheck, CheckCircle, FileText, Users } from 'lucide-react';
import { QUALITY_CHECKS, RECEIVING_CHECKS, QUALITY_FAQS } from '../data/qualityPage';
import { handleLinkClick } from '../utils/router';

export default function QualityPage({ onEnquireClick }) {
  return (
    <div className="quality-page-wrapper" style={{ backgroundColor: 'var(--bg-dark-900)', color: 'var(--text-primary)', paddingBottom: '6rem', paddingTop: '5.5rem' }}>
      
      {/* Hero Header */}
      <section style={{ 
        background: 'linear-gradient(rgba(11, 12, 16, 0.8), rgba(18, 21, 28, 0.95)), url("/hero_forge.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '5rem 0 3rem 0',
        borderBottom: '1px solid var(--border-color)',
        textAlign: 'center'
      }}>
        <div className="container">
          <span style={{ 
            backgroundColor: 'var(--primary-yellow-glow)', 
            color: 'var(--primary-yellow)', 
            border: '1px solid var(--primary-yellow-solid-glow)',
            display: 'inline-block',
            fontSize: '0.75rem',
            fontWeight: '700',
            padding: '0.35rem 0.85rem',
            borderRadius: '50px',
            marginBottom: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Quality Management
          </span>
          <h1 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.2' }}>
            Quality Assurance: <span>3.1 Certificates, PMI and Ra Reports</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.6' }}>
            Every lot from Sakshi Forge, Mumbai, ships with an EN 10204 3.1 certificate traced to the heat number. Every length is PMI checked, and every electropolished lot carries its Ra report. ISO 9001:2015.
          </p>
        </div>
      </section>

      {/* Trust Blocks */}
      <section style={{ padding: '4rem 0 2rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '2rem' }}>
            
            <div style={{ backgroundColor: 'var(--bg-dark-800)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '2rem' }}>
              <FileText size={32} style={{ color: 'var(--primary-yellow)', marginBottom: '1rem' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.75rem' }}>EN 10204 3.1 Traceability</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Every lot carries an EN 10204 3.1 certificate showing the heat number, chemistry and mechanical results against the specification on your order.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--bg-dark-800)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '2rem' }}>
              <ShieldCheck size={32} style={{ color: 'var(--primary-yellow)', marginBottom: '1rem' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.75rem' }}>NABL-Accredited Lab Analysis</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Chemical analysis is done in a NABL-accredited laboratory, and the quality system runs to ISO 9001:2015.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--bg-dark-800)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '2rem' }}>
              <Users size={32} style={{ color: 'var(--primary-yellow)', marginBottom: '1rem' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.75rem' }}>PMI &amp; Ra Reports</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Every length is PMI-checked, and every electropolished lot ships with an internal Ra report and an EN 10204 3.1 certificate traced to the heat number.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* NDT / testing table */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '3rem' }}>
            <h2>What Is Checked <span>on Every Order</span></h2>
            <p>Five checks that apply to every order, and the document you receive for each.</p>
            <div className="accent-line"></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '2rem' }}>
            {QUALITY_CHECKS.map((t, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1rem', backgroundColor: 'var(--bg-dark-800)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.5rem' }}>
                <CheckCircle size={20} style={{ color: 'var(--primary-yellow)', flexShrink: 0, marginTop: '0.15rem' }} />
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>{t.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.5' }}>{t.desc}</p>
                  {t.link && <a href={t.link.href} onClick={(e) => handleLinkClick(e, t.link.href)} style={{ color: 'var(--primary-yellow)', fontSize: '0.85rem' }}>{t.link.label} →</a>}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <button onClick={() => onEnquireClick('Quality Assurance Enquiry')} className="btn btn-primary btn-lg">
              Request a Quotation <FileText size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          </div>
        </div>
      </section>

      <section style={{ padding: '2rem 0' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <h2>What to Check When the Material Arrives</h2>
          <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            {RECEIVING_CHECKS.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
          <h2 style={{ marginTop: '2.5rem' }}>Quality Questions Buyers Ask</h2>
          {QUALITY_FAQS.map((f, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700' }}>{f.q}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
