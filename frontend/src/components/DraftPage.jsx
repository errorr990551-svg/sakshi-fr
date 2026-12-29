import { Fragment } from 'react';
import Breadcrumbs from './Breadcrumbs';
import RfqForm from './RfqForm';
import ProcessVideo from './ProcessVideo';
import CategoryProductGrid from './CategoryProductGrid';
import { EP_PROCESS_VIDEO } from '../data/videos';
import { draftToHtml, draftH1 } from '../utils/draftMarkdown';

// Batch 1 pages (src/data/batch1Pages.js): the owner-reviewed draft exactly as written, its quote form,
// then what the page already had besides its copy (the EP process video, a category's product cards).
// `inserts` (FlangeDimensionPage) puts extra blocks before the draft's "## heading" of the same name; `end` follows the text.
export default function DraftPage({ page, products = [], categoryName = '', inserts = null, end = null }) {
  const article = { className: 'container blog-content-body draft-body', style: { maxWidth: '960px' } };
  return (
    <div style={{ backgroundColor: 'var(--bg-dark-900)', color: 'var(--text-primary)', paddingTop: '5.5rem' }}>
      <Breadcrumbs items={page.crumbs} />
      <section style={{ padding: '2rem 0 1rem' }}>
        {!inserts ? <article {...article} dangerouslySetInnerHTML={{ __html: draftToHtml(page.md) }} /> : (
          <article {...article}>
            {page.md.split(/^(?=## )/m).map((part) => {
              const heading = part.match(/^#+ (.+)/)[1].trim();
              return <Fragment key={heading}>{inserts[heading]}<div dangerouslySetInnerHTML={{ __html: draftToHtml(part, { compact: true }) }} /></Fragment>;
            })}
            {end}
          </article>
        )}
      </section>
      <section id="quote-form" aria-label="Quote form" style={{ padding: '0 0 4rem' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <div style={{ backgroundColor: 'var(--bg-dark-800)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem' }}>
            <RfqForm formType="page_rfq" product={draftH1(page.md)} />
          </div>
        </div>
      </section>
      {EP_PROCESS_VIDEO.pages.includes(page.url) && (
        <section style={{ padding: '4rem 0 1.5rem', borderTop: '1px solid var(--border-color)' }}>
          <div className="container" style={{ maxWidth: '900px' }}><ProcessVideo /></div>
        </section>
      )}
      {products.length > 0 && <CategoryProductGrid categoryName={categoryName} products={products} />}
    </div>
  );
}
