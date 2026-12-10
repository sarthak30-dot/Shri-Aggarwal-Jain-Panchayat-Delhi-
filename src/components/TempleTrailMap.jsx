import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { temples, TRAIL_ORDER } from '../data/temples';
import { TEMPLE_SHORT_NAME as SHORT_NAME } from '../lib/chatbotKnowledge';

// The 9 temples inside/at the edge of Shahjahanabad's walls form a genuine
// walkable trail. The remaining 3 (Raja Bazaar, Sabzi Mandi, Patparganj) are
// real Delhi temples under the same Panchayat but sit kilometres apart in
// different quarters — shown as separate pins, honestly not on the trail line.
const byslug = Object.fromEntries(temples.map((t) => [t.slug, t]));
const trailTemples = TRAIL_ORDER.map((slug) => byslug[slug]).filter(Boolean);
const beyondTemples = temples.filter((t) => !TRAIL_ORDER.includes(t.slug));

// Stops 3–7 (Kucha Seth's Bada/Chhota Mandir, then Naya/Panchayati/Meru
// Mandir in Dharampura) sit close enough together that at the trail's
// default fit their pins are hard to tap individually — the quick-zoom
// control below fits bounds tightly around just this cluster.
const DHARAMPURA_CLUSTER = trailTemples.slice(2, 7);

const mapsUrl = (lat, lng) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

// Delhi Metro stations nearest the trail, for orientation only (not part of
// the walking route itself). Coordinates are approximate station-entrance
// locations, not surveyed — fine at this map's zoom level.
const METRO_STATIONS = [
  { name: 'Lal Qila Metro', line: 'Violet Line', lat: 28.6563, lng: 77.2410 },
  { name: 'Chandni Chowk Metro', line: 'Yellow Line', lat: 28.6506, lng: 77.2303 },
  { name: 'Chawri Bazar Metro', line: 'Yellow Line', lat: 28.6469, lng: 77.2267 },
  { name: 'Delhi Gate Metro', line: 'Violet Line', lat: 28.6389, lng: 77.2411 },
];

// ── Distance & walk-time between consecutive trail stops ──
// Straight-line (haversine) distance between waypoints, then scaled up by
// LANE_FACTOR: Old Delhi's lanes are narrow and winding, not straight lines,
// so an as-the-crow-flies figure understates real walking distance. 1.3x is
// a standard rule-of-thumb correction for dense historic street grids like
// this one — a real GPS-tracked walk would sharpen this further, but it's
// honest as an estimate.
const WALK_SPEED_KMH = 5;   // casual sightseeing pace, not a power-walk
const LANE_FACTOR = 1.3;

