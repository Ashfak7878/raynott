import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MessageCircle,
  Globe,
  ChevronDown,
  Search,
  Menu,
  X,
  User,
  CreditCard,
  ArrowRight,
} from 'lucide-react';
import SchoolLogo from './SchoolLogo.jsx';
import {
  SCHOOL_INFO,
  NAV_ITEMS,
  LOGIN_LINKS,
  SEARCHABLE_PAGES,
  LANGUAGES,
} from '../data/navigation.js';
import './Header.css';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState('EN');
  const [scrolled, setScrolled] = useState(false);

  const searchInputRef = useRef(null);
  const loginRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setLoginMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setLoginMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredPages = SEARCHABLE_PAGES.filter((page) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      page.title.toLowerCase().includes(query) ||
      page.description.toLowerCase().includes(query)
    );
  });

  function handleSearchSelect(path) {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(path);
  }

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      {/* Slim Top Utility Strip */}
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <div className="utility-bar__left">
            <a
              href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, '')}`}
              className="utility-link"
              title={SCHOOL_INFO.phoneNote}
            >
              <Phone size={12} />
              <span>{SCHOOL_INFO.phone}</span>
            </a>
            <a href={`mailto:${SCHOOL_INFO.email}`} className="utility-link utility-link--email">
              <Mail size={12} />
              <span>{SCHOOL_INFO.email}</span>
            </a>
            <a
              href={SCHOOL_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="utility-link utility-link--whatsapp"
            >
              <MessageCircle size={12} />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="utility-bar__right">
            <Link to="/parent-corner" className="utility-link">
              <CreditCard size={12} />
              <span>Pay Fees</span>
            </Link>

            <span className="utility-divider" aria-hidden="true" />

            <label className="language-select" title="Language preference (demo)">
              <Globe size={12} />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                aria-label="Select language"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.code}
                  </option>
                ))}
              </select>
            </label>

            <span className="utility-divider" aria-hidden="true" />

            <div className="login-dropdown" ref={loginRef}>
              <button
                type="button"
                className="utility-link login-dropdown__trigger"
                onClick={() => setLoginMenuOpen((prev) => !prev)}
                aria-expanded={loginMenuOpen}
              >
                <User size={12} />
                <span>Portal Login</span>
                <ChevronDown size={12} />
              </button>

              {loginMenuOpen && (
                <div className="dropdown-panel dropdown-panel--right">
                  <div className="dropdown-panel__inner">
                    {LOGIN_LINKS.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="dropdown-panel__link"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sleek Deep-Navy Navigation Bar (Matches Reference Design) */}
      <div className="main-nav">
        <div className="container main-nav__inner">
          <SchoolLogo light />

          <nav className="desktop-nav" aria-label="Main navigation">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children);
                const isOpen = openDropdown === item.label;

                if (!hasChildren) {
                  return (
                    <li key={item.label} className="nav-item">
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                          `nav-link ${isActive ? 'nav-link--active' : ''}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.label}
                    className="nav-item nav-item--has-dropdown"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      className="nav-link nav-link--button"
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                      aria-expanded={isOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown size={13} className={isOpen ? 'chevron-open' : ''} />
                    </button>

                    {isOpen && (
                      <div className="dropdown-panel">
                        <div className="dropdown-panel__inner">
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className="dropdown-panel__link"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              title="Search"
            >
              <Search size={17} />
            </button>

            <Link to="/admissions#visit" className="btn-nav-outline">
              Schedule a Visit
            </Link>

            <Link to="/admissions#apply" className="btn-nav-gold">
              Apply Now
            </Link>

            <button
              type="button"
              className="nav-search-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <div className="container mobile-menu__inner">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children);
                const isExpanded = mobileExpanded === item.label;

                if (!hasChildren) {
                  return (
                    <li key={item.label} className="mobile-nav-item">
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        className="mobile-nav-link"
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  );
                }

                return (
                  <li key={item.label} className="mobile-nav-item">
                    <button
                      type="button"
                      className="mobile-nav-link mobile-nav-link--toggle"
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : item.label)
                      }
                      aria-expanded={isExpanded}
                    >
                      <span>{item.label}</span>
                      <ChevronDown size={16} className={isExpanded ? 'chevron-open' : ''} />
                    </button>
                    {isExpanded && (
                      <ul className="mobile-sublist">
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <Link to={child.path} className="mobile-sublink">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mobile-menu__actions">
              <Link to="/admissions#apply" className="btn btn-gold">
                Apply Now
              </Link>
              <Link to="/admissions#visit" className="btn btn-outline-light">
                Schedule a Visit
              </Link>
            </div>

            <div className="mobile-menu__logins">
              <span className="mobile-menu__heading">Portal Logins</span>
              <div className="mobile-login-links">
                {LOGIN_LINKS.map((item) => (
                  <Link key={item.path} to={item.path} className="mobile-login-link">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search Raynott International School"
          onClick={() => setSearchOpen(false)}
        >
          <div className="search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="search-modal__bar">
              <Search size={18} className="search-modal__icon" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search pages (e.g., Admissions, Fees, Gallery, Login)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-modal__input"
              />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>

            <div className="search-modal__results">
              {filteredPages.length === 0 ? (
                <p className="search-modal__empty">
                  No pages matched "{searchQuery}". Try searching for "Admissions",
                  "Academics", or "Contact".
                </p>
              ) : (
                filteredPages.map((page) => (
                  <button
                    key={page.path}
                    type="button"
                    className="search-result"
                    onClick={() => handleSearchSelect(page.path)}
                  >
                    <div>
                      <strong>{page.title}</strong>
                      <span>{page.description}</span>
                    </div>
                    <ArrowRight size={16} />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
