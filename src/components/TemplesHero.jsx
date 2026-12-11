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

const AUTO_ADVANCE_MS = 5000;

const EYEBROW = 'Shri Digambar Jain Panchayat';
const SUBTITLE = "Together these temples form a trail through the 370-year-old walled city — no other community left this complete a spatial record of their settlement in Shahjahanabad.";

// Featured Backdrop: a full-bleed photo behind the title, auto-advancing
// through all 7 real photos on its own -- no manual rail, no click target
// at all, purely a showcase. Respects prefers-reduced-motion by freezing
// on the first photo instead of cycling, same as the site's other
// animate-* hero treatments.
export default function TemplesHero({ onExploreTrail }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % HERO_TEMPLES.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, []);

  const activeSlug = HERO_TEMPLES[activeIndex].slug;

  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: '#141210' }}>
      {HERO_TEMPLES.map((t) => (
        <img
          key={t.slug}
          src={t.image}
          alt={t.name}
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns transition-opacity duration-[1200ms] ease-in-out"
          style={{ opacity: t.slug === activeSlug ? 1 : 0 }}
        />
      ))}

      {/* Dark on the left for the title to sit on, fully clear on the right
          so the photo itself reads at full strength. An extra warm-grey
          stop in the middle (instead of jumping straight from dark to
          transparent) keeps the falloff gradual, so there's no visible
          "edge" crossing the text and no stretch of low-contrast grey
          directly behind it either. */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(20,18,16,0.82) 0%, rgba(44,40,36,0.62) 30%, rgba(60,56,51,0.32) 55%, rgba(20,18,16,0) 85%)',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 55%, hsla(28,90%,18%,0.35) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="max-w-xl animate-fade-in-up drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          <span className="block text-xs font-bold tracking-[0.3em] uppercase text-[#D95D24] mb-3">
            {EYEBROW}
          </span>
          <h1 className="font-display uppercase text-white leading-[1.1] mb-4 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl">
            All 12 Heritage Temples<br />
            <span className="text-gradient-gold">of Old Delhi</span>
          </h1>
          <p className="text-white/70 leading-relaxed max-w-lg text-base">{SUBTITLE}</p>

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
        </div>
      </div>
    </div>
  );
}
