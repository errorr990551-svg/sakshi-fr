import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import EPRelatedLinks from './components/EPRelatedLinks';
import CityDeepContent, { CityFlangeLinks } from './components/CityDeepContent';
import ProductModal from './components/ProductModal';
import EnquiryModal from './components/EnquiryModal';
import { ArrowRight } from 'lucide-react';
import { REDIRECTED_PATHS } from './data/redirects';
import { navigate } from './utils/router';
import { loadVisit, saveVisit, popupDue, countPopupShown, cameFromSite, visitorIsBusy } from './utils/enquiryPopup';

// `route` ({ type, data, ... }) comes from routes.js: resolved at build time and embedded in
// each prerendered page. `Page` is that route type's component (see pages.js).
function App({ path, route, Page }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState('');
  const [enquiryCustomTitle, setEnquiryCustomTitle] = useState('');
  const [enquiryPrefill, setEnquiryPrefill] = useState(null);
  // Start locked so the first client render matches the prerendered HTML (no hydration
  // mismatch), then read the visitor's saved unlock after hydration.
  const [hasUnlockedContact, setHasUnlockedContact] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem('contactDetailsUnlocked') === 'true') setHasUnlockedContact(true);
    } catch { /* storage blocked: stay locked */ }
  }, []);
  const currentPath = path;
  const resolvedRoute = route;

  const handleOpenContactDetailsForm = () => {
    if (hasUnlockedContact) return;
    setEnquiryCustomTitle('Fill details to get email & phone number');
    setPreselectedProduct('');
    setEnquiryPrefill(null);
    setIsEnquiryOpen(true);
  };

  // prefill: what the visitor already typed in an on-page form ({ name, phone, message })
  const handleOpenEnquiry = (productName = '', prefill = null) => {
    setEnquiryCustomTitle('');
    setPreselectedProduct(typeof productName === 'string' ? productName : '');
    setEnquiryPrefill(prefill && typeof prefill === 'object' && !prefill.nativeEvent ? prefill : null);
    setIsEnquiryOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsEnquiryOpen(false);
    setEnquiryCustomTitle('');
  };

  // Automatic enquiry popup: at once on the first page of a visit, once more after 2 minutes on the
  // site, then no more (rules in utils/enquiryPopup.js). Only time with a page in view counts, so a
  // page opened in a background tab opens it when the visitor switches to that tab.
  const enquiryOpen = useRef(false);
  useEffect(() => {
    enquiryOpen.current = isEnquiryOpen;
    if (isEnquiryOpen) countPopupShown(); // by the timer or by a button
  }, [isEnquiryOpen]);
  useEffect(() => {
    let counted = 0; // when this page's time on the site was last added (ms)
    let firstLook = true;
    const step = () => {
      if (document.hidden) { counted = 0; return; }
      const now = Date.now();
      const visit = loadVisit(now);
      if (!visit) { // storage blocked: open once, on a page not reached from another page of the site
        if (firstLook && !cameFromSite()) { enquiryOpen.current = true; setIsEnquiryOpen(true); }
        firstLook = false;
        return;
      }
      if (counted && !enquiryOpen.current) visit.seconds += Math.min(now - counted, 2000) / 1000;
      counted = now;
      visit.last = now;
      saveVisit(visit);
      if (!enquiryOpen.current && popupDue(visit) && !visitorIsBusy()) { enquiryOpen.current = true; setIsEnquiryOpen(true); }
    };
    step();
    const timer = setInterval(step, 1000);
    document.addEventListener('visibilitychange', step);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', step); };
  }, []);

  // Every URL is a prerendered page, so links load the next page. A history entry with a
  // different path (pushed by older code) is shown by loading that page.
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname !== currentPath) window.location.reload();
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentPath]);

  // Unknown URLs get the 404 page: send stray, merged and legacy URLs on to the right page
  useEffect(() => {
    if (resolvedRoute.type !== '404') return;
    const clean = currentPath.split('?')[0].split('#')[0];

    if (clean === '/sitemap.xml') {
      window.location.replace('/sitemap.xml');
      return;
    }
    if (['/robots', '/robots.txt', '/robts', '/robts.txt'].includes(clean)) {
      window.location.replace('/robots.txt');
      return;
    }
    const slashed = clean.endsWith('/') ? clean : `${clean}/`;
    if (REDIRECTED_PATHS[slashed]) {
      window.location.replace(REDIRECTED_PATHS[slashed]);
      return;
    }
    import('./routes').then(({ getLegacyRedirect }) => {
      const legacyDest = getLegacyRedirect(clean);
      if (legacyDest) window.location.replace(legacyDest);
    });
  }, [currentPath, resolvedRoute.type]);

  // Scroll to hash element if present (e.g. /#products)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [currentPath]);

  const handleOpenProduct = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseProduct = () => {
    setSelectedProduct(null);
  };

  const handleProductEnquiryTrigger = (productName) => {
    setSelectedProduct(null); // Close product modal
    handleOpenEnquiry(productName); // Open enquiry modal
  };

  return (
    <>
      {/* Navigation Header */}
      <Header 
        currentPage={resolvedRoute.type} 
        onNavigate={navigate} 
        onEnquireClick={() => handleOpenEnquiry('')} 
      />

      {/* Main Body Routing */}
      {resolvedRoute.type === 'home' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'tamil-nadu-hub' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'karnataka-hub' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'gujarat-hub' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'telangana-hub' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'west-bengal-hub' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'madhya-pradesh-hub' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'andhra-pradesh-hub' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'gallery' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'about' && (
        <Page 
          onEnquireClick={() => handleOpenEnquiry('')} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'category' && (
        <Page 
          category={resolvedRoute.data} 
          products={resolvedRoute.products}
          crossLinkSlugs={resolvedRoute.crossLinkSlugs}
          onEnquireClick={handleOpenEnquiry} 
        />
      )}

      {resolvedRoute.type === 'product' && (
        <Page 
          product={resolvedRoute.data} 
          guide={resolvedRoute.guide}
          relatedProducts={resolvedRoute.relatedProducts}
          onEnquireClick={handleOpenEnquiry} 
        />
      )}

      {resolvedRoute.type === 'products' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
        />
      )}

      {resolvedRoute.type === 'quality-assurance' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'industries' && (
        <Page />
      )}

      {resolvedRoute.type === 'contact-us' && (
        <Page 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'certifications' && (
        <Page />
      )}

      {resolvedRoute.type === 'blog' && (
        <Page />
      )}

      {resolvedRoute.type === 'blog-post' && (
        <Page post={resolvedRoute.data} onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'case-study' && (
        <Page post={resolvedRoute.data} onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'privacy-policy' && (
        <Page />
      )}

      {resolvedRoute.type === 'terms-and-conditions' && (
        <Page />
      )}

      {resolvedRoute.type === 'weight-calculator' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'procurement-tools' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'market-area' && (
        <Page cities={resolvedRoute.cities} stateHubs={resolvedRoute.stateHubs} />
      )}

      {resolvedRoute.type === 'sitemap' && (
        <Page groups={resolvedRoute.sitemap} />
      )}

      {resolvedRoute.type === 'market-city' && (
        <Page 
          cityData={resolvedRoute.data} 
          custom={resolvedRoute.custom}
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'maharashtra-city' && (
        <Page 
          cityData={resolvedRoute.data} 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}

      {resolvedRoute.type === 'clients' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'catalogue' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'team' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'stainless-steel-elbow' && (
        <Page onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'grade' && (
        <Page gradeData={resolvedRoute.data} onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'standard' && (
        <Page standardData={resolvedRoute.data} onEnquireClick={handleOpenEnquiry} />
      )}

      {(resolvedRoute.type === 'chart-tool' || resolvedRoute.type === 'flange-chart') && (
        <Page slug={resolvedRoute.data.slug} onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'export' && (
        <Page countryType={resolvedRoute.data.countryType} onEnquireClick={handleOpenEnquiry} />
      )}

      {(resolvedRoute.type === 'draft' || resolvedRoute.type === 'flange-dimension-chart') && (
        <Page page={resolvedRoute.data} products={resolvedRoute.products} categoryName={resolvedRoute.categoryName} onEnquireClick={handleOpenEnquiry} />
      )}

      {resolvedRoute.type === 'ep-spec' && (
        <Page 
          pageData={resolvedRoute.data} 
          onEnquireClick={handleOpenEnquiry} 
          hasUnlockedContact={hasUnlockedContact}
          onShowContactDetails={handleOpenContactDetailsForm}
        />
      )}


      {resolvedRoute.type === '404' && (
        <Page />
      )}

      {/* Call To Action Banner */}
      {resolvedRoute.type !== 'contact-us' && resolvedRoute.type !== 'draft' && resolvedRoute.type !== 'flange-dimension-chart' && resolvedRoute.type !== 'product' && resolvedRoute.type !== 'market-city' && resolvedRoute.type !== 'maharashtra-city' && resolvedRoute.type !== 'home' && resolvedRoute.type !== 'about' && resolvedRoute.type !== 'tamil-nadu-hub' && resolvedRoute.type !== 'karnataka-hub' && resolvedRoute.type !== 'gujarat-hub' && resolvedRoute.type !== 'telangana-hub' && resolvedRoute.type !== 'west-bengal-hub' && resolvedRoute.type !== 'madhya-pradesh-hub' && resolvedRoute.type !== 'andhra-pradesh-hub' && (
        <section className="cta-sec section-padding">
          <div className="container">
            <div className="cta-grid">
              <div className="cta-left">
                <h2>Partner with Sakshi Forge for <span>Reliable Industrial Steel Solutions</span></h2>
                <p style={{ marginTop: '0.5rem' }}>
                  Delivering precision-engineered flanges, pipes, and forged steel components designed for strength, durability, and performance in critical high-pressure industrial applications.
                </p>
              </div>
              <div className="cta-btn-wrap">
                <button onClick={() => handleOpenEnquiry('')} className="btn btn-primary btn-lg">
                  Contact Us <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(resolvedRoute.type === 'market-city' || resolvedRoute.type === 'maharashtra-city' || resolvedRoute.type.endsWith('-hub')) && currentPath.startsWith('/market-area/') && (
        <CityDeepContent slug={currentPath.replace(/^\/market-area\/|\/$/g, '')} />
      )}
      {(resolvedRoute.type === 'market-city' || resolvedRoute.type === 'maharashtra-city') && resolvedRoute.data?.city && (resolvedRoute.data.country || 'India') === 'India' && resolvedRoute.data.slug !== 'mumbai' && (
        <CityFlangeLinks city={resolvedRoute.data.city} />
      )}
      {resolvedRoute.type !== '404' && <EPRelatedLinks groups={resolvedRoute.related} />}

      {/* Footer Sitemap */}
      <Footer 
        onNavigate={navigate} 
        onEnquireClick={() => handleOpenEnquiry('')} 
        hasUnlockedContact={hasUnlockedContact}
        onShowContactDetails={handleOpenContactDetailsForm}
      />

      {/* Interactive Detail Modal for Products (Legacy Fallback) */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={handleCloseProduct} 
          onEnquireTrigger={handleProductEnquiryTrigger}
        />
      )}

      {/* Global RFQ/Enquiry Form Modal */}
      <EnquiryModal 
        isOpen={isEnquiryOpen} 
        onClose={handleCloseEnquiry} 
        preselectedProduct={preselectedProduct}
        customTitle={enquiryCustomTitle}
        prefill={enquiryPrefill}
        onUnlockContact={() => setHasUnlockedContact(true)}
      />
    </>
  );
}

export default App;

