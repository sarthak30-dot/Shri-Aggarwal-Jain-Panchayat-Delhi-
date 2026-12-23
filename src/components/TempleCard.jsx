import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import TempleImageFallback from './TempleImageFallback';
import TempleLightboxModal from './TempleLightboxModal';
import { MaximizeIcon, MapPinIcon } from './icons';
import { TRAIL_ORDER } from '../data/temples';
import { thumbUrl } from '../data/thumbManifest';

function TempleCard({ temple, onShowOnMap }) {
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

  const thumbSrc = thumbUrl(temple.image);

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
          <img
            src={temple.image}
            /* The card renders at roughly 370px wide but the source files are
               1200-1600px, because the same photographs serve the detail
               pages and the lightbox. The 640w companion covers the card; the
               full file stays the large-viewport candidate. thumbUrl returns
               null when no companion was generated, and srcset is then
               omitted entirely rather than pointing at a missing file. */
            srcSet={thumbSrc ? `${thumbSrc} 640w, ${temple.image} 1300w` : undefined}
            sizes={thumbSrc ? '(max-width: 700px) 100vw, 400px' : undefined}
            alt={temple.nameHi || temple.name}
            className="temple-card-img"
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <TempleImageFallback compact googleMapsUrl={temple.visitorInfo.googleMapsUrl} />
        )}

        <span className={`temple-card-badge ${isOnTrail ? 'temple-card-badge--trail' : 'temple-card-badge--offtrail'}`}>
          {stopLabel}
        </span>

        <div className="temple-card-actions">
          {hasPhoto && (
            <button className="temple-card-icon-btn" onClick={openLightbox} aria-label="फ़ोटो बड़ा करें (Expand photo)">
              <MaximizeIcon size={14} color="#fff" />
            </button>
          )}
          <button className="temple-card-icon-btn" onClick={openMaps} aria-label="गूगल मैप्स में खोलें (Open in Google Maps)">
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
              fontSize: '0.78rem',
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

      {/* The placard now sits BELOW the temple's name. It used to sit above
          it, so the card read "1656 CE / 6:00 AM – 9:30 PM / 5 minute walk"
          before you learned which temple you were looking at. Its labels
          were also set at 9.6px — the smallest type on the site, for the
          information visitors most need. */}
      <div className="tcard-body">
        <div className="tcard-topline">
          <span className="tcard-loc">
            <MapPinIcon size={12} />
            {temple.location}
          </span>
          {temple.featured && (
            <span className="tcard-featured deva">प्रमुख</span>
          )}
        </div>

        <h3 className="tcard-name deva">{temple.nameHi || temple.name}</h3>
        {temple.nameHi && <p className="tcard-name-en">{temple.name}</p>}

        <p className="tcard-tagline">&ldquo;{temple.tagline}&rdquo;</p>

        <dl className="temple-card-placard">
          <div className="temple-card-placard-cell temple-card-placard-cell--darshan">
            <dt className="temple-card-placard-label">
              <span className="deva">दर्शन</span> · Darshan
            </dt>
            <dd className="temple-card-placard-value temple-card-placard-value--lg">
              {temple.visitorInfo.darshanTimings}
            </dd>
          </div>
          <div className="temple-card-placard-cell">
            <dt className="temple-card-placard-label">
              <span className="deva">स्थापना</span> · Established
            </dt>
            <dd className="temple-card-placard-value">{temple.established}</dd>
          </div>
          <div className="temple-card-placard-cell">
            <dt className="temple-card-placard-label">
              <span className="deva">मेट्रो</span> · Metro
            </dt>
            <dd className="temple-card-placard-value">{temple.visitorInfo.walkingFromMetro}</dd>
          </div>
        </dl>

        <div className="tcard-actions">
          <span className="tcard-view deva">मंदिर देखें →</span>
          {isOnTrail && onShowOnMap && (
            <button className="temple-card-show-on-map" onClick={showOnMap}>
              <MapPinIcon size={12} />
              <span className="deva">नक़्शे पर देखें</span>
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
