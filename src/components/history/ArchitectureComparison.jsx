import { useMemo, useState } from 'react';
import { ARCHITECTURAL_EVOLUTION } from '../../data/historyChronicle';
import TempleChip from './TempleChip';

// Was #161a22, a cold slate blue-grey — the one surface on the site that
// belonged to no part of the palette. The deep maroon is the same band the
// masthead strip, the footer and the timeline use. Gold text measures
// 5.06:1 on it, so the temple chips inside clear AA.
const BAND = '#431110';

export default function ArchitectureComparison() {
  const [folioIndex, setFolioIndex] = useState(0);
  const [calloutIndex, setCalloutIndex] = useState(0);

  const folio = ARCHITECTURAL_EVOLUTION[folioIndex];
  const callout = folio.callouts[calloutIndex];

  // Show whichever of this folio's photographs actually depicts a temple the
  // selected callout names; otherwise fall back to the folio's lead image, so
  // the viewer never shows a temple the callout isn't talking about.
  const viewerPhoto = useMemo(() => {
    const match = folio.photos.find((photo) => callout.temples.includes(photo.temple));
    return match ?? folio.photos[0];
  }, [folio, callout]);

  const selectFolio = (index) => {
    setFolioIndex(index);
    setCalloutIndex(0);
  };

  const comparisonColumns = [
    { label: 'Skyline', value: folio.comparison.skyline },
    { label: 'Sanctum Placement', value: folio.comparison.sanctumPlacement },
    { label: 'Craftsmanship', value: folio.comparison.craftsmanship },
    { label: 'Landmark Shrines', temples: folio.comparison.landmarkShrines },
  ];

  return (
    <section style={{ backgroundColor: BAND, padding: '5rem 0' }}>
      <div className="container-heritage">

        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'hsl(var(--gold))',
            display: 'block',
            marginBottom: '0.6rem',
          }}
        >
          Architectural Evolution
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
            color: 'hsl(var(--ivory))',
            marginBottom: '0.6rem',
          }}
        >
          Before and After the Spire
        </h2>
        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: '42rem', marginBottom: '2rem' }}>
          The 1807 permission to raise a shikhara splits the Panchayat&rsquo;s temples into two
          building traditions — both still standing, a few lanes apart.
        </p>

        {/* Era toggle */}
        <div className="architecture__toggle" role="tablist" aria-label="Choose a building tradition">
          {ARCHITECTURAL_EVOLUTION.map((f, i) => {
            const active = i === folioIndex;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectFolio(i)}
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  color: active ? BAND : 'hsl(var(--gold))',
                  backgroundColor: active ? 'hsl(var(--gold))' : 'transparent',
                  border: '1.5px solid hsl(var(--gold))',
                  borderRadius: '24px',
                  padding: '0.5rem 1.2rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.25s, color 0.25s',
                }}
              >
                {f.toggleLabel}
              </button>
            );
          })}
        </div>

        <div className="architecture__grid">

          {/* Framed viewer */}
          <figure
            style={{
              margin: 0,
              border: '1px solid rgba(181, 139, 57,0.45)',
              borderRadius: '12px',
              padding: '0.6rem',
              backgroundColor: 'rgba(255,255,255,0.03)',
            }}
          >
            <div className="architecture__stage">
              {folio.photos.map((photo) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  aria-hidden={photo.src !== viewerPhoto.src}
                  className="architecture__stage-img"
                  style={{ opacity: photo.src === viewerPhoto.src ? 1 : 0 }}
            loading="lazy"
            decoding="async"
          />
              ))}
            </div>
            <figcaption style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.75rem', lineHeight: 1.5, padding: '0 0.3rem 0.2rem' }}>
              {viewerPhoto.caption}
            </figcaption>
          </figure>

          {/* Numbered callouts */}
          <div>
            <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              {folio.summary}
            </p>

            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {folio.callouts.map((c, i) => {
                const active = i === calloutIndex;
                return (
                  <li key={c.title}>
                    <button
                      type="button"
                      onClick={() => setCalloutIndex(i)}
                      aria-expanded={active}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        display: 'flex',
                        gap: '0.85rem',
                        alignItems: 'flex-start',
                        background: active ? 'rgba(181, 139, 57,0.1)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${active ? 'rgba(181, 139, 57,0.45)' : 'rgba(255,255,255,0.08)'}`,
                        borderRadius: '10px',
                        padding: '0.9rem 1rem',
                        cursor: 'pointer',
                        transition: 'background-color 0.25s, border-color 0.25s',
                      }}
                    >
                      <span
                        style={{
                          flexShrink: 0,
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.875rem',
                          fontWeight: 700,
                          color: active ? BAND : 'hsl(var(--gold))',
                          backgroundColor: active ? 'hsl(var(--gold))' : 'transparent',
                          border: '1px solid hsl(var(--gold))',
                        }}
                      >
                        {i + 1}
                      </span>

                      <span style={{ flex: 1 }}>
                        <span style={{ display: 'block', fontSize: '0.95rem', fontWeight: 700, color: 'hsl(var(--ivory))', marginBottom: active ? '0.4rem' : 0, lineHeight: 1.4 }}>
                          {c.title}
                        </span>
                        {active && (
                          <>
                            <span style={{ display: 'block', fontSize: '0.95rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: '0.55rem' }}>
                              {c.detail}
                            </span>
                            <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                              {c.temples.map((slug) => <TempleChip key={slug} slug={slug} tone="dark" />)}
                            </span>
                          </>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* 4-column comparison strip */}
        <div className="architecture__strip">
          {comparisonColumns.map((col) => (
            <div
              key={col.label}
              style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '10px',
                padding: '1.1rem 1.15rem',
              }}
            >
              <p
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'hsl(var(--gold))',
                  marginBottom: '0.6rem',
                }}
              >
                {col.label}
              </p>

              {col.temples ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {col.temples.map((slug) => <TempleChip key={slug} slug={slug} tone="dark" />)}
                </div>
              ) : (
                <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.68)', lineHeight: 1.65 }}>
                  {col.value}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
