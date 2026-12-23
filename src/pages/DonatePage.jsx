import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { templeCount } from '../lib/chatbotKnowledge';
import { UPI_DONATION_ACCOUNTS, findDonationAccountBySeva } from '../lib/donationAccounts';
import { panchayatConfig } from '../lib/panchayat-config';
import DonationUpiCard from '../components/donate/DonationUpiCard';
import causesBanner from '../assets/donate/where-your-donation-goes.webp';
import CauseIcon from '../components/icons/CauseIcon';

const causes = [
  { icon: 'temple', title: 'Temple Restoration', desc: `Fund the preservation of Mughal-era stonework, frescoes, and sculptures in the ${templeCount} heritage temples.` },
  { icon: 'bird', title: 'Birds Hospital', desc: 'Support medicines, surgeries, ambulance fuel, and staff at the world\'s only free avian hospital.' },
  { icon: 'book', title: 'Schools & Pathshala', desc: 'Help provide free Jain education to children of the community — scripture, language, and values.' },
  { icon: 'house', title: 'Dharamshala Upkeep', desc: 'Maintain pilgrim rest houses so that every devotee can travel for darshan without financial worry.' },
];

export default function DonatePage() {
  const [searchParams] = useSearchParams();
  const highlightedId = useMemo(
    () => findDonationAccountBySeva(searchParams.get('seva'))?.id ?? null,
    [searchParams]
  );

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ padding: '5rem 0 4rem', backgroundColor: 'var(--surface-dark)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, hsla(28,90%,18%,0.5) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div className="container-heritage" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--c-gold-light)', display: 'block', marginBottom: '0.75rem' }}>
            Ahimsa in Action
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'hsl(var(--ivory))', lineHeight: 1.1, marginBottom: '1.25rem' }}>
            Support Our Mission
          </h1>
          <p style={{ maxWidth: '560px', margin: '0 auto', fontSize: '1rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
            Every donation funds the preservation of 370 years of heritage and the welfare of thousands of living beings.
          </p>
        </div>
      </div>

      {/* Causes — the illustrated banner carries its own heading and all four
          captions as artwork. Its text is baked into the image, so below the
          breakpoint where that text stops being legible the original cards
          render instead; the banner's alt text covers screen readers. */}
      <section style={{ padding: '5rem 0', backgroundColor: '#FFFCF7' }}>
        <div className="container-heritage">
          <img
            src={causesBanner}
            alt="Where your donation goes — Shri Digambar Jain Panchayat, Old Delhi. Temple Restoration: preserving Mughal-era stonework, frescoes and 12 heritage temples. Birds Hospital: free medicines, surgeries, ambulances and 24/7 avian care. Schools & Pathshala: free Jain education, scripture, language and values. Dharamshala Upkeep: pilgrim rest houses for devotees travelling for darshan."
            className="donate-causes-banner"
            loading="lazy"
            decoding="async"
          />

          <div className="donate-causes-cards">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: 'hsl(var(--charcoal))' }}>Where Your Donation Goes</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: '1.75rem' }}>
              {causes.map((c) => (
                <div key={c.title} className="heritage-card" style={{ padding: '2.25rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div style={{ color: 'var(--c-lal)' }}><CauseIcon name={c.icon} /></div>
                  <h3 style={{ fontSize: '1.1rem', color: 'hsl(var(--charcoal))' }}>{c.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: '#3A241B', lineHeight: 1.65 }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Official UPI donation cards */}
      <section style={{ padding: '4rem 0 7rem', backgroundColor: '#fff' }}>
        <div className="container-heritage">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: 'hsl(var(--charcoal))', marginBottom: '0.6rem' }}>
              Donate Directly via UPI
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#6B5547', maxWidth: '520px', margin: '0 auto' }}>
              Scan with any UPI app, or tap the ID to copy it. Both accounts are verified RBL Bank UPI merchants.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
              gap: '2rem',
              maxWidth: '820px',
              margin: '0 auto',
            }}
          >
            {UPI_DONATION_ACCOUNTS.map((account) => (
              <DonationUpiCard key={account.id} account={account} highlighted={account.id === highlightedId} />
            ))}
          </div>

          <div style={{ maxWidth: '540px', margin: '3rem auto 0', textAlign: 'center' }}>
            <p style={{ fontSize: '0.95rem', color: '#6B5547', lineHeight: 1.65, marginBottom: '1.5rem' }}>
              Prefer a bank transfer, or donating toward schools, pathshala, or dharamshala upkeep? Contact the
              Panchayat Office directly.
            </p>
            <div style={{ padding: '1.25rem 1.75rem', backgroundColor: 'var(--surface-dark)', borderRadius: '8px' }}>
              <p style={{ fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--c-gold-light)', marginBottom: '0.4rem' }}>
                Contact Panchayat Office
              </p>
              <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)' }}>
                Shri Digambar Jain Panchayat<br />
                2513-15, Dharampura, Chandni Chowk, Delhi 110006
              </p>
              {panchayatConfig.officePhone && (
                <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.4rem' }}>
                  {panchayatConfig.officePhone}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
