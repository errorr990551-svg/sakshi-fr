import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { handleLinkClick } from '../utils/router';

export default function Header({ currentPage, onNavigate, onEnquireClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [dismissedDropdown, setDismissedDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  // Esc closes a menu that is open only because the mouse is over it
  useEffect(() => {
    if (!activeDropdown) return;
    const onKey = (e) => { if (e.key === 'Escape') setDismissedDropdown(activeDropdown); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeDropdown]);

  // Desktop dropdowns open on hover or keyboard focus. When focus is inside, Esc closes the menu and
  // puts focus back on its top link; it opens again on the next hover, or when focus leaves and returns.
  const dropdownProps = (name) => ({
    className: `nav-dropdown-item ${activeDropdown === name ? 'dropdown-active' : ''} ${dismissedDropdown === name ? 'dropdown-dismissed' : ''}`,
    onMouseEnter: () => { setActiveDropdown(name); setDismissedDropdown(null); },
    onMouseLeave: (e) => {
      setActiveDropdown(null);
      if (!e.currentTarget.contains(document.activeElement)) setDismissedDropdown(null);
    },
    onBlur: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDismissedDropdown(null); },
    onKeyDown: (e) => {
      if (e.key !== 'Escape') return;
      setDismissedDropdown(name);
      e.currentTarget.querySelector('.nav-link').focus();
    }
  });

  return (
    <header className={`header-wrapper ${isScrolled ? 'header-scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
      <div className="container header-container">
        <a 
          href="/" 
          className="logo-link"
          onClick={(e) => handleLinkClick(e, '/')}
        >
          <div className="logo-icon-wrap">
            SF
          </div>
          <span className="logo-text">Sakshi <span>Forge</span></span>
        </a>

        <nav>
          <ul className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
            <li>
              <a 
                href="/" 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} 
                onClick={(e) => {
                  closeMenu();
                  handleLinkClick(e, '/');
                }}
              >
                Home
              </a>
            </li>

            {/* Products Dropdown */}
            <li {...dropdownProps('products')}>
              <a 
                href="/products/" 
                className={`nav-link ${currentPage === 'products' ? 'active' : ''}`} 
                onClick={(e) => {
                  closeMenu();
                  handleLinkClick(e, '/products/');
                }}
              >
                Products <ChevronDown size={14} className={`chevron-icon ${activeDropdown === 'products' ? 'rotate' : ''}`} />
              </a>
              <ul className="dropdown-menu">
                <li><a href="/flanges/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/flanges/'); }}>Industrial Flanges</a></li>
                <li><a href="/stainless-steel-flanges/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/stainless-steel-flanges/'); }}>Stainless Steel Flanges</a></li>
                <li><a href="/forged-fittings/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/forged-fittings/'); }}>Forged Steel Fittings</a></li>
                <li><a href="/electropolished-pipes/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/electropolished-pipes/'); }}>Electropolished Pipes</a></li>
                <li><a href="/stainless-steel-pipe/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/stainless-steel-pipe/'); }}>Stainless Steel Pipes</a></li>
                <li><a href="/ss-347-stainless-steel-coil-2/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/ss-347-stainless-steel-coil-2/'); }}>SS 347 Stainless Steel Coils</a></li>
                <li><a href="/stainless-steel-round-bar/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/stainless-steel-round-bar/'); }}>Round Bars & Rods</a></li>
                <li><a href="/stainless-steel-elbow/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/stainless-steel-elbow/'); }}>SS Elbows (45°/90°/180°)</a></li>
                <li><a href="/asme-b16-11-forged-fittings/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/asme-b16-11-forged-fittings/'); }}>ASME B16.11 Fittings</a></li>
                <li><a href="/asme-b16-5-flanges/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/asme-b16-5-flanges/'); }}>ASME B16.5 Flanges</a></li>
                <li><a href="/ss-304-pipe-fittings-flanges/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/ss-304-pipe-fittings-flanges/'); }}>SS 304/304L Grade</a></li>
                <li><a href="/ss-316-316l-pipe-fittings-flanges/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/ss-316-316l-pipe-fittings-flanges/'); }}>SS 316/316L Grade</a></li>
                <li><a href="/duplex-2205-products/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/duplex-2205-products/'); }}>Duplex 2205 Products</a></li>
              </ul>
            </li>

            {/* Resources Dropdown */}
            <li {...dropdownProps('resources')}>
              <a 
                href="/weight-calculator/" 
                className="nav-link"
                onClick={(e) => {
                  closeMenu();
                  handleLinkClick(e, '/weight-calculator/');
                }}
              >
                Resources <ChevronDown size={14} className={`chevron-icon ${activeDropdown === 'resources' ? 'rotate' : ''}`} />
              </a>
              <ul className="dropdown-menu">
                <li><a href="/flange-dimension-chart/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/flange-dimension-chart/'); }}>Flange Dimension Chart</a></li>
                <li><a href="/flange-weight-chart/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/flange-weight-chart/'); }}>Flange Weight Chart</a></li>
                <li><a href="/flange-bolt-chart/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/flange-bolt-chart/'); }}>Flange Bolt Chart</a></li>
                <li><a href="/pipe-schedule-chart/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/pipe-schedule-chart/'); }}>Pipe Schedule Chart</a></li>
                <li><a href="/gallery/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/gallery/'); }}>Gallery</a></li>
                <li><a href="/catalogue/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/catalogue/'); }}>Product Catalogue (PDF)</a></li>
                <li><a href="/blog/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/blog/'); }}>Steel Knowledge Hub</a></li>
              </ul>
            </li>

            {/* Blogs */}
            <li>
              <a 
                href="/blog/" 
                className={`nav-link ${currentPage === 'blog' || currentPage === 'blog-post' ? 'active' : ''}`} 
                onClick={(e) => {
                  closeMenu();
                  handleLinkClick(e, '/blog/');
                }}
              >
                Blogs
              </a>
            </li>

            {/* Gallery */}
            <li>
              <a 
                href="/gallery/" 
                className={`nav-link ${currentPage === 'gallery' ? 'active' : ''}`} 
                onClick={(e) => {
                  closeMenu();
                  handleLinkClick(e, '/gallery/');
                }}
              >
                Gallery
              </a>
            </li>

            {/* About Dropdown */}
            <li {...dropdownProps('about')}>
              <a 
                href="/about-us/" 
                className={`nav-link ${currentPage === 'about' ? 'active' : ''}`} 
                onClick={(e) => {
                  closeMenu();
                  handleLinkClick(e, '/about-us/');
                }}
              >
                About <ChevronDown size={14} className={`chevron-icon ${activeDropdown === 'about' ? 'rotate' : ''}`} />
              </a>
              <ul className="dropdown-menu">
                <li><a href="/about-us/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/about-us/'); }}>Corporate Overview</a></li>
                <li><a href="/gallery/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/gallery/'); }}>Gallery</a></li>
                <li><a href="/team/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/team/'); }}>Leadership & QA Team</a></li>
                <li><a href="/clients/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/clients/'); }}>Clients & Industries</a></li>
                <li><a href="/case-studies/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/case-studies/'); }}>Case Studies</a></li>
                <li><a href="/quality-assurance/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/quality-assurance/'); }}>Quality Assurance</a></li>
                <li><a href="/certifications/" onClick={(e) => { closeMenu(); handleLinkClick(e, '/certifications/'); }}>ISO & Standards Certs</a></li>
              </ul>
            </li>

            <li>
              <a 
                href="/contact-us/" 
                className={`nav-link ${currentPage === 'contact-us' ? 'active' : ''}`} 
                onClick={(e) => {
                  closeMenu();
                  handleLinkClick(e, '/contact-us/');
                }}
              >
                Contact Us
              </a>
            </li>

            <li>
              <button 
                onClick={() => {
                  closeMenu();
                  onEnquireClick();
                }} 
                className="btn btn-primary"
                style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
              >
                Enquire Now
              </button>
            </li>
          </ul>
        </nav>

        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle navigation menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
