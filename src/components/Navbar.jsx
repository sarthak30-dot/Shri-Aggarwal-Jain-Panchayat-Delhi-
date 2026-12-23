import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ahimsaLogo from '../assets/ahimsa_logo.svg';
import { PANCHAYAT, LAL_MANDIR } from '../lib/institution';

// Hindi leads, English follows — this is an Old Delhi temple whose
// congregation reads Devanagari first. Both scripts are set in the same
// two typefaces (Tiro Devanagari Hindi / Mukta), so nothing falls back.
const navLinks = [
  { hi: 'मुख्य पृष्ठ',      en: 'Home',           to: '/' },
  { hi: 'मंदिर',            en: 'Temples',        to: '/temples' },
  { hi: 'इतिहास',           en: 'History',        to: '/history' },
  { hi: 'पक्षी चिकित्सालय', en: 'Birds Hospital', to: '/birds-hospital' },
  { hi: 'धर्मशाला',         en: 'Dharamshalas',   to: '/dharamshala' },
  { hi: 'पुस्तकालय',        en: 'Library',        to: '/library' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Escape closes the mobile drawer — the old gate offered no such exit.
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    // Sticky, not fixed: the header occupies flow, so no page has to guess
    // its height with a hardcoded paddingTop the way every page used to.
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>

      {/* Utility strip — the registered name and today's darshan window,
          the two things a devotee most often arrives wanting. */}
      <div className="nav-strip">
        <div className="container-heritage nav-strip__inner">
          <span className="deva nav-strip__org">{PANCHAYAT.nameHi}, {PANCHAYAT.addressHi}</span>
          <span className="nav-strip__darshan">
            <span className="deva">आज के दर्शन</span>
            <b>{LAL_MANDIR.darshanTimings}</b>
          </span>
        </div>
      </div>

      <div className="container-heritage nav-bar">
        <Link to="/" className="nav-brand">
          <img src={ahimsaLogo} alt="" aria-hidden="true" className="nav-brand__mark" width="46" height="46" />
          <span className="nav-brand__text">
            <span className="nav-brand__hi deva">{LAL_MANDIR.nameHi}</span>
            <span className="nav-brand__en">{LAL_MANDIR.localityEn}</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="मुख्य नेविगेशन">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={isActive(link.to) ? 'nav-link nav-link--active' : 'nav-link'}
              aria-current={isActive(link.to) ? 'page' : undefined}
            >
              <span className="nav-link__hi deva">{link.hi}</span>
              <span className="nav-link__en">{link.en}</span>
            </Link>
          ))}
          <Link to="/donate" className="btn-saffron nav-donate">
            <span className="deva">दान करें</span>
          </Link>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-toggle"
          aria-label={mobileOpen ? 'मेनू बंद करें' : 'मेनू खोलें'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="मुख्य नेविगेशन">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={isActive(link.to) ? 'mobile-nav__link mobile-nav__link--active' : 'mobile-nav__link'}
              aria-current={isActive(link.to) ? 'page' : undefined}
              onClick={closeMenu}
            >
              <span className="deva">{link.hi}</span>
              <span className="mobile-nav__en">{link.en}</span>
            </Link>
          ))}
          <Link to="/donate" className="btn-saffron mobile-nav__donate" onClick={closeMenu}>
            <span className="deva">दान करें</span>
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
