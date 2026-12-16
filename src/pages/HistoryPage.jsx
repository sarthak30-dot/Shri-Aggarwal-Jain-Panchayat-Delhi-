import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  HISTORY_HERO_STATS,
  STORY_ACTS,
  ARCHITECTURAL_EVOLUTION,
  SANCTUM_CRAFTSMANSHIP,
  CHRONOLOGICAL_TIMELINE,
  TEMPLE_MAP_POINTS,
} from '../data/historyChronicle';

// Era colours are presentation, not archive — they live here rather than in
// historyChronicle.ts so the data module stays purely about the temples.
const ERA_META = {
  'imperial-camp': { label: 'The Imperial Camp & The Walled City Gates', color: '#B03A2E' },
  'shikhara-patrons': { label: 'The First Shikhara & The Merchant Patrons', color: '#1A6B3A' },
  'living-lanes': { label: 'The Living Lanes & Imperial New Delhi', color: '#B8860B' },
  'partition-sanctuary': { label: 'The Sheesh Mahal & Partition Sanctuary', color: '#5C4B8A' },
  'living-stewardship': { label: 'Across the Yamuna & Living Stewardship', color: '#2C5F8A' },
};

const TEMPLE_BY_SLUG = Object.fromEntries(TEMPLE_MAP_POINTS.map((t) => [t.slug, t]));

const sectionLabel = {
  fontSize: '0.7rem',
  fontWeight: 700,
  letterSpacing: '0.22em',
  textTransform: 'uppercase',
  color: '#B8860B',
};

const headingStyle = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)',
  color: 'hsl(var(--charcoal))',
};

