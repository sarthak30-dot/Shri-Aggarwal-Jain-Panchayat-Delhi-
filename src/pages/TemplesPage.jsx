import React, { useRef, useState } from 'react';
import TempleCard from '../components/TempleCard';
import TempleTrailMap from '../components/TempleTrailMap';
import TemplesHero from '../components/TemplesHero';
import { temples, TRAIL_ORDER } from '../data/temples';

const FILTERS = [
  { key: 'all', label: `सभी (${temples.length})`, en: 'All' },
  { key: 'trail', label: `पुरानी दिल्ली मार्ग (${TRAIL_ORDER.length})`, en: 'Old Delhi Trail' },
  { key: 'greater-delhi', label: `शेष दिल्ली (${temples.length - TRAIL_ORDER.length})`, en: 'Greater Delhi' },
];

export default function TemplesPage() {
  const [filter, setFilter] = useState('all');
  const [focusRequest, setFocusRequest] = useState(null);
  const mapSectionRef = useRef(null);

  const filtered = temples.filter((t) => {
    if (filter === 'trail') return TRAIL_ORDER.includes(t.slug);
    if (filter === 'greater-delhi') return !TRAIL_ORDER.includes(t.slug);
    return true;
  });

  const handleShowOnMap = (slug) => {
    mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // A fresh object (not just the slug) so clicking the same card twice in
    // a row still re-triggers the map's fly-to effect.
    setFocusRequest({ slug, nonce: Date.now() });
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff' }}>
      {/* Page header / Hero -- Split Card Deck, see TemplesHero.jsx */}
      <TemplesHero onExploreTrail={() => mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })} />

      {/* Trail map */}
      <section ref={mapSectionRef} style={{ padding: '4rem 0 3.5rem', backgroundColor: '#FFFCF7' }}>
        <div className="container-heritage">
          <span className="label-caps" style={{ display: 'block', marginBottom: '0.6rem' }}>
            <span className="deva">पैदल यात्रा</span> · Walk it yourself
          </span>
          <h2 className="deva" style={{ marginBottom: '0.75rem' }}>
            पुरानी दिल्ली का मंदिर मार्ग
          </h2>
          <p className="deva" style={{ maxWidth: '40rem', fontSize: 'var(--step-1)', color: 'var(--c-muted)', lineHeight: 1.75, marginBottom: '2rem' }}>
            नौ मंदिर शहरपनाह के भीतर इतने पास हैं कि एक ही यात्रा में पैदल दर्शन हो जाएँ — विवरण
            के लिए किसी भी पिन पर टैप करें। शेष तीन मंदिर इसी पंचायत के अंतर्गत दिल्ली में अन्यत्र हैं।
          </p>
          <TempleTrailMap focusRequest={focusRequest} />
        </div>
      </section>

      {/* Filter bar */}
      <div style={{ backgroundColor: '#FFFCF7', borderBottom: '1px solid rgba(181, 139, 57,0.12)', padding: '1.25rem 0' }}>
        <div className="container-heritage temple-filter-row">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`temple-filter-pill${filter === f.key ? ' temple-filter-pill--active' : ''}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Temple grid */}
      <section style={{ padding: '4rem 0 7rem' }}>
        <div className="container-heritage">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', gap: '2rem' }}>
            {filtered.map((t) => (
              <TempleCard key={t.slug} temple={t} onShowOnMap={handleShowOnMap} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
