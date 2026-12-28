import { ArrowRight } from 'lucide-react';
import { handleLinkClick, navigate } from '../utils/router';
import { responsiveImg } from '../utils/imgSize';

// The product cards of one category: on its category page, and below a Batch 1 draft (DraftPage)
export default function CategoryProductGrid({ categoryName, products = [] }) {
  return (
    <section style={{ padding: '5rem 0', backgroundColor: 'var(--bg-dark-900)' }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: '3.5rem' }}>
          <h2>Available <span>{categoryName} Products</span></h2>
          <p>We supply a wide range of industrial configurations for this category. Click any product to check full technical specs and request a quote.</p>
          <div className="accent-line"></div>
        </div>

        {products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
            No products found in this category.
          </div>
        ) : (
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))',
              gap: '2.25rem'
            }}
          >
            {products.map((prod) => (
              <div 
                className="product-card" 
                key={prod['URL Slug']}
                style={{
                  backgroundColor: 'var(--bg-dark-800)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'var(--transition-smooth)',
                  cursor: 'pointer'
                }}
                onClick={(e) => {
                  if (e.target.tagName === 'A' || e.target.closest('a')) return;
                  navigate(`/${prod['URL Slug']}/`);
                }}
              >
                <div>
                  {prod.Image && (
                    <div style={{ width: '100%', aspectRatio: '3/2', overflow: 'hidden', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-dark-900)' }}>
                      <img loading="lazy" 
                        src={prod.Image} 
                        {...responsiveImg(prod.Image)}
                        alt={prod['Product Name']} 
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'contain', 
                          objectPosition: 'center',
                          transition: 'transform 0.5s ease' 
                        }}
                        className="product-card-image"
                        width={800}
                        height={600}
                      />
                    </div>
                  )}
                  <div style={{ padding: '2rem' }}>
                    <div 
                      style={{
                        backgroundColor: 'var(--primary-yellow-glow)',
                        color: 'var(--primary-yellow)',
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '4px',
                        marginBottom: '1rem',
                        textTransform: 'uppercase'
                      }}
                    >
                      {prod['Category']}
                    </div>

                    <h3 
                      style={{ 
                        fontSize: '1.25rem', 
                        fontWeight: '700', 
                        marginBottom: '0.75rem',
                        color: 'var(--text-primary)',
                        lineHeight: '1.3'
                      }}
                    >
                      {prod['Product Name']}
                    </h3>

                    <p 
                      style={{ 
                        color: 'var(--text-secondary)', 
                        fontSize: '0.9rem', 
                        lineHeight: '1.5',
                        marginBottom: '1.25rem',
                        display: '-webkit-box',
                        WebkitLineClamp: '3',
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {prod['Meta Description (<=160 chars)']}
                    </p>


                  </div>
                </div>

                <div style={{ padding: '0 2rem 2rem 2rem' }}>
                  <a 
                    href={`/${prod['URL Slug']}/`}
                    onClick={(e) => handleLinkClick(e, `/${prod['URL Slug']}/`)}
                    className="btn btn-outline"
                    style={{ width: '100%', padding: '0.65rem 0', display: 'flex', justifyContent: 'center' }}
                  >
                    View Specs & Details <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