function TempleChip({ slug }) {
  const temple = TEMPLE_BY_SLUG[slug];
  if (!temple) return null;
  return (
    <Link
      to={temple.href}
      style={{
        fontSize: '0.74rem',
        fontWeight: 600,
        color: '#7A5C12',
        backgroundColor: 'rgba(184,134,11,0.1)',
        border: '1px solid rgba(184,134,11,0.3)',
        borderRadius: '20px',
        padding: '0.22rem 0.7rem',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      {temple.name}
    </Link>
  );
}

function ChroniclePhoto({ photo, short = false }) {
  return (
    <figure style={{ margin: 0 }}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className={`chronicle-photo${short ? ' chronicle-photo--short' : ''}`}
      />
      <figcaption style={{ fontSize: '0.74rem', color: '#8A7B5C', marginTop: '0.5rem' }}>
        {photo.caption}
      </figcaption>
    </figure>
  );
}

// Leaflet map of all 12 temples, pinned and coloured by era band. Clicking a
// pin opens that temple's full archival record.
function ChronicleMap() {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (mapRef.current || !mapElRef.current) return;

    const map = L.map(mapElRef.current, { scrollWheelZoom: false, zoomControl: true });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const bounds = [];
    TEMPLE_MAP_POINTS.forEach((t) => {
      const color = ERA_META[t.eraGroup].color;
      const icon = L.divIcon({
        className: '',
        html: `<div class="chronicle-pin" style="background:${color}"><span>${'✦'}</span></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 26],
        popupAnchor: [0, -24],
      });

      L.marker(t.coordinates, { icon })
        .addTo(map)
        .bindPopup(
          `<strong>${t.name}</strong><br/>${t.address}<br/><em>${t.mulnayak}</em><br/>
           <a href="${t.href}" data-slug="${t.slug}" class="chronicle-popup-link">Read the archival record →</a>`,
          { autoPan: true, keepInView: true }
        );
      bounds.push(t.coordinates);
    });

    // Intercept popup links so they route through React Router instead of a
    // full page reload.
    map.on('popupopen', (e) => {
      const link = e.popup.getElement()?.querySelector('.chronicle-popup-link');
      link?.addEventListener('click', (ev) => {
        ev.preventDefault();
        navigate(link.getAttribute('href'));
      });
    });

    // Leaflet computes a bogus zoom if fitBounds runs before the container has
    // its final CSS size. The ref guard covers StrictMode's double-mount in dev.
    requestAnimationFrame(() => {
      if (mapRef.current !== map) return;
      map.invalidateSize();
      map.fitBounds(bounds, { padding: [40, 40] });
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [navigate]);

  return (
    <div
      ref={mapElRef}
      className="chronicle-map"
      role="img"
      aria-label="Map of all 12 Shri Digambar Jain Panchayat temples across Delhi, with pins coloured by historical era."
    />
  );
}

export default function HistoryPage() {
  // Timeline milestones keep their chronological order but are banded by era.
  const timelineByEra = CHRONOLOGICAL_TIMELINE.reduce((acc, milestone) => {
    const last = acc[acc.length - 1];
    if (last && last.eraGroup === milestone.eraGroup) last.milestones.push(milestone);
    else acc.push({ eraGroup: milestone.eraGroup, milestones: [milestone] });
    return acc;
  }, []);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '90px' }}>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, hsl(var(--charcoal)) 0%, #2C1810 100%)', padding: '5rem 0 4rem', borderBottom: '3px solid hsl(var(--saffron))' }}>
        <div className="container-heritage">
          <div style={{ maxWidth: '760px' }}>
            <span style={{ ...sectionLabel, color: 'hsl(var(--saffron))', display: 'block', marginBottom: '1rem' }}>
              Shahjahanabad Archival Record
            </span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'hsl(var(--ivory))', lineHeight: 1.15, marginBottom: '1.5rem' }}>
              Historic Jain Temples of Old Delhi
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.8, marginBottom: '2rem' }}>
              From three idols consecrated in 1491 to twelve shrines still opening their doors each
              morning, this is the continuous record of the temples held by the Shri Digambar Jain
              Panchayat, Old Delhi — told in five chapters.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
              {HISTORY_HERO_STATS.map(({ value, label }) => (
                <div key={label}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'hsl(var(--saffron))', lineHeight: 1 }}>{value}</p>
                  <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.3rem' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Five story acts */}
      <div style={{ backgroundColor: '#FAF5EF', padding: '5rem 0' }}>
        <div className="container-heritage">
          <span style={{ ...sectionLabel, display: 'block', marginBottom: '0.6rem' }}>The Chronicle</span>
          <h2 style={{ ...headingStyle, marginBottom: '0.5rem' }}>Five Chapters, Twelve Temples</h2>
          <p style={{ fontSize: '0.9rem', color: '#777', marginBottom: '4rem', maxWidth: '640px', lineHeight: 1.7 }}>
            Each chapter follows the shrines that were founded, rebuilt, or rescued within it.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
            {STORY_ACTS.map((act, i) => (
              <section key={act.id} className={`chronicle-act${i % 2 === 1 ? ' chronicle-act--reverse' : ''}`}>
                <div className="chronicle-act__media" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <ChroniclePhoto photo={act.photo} />
                  {act.secondaryPhoto && <ChroniclePhoto photo={act.secondaryPhoto} short />}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.8rem' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', color: ERA_META[act.eraGroup].color, fontWeight: 700 }}>
                      {act.actLabel}
                    </span>
                    <span style={{ width: '18px', height: '1px', backgroundColor: 'rgba(0,0,0,0.2)' }} />
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B8860B', backgroundColor: 'rgba(184,134,11,0.1)', border: '1px solid rgba(184,134,11,0.25)', borderRadius: '4px', padding: '0.18rem 0.55rem' }}>
                      {act.era}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)', color: 'hsl(var(--charcoal))', lineHeight: 1.25, marginBottom: '1.2rem' }}>
                    {act.title}
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                    {act.narrative.map((para, p) => (
                      <p key={p} style={{ fontSize: '0.95rem', color: '#4A4A4A', lineHeight: 1.85 }}>{para}</p>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {act.templesLinked.map((slug) => <TempleChip key={slug} slug={slug} />)}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Architectural evolution */}
      <div style={{ backgroundColor: '#fff', padding: '5rem 0', borderTop: '1px solid rgba(184,134,11,0.15)' }}>
        <div className="container-heritage">
          <span style={{ ...sectionLabel, display: 'block', marginBottom: '0.6rem' }}>Architectural Evolution</span>
          <h2 style={{ ...headingStyle, marginBottom: '0.5rem' }}>Before and After the Spire</h2>
          <p style={{ fontSize: '0.9rem', color: '#777', marginBottom: '3rem', maxWidth: '660px', lineHeight: 1.7 }}>
            The 1807 permission to raise a shikhara splits the Panchayat&rsquo;s temples into two
            building traditions — both still standing, a few lanes apart.
          </p>

          <div className="chronicle-folios">
            {ARCHITECTURAL_EVOLUTION.map((folio) => (
              <div key={folio.id} className="heritage-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                    <span style={{ ...sectionLabel, fontSize: '0.66rem' }}>{folio.label}</span>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff', backgroundColor: 'hsl(var(--charcoal))', borderRadius: '4px', padding: '0.15rem 0.5rem' }}>
                      {folio.period}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'hsl(var(--charcoal))', marginBottom: '0.6rem' }}>
                    {folio.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#666', lineHeight: 1.7 }}>{folio.summary}</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  {folio.photos.map((photo) => (
                    <figure key={photo.src} style={{ margin: 0 }}>
                      <img src={photo.src} alt={photo.alt} loading="lazy" className="chronicle-photo" style={{ aspectRatio: '4 / 3' }} />
                      <figcaption style={{ fontSize: '0.7rem', color: '#8A7B5C', marginTop: '0.4rem', lineHeight: 1.4 }}>
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>

                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {folio.callouts.map((callout) => (
                    <li key={callout.title}>
                      <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'hsl(var(--charcoal))', marginBottom: '0.25rem' }}>
                        {callout.title}
                      </p>
                      <p style={{ fontSize: '0.84rem', color: '#666', lineHeight: 1.65, marginBottom: '0.4rem' }}>
                        {callout.detail}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {callout.temples.map((slug) => <TempleChip key={slug} slug={slug} />)}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sanctum craftsmanship */}
      <div style={{ backgroundColor: '#FAF5EF', padding: '5rem 0' }}>
        <div className="container-heritage">
          <span style={{ ...sectionLabel, display: 'block', marginBottom: '0.6rem' }}>Sanctum Craftsmanship</span>
          <h2 style={{ ...headingStyle, marginBottom: '0.5rem' }}>Four Crafts of the Panchayat Sanctums</h2>
          <p style={{ fontSize: '0.9rem', color: '#777', marginBottom: '3rem', maxWidth: '640px', lineHeight: 1.7 }}>
            Photographed inside the temples themselves.
          </p>

          <div className="chronicle-craft-grid">
            {SANCTUM_CRAFTSMANSHIP.map((card) => (
              <div key={card.id} className="heritage-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: card.photos.length > 1 ? '1fr 1fr' : '1fr', gap: '0.75rem' }}>
                  {card.photos.map((photo) => (
                    <figure key={photo.src} style={{ margin: 0 }}>
                      <img src={photo.src} alt={photo.alt} loading="lazy" className="chronicle-photo" style={{ aspectRatio: '4 / 3' }} />
                      <figcaption style={{ fontSize: '0.7rem', color: '#8A7B5C', marginTop: '0.4rem' }}>{photo.caption}</figcaption>
                    </figure>
                  ))}
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: 'hsl(var(--charcoal))', marginBottom: '0.5rem' }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#666', lineHeight: 1.7, marginBottom: '0.75rem' }}>{card.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {card.temples.map((slug) => <TempleChip key={slug} slug={slug} />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chronological timeline */}
      <div style={{ backgroundColor: 'hsl(var(--charcoal))', padding: '5rem 0' }}>
        <div className="container-heritage">
          <span style={{ ...sectionLabel, color: 'hsl(var(--saffron))', display: 'block', marginBottom: '0.6rem' }}>
            Chronological Timeline
          </span>
          <h2 style={{ ...headingStyle, color: 'hsl(var(--ivory))', marginBottom: '0.5rem' }}>
            Sixteen Milestones, 1491 to the Present
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.45)', marginBottom: '3rem' }}>
            Every milestone links to the temple it belongs to.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {timelineByEra.map((band) => (
              <div key={band.eraGroup}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.75rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: ERA_META[band.eraGroup].color, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
                    {ERA_META[band.eraGroup].label}
                  </span>
                </div>

                <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>
                  <div style={{ position: 'absolute', left: '10px', top: 0, bottom: 0, width: '2px', backgroundColor: ERA_META[band.eraGroup].color, opacity: 0.45 }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {band.milestones.map((m) => (
                      <div key={`${m.year}-${m.title}`} style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-2.5rem', top: '5px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'hsl(var(--charcoal))', border: `2px solid ${ERA_META[band.eraGroup].color}` }} />
                        <p style={{ fontSize: '0.76rem', fontWeight: 700, color: 'hsl(var(--saffron))', letterSpacing: '0.06em', marginBottom: '0.3rem' }}>
                          {m.year}
                        </p>
                        <h3 style={{ fontSize: '1rem', color: 'hsl(var(--ivory))', marginBottom: '0.45rem' }}>{m.title}</h3>
                        <p style={{ fontSize: '0.89rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: '0.5rem', maxWidth: '680px' }}>
                          {m.description}
                        </p>
                        <Link
                          to={`/temples/${m.templeSlug}#history`}
                          style={{ fontSize: '0.78rem', fontWeight: 600, color: 'hsl(var(--saffron))', textDecoration: 'none' }}
                        >
                          {m.templeName} →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Temple map + index */}
      <div style={{ backgroundColor: '#fff', padding: '5rem 0' }}>
        <div className="container-heritage">
          <span style={{ ...sectionLabel, display: 'block', marginBottom: '0.6rem' }}>The Twelve Temples</span>
          <h2 style={{ ...headingStyle, marginBottom: '0.5rem' }}>Mapped Across Delhi</h2>
          <p style={{ fontSize: '0.9rem', color: '#777', marginBottom: '2.5rem', maxWidth: '660px', lineHeight: 1.7 }}>
            Pins are coloured by the chapter each temple belongs to. Select any temple to read its
            full archival record.
          </p>

          <div className="chronicle-map-grid">
            <ChronicleMap />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {TEMPLE_MAP_POINTS.map((t) => (
                <Link
                  key={t.slug}
                  to={t.href}
                  style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start', padding: '0.7rem 0.85rem', borderRadius: '8px', border: '1px solid rgba(184,134,11,0.18)', textDecoration: 'none', backgroundColor: '#FAF5EF' }}
                >
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: ERA_META[t.eraGroup].color, flexShrink: 0, marginTop: '0.35rem' }} />
                  <span>
                    <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'hsl(var(--charcoal))', lineHeight: 1.35 }}>
                      {t.name}
                    </span>
                    <span style={{ display: 'block', fontSize: '0.74rem', color: '#8A7B5C', marginTop: '0.15rem', lineHeight: 1.45 }}>
                      {t.address}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ backgroundColor: '#FAF5EF', padding: '4rem 0', textAlign: 'center', borderTop: '1px solid rgba(184,134,11,0.15)' }}>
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
