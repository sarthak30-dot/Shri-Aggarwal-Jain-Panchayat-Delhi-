import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { TEMPLE_MAP_POINTS } from '../../data/historyChronicle';
import { ERA_META } from './templeLookup';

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
      const icon = L.divIcon({
        className: '',
        html: `<div class="chronicle-pin" style="background:${ERA_META[t.eraGroup].color}"><span>✦</span></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 26],
        popupAnchor: [0, -24],
      });

      L.marker(t.coordinates, { icon })
        .addTo(map)
        .bindPopup(
          `<strong>${t.name}</strong><br/>${t.address}<br/><em>${t.mulnayak}</em><br/>
           <a href="${t.href}" class="chronicle-popup-link">Read the archival record →</a>`,
          { autoPan: true, keepInView: true }
        );
      bounds.push(t.coordinates);
    });

    // Popups render outside React's tree, so their links would otherwise
    // trigger a full page load — hand them to the router instead.
    map.on('popupopen', (e) => {
      const link = e.popup.getElement()?.querySelector('.chronicle-popup-link');
      link?.addEventListener('click', (ev) => {
        ev.preventDefault();
        navigate(link.getAttribute('href'));
      });
    });

    // Leaflet reads its container size synchronously, and on the first paint
    // frame that box is still 0x0 — fitBounds would compute a bogus zoom. The
    // ref check guards against StrictMode's dev double-mount.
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

export default function ChronicleMapSection() {
  return (
    <section style={{ backgroundColor: '#fff', padding: '5rem 0' }}>
      <div className="container-heritage">
        <span
          style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#B8860B',
            display: 'block',
            marginBottom: '0.6rem',
          }}
        >
          The Twelve Temples
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
            color: 'hsl(var(--charcoal))',
            marginBottom: '0.6rem',
          }}
        >
          Mapped Across Delhi
        </h2>
        <p style={{ fontSize: '0.92rem', color: '#777', lineHeight: 1.7, maxWidth: '42rem', marginBottom: '2.5rem' }}>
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
                style={{
                  display: 'flex',
                  gap: '0.7rem',
                  alignItems: 'flex-start',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(184,134,11,0.18)',
                  textDecoration: 'none',
                  backgroundColor: '#FAF5EF',
                }}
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
    </section>
  );
}
