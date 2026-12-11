import React, { useEffect, useState } from 'react';

// All 7 temples with a real, verified photo on file (imageStatus:
// 'verified' in data/temples.js) and a populated gallery folder in
// assets/gallery/. The other 5 entries in temples.js (Mori Gate,
// Sitaram Bazaar, Patparganj, Sabzi Mandi Baraf Khana, Delhi Gate) have
// no gallery and either a null image or a borrowed photo from another
// temple as a stand-in -- deliberately excluded here rather than shown
// with a wrong or placeholder photo.
const HERO_TEMPLES = [
  { slug: 'lal-mandir', name: 'Lal Mandir', established: '1656 CE', image: '/images/temples/hero/lal-mandir.webp' },
  { slug: 'kucha-seth-bada-mandir', name: 'Bada Mandir', established: '1828 CE', image: '/images/temples/hero/kucha-seth-bada-mandir.webp' },
  { slug: 'kucha-seth-chhota-mandir', name: 'Chhota Mandir', established: 'Mughal Era', image: '/images/temples/hero/kucha-seth-chhota-mandir.webp' },
  { slug: 'naya-mandir', name: 'Naya Mandir', established: '1807 CE', image: '/images/temples/hero/naya-mandir.webp' },
  { slug: 'panchayati-mandir', name: 'Panchayati Mandir', established: 'Mughal Era', image: '/images/temples/hero/panchayati-mandir.webp' },
  { slug: 'meru-jain-mandir', name: 'Meru Mandir', established: '1845 CE', image: '/images/temples/hero/meru-mandir.webp' },
  { slug: 'raja-bazaar-mandir', name: 'Raja Bazaar Mandir', established: 'Historical', image: '/images/temples/hero/raja-bazaar-mandir.webp' },
];

const EYEBROW = 'Shri Digambar Jain Panchayat';
const SUBTITLE = "Together these temples form a trail through the 370-year-old walled city — no other community left this complete a spatial record of their settlement in Shahjahanabad.";

