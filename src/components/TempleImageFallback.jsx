import React from 'react';

// Dignified placeholder for a temple whose photo on file turned out to be
// wrong (imageStatus 'needs_photo' in data/temples.js) — showing someone
// else's temple, or the wrong institution entirely, is worse for a heritage
// site than honestly saying the photograph isn't ready yet. A warm parchment
// card with a thin-line shikhara watermark, rather than a blank grey box.
export default function TempleImageFallback({ compact = false, googleMapsUrl }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        minHeight: compact ? undefined : '320px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: compact ? '0.45rem' : '0.75rem',
        background: '#F7F1E3',
        padding: compact ? '1rem' : '2rem',
        textAlign: 'center',
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={compact ? 36 : 60}
        height={compact ? 36 : 60}
        viewBox="0 0 64 64"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: 0.55 }}
      >
        <path d="M32 4 L37 15 L32 11.5 L27 15 Z" />
        <path d="M23 15 L32 7 L41 15 L41 29 L23 29 Z" />
        <path d="M13 29 L32 18 L51 29" />
        <rect x="13" y="29" width="38" height="21" />
        <line x1="22" y1="37" x2="22" y2="50" />
        <line x1="32" y1="37" x2="32" y2="50" />
        <line x1="42" y1="37" x2="42" y2="50" />
        <line x1="9" y1="50" x2="55" y2="50" />
      </svg>
      <p
        style={{
          fontSize: compact ? '0.68rem' : '0.82rem',
          fontWeight: compact ? 600 : 500,
          letterSpacing: '0.03em',
          color: '#7A5C12',
          maxWidth: '280px',
          lineHeight: 1.5,
        }}
      >
        {compact ? 'Photo pending' : 'Archival Photograph Coming Soon'}
      </p>
      {!compact && googleMapsUrl && (
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: '0.875rem', fontWeight: 600, color: '#8A6420', textDecoration: 'underline' }}
        >
          See Community Photos on Google Maps ↗
        </a>
      )}
    </div>
  );
}
