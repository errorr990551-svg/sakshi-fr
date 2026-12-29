import { ArrowRight } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';
import CategoryGuide from './CategoryGuide';

// Frame of the chart pages: breadcrumb, heading with the short answer, the page's own tool (children), guide, quote button
export default function ChartPage({ crumbs, h1, desc, cta, guide, children, onEnquireClick }) {
  return (
    <div style={{ backgroundColor: 'var(--bg-dark-900)', color: 'var(--text-primary)', paddingBottom: '5rem', paddingTop: '5.5rem' }}>
      <Breadcrumbs items={crumbs} />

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
            Technical Sizing Chart
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '1rem 0', lineHeight: '1.2' }}>
            {h1}
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '750px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            {desc}
          </p>
        </div>
      </section>

      {children && <div className="container" style={{ maxWidth: '900px', paddingTop: '0.5rem' }}>{children}</div>}

      <CategoryGuide guide={guide} />

      <section style={{ padding: '0 0 1rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button onClick={() => onEnquireClick(`${crumbs[crumbs.length - 1].name} enquiry`)} className="btn btn-primary btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              {cta} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
