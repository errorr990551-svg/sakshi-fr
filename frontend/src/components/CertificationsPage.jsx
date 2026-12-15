import React from 'react';
import { Award, ShieldCheck, FileCheck, FlaskConical } from 'lucide-react';
import { CERT_FAQS } from '../data/trustPages';
import { handleLinkClick } from '../utils/router';

export default function CertificationsPage() {
  const certifications = [
    { icon: <Award size={36} />, name: 'ISO 9001:2015 Certification', body: 'Our quality management system is certified to ISO 9001:2015.' },
    { icon: <FileCheck size={36} />, name: 'EN 10204 3.1 Certificate and Test Documents', body: 'Paperwork that travels with each order, so your QA team can check it: the 3.1 certificate under EN 10204, whose heat number you can match against the marking on the pipe; a PMI (positive material identification) result for every single length; and a surface roughness (Ra) report for every electropolished lot.' },
    { icon: <ShieldCheck size={36} />, name: 'Product Standards We Supply To', body: 'Your drawing or RFQ names a product standard, and we quote against it: ASTM A270, A269, A249 or A312 for electropolished pipe and tube, with the ASME BPE finish set at SF1 or SF4; ASME B16.5 for flanges; ASME B16.11 for forged fittings. A standard sets how the material is made and tested. It is not a certificate issued to our company.' },
    { icon: <FlaskConical size={36} />, name: 'NABL-Accredited Lab Chemical Analysis', body: 'The chemistry reported on our 3.1 certificates comes from a NABL-accredited laboratory, so the numbers your QA team files are from an accredited test.' }
  ];

  return (
    <div className="certifications-page-wrapper" style={{ backgroundColor: 'var(--bg-dark-900)', color: 'var(--text-primary)', paddingBottom: '6rem', paddingTop: '5.5rem' }}>
      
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
            Compliance & Auditing
          </span>
          <h1 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.2' }}>
            Certifications: <span>ISO 9001:2015, NABL Lab Analysis and 3.1 Certificates</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.6' }}>
            Our one company certification is ISO 9001:2015. Everything else on this page is a document that comes with the material, or a published standard the material is supplied to.
          </p>
        </div>
      </section>

      {/* Grid List */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {certifications.map((c, idx) => (
              <div key={idx} style={{ 
                display: 'flex', 
                gap: '1.5rem', 
                backgroundColor: 'var(--bg-dark-800)', 
                border: '1px solid var(--border-color)', 
                borderRadius: '8px', 
                padding: '2.25rem',
                alignItems: 'center'
              }}>
                <div style={{ color: 'var(--primary-yellow)', flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.3rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{c.name}</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 0 2rem' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <h2>Certification Questions Buyers Ask</h2>
          {CERT_FAQS.map((f, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700' }}>{f.q}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>{f.a}</p>
            </div>
          ))}
          <p style={{ color: 'var(--text-secondary)', marginTop: '1.5rem' }}>
            What is checked on each order is set out on the <a href="/quality-assurance/" onClick={(e) => handleLinkClick(e, '/quality-assurance/')} style={{ color: 'var(--primary-yellow)' }}>quality assurance page</a>, and how to read the certificate is explained in our <a href="/en-10204-31-mtc/" onClick={(e) => handleLinkClick(e, '/en-10204-31-mtc/')} style={{ color: 'var(--primary-yellow)' }}>EN 10204 3.1 guide</a>.
          </p>
        </div>
      </section>

    </div>
  );
}
