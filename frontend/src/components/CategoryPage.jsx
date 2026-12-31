import React, { useMemo } from 'react';
import { ArrowRight, ArrowLeftRight, ChevronRight, FileText } from 'lucide-react';
import { handleLinkClick, withSlash } from '../utils/router';
import { PRIORITY_30_CITIES } from '../data/priorityCities';
import { CATEGORY_GUIDES } from '../data/categoryGuides.js';
import CategoryGuide from './CategoryGuide';
import CategoryProductGrid from './CategoryProductGrid';
import ProcessVideo from './ProcessVideo';
import { EP_PROCESS_VIDEO } from '../data/videos';

// `products` (this category's products) and `crossLinkSlugs` (tag -> product slug) are
// resolved at build time by utils/categoryProducts.js, so the page ships without the catalogue.
export default function CategoryPage({ category, products: filteredProducts = [], crossLinkSlugs = {}, onEnquireClick }) {

  // Parse cross-links
  const crossLinks = useMemo(() => {
    const raw = category['Key Sub-Products to Cross-Link'];
    if (!raw) return [];
    return raw.split('|').map((item) => item.trim()).filter(Boolean);
  }, [category]);

  return (
    <div className="category-page-wrapper" style={{ backgroundColor: 'var(--bg-dark-900)', color: 'var(--text-primary)', paddingTop: '5.5rem' }}>
      {/* 1. Category Hero Banner */}
      <section 
        className="category-hero" 
        style={{ 
          background: 'linear-gradient(rgba(11, 12, 16, 0.8), rgba(18, 21, 28, 0.95)), url("/hero_forge.webp")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '4.5rem 0 4rem 0',
          borderBottom: '1px solid var(--border-color)',
          position: 'relative'
        }}
      >
        <div className="container">
          {/* Breadcrumbs */}
          <div className="crumbs" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              color: 'var(--text-secondary)', 
              fontSize: '0.85rem', 
              marginBottom: '2rem' 
            }}
          >
            <a href="/" onClick={(e) => handleLinkClick(e, '/')} style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Home</a>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--primary-yellow)' }}>{category['Parent Category']}</span>
          </div>

          <span 
            className="hero-tag" 
            style={{ 
              backgroundColor: 'var(--primary-yellow-glow)', 
              color: 'var(--primary-yellow)',
              border: '1px solid var(--primary-yellow-solid-glow)',
              padding: '0.35rem 0.85rem',
              borderRadius: '50px',
              fontSize: '0.8rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              display: 'inline-block',
              marginBottom: '1rem'
            }}
          >
            {category['Primary KW']}
          </span>

          <h1 
            style={{ 
              fontSize: '2.5rem', 
              fontWeight: '800', 
              marginBottom: '1.25rem', 
              lineHeight: '1.2',
              color: 'var(--text-primary)'
            }}
          >
            {category['Category H1']}
          </h1>

          <p 
            style={{ 
              color: 'var(--text-secondary)', 
              maxWidth: '800px', 
              fontSize: '1.1rem', 
              lineHeight: '1.6', 
              marginBottom: '0' 
            }}
          >
            {category['Category Intro'] || category['Category Meta Description']}
          </p>
        </div>
      </section>

      {/* 2. Products Grid */}
      <CategoryProductGrid categoryName={category['Parent Category']} products={filteredProducts} />

      {EP_PROCESS_VIDEO.pages.includes(`/${category['Category Slug']}/`) && (
        <section style={{ padding: '4.5rem 0 1.5rem', backgroundColor: 'var(--bg-dark-900)', borderTop: '1px solid var(--border-color)' }}>
          <div className="container" style={{ maxWidth: '900px' }}><ProcessVideo /></div>
        </section>
      )}

      {CATEGORY_GUIDES[category['Category Slug']] && <CategoryGuide guide={CATEGORY_GUIDES[category['Category Slug']]} />}

      {/* 3. Cross-Linking & Sub-Products Tags */}
      {crossLinks.length > 0 && (
        <section style={{ padding: '4rem 0', backgroundColor: 'var(--bg-dark-800)', borderTop: '1px solid var(--border-color)' }}>
          <div className="container">
            <h3 
              style={{ 
                fontSize: '1.2rem', 
                fontWeight: '600', 
                color: 'var(--text-primary)', 
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <ArrowLeftRight size={18} style={{ color: 'var(--primary-yellow)' }} /> Related Sub-Products & Grades
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {crossLinks.map((tag, index) => {
                // Check if this tag matches any product slug or name to link to it
                // We'll search if tag is a product name
                const matchingProd = crossLinkSlugs[tag] ? { 'URL Slug': crossLinkSlugs[tag] } : null;
                
                if (matchingProd) {
                  return (
                    <a
                      key={index}
                      href={`/${matchingProd['URL Slug']}/`}
                      onClick={(e) => handleLinkClick(e, `/${matchingProd['URL Slug']}/`)}
                      style={{
                        backgroundColor: 'var(--bg-dark-700)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-primary)',
                        padding: '0.4rem 0.85rem',
                        borderRadius: '4px',
                        fontSize: '0.85rem',
                        textDecoration: 'none',
                        transition: 'var(--transition-fast)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--primary-yellow)';
                        e.currentTarget.style.color = 'var(--primary-yellow)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.color = 'var(--text-primary)';
                      }}
                    >
                      {tag}
                    </a>
                  );
                } else {
                  return (
                    <span
                      key={index}
                      style={{
                        backgroundColor: 'var(--bg-dark-700)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-secondary)',
                        padding: '0.4rem 0.85rem',
                        borderRadius: '4px',
                        fontSize: '0.85rem'
                      }}
                    >
                      {tag}
                    </span>
                  );
                }
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3.5 Priority Industrial Cities Linking Map */}
      <section style={{ padding: '3.5rem 0', backgroundColor: 'var(--bg-dark-800)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ marginBottom: '1.75rem' }}>
            <span style={{ color: 'var(--primary-yellow)', fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Pan-India Supply Network
            </span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '750', marginTop: '0.35rem', color: '#fff' }}>
              Supply to 30 Major Industrial Hubs
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
              Sakshi Forge is based in Mumbai and dispatches electropolished stainless steel pipes, fittings and flanges directly to engineering and process plants across India:
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(170px, 100%), 1fr))', gap: '0.75rem' }}>
            {PRIORITY_30_CITIES.map((c) => (
              <a
                key={c.slug}
                href={`/market-area/${c.slug}/`}
                onClick={(e) => handleLinkClick(e, `/market-area/${c.slug}/`)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--bg-dark-900)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  padding: '0.65rem 0.9rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.82rem',
                  fontWeight: '600',
                  transition: 'var(--transition-fast)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary-yellow)';
                  e.currentTarget.style.color = 'var(--primary-yellow)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <span>{c.name}</span>
                <ChevronRight size={13} style={{ color: 'var(--primary-yellow)' }} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RFQ Category CTA */}
       <section className="cta-sec section-padding" style={{ borderTop: '1px solid var(--border-color)' }}>
         <div className="container">
           <div className="cta-grid">
             <div className="cta-left">
               <h2>Request Quote for <span>{category['Parent Category']}</span></h2>
               <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
                 Send your sizes, grade and quantity. We reply with a quote within 30 minutes, 24×7, and confirm dispatch and transit in writing.
               </p>
             </div>
             <div className="cta-btn-wrap">
               <button 
                 onClick={() => onEnquireClick(category['Parent Category'])} 
                 className="btn btn-primary btn-lg"
               >
                 Request RFQ <ArrowRight size={18} />
               </button>
             </div>
           </div>
         </div>
       </section>
    </div>
  );
}
