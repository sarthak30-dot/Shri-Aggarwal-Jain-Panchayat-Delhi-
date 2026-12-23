import React, { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './icons';

// Full-view photo preview for a temple card or the detail-page hero image.
// Esc closes, arrow keys navigate when the temple has more than one photo,
// and the caption always carries darshan hours plus a Google Maps CTA so the
// lightbox is a dead end only for photos, never for planning an actual visit.
export default function TempleLightboxModal({ temple, images, initialIndex = 0, onClose }) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => setIndex(initialIndex), [initialIndex, temple]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && images.length > 1) setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight' && images.length > 1) setIndex((i) => (i + 1) % images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [images.length, onClose]);

  if (!temple || !images || images.length === 0) return null;

  // Every click handler here stops propagation, not just prevents default —
  // this modal is rendered as a React child of TempleCard (via a portal to
  // document.body for z-index/clipping reasons only; a portal does NOT
  // detach it from React's event tree, which bubbles synthetic events along
  // component ancestry rather than DOM position). Without stopPropagation,
  // closing the lightbox — even via the backdrop or the × button — would
  // still bubble up to the card's own onClick and navigate to the temple's
  // detail page right after.
  const close = (e) => { e.stopPropagation(); onClose(); };
  const showPrev = (e) => { e.stopPropagation(); setIndex((i) => (i - 1 + images.length) % images.length); };
  const showNext = (e) => { e.stopPropagation(); setIndex((i) => (i + 1) % images.length); };

  return (
    <div
      className="temple-lightbox-backdrop"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={`${temple.name} photo viewer`}
    >
      <button className="temple-lightbox-close" onClick={close} aria-label="Close photo viewer">
        <CloseIcon size={22} color="#fff" />
      </button>

      {images.length > 1 && (
        <button className="temple-lightbox-nav temple-lightbox-nav--prev" onClick={showPrev} aria-label="Previous photo">
          <ChevronLeftIcon size={28} color="#fff" />
        </button>
      )}

      <div className="temple-lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={images[index]} alt={temple.name} className="temple-lightbox-image"
            loading="lazy"
            decoding="async"
          />
        <div className="temple-lightbox-caption">
          <h3>{temple.name}</h3>
          <p className="temple-lightbox-location">{temple.location}</p>
          {temple.visitorInfo?.darshanTimings && (
            <p className="temple-lightbox-hours">Darshan: {temple.visitorInfo.darshanTimings}</p>
          )}
          {temple.visitorInfo?.googleMapsUrl && (
            <a
              href={temple.visitorInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-saffron"
              style={{ boxShadow: 'none', fontSize: '0.875rem', padding: '0.6rem 1.25rem', marginTop: '0.75rem', display: 'inline-block' }}
            >
              Photos & Directions on Google Maps ↗
            </a>
          )}
        </div>
        {images.length > 1 && (
          <div className="temple-lightbox-counter">{index + 1} / {images.length}</div>
        )}
      </div>

      {images.length > 1 && (
        <button className="temple-lightbox-nav temple-lightbox-nav--next" onClick={showNext} aria-label="Next photo">
          <ChevronRightIcon size={28} color="#fff" />
        </button>
      )}
    </div>
  );
}
