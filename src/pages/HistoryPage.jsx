import { Link } from 'react-router-dom';
import HistoryHero from '../components/history/HistoryHero';
import StorylineSection from '../components/history/StorylineSection';
import ArchitectureComparison from '../components/history/ArchitectureComparison';
import CraftsmanshipSection from '../components/history/CraftsmanshipSection';
import ChronologicalSpine from '../components/history/ChronologicalSpine';
import HeritageMapSection from '../components/history/HeritageMapSection';

// The site Header and Footer are rendered globally around the routes; the top
// padding here clears the fixed Header.
export default function HistoryPage() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '90px' }}>
      <HistoryHero />
      <StorylineSection />
      <ArchitectureComparison />
      <CraftsmanshipSection />
      <ChronologicalSpine />
      <HeritageMapSection />

      <div
        style={{
          backgroundColor: 'hsl(var(--cream))',
          padding: '4rem 0',
          textAlign: 'center',
          borderTop: '1px solid rgba(184,134,11,0.15)',
        }}
      >
        <div className="container-heritage">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'hsl(var(--charcoal))', marginBottom: '0.75rem' }}>
            Visit All 12 Temples
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#777', marginBottom: '1.75rem' }}>
            Explore the complete directory of temples under the Shri Digambar Jain Panchayat, Old Delhi.
          </p>
          <Link to="/temples" className="btn-saffron" style={{ textDecoration: 'none', boxShadow: 'none' }}>
            Explore All Temples →
          </Link>
        </div>
      </div>
    </div>
  );
}
