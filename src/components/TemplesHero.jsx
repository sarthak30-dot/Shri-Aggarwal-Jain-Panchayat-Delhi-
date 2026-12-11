import React, { useEffect, useState } from 'react';

// All 7 temples with a real, verified photo on file (imageStatus:
// 'verified' in data/temples.js) and a populated gallery folder in
// assets/gallery/. The other 5 entries in temples.js (Mori Gate,
// Sitaram Bazaar, Patparganj, Sabzi Mandi Baraf Khana, Delhi Gate) have
// no gallery and either a null image or a borrowed photo from another
// temple as a stand-in -- deliberately excluded here rather than shown
// with a wrong or placeholder photo.
const HERO_TEMPLES = [
  { slug: 'lal-mandir', name: 'Lal Mandir', image: '/images/temples/hero/lal-mandir.webp' },
  { slug: 'kucha-seth-bada-mandir', name: 'Bada Mandir', image: '/images/temples/hero/kucha-seth-bada-mandir.webp' },
  { slug: 'kucha-seth-chhota-mandir', name: 'Chhota Mandir', image: '/images/temples/hero/kucha-seth-chhota-mandir.webp' },
  { slug: 'naya-mandir', name: 'Naya Mandir', image: '/images/temples/hero/naya-mandir.webp' },
  { slug: 'panchayati-mandir', name: 'Panchayati Mandir', image: '/images/temples/hero/panchayati-mandir.webp' },
  { slug: 'meru-jain-mandir', name: 'Meru Mandir', image: '/images/temples/hero/meru-mandir.webp' },
  { slug: 'raja-bazaar-mandir', name: 'Raja Bazaar Mandir', image: '/images/temples/hero/raja-bazaar-mandir.webp' },
];

const EYEBROW = 'Shri Digambar Jain Panchayat';
const SUBTITLE = "Together these temples form a trail through the 370-year-old walled city — no other community left this complete a spatial record of their settlement in Shahjahanabad.";

function HeroText() {
  return (
    <>
      <span className="block text-xs font-bold tracking-[0.3em] uppercase text-[#D95D24] mb-3">
        {EYEBROW}
      </span>
      <h1 className="font-display uppercase text-white leading-[1.1] mb-4 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl">
        All 12 Heritage Temples<br />
        <span className="text-gradient-gold">of Old Delhi</span>
      </h1>
      <p className="text-white/70 leading-relaxed max-w-lg text-base">{SUBTITLE}</p>
    </>
  );
}

function CTARow({ onExploreTrail }) {
  return (
    <div className="flex flex-wrap items-center gap-4 mt-6">
      <button
        type="button"
        onClick={onExploreTrail}
        className="inline-flex items-center gap-2 bg-[#D95D24] hover:bg-[#c2501d] text-white font-semibold text-sm uppercase tracking-wide px-6 py-3 rounded-md transition-colors"
      >
        Explore Trail Map &darr;
      </button>
      <span className="text-xs font-medium text-amber-200/80 border border-amber-400/25 px-3 py-1.5 rounded-full">
        12 Temples &middot; 370+ Years
      </span>
    </div>
  );
}

function scrollToTempleCard(slug) {
  document.getElementById(`temple-card-${slug}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Split Card Deck: a fanned stack of all 7 real photos. Clicking a card
// brings it to front and scrolls the matching TempleCard (temple-card-<slug>
// id, added in TempleCard.jsx) into view further down the page.
export default function TemplesHero({ onExploreTrail }) {
  const [order, setOrder] = useState(HERO_TEMPLES.map((t) => t.slug));
  // A fresh object (not just the slug) per request -- same pattern as
  // TemplesPage's handleShowOnMap -- so clicking the same card twice in a
  // row still re-triggers the effect, and the effect never needs to write
  // state back to clear itself (which is what tripped the "setState inside
  // effect" lint rule with a plain scrollTarget-then-null approach).
  const [scrollRequest, setScrollRequest] = useState(null);
  const ordered = order.map((slug) => HERO_TEMPLES.find((t) => t.slug === slug));

  const bringToFront = (slug) => {
    setOrder((prev) => [slug, ...prev.filter((s) => s !== slug)]);
    setScrollRequest((prev) => ({ slug, nonce: (prev?.nonce ?? 0) + 1 }));
  };

  // A fixed-delay setTimeout here raced React's actual commit/paint timing
  // (sometimes firing before the reorder had settled, silently no-oping).
  // useEffect runs after React has committed and the browser has painted,
  // so the scroll always targets a DOM that's already in its final state.
  useEffect(() => {
    if (!scrollRequest) return;
    scrollToTempleCard(scrollRequest.slug);
  }, [scrollRequest]);

  return (
    <div style={{ backgroundColor: '#141210', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 60%, hsla(28,90%,18%,0.4) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <HeroText />
            <CTARow onExploreTrail={onExploreTrail} />
            <p className="text-amber-200/60 text-xs mt-4">Tap a photo to bring it forward and jump to its card below.</p>
          </div>
          <div className="lg:col-span-7 relative h-[260px] sm:h-[300px] flex items-center justify-center">
            {ordered.map((t, i) => {
              const isFront = i === 0;
              const sign = i % 2 === 0 ? 1 : -1;
              return (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => bringToFront(t.slug)}
                  aria-label={`Bring ${t.name} forward`}
                  className="absolute w-[170px] h-[220px] sm:w-[190px] sm:h-[250px] rounded-xl overflow-hidden border border-amber-400/25 shadow-2xl transition-all duration-500"
                  style={{
                    transform: `translateX(${i * 20}px) translateY(${i * 8}px) rotate(${isFront ? 0 : sign * i * 2.5}deg) scale(${1 - i * 0.045})`,
                    zIndex: ordered.length - i,
                    filter: isFront ? 'none' : `brightness(${Math.max(0.55, 1 - i * 0.08)})`,
                  }}
                >
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  {isFront && (
                    <span className="absolute bottom-0 inset-x-0 bg-black/70 text-white text-xs font-semibold px-3 py-2">
                      {t.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
