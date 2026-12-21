import React from 'react';

// Small set of thin-stroke SVG icons in the site's saffron-gold accent,
// replacing raw emoji on the Birds Hospital page. Each takes the same
// size/color/strokeWidth props so they drop in interchangeably.
const base = (size, color, strokeWidth) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: color,
  strokeWidth,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});

export function HeartPulseIcon({ size = 28, color = '#B8860B', strokeWidth = 1.6 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
      <path d="M3.5 12h3l1.5-3 2.5 6 1.5-3h8" />
    </svg>
  );
}

export function AmbulanceIcon({ size = 28, color = '#B8860B', strokeWidth = 1.6 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M2 17V9a1 1 0 0 1 1-1h9v9" />
      <path d="M12 8h4.5l3.5 4v5" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
      <line x1="6.5" y1="6.5" x2="6.5" y2="9.5" />
      <line x1="5" y1="8" x2="8" y2="8" />
    </svg>
  );
}

export function StethoscopeIcon({ size = 28, color = '#B8860B', strokeWidth = 1.6 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M4.5 3v6a4 4 0 0 0 8 0V3" />
      <path d="M8.5 13v2a5 5 0 0 0 10 0v-2.5" />
      <circle cx="19" cy="9.5" r="2" />
      <line x1="4.5" y1="3" x2="3" y2="3" />
      <line x1="8.5" y1="3" x2="10" y2="3" />
    </svg>
  );
}

export function FeatherIcon({ size = 28, color = '#B8860B', strokeWidth = 1.6 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M20.5 3.5c-4 0-13 3-15 9-1.2 3.6 0 6 2 6 6-2 9-11 9-15" />
      <line x1="16" y1="8" x2="2" y2="22" />
      <line x1="17.5" y1="15" x2="9" y2="15" />
    </svg>
  );
}

export function AwardIcon({ size = 28, color = '#B8860B', strokeWidth = 1.6 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <circle cx="12" cy="8" r="6" />
      <path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5" />
    </svg>
  );
}