function haversineKm(a, b) {
  const R = 6371;
  const dLat = (b.lat - a.lat) * Math.PI / 180;
  const dLng = (b.lng - a.lng) * Math.PI / 180;
  const lat1 = a.lat * Math.PI / 180;
  const lat2 = b.lat * Math.PI / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

// Sums haversine distance across a chain of points — a leg with waypoints
// becomes several short hops instead of one straight line, which is both a
// closer distance estimate and the actual path the polyline is drawn along.
function chainDistanceKm(points) {
  let km = 0;
  for (let i = 1; i < points.length; i++) km += haversineKm(points[i - 1], points[i]);
  return km;
}

const formatDist = (km) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`);
const formatTime = (min) => `${Math.max(1, Math.round(min))} min`;

// Optional street-level via-points per leg (keyed "fromSlug->toSlug"), used
// instead of a straight pin-to-pin line where one is known. Both legs listed
// here actually walk along Chandni Chowk's main market road before turning
// off into the Kucha Seth lane — reusing the same coordinate as the Chandni
// Chowk Metro pin above for that via-point. Approximate, not GPS-traced;
// every other leg still falls back to a straight line until a real walked
// route is recorded.
const LEG_WAYPOINTS = {
  'lal-mandir->kucha-seth-bada-mandir': [[28.6506, 77.2303]],
  'lal-mandir->kucha-seth-chhota-mandir': [[28.6506, 77.2303]],
};

// One entry per hop between consecutive trail stops.
const legs = trailTemples.slice(1).map((to, i) => {
  const from = trailTemples[i];
  const waypoints = LEG_WAYPOINTS[`${from.slug}->${to.slug}`] || null;
  const chain = waypoints
    ? [from, ...waypoints.map(([lat, lng]) => ({ lat, lng })), to]
    : [from, to];
  const km = chainDistanceKm(chain) * LANE_FACTOR;
  const minutes = (km / WALK_SPEED_KMH) * 60;
  return { from, to, km, minutes, waypoints };
});
const totalKm = legs.reduce((sum, l) => sum + l.km, 0);
const totalMin = legs.reduce((sum, l) => sum + l.minutes, 0);

// The 3 "beyond the walls" temples aren't a walkable sequence — they're
// scattered across Delhi, each its own separate trip. Rather than leave them
// as bare pins with no distance context at all, show a straight-line figure
// from Lal Mandir (the trail's most recognisable anchor, "opposite Red
// Fort") — clearly labelled as as-the-crow-flies, not a driving route.
const anchor = byslug['lal-mandir'];
const beyondDistances = anchor
  ? beyondTemples.map((t) => ({ temple: t, km: haversineKm(anchor, t) }))
  : [];

// Numbered gold pin for trail stops, plain charcoal pin for the "beyond" temples.
const pinIcon = (label, { accent = false } = {}) =>
  L.divIcon({
    className: '',
    html: `
      <div class="trail-pin ${accent ? 'trail-pin--accent' : ''}">
        <span>${label}</span>
      </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });

