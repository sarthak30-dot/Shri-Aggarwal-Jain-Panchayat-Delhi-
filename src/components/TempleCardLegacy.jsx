// The baseline temple card, kept verbatim for the restored homepage.
// /temples uses the redesigned TempleCard; the two are deliberately
// separate so restoring the homepage does not drag the inner page back.
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import TempleImageFallback from './TempleImageFallback';
import TempleLightboxModal from './TempleLightboxModal';
import { MaximizeIcon, MapPinIcon } from './icons';
import { TRAIL_ORDER } from '../data/temples';

function TempleCardLegacy({ temple, onShowOnMap }) {
  const navigate = useNavigate();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const stopIndex = TRAIL_ORDER.indexOf(temple.slug);
  const isOnTrail = stopIndex !== -1;
  const stopLabel = isOnTrail ? `Stop ${String(stopIndex + 1).padStart(2, '0')}` : 'Off-Trail';
  const hasPhoto = temple.imageStatus !== 'needs_photo';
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
      {/* Museum Placard treatment: the photo stays clean (no overlaid
          caption text, which can go illegible over a busy image) — the
          same facts move into their own interpretive-placard strip below
          it, split into three scannable cells instead of one run-on line. */}
      <div className="temple-card-media">
        {hasPhoto ? (
          <img src={temple.image} alt={temple.name} className="temple-card-img" />
        ) : (
          <TempleImageFallback compact googleMapsUrl={temple.visitorInfo.googleMapsUrl} />
        )}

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

        {temple.videos && temple.videos.length > 0 && (
          <div
            style={{
              position: 'absolute', bottom: '0.65rem', right: '0.65rem',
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

      <div className="temple-card-placard">
        <div className="temple-card-placard-cell">
          <span className="temple-card-placard-label">Established</span>
          <span className="temple-card-placard-value">{temple.established}</span>
        </div>
        <div className="temple-card-placard-cell">
          <span className="temple-card-placard-label">Darshan</span>
          <span className="temple-card-placard-value">{temple.visitorInfo.darshanTimings}</span>
        </div>
        <div className="temple-card-placard-cell">
          <span className="temple-card-placard-label">Metro</span>
          <span className="temple-card-placard-value">{temple.visitorInfo.walkingFromMetro}</span>
        </div>
      </div>

      <div style={{ padding: '1.5rem 1.75rem 1.75rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.5rem' }}>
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

        <p style={{ fontSize: '0.82rem', fontStyle: 'italic', color: '#B8860B', fontWeight: 500, flex: 1 }}>
          "{temple.tagline}"
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '0.8rem', fontWeight: 600,
              color: 'hsl(var(--saffron))', textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            View Temple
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

export default TempleCardLegacy;