export function ClockIcon({ size = 28, color = '#B8860B', strokeWidth = 1.6 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function HeartIcon({ size = 28, color = '#B8860B', strokeWidth = 1.6 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  );
}

export function PhoneIcon({ size = 18, color = 'currentColor', strokeWidth = 2 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.38 1.26 4.8L2 22l5.44-1.33a9.9 9.9 0 0 0 4.6 1.12h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.09h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.76.83-3.02-.2-.31a8.14 8.14 0 0 1-1.26-4.3c0-4.51 3.68-8.19 8.21-8.19 2.19 0 4.25.86 5.8 2.41a8.14 8.14 0 0 1 2.4 5.8c0 4.52-3.68 8.17-8.19 8.17Zm4.5-6.13c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.21-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.17 1.73 2.64 4.2 3.7.59.25 1.05.4 1.41.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.08.14-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 18, color = 'currentColor', strokeWidth = 2.2, style }) {
  return (
    <svg {...base(size, color, strokeWidth)} style={style}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function LeafIcon({ size = 20, color = '#4A7C3C', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M11 20A7 7 0 0 1 4 13a12 12 0 0 1 12-12 1 1 0 0 1 1 1 12 12 0 0 1-6 14Z" />
      <path d="M12 20a12 12 0 0 1 8-10" />
    </svg>
  );
}

export function DoveIcon({ size = 24, color = '#B8860B', strokeWidth = 1.6 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M3 13c2-5 7-8 12-7-1 1-1.5 2-1.5 3 2.5 0 5 1 6.5 3-2 0-3.5.5-4.5 1.5 1 2.5-.5 5.5-4 6.5" />
      <path d="M9 13c-2 1-4 3-5 6" />
      <circle cx="16" cy="9" r="0.6" fill={color} stroke="none" />
    </svg>
  );
}

export function AlertIcon({ size = 20, color = '#B45309', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M10.29 3.86 1.82 18a1 1 0 0 0 .86 1.5h18.64a1 1 0 0 0 .86-1.5L13.71 3.86a1 1 0 0 0-1.72 0Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

// Guiding Principles infographic set (Birds Hospital)
export function WheatIcon({ size = 20, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M12 21V9" />
      <path d="M12 9c1.6-.9 2.1-2.5 1.6-4.3" />
      <path d="M12 9c-1.6-.9-2.1-2.5-1.6-4.3" />
      <path d="M12 13.5c1.6-.9 2.1-2.5 1.6-4.3" />
      <path d="M12 13.5c-1.6-.9-2.1-2.5-1.6-4.3" />
      <circle cx="12" cy="4.2" r="1.3" fill={color} stroke="none" />
    </svg>
  );
}

export function SproutIcon({ size = 20, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M12 20v-7.2" />
      <path d="M12 12.8c0-3 2.4-4.1 5-4.1.1 3-1.9 5.1-5 5.1" />
      <path d="M12 13.4c0-2.6-1.9-3.7-4-3.7-.1 2.6 1.5 4.1 4 4.1" />
    </svg>
  );
}

export function AppleIcon({ size = 20, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M12 8.2c-3 0-5.1 2.3-5.1 5.6S9 20 12 20s5.1-3.3 5.1-6.2S15 8.2 12 8.2Z" />
      <path d="M12 8.2c0-1.4.6-2.4 1.8-3" />
      <path d="M13.4 6.4c.9-.7 1.9-.5 2.4.1" />
    </svg>
  );
}

export function CarrotIcon({ size = 20, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M12 9.5 14 21l-2 1.8-2-1.8 2-11.5Z" />
      <path d="M12 9.5c0-2 .9-3.3 2.3-4" />
      <path d="M12 9.5c0-2-.9-3.3-2.3-4" />
      <path d="M12 9.5V4.8" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, color = 'currentColor', strokeWidth = 2 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <line x1="4" y1="12" x2="18.5" y2="12" />
      <path d="M13 6.5 18.5 12 13 17.5" />
    </svg>
  );
}

export function SunIcon({ size = 20, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v3M12 18.5v3M4.5 4.5l2.1 2.1M17.4 17.4l2.1 2.1M2.5 12h3M18.5 12h3M4.5 19.5l2.1-2.1M17.4 6.6l2.1-2.1" />
    </svg>
  );
}

export function BanIcon({ size = 20, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <circle cx="12" cy="12" r="9" />
      <line x1="5.5" y1="18.5" x2="18.5" y2="5.5" />
    </svg>
  );
}

export function FootprintsIcon({ size = 20, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <ellipse cx="8.3" cy="15.2" rx="2.1" ry="3.1" transform="rotate(-18 8.3 15.2)" />
      <ellipse cx="16" cy="9" rx="2.1" ry="3.1" transform="rotate(18 16 9)" />
      <circle cx="6.6" cy="10.6" r="0.85" fill={color} stroke="none" />
      <circle cx="17.7" cy="14.6" r="0.85" fill={color} stroke="none" />
    </svg>
  );
}

export function CameraOffIcon({ size = 20, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <rect x="3" y="7.5" width="18" height="11.5" rx="2" />
      <path d="M8.2 7.5 9.5 5.3h5L15.8 7.5" />
      <circle cx="12" cy="13.2" r="3" />
    </svg>
  );
}

export function MapPinIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function MaximizeIcon({ size = 16, color = 'currentColor', strokeWidth = 2 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 24, color = 'currentColor', strokeWidth = 2.2 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 24, color = 'currentColor', strokeWidth = 2.2 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function CloseIcon({ size = 22, color = 'currentColor', strokeWidth = 2.2 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

// ── Added for the Dharamshala redesign ──────────────────────────────

export function SnowflakeIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="4.9" y1="6" x2="19.1" y2="18" />
      <line x1="4.9" y1="18" x2="19.1" y2="6" />
      <path d="M8 4l4 2 4-2M8 20l4-2 4 2M4 8l2 4-2 4M20 8l-2 4 2 4" />
    </svg>
  );
}

export function DropletIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M12 2.5s6.5 7.1 6.5 11.4a6.5 6.5 0 0 1-13 0C5.5 9.6 12 2.5 12 2.5z" />
    </svg>
  );
}

export function BedIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M2 18v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6" />
      <path d="M2 18v2M22 18v2" />
      <path d="M2 13v-3a2 2 0 0 1 2-2h7v5" />
      <circle cx="6.5" cy="10" r="1" />
    </svg>
  );
}

export function UsersIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function BuildingIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <line x1="9" y1="7" x2="9" y2="7.01" />
      <line x1="15" y1="7" x2="15" y2="7.01" />
      <line x1="9" y1="11" x2="9" y2="11.01" />
      <line x1="15" y1="11" x2="15" y2="11.01" />
      <line x1="9" y1="15" x2="9" y2="15.01" />
      <line x1="15" y1="15" x2="15" y2="15.01" />
      <path d="M9 22v-4h6v4" />
    </svg>
  );
}

export function TrainIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <rect x="4" y="3" width="16" height="13" rx="3" />
      <line x1="4" y1="11" x2="20" y2="11" />
      <line x1="8" y1="19" x2="6" y2="22" />
      <line x1="16" y1="19" x2="18" y2="22" />
      <circle cx="8.5" cy="14" r="0.6" />
      <circle cx="15.5" cy="14" r="0.6" />
    </svg>
  );
}

export function ArrowUpDownIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M7 15l5 5 5-5M7 9l5-5 5 5" />
    </svg>
  );
}

export function TvIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <rect x="2" y="5" width="20" height="13" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="18" x2="12" y2="21" />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M12 2l8 3.5v6c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5v-6L12 2z" />
      <polyline points="9 12 11 14 15.5 9.5" />
    </svg>
  );
}

export function UtensilsIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d="M4 2v7a2 2 0 0 0 2 2v11M4 2v7M7 2v7M4 9h3" />
      <path d="M17 2c-1.5 2-2 4-2 7s.5 5 2 6v9" />
    </svg>
  );
}

export function CalendarIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function LandmarkIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <line x1="3" y1="22" x2="21" y2="22" />
      <line x1="6" y1="18" x2="6" y2="11" />
      <line x1="10" y1="18" x2="10" y2="11" />
      <line x1="14" y1="18" x2="14" y2="11" />
      <line x1="18" y1="18" x2="18" y2="11" />
      <polygon points="12 2 21 9 3 9" />
    </svg>
  );
}

export function CheckCircleIcon({ size = 16, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="8 12 11 15 16 9" />
    </svg>
  );
}
