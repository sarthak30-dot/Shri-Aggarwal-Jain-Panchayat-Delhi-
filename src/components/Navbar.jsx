import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ahimsaLogo from '../assets/ahimsa_logo.svg';

const navLinks = [
  { label: 'Home',           to: '/' },
  { label: 'Temples',        to: '/temples' },
  { label: 'History',        to: '/history' },
  { label: 'Birds Hospital', to: '/birds-hospital' },
  { label: 'Dharamshalas',   to: '/dharamshala' },
  { label: 'Library',        to: '/library' },
];

const Navbar = () => {
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu on a route change. Adjusting during render rather
  // than in an effect watching the same value: the effect form re-renders a
  // second time with the menu still open, which is the cascading render the
  // lint rule objects to.
  const [lastPath, setLastPath] = useState(location.pathname);
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setMobileOpen(false);
  }

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <header
      className={scrolled ? 'site-header scrolled' : 'site-header'}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        height: scrolled ? '70px' : '90px',
        display: 'flex',
        alignItems: 'center',
        transition: 'var(--transition-smooth)',
      }}
    >
      <div className="container-heritage" style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>

          {/* Logo */}
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', transition: 'transform 0.3s' }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <img
              src={ahimsaLogo}
              alt="Jain Ahimsa Symbol"
              style={{ width: scrolled ? '38px' : '48px', height: scrolled ? '38px' : '48px', transition: 'var(--transition-smooth)' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: scrolled ? '0.95rem' : '1.15rem', fontWeight: 700, color: 'var(--nav-logo)', letterSpacing: '0.02em', transition: 'var(--transition-smooth)' }}>
                Heritage Connect
              </span>
              <span style={{ fontSize: scrolled ? '8px' : '10px', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--nav-subtitle)', transition: 'var(--transition-smooth)' }}>
                Panchayat • Old Delhi
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                // Invisible, so the restored header looks exactly as it did,
                // but a screen reader is told which tab is the current page.
                aria-current={isActive(link.to) ? 'page' : undefined}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: isActive(link.to) ? 600 : 500,
                  color: 'var(--nav-text)',
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                  position: 'relative',
                  padding: '0.5rem 0',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => { e.currentTarget.children[0].style.width = '100%'; }}
                onMouseLeave={(e) => {
                  e.currentTarget.children[0].style.width = isActive(link.to) ? '100%' : '0';
                }}
              >
                {link.label}
                {/* Active-state indicator — the only place link text carries the
                    brand accent color; the label itself always stays neutral
                    charcoal/off-white so color is never the sole signal. */}
                <span
                  style={{
                    position: 'absolute', bottom: 0, left: 0,
                    width: isActive(link.to) ? '100%' : '0',
                    height: '1.5px',
                    background: 'var(--nav-accent)',
                    transition: 'var(--transition-fast)',
                  }}
                />
              </Link>
            ))}

            <Link
              to="/donate"
              className="btn-saffron"
              style={{ padding: '0.55rem 1.4rem', fontSize: '0.8rem', boxShadow: 'none', marginLeft: '1rem', textDecoration: 'none' }}
            >
              Donate
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-toggle"
            style={{ display: 'none', background: 'none', border: 'none', color: 'var(--nav-text)', cursor: 'pointer', padding: '0.25rem' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            top: scrolled ? '70px' : '90px', left: 0,
            width: '100%',
            height: `calc(100vh - ${scrolled ? '70px' : '90px'})`,
            backgroundColor: 'hsla(var(--charcoal) / 0.98)',
            backdropFilter: 'blur(20px)',
            zIndex: 49,
            display: 'flex', flexDirection: 'column',
            padding: '2rem 1.5rem', gap: '1.5rem',
            animation: 'slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            overflowY: 'auto',
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              aria-current={isActive(link.to) ? 'page' : undefined}
              style={{
                fontFamily: 'var(--font-display)', fontSize: '1.25rem',
                color: isActive(link.to) ? '#FFD27A' : 'hsl(var(--ivory))',
                textDecoration: 'none', letterSpacing: '0.05em',
                paddingBottom: '0.5rem',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/donate"
            className="btn-saffron"
            style={{ marginTop: '1rem', textAlign: 'center', padding: '0.8rem', textDecoration: 'none' }}
          >
            Donate Now
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
