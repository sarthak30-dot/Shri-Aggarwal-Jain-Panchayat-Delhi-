import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import TempleCardLegacy from '../components/TempleCardLegacy';
import { temples } from '../data/temples';
import imgBirdsHospital from '../assets/birds_hospital_web.jpg';

const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
    <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#B8860B', display: 'block', marginBottom: '0.6rem' }}>
      {eyebrow}
    </span>
    <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.6rem)', color: 'hsl(var(--charcoal))', marginBottom: '1rem' }}>
      {title}
    </h2>
    {subtitle && (
      <p style={{ maxWidth: '580px', margin: '0 auto', fontSize: '0.975rem', color: '#666', lineHeight: 1.65 }}>
        {subtitle}
      </p>
    )}
  </div>
);

const SeeAllLink = ({ to, label }) => (
  <div style={{ textAlign: 'center', marginTop: '3rem' }}>
    <Link
      to={to}
      className="btn-saffron"
      style={{ boxShadow: 'none', padding: '0.7rem 2rem', fontSize: '0.875rem' }}
    >
      {label}
    </Link>
  </div>
);

export default function HomePage() {
  const featuredTemples = temples.filter((t) => t.featured);

  return (
    // The homepage was restored to its pre-redesign state at the user's
    // request; the inner pages keep the redesign. .legacy-home re-declares
    // the baseline tokens and fonts for this subtree only, so the two can
    // coexist without either overwriting the other's stylesheet.
    <div className="legacy-home">
      <Hero />

      {/* ── About the Panchayat ── */}
      <AboutSection />

      {/* ── Featured Temples Glimpse ── */}
      <section style={{ padding: '6rem 0', backgroundColor: '#fff' }}>
        <div className="container-heritage">
          <SectionHeader
            eyebrow="The Walled City"
            title="12 Heritage Temples of Old Delhi"
            subtitle="A 370-year trail through the walled city — from the Red Fort gates through the merchant lanes, into the courtyards of Dharampura."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', gap: '2rem' }}>
            {featuredTemples.map((t) => (
              <TempleCardLegacy key={t.slug} temple={t} />
            ))}
          </div>
          <SeeAllLink to="/temples" label="Explore All 12 Temples →" />
        </div>
      </section>

      {/* ── Birds Hospital Teaser ── */}
      <section style={{ padding: '6rem 0', backgroundColor: 'hsl(var(--charcoal))', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%, hsla(28,90%,20%,0.35) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div className="container-heritage" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="hospital-grid">
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'hsl(var(--saffron))', display: 'block', marginBottom: '1rem' }}>
                ✦ Est. 1929 · Chandni Chowk
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'hsl(var(--ivory))', lineHeight: 1.15, marginBottom: '1.25rem' }}>
                Jain Charitable<br />
                <span className="text-gradient-gold">Birds Hospital</span>
              </h2>
              <p style={{ fontSize: '0.975rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.75, marginBottom: '2rem' }}>
                The world's only dedicated avian hospital — open 24 hours, 365 days, treating over 16,000 birds every year. It has an ICU. It sends ambulances. And it charges nothing.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {['~16,000 birds / year', '4.5 Lakh+ since 1929', '₹0 cost'].map((s) => (
                  <span key={s} style={{ fontSize: '0.8rem', fontWeight: 600, color: '#FFD27A', border: '1px solid rgba(255,210,122,0.35)', borderRadius: '4px', padding: '0.35rem 0.8rem' }}>
                    {s}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: '2rem' }}>
                <Link to="/birds-hospital" className="btn-saffron" style={{ boxShadow: 'none', display: 'inline-block' }}>
                  Full Story →
                </Link>
              </div>
            </div>
            <div style={{ borderRadius: '8px', overflow: 'hidden', height: '320px' }}>
              <img src={imgBirdsHospital} alt="Jain Charitable Birds Hospital" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.85)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Dharamshala & Library Teaser Row ── */}
      <section style={{ padding: '6rem 0', backgroundColor: '#FAF5EF' }}>
        <div className="container-heritage">
          <SectionHeader
            eyebrow="Community Services"
            title="Dharamshalas and the Library"
            subtitle="Four rest houses, from Naya Mandir in Delhi to Jain Bhavan at Mahaveerji in Rajasthan, and the Sahitya Sadhan manuscript library."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '2rem' }}>

            {/* Dharamshala card */}
            <div className="heritage-card" style={{ padding: '2.5rem 2.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '2rem' }}>🏛️</div>
              <h3 style={{ fontSize: '1.3rem', color: 'hsl(var(--charcoal))' }}>Dharamshalas & Rest Houses</h3>
              <p style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.65 }}>
                A rest house beside Naya Mandir, Jain Bhavan in Delhi, the Udaseen Ashram, and Jain Bhavan at Mahaveerji in Rajasthan.
              </p>
              <Link to="/dharamshala" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'hsl(var(--saffron))', textDecoration: 'none', letterSpacing: '0.05em', marginTop: 'auto',
                // 0.4rem of padding only. These links were a 22px hit area at
                // baseline, under the 24px WCAG 2.2 AA minimum; the text sits
                // where it always did and the card grows by a few pixels.
                display: 'inline-block', paddingTop: '0.4rem', paddingBottom: '0.4rem' }}>
                View all rest houses →
              </Link>
            </div>

            {/* Library card */}
            <div className="heritage-card" style={{ padding: '2.5rem 2.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '2rem' }}>📜</div>
              <h3 style={{ fontSize: '1.3rem', color: 'hsl(var(--charcoal))' }}>Sahitya Sadhan Library</h3>
              <p style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.65 }}>
                Ancient manuscripts and texts on Jain philosophy and cosmology. Open during Panchayat office hours.
              </p>
              <Link to="/library" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'hsl(var(--saffron))', textDecoration: 'none', letterSpacing: '0.05em', marginTop: 'auto',
                // 0.4rem of padding only. These links were a 22px hit area at
                // baseline, under the 24px WCAG 2.2 AA minimum; the text sits
                // where it always did and the card grows by a few pixels.
                display: 'inline-block', paddingTop: '0.4rem', paddingBottom: '0.4rem' }}>
                Visit the library →
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
