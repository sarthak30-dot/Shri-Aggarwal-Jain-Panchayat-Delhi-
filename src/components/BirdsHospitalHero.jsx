import React, { useEffect, useState } from 'react';
import { PhoneIcon, MapPinIcon } from './icons';

// 4 photos, picked directly by the Panchayat: the rooftop sign + cross
// (src/assets/birds_hospital.jpg, cropped), the "Charity Birds
// Hospital" mural panel (cropped from the Drive photo), the Ahimsa/
// scales mural next to the charity box paired with parakeets in care
// (recovered from the system clipboard at full fidelity), and the ward
// corridor of numbered recovery cages (Drive "Charitable Birds
// Hospital" subfolder, in src/assets/gallery/birds-hospital/) standing
// in for one reference photo -- a volunteer feeding birds in that same
// corridor -- that wasn't recoverable by any means available here.
const HERO_PHOTOS = [
  { slug: 'sign', src: '/images/birds-hospital/hero/sign.webp', alt: 'Rooftop "Charity Birds Hospital" sign with the hospital’s blue cross emblem' },
  { slug: 'mural', src: '/images/birds-hospital/hero/mural.webp', alt: 'Painted "Charity Birds Hospital" mural panel at the entrance' },
  { slug: 'wards', src: '/images/birds-hospital/hero/wards.webp', alt: 'Corridor of numbered recovery cages inside the hospital' },
  { slug: 'ahimsa', src: '/images/birds-hospital/hero/ahimsa.webp', alt: 'Painted Ahimsa scales mural beside the charity box, and parakeets in an aviary' },
];

const AUTO_ADVANCE_MS = 5000;

const EYEBROW = '✦ EST. 1929 · CHANDNI CHOWK, OLD DELHI';
const MISSION = 'The world’s oldest dedicated avian hospital — built on "Live and let live."';
const HELPLINE_DISPLAY = '011-47243215';
const HELPLINE_TEL = 'tel:01147243215';
const LAL_MANDIR_MAPS_URL = 'https://maps.google.com/maps?cid=15425595577222312313';

// Same final treatment the Temples hero landed on after review: one
// full-bleed backdrop that auto-advances through all 4 real photos (no
// manual rail/strip to click), the same 4-stop grey-smoothed gradient
// recipe (adapted to this page's #1A1410 base instead of Temples'
// #141210), and a drop-shadow on the text block as a legibility
// backstop regardless of which photo happens to be behind it.
export default function BirdsHospitalHero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % HERO_PHOTOS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, []);

  const activeSlug = HERO_PHOTOS[activeIndex].slug;

  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: '#1A1410' }}>
      {HERO_PHOTOS.map((photo) => (
        <img
          key={photo.slug}
          src={photo.src}
          alt={photo.alt}
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns transition-opacity duration-[1200ms] ease-in-out"
          style={{ opacity: photo.slug === activeSlug ? 1 : 0 }}
        />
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 lg:py-20 grid lg:grid-cols-12 gap-8 items-center pb-16">
        <div className="lg:col-span-7 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          <span className="block text-xs font-bold tracking-[0.35em] uppercase text-[#D95D24] mb-3">
            {EYEBROW}
          </span>
          <h1 className="font-display uppercase text-white leading-[1.15] mb-4 text-3xl sm:text-4xl lg:text-5xl">
            Jain Charitable <span className="text-gradient-gold">Birds Hospital</span>
          </h1>
          <p className="text-white/75 leading-relaxed max-w-lg text-base mb-6">{MISSION}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={HELPLINE_TEL}
              className="no-underline inline-flex items-center gap-2 bg-[#D95D24] hover:bg-[#c2501d] text-white font-semibold text-sm uppercase tracking-wide px-6 py-3 rounded-md transition-colors"
            >
              <PhoneIcon size={16} color="#fff" />
              Call {HELPLINE_DISPLAY}
            </a>
            <a
              href={LAL_MANDIR_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline inline-flex items-center gap-2 border border-amber-400/40 hover:border-amber-400/70 text-white font-semibold text-sm uppercase tracking-wide px-6 py-3 rounded-md transition-colors"
            >
              <MapPinIcon size={15} />
              Directions
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[#1A1410]/80 backdrop-blur-md border border-amber-400/25 rounded-xl p-5 space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block bg-green-500 text-white text-[0.62rem] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
                  Open 24/7
                </span>
                <span className="text-[0.72rem] font-semibold tracking-wide uppercase text-white/60">
                  Emergency Bird Drop-Off
                </span>
              </div>
              <a href={HELPLINE_TEL} className="block text-white no-underline mb-1 text-[1.35rem] font-bold">
                {HELPLINE_DISPLAY}
              </a>
              <p className="text-[0.8rem] text-white/55">Lal Mandir Gate, Opp. Red Fort</p>
            </div>
            <div className="pt-3 border-t border-white/10">
              <p className="text-[0.82rem] text-white/80 leading-[1.55]">
                <strong className="text-[#FFD27A] font-semibold">Daytime Ward Visits</strong> &middot; Confirm exact timing at Panchayat office
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
