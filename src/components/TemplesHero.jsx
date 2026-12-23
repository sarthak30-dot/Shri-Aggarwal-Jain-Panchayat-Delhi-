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

const EYEBROW_HI = 'प्राचीन श्री अग्रवाल दिगम्बर जैन पंचायत';
const SUBTITLE_HI = 'ये मंदिर मिलकर साढ़े तीन सौ वर्ष पुराने शहरपनाह के भीतर एक पैदल मार्ग बनाते हैं — शाहजहाँनाबाद में अपनी बसावट का इतना पूरा अभिलेख किसी और समुदाय ने नहीं छोड़ा।';

// Featured Backdrop: a full-bleed photo behind the title, auto-advancing
// through all 7 real photos on its own -- no manual rail, no click target
// at all, purely a showcase. Respects prefers-reduced-motion by freezing
// on the first photo instead of cycling, same as the site's other
// animate-* hero treatments.
export default function TemplesHero({ onExploreTrail }) {
  const [activeIndex, setActiveIndex] = useState(0);
  // Every backdrop used to be in the DOM from first paint, so the browser
  // fetched all of them at once. The carousel only ever advances by one, so
  // a high-water mark is enough to say which have been shown: index i is
  // mounted once maxSeen has reached it. The first view costs one image.
  const [maxSeen, setMaxSeen] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % HERO_TEMPLES.length;
      setActiveIndex(i);
      setMaxSeen((m) => Math.max(m, i));
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, []);

  const activeSlug = HERO_TEMPLES[activeIndex].slug;

  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: '#431110' }}>
      {HERO_TEMPLES.map((t, i) => (
        i > maxSeen ? null : (
        <img
          key={t.slug}
          src={t.image}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
          alt={t.name}
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns transition-opacity duration-[1200ms] ease-in-out"
          style={{ opacity: t.slug === activeSlug ? 1 : 0 }}
        />)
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
          <span className="block text-[0.875rem] font-semibold tracking-[0.22em] uppercase mb-3 deva" style={{ color: 'var(--c-gold-light)' }}>
            {EYEBROW_HI}
          </span>
          <h1 className="font-display text-white leading-[1.15] mb-3 text-3xl sm:text-4xl lg:text-5xl deva">
            शाहजहाँनाबाद की<br />
            <span style={{ color: 'var(--c-gold-light)' }}>जैन धरोहर</span>
          </h1>
          <p className="mb-4" style={{ color: 'rgba(255,249,239,.78)', fontSize: '.95rem', fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase' }}>
            All 12 Heritage Temples of Old Delhi
          </p>
          <p className="leading-relaxed max-w-lg deva" style={{ color: 'rgba(255,249,239,.78)', fontSize: '1.05rem' }}>{SUBTITLE_HI}</p>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <button
              type="button"
              onClick={onExploreTrail}
              className="btn-saffron"
            >
              <span className="deva">पैदल मार्ग का नक़्शा</span> &darr;
            </button>
            <span className="deva" style={{ fontSize: '.95rem', color: 'var(--c-sand)', border: '1px solid rgba(212,177,106,.35)', padding: '.45rem 1rem', borderRadius: '999px' }}>
              १२ मंदिर · ३७० वर्ष
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
