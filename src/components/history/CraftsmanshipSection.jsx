import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SANCTUM_CRAFTSMANSHIP } from '../../data/historyChronicle';
import TempleChip from './TempleChip';
import { templeHref, templeName } from './templeLookup';

// Short tab labels; the full craft name stays as the feature card's heading.
const TAB_LABEL = {
  'pietra-dura': 'Pietra-Dura Inlay',
  'nandishvara-ceiling': 'Cosmic Ceiling',
  'gilded-triple-altars': 'Gilded Triple Altars',
  'sheesh-mahal-facade': 'Sheesh Mahal & Facade',
};

export default function CraftsmanshipSection() {
  const [activeId, setActiveId] = useState(SANCTUM_CRAFTSMANSHIP[0].id);
  const card = SANCTUM_CRAFTSMANSHIP.find((c) => c.id === activeId) ?? SANCTUM_CRAFTSMANSHIP[0];
  const primarySlug = card.temples[0];

  return (
    <section style={{ backgroundColor: '#FFFCF7', padding: '5rem 0' }}>
      <div className="container-heritage">

        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#8A6420',
            display: 'block',
            marginBottom: '0.6rem',
          }}
        >
          Sanctum Craftsmanship
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
            color: 'hsl(var(--charcoal))',
            marginBottom: '0.6rem',
          }}
        >
          Crafts of the Panchayat Sanctums
        </h2>
        <p style={{ fontSize: '0.95rem', color: '#6B5547', lineHeight: 1.7, maxWidth: '40rem', marginBottom: '1.75rem' }}>
          Each photographed inside the temple it belongs to.
        </p>

        {/* Tabs */}
        <div className="craft__tabs" role="tablist" aria-label="Choose a craft">
          {SANCTUM_CRAFTSMANSHIP.map((c) => {
            const active = c.id === activeId;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(c.id)}
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: active ? '#fff' : '#7A5C12',
                  backgroundColor: active ? '#8A6420' : 'transparent',
                  border: '1.5px solid rgba(181, 139, 57,0.45)',
                  borderRadius: '24px',
                  padding: '0.45rem 1.05rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'background-color 0.25s, color 0.25s',
                }}
              >
                {TAB_LABEL[c.id] ?? c.title}
              </button>
            );
          })}
        </div>

        {/* Wide split feature card */}
        <div className="heritage-card craft__feature">
          <div className="craft__feature-media">
            {card.photos.map((photo) => (
              <figure key={photo.src} style={{ margin: 0, flex: 1, minWidth: 0 }}>
                <img src={photo.src} alt={photo.alt} loading="lazy" className="craft__feature-img" />
                <figcaption style={{ fontSize: '0.78rem', color: 'var(--c-muted)', marginTop: '0.5rem', lineHeight: 1.45 }}>
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="craft__feature-body">
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
                color: 'hsl(var(--charcoal))',
                lineHeight: 1.3,
                marginBottom: '0.9rem',
              }}
            >
              {card.title}
            </h3>

            <p style={{ fontSize: '1rem', color: '#4A4A4A', lineHeight: 1.85, marginBottom: '1.25rem' }}>
              {card.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
              {card.temples.map((slug) => <TempleChip key={slug} slug={slug} />)}
            </div>

            <Link
              to={templeHref(primarySlug)}
              style={{
                display: 'inline-block',
                fontSize: '0.875rem',
                fontWeight: 700,
                color: '#8A6420',
                textDecoration: 'none',
                borderBottom: '1.5px solid rgba(181, 139, 57,0.45)',
                paddingBottom: '0.15rem',
              }}
            >
              View Full Temple Chronicle →
            </Link>
            <p style={{ fontSize: '0.875rem', color: '#6B5547', marginTop: '0.5rem' }}>
              {templeName(primarySlug)}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