function HeroText({ compact = false }) {
  return (
    <>
      <span className="block text-xs font-bold tracking-[0.3em] uppercase text-[#D95D24] mb-3">
        {EYEBROW}
      </span>
      <h1 className={`font-display uppercase text-white leading-[1.1] mb-4 ${compact ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-3xl sm:text-4xl lg:text-5xl xl:text-6xl'}`}>
        All 12 Heritage Temples<br />
        <span className="text-gradient-gold">of Old Delhi</span>
      </h1>
      <p className={`text-white/70 leading-relaxed ${compact ? 'max-w-lg text-sm' : 'max-w-lg text-base'}`}>
        {SUBTITLE}
      </p>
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

// ───────────────────────── Option A: 12-Col Bento Mosaic ─────────────────────────
// 6 visible tiles in a packed asymmetric grid (grid-template-areas, 4x3 =
// 12 cells with zero gaps). There are 7 real photos, so the 6 slots cycle
// through all of them over time rather than the 7th silently never
// appearing.
const BENTO_AREAS = ['a', 'b', 'c', 'd', 'e', 'f'];

function MosaicTile({ temple, area }) {
  return (
    <div
      className="relative rounded-lg overflow-hidden border border-amber-400/25"
      style={{ gridArea: area }}
    >
      <img src={temple.image} alt={temple.name} className="w-full h-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-2.5 py-2">
        <p className="text-white text-[11px] sm:text-xs font-semibold leading-tight">{temple.name}</p>
      </div>
    </div>
  );
}

function HeroOptionA({ onExploreTrail }) {
  const [cycleOffset, setCycleOffset] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCycleOffset((o) => (o + 1) % HERO_TEMPLES.length), 4000);
    return () => clearInterval(id);
  }, []);
  const visible = BENTO_AREAS.map((area, i) => ({ area, temple: HERO_TEMPLES[(i + cycleOffset) % HERO_TEMPLES.length] }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      <div className="lg:col-span-5">
        <HeroText />
        <CTARow onExploreTrail={onExploreTrail} />
      </div>
      <div className="lg:col-span-7">
        <div
          className="grid gap-2 sm:gap-2.5 h-[280px] sm:h-[360px] lg:h-[420px]"
          style={{
            gridTemplateColumns: 'repeat(4, 1fr)',
            gridTemplateRows: 'repeat(3, 1fr)',
            gridTemplateAreas: '"a a b c" "a a d e" "f f d e"',
          }}
        >
          {visible.map(({ area, temple }) => (
            <MosaicTile key={area} area={area} temple={temple} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Option B: Featured Backdrop + Rail ─────────────────────────
function HeroOptionB({ onExploreTrail }) {
  const [active, setActive] = useState(HERO_TEMPLES[0]);

  return (
    <div className="relative -mx-6 px-6 -mt-10 lg:-mt-14 pt-10 lg:pt-14 pb-8 overflow-hidden">
      <img
        key={active.slug}
        src={active.image}
        alt={active.name}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/90 via-[#141210]/70 to-[#141210]/20" />

      <div className="relative z-10 max-w-xl">
        <HeroText />
        <CTARow onExploreTrail={onExploreTrail} />
      </div>

      <div className="relative z-10 mt-10 overflow-x-auto">
        <div className="flex gap-3 pb-1 w-max">
          {HERO_TEMPLES.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => setActive(t)}
              className={`shrink-0 w-24 sm:w-28 rounded-md overflow-hidden border-2 transition-all ${
                active.slug === t.slug ? 'border-[#D95D24] scale-105' : 'border-amber-400/25 opacity-70 hover:opacity-100'
              }`}
            >
              <img src={t.image} alt={t.name} className="w-full h-16 sm:h-20 object-cover" />
              <span className="block bg-black/60 text-white text-[10px] px-1.5 py-1 truncate">{t.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Option C: Split Card Deck ─────────────────────────
function HeroOptionC({ onExploreTrail }) {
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
  );
}

// ───────────────────────── Option D: Header + Archival Strip ─────────────────────────
function HeroOptionD({ onExploreTrail }) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div className="max-w-lg">
          <HeroText compact />
        </div>
        <div className="shrink-0">
          <CTARow onExploreTrail={onExploreTrail} />
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-0.5 sm:gap-1 -mx-6 px-6 lg:mx-0 lg:px-0">
        {HERO_TEMPLES.map((t) => (
          <div key={t.slug} className="group relative aspect-[3/4] overflow-hidden border-b-2 border-amber-400/40">
            <img
              src={t.image}
              alt={t.name}
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 py-1.5">
              <p className="text-white text-[10px] sm:text-[11px] font-semibold leading-tight truncate">{t.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ───────────────────────── Preview switcher (review tool, not shipped UI) ─────────────────────────
function OptionSwitcher({ option, setOption }) {
  return (
    <div className="relative z-20 bg-stone-900 border-b border-amber-400/20 px-4 sm:px-6 py-2 flex flex-wrap items-center gap-2 text-xs">
      <span className="text-stone-400 font-semibold uppercase tracking-wide mr-1">Hero preview:</span>
      {['A', 'B', 'C', 'D'].map((k) => (
        <button
          key={k}
          type="button"
          onClick={() => setOption(k)}
          className={`px-3 py-1 rounded-full font-bold transition-colors ${
            option === k ? 'bg-[#D95D24] text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
          }`}
        >
          Option {k}
        </button>
      ))}
      <span className="text-stone-500 ml-auto hidden sm:inline">For review only &mdash; remove once one option is picked.</span>
    </div>
  );
}

export default function TemplesHero({ onExploreTrail }) {
  const [option, setOption] = useState('A');

  return (
    <div style={{ backgroundColor: '#141210', position: 'relative', overflow: 'hidden' }}>
      <OptionSwitcher option={option} setOption={setOption} />

      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 60%, hsla(28,90%,18%,0.4) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 lg:py-14">
        {option === 'A' && <HeroOptionA onExploreTrail={onExploreTrail} />}
        {option === 'B' && <HeroOptionB onExploreTrail={onExploreTrail} />}
        {option === 'C' && <HeroOptionC onExploreTrail={onExploreTrail} />}
        {option === 'D' && <HeroOptionD onExploreTrail={onExploreTrail} />}
      </div>
    </div>
  );
}
