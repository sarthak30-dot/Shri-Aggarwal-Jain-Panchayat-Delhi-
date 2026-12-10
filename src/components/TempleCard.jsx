import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import TempleImageFallback from './TempleImageFallback';
import TempleLightboxModal from './TempleLightboxModal';
import { MaximizeIcon, MapPinIcon } from './icons';
import { TRAIL_ORDER } from '../data/temples';

function TempleCard({ temple, onShowOnMap }) {
  const navigate = useNavigate();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const stopIndex = TRAIL_ORDER.indexOf(temple.slug);
  const isOnTrail = stopIndex !== -1;
  const stopLabel = isOnTrail ? `Stop ${String(stopIndex + 1).padStart(2, '0')}` : 'Off-Trail';
  const hasPhoto = temple.imageStatus !== 'needs_photo';
  const neighborhood = temple.location.split(',')[0];
  const lightboxImages = temple.images?.length ? temple.images : hasPhoto ? [temple.image] : [];

  const openMaps = (e) => {
    e.stopPropagation();
    window.open(temple.visitorInfo.googleMapsUrl, '_blank', 'noopener,noreferrer');
  };

  const openLightbox = (e) => {
    e.stopPropagation();
    setLightboxOpen(true);
  };

  const showOnMap = (e) => {
    e.stopPropagation();
    onShowOnMap?.(temple.slug);
  };

  return (
    <div
      className="heritage-card"
      onClick={() => navigate(`/temples/${temple.slug}`)}
      style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', cursor: 'pointer' }}
    >
      <div className="temple-card-media">
        {hasPhoto ? (
          <img src={temple.image} alt={temple.name} className="temple-card-img" />
        ) : (
          <TempleImageFallback compact googleMapsUrl={temple.visitorInfo.googleMapsUrl} />
        )}

        <div className="temple-card-vignette" />

        <span className={`temple-card-badge ${isOnTrail ? 'temple-card-badge--trail' : 'temple-card-badge--offtrail'}`}>
          {stopLabel}
        </span>

        <div className="temple-card-actions">
          {hasPhoto && (
            <button className="temple-card-icon-btn" onClick={openLightbox} aria-label="Expand photo">
              <MaximizeIcon size={14} color="#fff" />
            </button>
          )}
          <button className="temple-card-icon-btn" onClick={openMaps} aria-label="Open in Google Maps">
            <MapPinIcon size={14} color="#fff" />
          </button>
        </div>

        <div className="temple-card-caption">
          {neighborhood} · {temple.visitorInfo.darshanTimings}
        </div>

        {temple.videos && temple.videos.length > 0 && (
          <div
            style={{
              position: 'absolute', bottom: '2.2rem', right: '0.85rem',
              backgroundColor: 'rgba(0,0,0,0.65)',
              backdropFilter: 'blur(4px)',
              color: '#fff',
              padding: '0.25rem 0.55rem',
              borderRadius: '4px',
              fontSize: '0.65rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            {temple.videos.length} video{temple.videos.length > 1 ? 's' : ''}
          </div>
        )}
      </div>

      <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.6rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: '#B8860B', fontWeight: 500 }}>
            <MapPinIcon size={11} />
            {temple.location}
          </div>
          {temple.featured && (
            <span
              style={{
                backgroundColor: 'hsl(var(--saffron))',
                color: '#fff',
                padding: '0.2rem 0.55rem',
                borderRadius: '4px',
                fontSize: '0.62rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                flexShrink: 0,
              }}
            >
              Featured
            </span>
          )}
        </div>

        <h3 style={{ fontSize: '1.15rem', color: 'hsl(var(--charcoal))', lineHeight: 1.25 }}>{temple.name}</h3>

        <p style={{ fontSize: '0.82rem', fontStyle: 'italic', color: '#B8860B', fontWeight: 500 }}>
          "{temple.tagline}"
        </p>

        {/* The full description already lives on the detail page (one click
            away via "View Temple") — repeating it here just made every card
            tall and nearly identical in shape; the tagline + highlights
            carry enough to decide whether to click through. */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.5rem' }}>
          {temple.highlights.map((h) => (
            <span
              key={h}
              style={{
                fontSize: '0.7rem', fontWeight: 500,
                color: 'hsl(var(--charcoal))',
                backgroundColor: 'rgba(184, 134, 11, 0.08)',
                border: '1px solid rgba(184, 134, 11, 0.2)',
                borderRadius: '3px',
                padding: '0.2rem 0.55rem',
              }}
            >
              {h}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '0.8rem', fontWeight: 600,
              color: 'hsl(var(--saffron))', textTransform: 'uppercase',
              letterSpacing: '0.06em',
              display: 'flex', alignItems: 'center', gap: '0.35rem',
            }}
          >
            View Temple
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </span>

          {isOnTrail && onShowOnMap && (
            <button className="temple-card-show-on-map" onClick={showOnMap}>
              <MapPinIcon size={12} />
              Show on Map
            </button>
          )}
        </div>
      </div>

      {/* Portaled to document.body purely so it isn't clipped by this card's
          own overflow/stacking context — it does NOT, by itself, stop the
          card's onClick (navigate to the detail page) from firing when the
          lightbox is closed. React bubbles synthetic events along component
          ancestry, not DOM position, so a portaled child's click still
          reaches an ancestor's onClick unless the modal itself calls
          stopPropagation (see TempleLightboxModal). */}
      {lightboxOpen && createPortal(
        <TempleLightboxModal
          temple={temple}
          images={lightboxImages}
          onClose={() => setLightboxOpen(false)}
        />,
        document.body
      )}
    </div>
  );
}

export default TempleCard;
