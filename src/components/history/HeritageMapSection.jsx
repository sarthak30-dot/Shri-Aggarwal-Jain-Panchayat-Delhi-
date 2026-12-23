import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { TEMPLE_MAP_POINTS } from '../../data/historyChronicle';
import { ERA_META, FILTER_CATEGORIES, matchesFilter } from './templeLookup';

const FLY_ZOOM = 15;

export default function HeritageMapSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({}); // slug -> L.Marker, for every one of the 12 temples
  const mapReadyRef = useRef(false); // true once the initial fitBounds has run
  const navigate = useNavigate();

  // Map setup runs once; markers are created for all 12 temples up front and
  // simply shown/hidden per filter, rather than recreated — flyTo and the
  // synced list both need a stable marker to address by slug at any time.
  useEffect(() => {
    if (mapRef.current || !mapElRef.current) return;

    // center/zoom given here, not left for fitBounds alone: fitBounds runs
    // a moment later (see the requestAnimationFrame below), and Leaflet
    // throws "Set map center and zoom first" from flyTo/panTo if anything
    // tries to move the map before any view has ever been set. A sensible
    // Old Delhi default means the map always has *a* view from the instant
    // it exists, regardless of how fast something tries to interact with it.
    const map = L.map(mapElRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
      center: [28.655, 77.232],
      zoom: 13,
    });
    mapRef.current = map;

    // Sepia tiles via CSS filter on the tile pane only (see .heritage-map
    // .leaflet-tile-pane in index.css) — markers live in a different pane,
    // so their era colours stay vivid against the sepia basemap.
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

      const marker = L.marker(t.coordinates, { icon }).addTo(map).bindPopup(
        `<strong>${t.name}</strong><br/>${t.address}<br/><em>${t.mulnayak}</em><br/>
         <a href="${t.href}" class="chronicle-popup-link">Read the archival record →</a>`,
        { autoPan: true, keepInView: true }
      );
      markersRef.current[t.slug] = marker;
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
      map.fitBounds(bounds, { padding: [32, 32] });
      mapReadyRef.current = true;
    });

    return () => {
      map.remove();
      mapRef.current = null;
      mapReadyRef.current = false;
      markersRef.current = {};
    };
  }, [navigate]);

  // Filter changes show/hide markers and refit the view to whatever remains
  // visible — the map and the list below are driven by the same state, so
  // they're always in sync. Skipped until the initial fitBounds above has
  // set a center/zoom: this effect's first run lands before that rAF fires,
  // and flyToBounds on a view-less map throws "Set map center and zoom first."
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReadyRef.current) return;

    const visibleBounds = [];
    TEMPLE_MAP_POINTS.forEach((t) => {
      const marker = markersRef.current[t.slug];
      if (!marker) return;
      const visible = matchesFilter(t.eraGroup, activeFilter);
      if (visible) {
        if (!map.hasLayer(marker)) marker.addTo(map);
        visibleBounds.push(t.coordinates);
      } else if (map.hasLayer(marker)) {
        map.removeLayer(marker);
      }
    });

    if (visibleBounds.length) {
      map.flyToBounds(visibleBounds, { padding: [48, 48], duration: 0.6 });
    }
  }, [activeFilter]);

  const selectTemple = (temple) => {
    const map = mapRef.current;
    const marker = markersRef.current[temple.slug];
    if (!map || !marker) return;
    // Opened immediately rather than on flyTo's 'moveend': a Leaflet popup
    // repositions with the map as it pans, so it doesn't need the animation
    // to finish first. Waiting on 'moveend' was tried and dropped — besides
    // the extra complexity, a second click before the first animation ends
    // reassigns the map's single 'moveend' listener, so the first popup
    // could open for the wrong temple.
    marker.openPopup();
    map.flyTo(temple.coordinates, FLY_ZOOM, { duration: 0.75 });
  };

  const visibleTemples = TEMPLE_MAP_POINTS.filter((t) => matchesFilter(t.eraGroup, activeFilter));

  return (
    <section style={{ backgroundColor: '#fff', padding: '5rem 0' }}>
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
          Mapped Across Shahjahanabad
        </h2>
        <p style={{ fontSize: '0.95rem', color: '#6B5547', lineHeight: 1.7, maxWidth: '42rem', marginBottom: '1.75rem' }}>
          Filter by era, then select any temple to fly there and read its archival record.
        </p>

        {/* Era filter pills */}
        <div className="heritage-map__pills" role="tablist" aria-label="Filter temples by era">
          {FILTER_CATEGORIES.map((f) => {
            const active = f.id === activeFilter;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(f.id)}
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
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="heritage-map__grid">
          <div ref={mapElRef} className="heritage-map" role="img" aria-label="Sepia-toned map of the Shri Digambar Jain Panchayat temples, filterable by era." />

          <div className="heritage-map__list" role="list">
            {visibleTemples.map((t) => (
              <button
                key={t.slug}
                type="button"
                role="listitem"
                onClick={() => selectTemple(t)}
                className="heritage-map__list-item"
              >
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: ERA_META[t.eraGroup].color, flexShrink: 0, marginTop: '0.35rem' }} />
                <span style={{ textAlign: 'left' }}>
                  <span style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, color: 'hsl(var(--charcoal))', lineHeight: 1.35 }}>
                    {t.name}
                  </span>
                  <span style={{ display: 'block', fontSize: '0.875rem', color: 'var(--c-muted)', marginTop: '0.15rem', lineHeight: 1.45 }}>
                    {t.address}
                  </span>
                </span>
              </button>
            ))}
            {!visibleTemples.length && (
              <p style={{ fontSize: '0.95rem', color: '#6B5547', padding: '1rem' }}>No temples in this era band.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
