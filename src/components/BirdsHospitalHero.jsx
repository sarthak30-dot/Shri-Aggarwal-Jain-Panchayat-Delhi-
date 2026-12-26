import React, { useEffect, useState } from 'react';
import { PhoneIcon, MapPinIcon } from './icons';

// The 4 reference photos the Panchayat sent directly: the rooftop sign
// + cross (src/assets/birds_hospital.jpg, cropped), the "Charity Birds
// Hospital" mural panel (cropped from the Drive photo), the Ahimsa/
// scales mural next to the charity box paired with parakeets in care
// (recovered from the system clipboard at full fidelity), and a
// pigeon-in-foreground/volunteer-feeding shot down the ward corridor.
// That 4th photo was pasted into chat only -- there's no tool here that
// can save a pasted image to disk, and it isn't recoverable from the
// clipboard, Messages attachments, Photos, or the app's own local
// storage either. Rather than fill that slot with an unrelated Drive
// folder photo, the backdrop rotates through the 3 exact-match photos
// only; add the 4th here once the actual file is available.
const HERO_PHOTOS = [
  { slug: 'sign', src: '/images/birds-hospital/hero/sign.webp', alt: 'Rooftop "Charity Birds Hospital" sign with the hospital’s blue cross emblem' },
  { slug: 'mural', src: '/images/birds-hospital/hero/mural.webp', alt: 'Painted "Charity Birds Hospital" mural panel at the entrance' },
  { slug: 'ahimsa', src: '/images/birds-hospital/hero/ahimsa.webp', alt: 'Painted Ahimsa scales mural beside the charity box, and parakeets in an aviary' },
];

const AUTO_ADVANCE_MS = 7000;

// Hindi leads, but the institution's own English name is left exactly as it
// is: "Jain Charitable Birds Hospital" is how the hospital names itself on
// its own signboard, which is the photograph behind this hero. The Hindi
// line below describes it; it does not rename it.
const EYEBROW_HI = 'स्थापना 1929 · चांदनी चौक';
const EYEBROW_EN = 'Est. 1929 · Chandni Chowk, Old Delhi';
const MISSION_HI = 'विश्व का सबसे पुराना पक्षी चिकित्सालय — “जियो और जीने दो” के सिद्धांत पर।';
const MISSION = 'The world’s oldest dedicated avian hospital — built on "Live and let live."';
const HELPLINE_DISPLAY = '011-47243215';
const HELPLINE_TEL = 'tel:01147243215';
const LAL_MANDIR_MAPS_URL = 'https://maps.google.com/maps?cid=15425595577222312313';

// Same final treatment the Temples hero landed on after review: one
// full-bleed backdrop that auto-advances through the real photos (no
// manual rail/strip to click), the same 4-stop grey-smoothed gradient
// recipe (adapted to this page's #431110 base instead of Temples'
// #431110), and a drop-shadow on the text block as a legibility
// backstop regardless of which photo happens to be behind it.
export default function BirdsHospitalHero() {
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
      i = (i + 1) % HERO_PHOTOS.length;
      setActiveIndex(i);
      setMaxSeen((m) => Math.max(m, i));
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, []);

  const activeSlug = HERO_PHOTOS[activeIndex].slug;

  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: '#431110' }}>
      {HERO_PHOTOS.map((photo, i) => (
        i > maxSeen ? null : (
        <img
          key={photo.slug}
          src={photo.src}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
          alt={photo.alt}
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns transition-opacity duration-[1200ms] ease-in-out"
          style={{ opacity: photo.slug === activeSlug ? 1 : 0 }}
        />)
      ))}

      {/* Same 4-stop recipe as the Temples hero: a warm-grey mid-tone
          instead of the same base color at falling opacity, so the
          falloff reads continuous rather than banded. */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(26,20,16,0.82) 0%, rgba(50,43,36,0.62) 30%, rgba(68,60,52,0.32) 55%, rgba(26,20,16,0) 85%)',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 55%, hsla(28,90%,18%,0.35) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 lg:py-20 pb-16">
        <div className="max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          {/* The eyebrow was temple-red (#9A2D24) over a bright hazy sky and
              measured about 2:1. Gold over the same scrim clears AA. */}
          <span className="block text-[0.875rem] font-semibold tracking-[0.22em] uppercase text-[#D4B16A] mb-3">
            <span className="deva">{EYEBROW_HI}</span>
            <span className="mx-2 opacity-50">/</span>
            {EYEBROW_EN}
          </span>
          <h1 className="font-display text-white leading-[1.15] mb-3 text-3xl sm:text-4xl lg:text-5xl">
            Jain Charitable Birds Hospital
          </h1>
          <p className="deva text-[#E8D3A8] leading-relaxed max-w-lg text-lg mb-3">{MISSION_HI}</p>
          <p className="text-white/80 leading-relaxed max-w-lg text-base mb-6">{MISSION}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={HELPLINE_TEL}
              className="no-underline inline-flex items-center gap-2 bg-[#9A2D24] hover:bg-[#B2392E] text-white font-semibold text-sm uppercase tracking-wide px-6 py-3 rounded-[3px] transition-colors"
            >
              <PhoneIcon size={16} color="#fff" />
              Call {HELPLINE_DISPLAY}
            </a>
            <a
              href={LAL_MANDIR_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline inline-flex items-center gap-2 border border-amber-400/40 hover:border-amber-400/70 text-white font-semibold text-sm uppercase tracking-wide px-6 py-3 rounded-[3px] transition-colors"
            >
              <MapPinIcon size={15} />
              Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
