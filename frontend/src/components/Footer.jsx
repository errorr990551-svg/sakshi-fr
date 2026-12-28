import React from 'react';
import { Mail, Phone, MapPin, Globe, Lock } from 'lucide-react';
import { handleLinkClick } from '../utils/router';
import { ADDRESS_LINE } from '../data/business.js';

export default function Footer({ onNavigate, onEnquireClick, hasUnlockedContact = false, onShowContactDetails }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-sec">
      <div className="container">
        <div className="footer-top">

          <div className="footer-about">
            <a
              href="/"
              className="logo-link"
              style={{ marginBottom: '0.5rem' }}
              onClick={(e) => handleLinkClick(e, '/')}
            >
              <div className="logo-icon-wrap">SF</div>
              <span className="logo-text">Sakshi <span>Forge</span></span>
            </a>
            <p>
              Sakshi Forge is an ISO 9001:2015 certified manufacturer of electropolished pipes, industrial flanges, forged fittings, round bars and stainless steel components in Mumbai, India. We supply 100% PMI-tested material with EN 10204 3.1 MTCs across India, and quote for delivery abroad.
            </p>

            {hasUnlockedContact ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                  <Phone size={16} className="infra-feature-icon" />
                  <span style={{ fontSize: '0.9rem' }}>
                    <a href="tel:+918291366340" style={{ color: 'inherit', textDecoration: 'none' }}>+91 82913 66340</a>
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                  <Mail size={16} className="infra-feature-icon" />
                  <span style={{ fontSize: '0.9rem' }}>
                    <a href="mailto:info@steelmanufacturer.in" style={{ color: 'inherit', textDecoration: 'none' }}>info@steelmanufacturer.in</a><br />
                    <a href="mailto:sakshiforge1737@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>sakshiforge1737@gmail.com</a>
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                  <MapPin size={16} className="infra-feature-icon" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <span style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                    <strong>Office Address:</strong><br />
                    {ADDRESS_LINE}
                  </span>
                </div>
              </div>
            ) : (
              <div style={{ marginTop: '1rem' }}>
                <button
                  onClick={onShowContactDetails}
                  className="btn btn-primary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.8rem 1.4rem',
                    fontSize: '0.85rem',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    boxShadow: '0 4px 15px rgba(255, 193, 7, 0.2)'
                  }}
                >
                  <Phone size={16} /> Show Contact Details
                </button>
              </div>
            )}
          </div>

          {/* Quick Links (Header pages + Market Area) */}
          <div className="footer-col">
            <h2>Quick Links</h2>
            <ul className="footer-links">
              <li><a href="/" onClick={(e) => handleLinkClick(e, '/')}>Home</a></li>
              <li><a href="/products/" onClick={(e) => handleLinkClick(e, '/products/')}>Products Range</a></li>
              <li><a href="/forged-fittings/" onClick={(e) => handleLinkClick(e, '/forged-fittings/')}>Forged Fittings</a></li>
              <li><a href="/stainless-steel-pipe/" onClick={(e) => handleLinkClick(e, '/stainless-steel-pipe/')}>Stainless Steel Pipes</a></li>
              <li><a href="/ss-347-stainless-steel-coil-2/" onClick={(e) => handleLinkClick(e, '/ss-347-stainless-steel-coil-2/')}>SS 347 Coils</a></li>
              <li><a href="/blog/" onClick={(e) => handleLinkClick(e, '/blog/')}>Technical Blogs</a></li>
              <li><a href="/about-us/" onClick={(e) => handleLinkClick(e, '/about-us/')}>About Sakshi Forge</a></li>
              <li><a href="/gallery/" onClick={(e) => handleLinkClick(e, '/gallery/')}>Facility Gallery</a></li>
              <li><a href="/quality-assurance/" onClick={(e) => handleLinkClick(e, '/quality-assurance/')}>Quality Assurance</a></li>
              <li><a href="/weight-calculator/" onClick={(e) => handleLinkClick(e, '/weight-calculator/')}>Weight Calculator</a></li>
              <li><a href="/procurement-tools/" onClick={(e) => handleLinkClick(e, '/procurement-tools/')}>Procurement Tools</a></li>
              <li><a href="/market-area/" onClick={(e) => handleLinkClick(e, '/market-area/')} style={{ color: 'var(--primary-yellow)', fontWeight: '700' }}>Market Area Directory</a></li>
              <li><a href="/contact-us/" onClick={(e) => handleLinkClick(e, '/contact-us/')}>Contact Us</a></li>
            </ul>
          </div>

          {/* Engineering Tools & Company */}
          <div className="footer-col">
            <h2>Tools & Company</h2>
            <ul className="footer-links">
              <li><a href="/blog/" onClick={(e) => handleLinkClick(e, '/blog/')} style={{ color: 'var(--primary-yellow)', fontWeight: '700' }}>EP Pipes &amp; Steel Blogs →</a></li>
              <li><a href="/flange-dimension-chart/" onClick={(e) => handleLinkClick(e, '/flange-dimension-chart/')}>Flange Dimension Chart</a></li>
              <li><a href="/flange-weight-chart/" onClick={(e) => handleLinkClick(e, '/flange-weight-chart/')}>Flange Weight Chart</a></li>
              <li><a href="/flange-bolt-chart/" onClick={(e) => handleLinkClick(e, '/flange-bolt-chart/')}>Flange Bolt Chart</a></li>
              <li><a href="/pipe-schedule-chart/" onClick={(e) => handleLinkClick(e, '/pipe-schedule-chart/')}>Pipe Schedule Chart</a></li>
              <li><a href="/catalogue/" onClick={(e) => handleLinkClick(e, '/catalogue/')}>Download Catalogue PDF</a></li>
              <li><a href="/team/" onClick={(e) => handleLinkClick(e, '/team/')}>Leadership & QA Team</a></li>
              <li><a href="/clients/" onClick={(e) => handleLinkClick(e, '/clients/')}>Our Clients & Industries</a></li>
              <li><a href="/case-studies/" onClick={(e) => handleLinkClick(e, '/case-studies/')}>EP Case Studies by Industry</a></li>
            </ul>
          </div>

          {/* Grades, Standards & Export */}
          <div className="footer-col">
            <h2>Grades, Standards & Export</h2>
            <ul className="footer-links">
              <li><a href="/astm-a270-electropolished-tubes/" onClick={(e) => handleLinkClick(e, '/astm-a270-electropolished-tubes/')}>ASTM A270 Electropolished Tubes</a></li>
              <li><a href="/super-duplex-2507-products/" onClick={(e) => handleLinkClick(e, '/super-duplex-2507-products/')}>Super Duplex 2507 Products</a></li>
              <li><a href="/inconel-625-flanges/" onClick={(e) => handleLinkClick(e, '/inconel-625-flanges/')}>Inconel 625 Flanges</a></li>
              <li><a href="/astm-a105-flanges/" onClick={(e) => handleLinkClick(e, '/astm-a105-flanges/')}>ASTM A105 Flanges</a></li>
              <li><a href="/stainless-steel-flanges/" onClick={(e) => handleLinkClick(e, '/stainless-steel-flanges/')}>Stainless Steel Flanges</a></li>
              <li><a href="/stainless-steel-flanges-with-hub/" onClick={(e) => handleLinkClick(e, '/stainless-steel-flanges-with-hub/')}>SS Flanges with Hub</a></li>
              <li><a href="/316ti-stainless-steel-seamless-pipe/" onClick={(e) => handleLinkClick(e, '/316ti-stainless-steel-seamless-pipe/')}>316Ti Seamless Pipes</a></li>
              <li><a href="/sheets-plates-coils/" onClick={(e) => handleLinkClick(e, '/sheets-plates-coils/')}>Sheets, Plates & Coils</a></li>
              <li><a href="/flange-exporter-usa/" onClick={(e) => handleLinkClick(e, '/flange-exporter-usa/')}>Flange Exporter to USA</a></li>
              <li><a href="/flange-supplier-uae/" onClick={(e) => handleLinkClick(e, '/flange-supplier-uae/')}>Flange Supplier to UAE</a></li>
              <li><a href="/flange-supplier-saudi-arabia/" onClick={(e) => handleLinkClick(e, '/flange-supplier-saudi-arabia/')}>Flange Supplier to Saudi Arabia</a></li>
            </ul>
          </div>



        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Sakshi Forge. All Rights Reserved. Manufactured in India.</p>
          <div className="footer-bottom-links">
            <a href="/sitemap/" onClick={(e) => handleLinkClick(e, '/sitemap/')}>Sitemap</a>
            <a href="/privacy-policy/" onClick={(e) => handleLinkClick(e, '/privacy-policy/')}>Privacy Policy</a>
            <a href="/terms-and-conditions/" onClick={(e) => handleLinkClick(e, '/terms-and-conditions/')}>Terms & Conditions</a>
          </div>
        </div>

        <div className="footer-signature-wrap" style={{ textAlign: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
          <p className="site-credit" style={{ fontSize: '0.82rem', color: '#94a3b8', margin: 0 }}>
            Designed and Promoted by <a href="https://errorr.in/" rel="nofollow noopener noreferrer" target="_blank" style={{ color: 'var(--primary-yellow)', fontWeight: '700', textDecoration: 'none' }}>errorr.in</a> • Best Digital Marketing Company in India
          </p>
        </div>
      </div>
    </footer>
  );
}