// Plain circular badge (not the teardrop temple-pin shape) so a Metro
// station is never mistaken for a numbered trail stop.
const metroIcon = () =>
  L.divIcon({
    className: '',
    html: `<div class="trail-pin trail-pin--metro"><span>M</span></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    popupAnchor: [0, -14],
  });

// Keeps every temple popup's title and close button fully on-screen,
// including stop #2 (Lal Mandir) which otherwise sits close enough to the
// map's top edge to clip under the basemap-toggle control.
const POPUP_OPTIONS = {
  autoPan: true,
  autoPanPaddingTopLeft: [24, 90],
  autoPanPaddingBottomRight: [24, 24],
  keepInView: true,
};

export default function TempleTrailMap({ focusRequest } = {}) {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({}); // stop number (1–9) -> L.Marker
  const pendingFlyRef = useRef(null); // the one 'moveend' handler we own, if any
  const navigate = useNavigate();
  const [selectedStop, setSelectedStop] = useState(null);

  useEffect(() => {
    if (mapRef.current || !mapElRef.current) return;

    const map = L.map(mapElRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
    });
    mapRef.current = map;

    // Street plan (default) and satellite imagery as swappable base layers —
    // satellite makes it far easier to confirm a pin actually sits on a real
    // rooftop rather than a neighbouring lane. Esri's keyless imagery + a
    // labels overlay so street/place names still read on the photo.
    const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    });
    const satelliteLayer = L.layerGroup([
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics',
        maxZoom: 19,
      }),
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
      }),
    ]);
    streetLayer.addTo(map);

    const BasemapToggle = L.Control.extend({
      options: { position: 'topright' },
      onAdd() {
        const el = L.DomUtil.create('div', 'trail-basemap-toggle');
        const makeBtn = (mode, label, active) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = active ? 'trail-basemap-btn active' : 'trail-basemap-btn';
          btn.dataset.mode = mode;
          btn.textContent = label;
          return btn;
        };
        const streetBtn = makeBtn('street', 'Map', true);
        const satelliteBtn = makeBtn('satellite', 'Satellite', false);
        el.appendChild(streetBtn);
        el.appendChild(satelliteBtn);
        L.DomEvent.disableClickPropagation(el);
        [streetBtn, satelliteBtn].forEach((btn) => {
          btn.addEventListener('click', () => {
            if (btn.classList.contains('active')) return;
            [streetBtn, satelliteBtn].forEach((b) => b.classList.toggle('active', b === btn));
            if (btn.dataset.mode === 'satellite') {
              map.removeLayer(streetLayer);
              satelliteLayer.addTo(map);
            } else {
              map.removeLayer(satelliteLayer);
              streetLayer.addTo(map);
            }
          });
        });
        return el;
      },
    });
    new BasemapToggle().addTo(map);

    // Quick-zoom to the tightly clustered Kucha Seth / Dharampura stops —
    // at the trail's default fit, stops 3–7 sit close enough together that
    // tapping an individual pin is fiddly.
    const dharampuraBounds = DHARAMPURA_CLUSTER.map((t) => [t.lat, t.lng]);
    const DharampuraZoomControl = L.Control.extend({
      options: { position: 'topleft' },
      onAdd() {
        const el = L.DomUtil.create('div', 'trail-quickzoom');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'trail-quickzoom__btn';
        btn.textContent = 'Zoom to Kucha Seth & Dharampura (Stops 3–7)';
        L.DomEvent.disableClickPropagation(el);
        btn.addEventListener('click', () => {
          // Closing any open popup matters more than it looks: every popup
          // here has keepInView:true, so if one is left open while the map
          // flies elsewhere, Leaflet keeps fighting to pan it back into
          // view mid-flight — the view lands at the right zoom but dragged
          // back toward the old popup instead of centered on the cluster.
          // map.stop() additionally cancels any animation still in flight
          // (e.g. a popup's own autoPan) before this one starts.
          map.closePopup();
          map.stop();
          map.flyToBounds(dharampuraBounds, { padding: [40, 40], maxZoom: 18, duration: 0.8 });
        });
        el.appendChild(btn);
        return el;
      },
    });
    new DharampuraZoomControl().addTo(map);

    const bounds = [];
    const popupHtml = (t, nextLeg) => `
      <div class="trail-popup">
        <span class="trail-popup__est">${t.established}</span>
        <h4>${t.name}</h4>
        <p>${t.location}</p>
        ${nextLeg ? `
          <p class="trail-popup__next">
            Next: <strong>${nextLeg.to.name}</strong><br />
            ${formatDist(nextLeg.km)} · ${formatTime(nextLeg.minutes)} walk
          </p>` : ''}
        <div class="trail-popup__actions">
          <button class="trail-popup__link" data-slug="${t.slug}">View Temple →</button>
          <a class="trail-popup__maps-link" href="${t.visitorInfo.googleMapsUrl}" target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
        </div>
      </div>`;

    // Walking-trail stops, numbered in visiting order, joined by a dashed line.
    trailTemples.forEach((t, i) => {
      const marker = L.marker([t.lat, t.lng], { icon: pinIcon(i + 1, { accent: true }) })
        .addTo(map)
        .bindPopup(popupHtml(t, legs[i]), POPUP_OPTIONS);
      marker.on('popupopen', (e) => {
        const btn = e.popup.getElement().querySelector('.trail-popup__link');
        if (btn) btn.onclick = () => navigate(`/temples/${t.slug}`);
      });
      markersRef.current[i + 1] = marker;
      bounds.push([t.lat, t.lng]);
    });

    // One polyline per leg (rather than a single line across all 9 stops) so
    // a leg with known waypoints can bend through them while the rest still
    // fall back to a straight pin-to-pin line.
    legs.forEach((leg) => {
      const path = [
        [leg.from.lat, leg.from.lng],
        ...(leg.waypoints || []),
        [leg.to.lat, leg.to.lng],
      ];
      L.polyline(path, {
        color: '#d97706',
        weight: 3,
        opacity: 0.85,
        dashArray: '2 10',
        lineCap: 'round',
      }).addTo(map);
    });

    // Temples beyond the walled city — same trust, not on the walking line.
    beyondTemples.forEach((t) => {
      const marker = L.marker([t.lat, t.lng], { icon: pinIcon('✦') })
        .addTo(map)
        .bindPopup(popupHtml(t, null), POPUP_OPTIONS);
      marker.on('popupopen', (e) => {
        const btn = e.popup.getElement().querySelector('.trail-popup__link');
        if (btn) btn.onclick = () => navigate(`/temples/${t.slug}`);
      });
      bounds.push([t.lat, t.lng]);
    });

    // Metro stations — orientation reference only, not part of the route.
    METRO_STATIONS.forEach((m) => {
      L.marker([m.lat, m.lng], { icon: metroIcon() })
        .addTo(map)
        .bindPopup(
          `<div class="trail-popup">
            <span class="trail-popup__est">${m.line}</span>
            <h4>${m.name}</h4>
            <div class="trail-popup__actions">
              <a class="trail-popup__maps-link" href="${mapsUrl(m.lat, m.lng)}" target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
            </div>
          </div>`,
          POPUP_OPTIONS
        );
      bounds.push([m.lat, m.lng]);
    });

    // Leaflet can compute a bogus zoom if fitBounds runs before the container
    // has its final CSS size (a 0×0 box on the first paint frame). Force a
    // resize recalculation first so the fit uses the real, laid-out size.
    // Guarded by the ref check because React 18 StrictMode runs this effect's
    // cleanup once in dev before the "real" mount — without the guard, a
    // rAF callback from the throwaway first mount can fire after that map
    // was already removed and operate on dead Leaflet internals.
    requestAnimationFrame(() => {
      if (mapRef.current !== map) return;
      map.invalidateSize();
      map.fitBounds(bounds, { padding: [36, 36] });
    });

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
      pendingFlyRef.current = null;
    };
  }, [navigate]);

  // Shared by the stop-strip click handler below and the focusRequest effect
  // (driven by a "Show on Map" button elsewhere on the page): highlight the
  // stop, fly the map to it, then open its popup once the pan settles — not
  // immediately, or the popup would open at the old viewport position and
  // get auto-panned a second time as the fly-to catches up.
  //
  // Removes only the one 'moveend' handler this component itself attached
  // for a previous in-flight fly-to (tracked in pendingFlyRef) — never a
  // bare `map.off('moveend')`, which would also strip Leaflet's own internal
  // moveend listeners (tile layers update their visible tiles on this event)
  // and leave the map's tiles stuck after the first click.
  const flyToMarker = useCallback((stopNumber, temple, marker) => {
    const map = mapRef.current;
    if (!map || !marker) return;
    setSelectedStop(stopNumber ?? null);
    map.closePopup();
    if (pendingFlyRef.current) {
      map.off('moveend', pendingFlyRef.current);
      pendingFlyRef.current = null;
    }
    const onMoveEnd = () => {
      marker.openPopup();
      map.off('moveend', onMoveEnd);
      if (pendingFlyRef.current === onMoveEnd) pendingFlyRef.current = null;
    };
    pendingFlyRef.current = onMoveEnd;
    // Cancel any animation still running (e.g. a previous popup's autoPan,
    // or an in-flight fly-to from a previous click) before starting a fresh
    // one — otherwise the two can fight over the final position and the
    // view lands zoomed correctly but off-center.
    map.stop();
    map.flyTo([temple.lat, temple.lng], 17, { duration: 0.8 });
    map.on('moveend', onMoveEnd);
  }, []);

  const handleStopClick = (stopNumber, temple) => {
    flyToMarker(stopNumber, temple, markersRef.current[stopNumber]);
  };

  // A "Show on Map" button on a trail card (rendered elsewhere on the page)
  // sets this prop to request the same fly-to-and-open-popup behavior for a
  // given temple slug. A fresh object each time (not just the slug) ensures
  // clicking the same card twice in a row still re-triggers the effect.
  useEffect(() => {
    if (!focusRequest) return;
    const stopIndex = TRAIL_ORDER.indexOf(focusRequest.slug);
    if (stopIndex === -1) return;
    const stopNumber = stopIndex + 1;
    const temple = trailTemples[stopIndex];
    flyToMarker(stopNumber, temple, markersRef.current[stopNumber]);
  }, [focusRequest, flyToMarker]);

  return (
    <div className="trail-map-wrap">
      <div ref={mapElRef} className="trail-map" role="img" aria-label="Map of all 12 Panchayat temples — the 9-temple walking trail through Old Delhi, plus 3 temples elsewhere in Delhi, and the 4 nearest Delhi Metro stations. Toggle between map and satellite view in the top-right corner." />

      {/* Itinerary strip — real distance & walk-time for every hop, plus a
          running total. Scrolls horizontally on narrow screens rather than
          wrapping, so the left-to-right route order always stays readable. */}
      <div className="trail-itinerary">
        <div className="trail-itinerary__row">
          {trailTemples.map((t, i) => {
            const stopNumber = i + 1;
            return (
              <React.Fragment key={t.slug}>
                <button
                  type="button"
                  className={`trail-itinerary__stop${selectedStop === stopNumber ? ' trail-itinerary__stop--active' : ''}`}
                  onClick={() => handleStopClick(stopNumber, t)}
                  aria-pressed={selectedStop === stopNumber}
                >
                  <span className="trail-pin trail-pin--accent trail-pin--sm"><span>{stopNumber}</span></span>
                  <span className="trail-itinerary__name">{SHORT_NAME[t.slug] || t.name}</span>
                </button>
                {legs[i] && (
                  <div className="trail-itinerary__leg">
                    <span>{formatDist(legs[i].km)}</span>
                    <span className="trail-itinerary__dot">·</span>
                    <span>{formatTime(legs[i].minutes)}</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        <p className="trail-itinerary__total">
          Full trail: <strong>{formatDist(totalKm)}</strong> · <strong>{formatTime(totalMin)}</strong> of walking
          <span className="trail-itinerary__caveat"> (estimated from mapped locations, not a GPS-tracked route — excludes time spent inside each temple)</span>
        </p>

        <div className="trail-info-banner">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="trail-info-banner__icon">
            <circle cx="12" cy="12" r="9" /><line x1="12" y1="11" x2="12" y2="16" /><line x1="12" y1="7.5" x2="12" y2="7.5" />
          </svg>
          <div>
            <p className="trail-info-banner__text">Walking estimate excludes darshan time and Old Delhi lane congestion.</p>
            <p className="trail-info-banner__text">Chandni Chowk main road is closed to motor vehicles from 9:00 AM to 9:00 PM — walk or use cycle/e-rickshaws.</p>
          </div>
        </div>
      </div>

      {/* The 3 outlying temples aren't a walkable sequence, so they get a
          distance reference rather than a leg — straight-line from Lal
          Mandir, clearly not a driving route. */}
      {beyondDistances.length > 0 && (
        <div className="trail-beyond">
          <span className="trail-beyond__label">Also under this Panchayat, elsewhere in Delhi:</span>
          <ul className="trail-beyond__list">
            {beyondDistances.map(({ temple, km }) => (
              <li key={temple.slug}>
                <span className="trail-pin trail-pin--sm"><span>✦</span></span>
                {SHORT_NAME[temple.slug] || temple.name}
                <span className="trail-beyond__km">{formatDist(km)} from Lal Mandir, as the crow flies</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="trail-legend">
        <span className="trail-legend__item">
          <span className="trail-pin trail-pin--accent trail-pin--sm"><span>1</span></span>
          The walking trail — 9 temples inside the walled city, in visiting order
        </span>
        <span className="trail-legend__item">
          <span className="trail-pin trail-pin--sm"><span>✦</span></span>
          Beyond the walls — 3 more Panchayat temples elsewhere in Delhi
        </span>
        <span className="trail-legend__item">
          <span className="trail-pin trail-pin--metro trail-pin--sm"><span>M</span></span>
          Nearest Delhi Metro stations
        </span>
      </div>
    </div>
  );
}
