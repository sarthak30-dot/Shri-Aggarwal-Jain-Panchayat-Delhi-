import React, { useState } from 'react';
import { PhoneIcon, MapPinIcon } from './icons';

// 4 real photos from the Panchayat's own Drive folder (Charitable Birds
// Hospital subfolder) -- the original 20-photo set lives in
// src/assets/gallery/birds-hospital/. These 4 were picked because they
// cover exactly the 4 distinct things the spec asks for: the building
// itself, the inscribed inauguration plaque at the entrance, the ward
// corridor of numbered recovery cages, and a close-up of birds in care.
const HERO_PHOTOS = {
  exterior: { src: '/images/birds-hospital/hero/exterior.webp', alt: 'Jain Charitable Birds Hospital building facade, Chandni Chowk' },
  plaque: { src: '/images/birds-hospital/hero/plaque.webp', alt: 'Inscribed inauguration plaque and entrance of the Charity Birds Hospital' },
  wards: { src: '/images/birds-hospital/hero/wards.webp', alt: 'Corridor of numbered recovery cages inside the hospital' },
  birds: { src: '/images/birds-hospital/hero/birds.webp', alt: 'Budgerigars and sparrows recovering in a hospital aviary' },
};

const EYEBROW = '✦ EST. 1929 · CHANDNI CHOWK, OLD DELHI';
const MISSION = 'The world’s oldest dedicated avian hospital — built on "Live and let live."';
const HELPLINE_DISPLAY = '011-47243215';
const HELPLINE_TEL = 'tel:01147243215';
const LAL_MANDIR_MAPS_URL = 'https://maps.google.com/maps?cid=15425595577222312313';

function Eyebrow() {
  return (
    <span className="block text-xs font-bold tracking-[0.35em] uppercase text-[#D95D24] mb-3">
      {EYEBROW}
    </span>
  );
}

function Heading({ className = '' }) {
  return (
    <h1 className={`font-display uppercase text-white leading-[1.15] mb-4 ${className}`}>
      Jain Charitable <span className="text-gradient-gold">Birds Hospital</span>
    </h1>
  );
}

function Mission({ className = '' }) {
  return <p className={`text-white/75 leading-relaxed ${className}`}>{MISSION}</p>;
}

function CallAndDirections({ stacked = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${stacked ? 'mt-6' : 'mt-6'}`}>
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
  );
}

function GlassCard() {
  return (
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
  );
}

function PhotoTile({ photo, label, className = '' }) {
  return (
    <div className={`relative rounded-lg overflow-hidden border border-amber-400/25 ${className}`}>
      <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2.5 py-2">
        <p className="text-white text-[11px] font-semibold leading-tight">{label}</p>
      </div>
    </div>
  );
}

// ───────────────────────── Option A: Directional Backdrop + 3-Photo Strip & Card ─────────────────────────
function HeroOptionA() {
  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: '#1A1410' }}>
      <img
        src={HERO_PHOTOS.exterior.src}
        alt={HERO_PHOTOS.exterior.alt}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1410]/90 to-[#1A1410]/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 items-center pb-16">
        <div className="lg:col-span-7 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          <Eyebrow />
          <Heading className="text-3xl sm:text-4xl lg:text-5xl" />
          <Mission className="max-w-lg text-base mb-6" />
          <CallAndDirections />
        </div>
        <div className="lg:col-span-5 space-y-3">
          <div className="grid grid-cols-3 gap-2 h-24 sm:h-28">
            <PhotoTile photo={HERO_PHOTOS.plaque} label="Plaque" />
            <PhotoTile photo={HERO_PHOTOS.wards} label="Wards" />
            <PhotoTile photo={HERO_PHOTOS.birds} label="Birds" />
          </div>
          <GlassCard />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Option B: 50/50 Split ─────────────────────────
function HeroOptionB() {
  return (
    <div className="grid lg:grid-cols-2" style={{ backgroundColor: '#1A1410' }}>
      <div className="px-6 lg:px-12 py-14 lg:py-20 flex flex-col justify-center pb-16">
        <Eyebrow />
        <Heading className="text-3xl sm:text-4xl lg:text-[2.75rem]" />
        <Mission className="max-w-md text-base mb-6" />
        <CallAndDirections />
        <div className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-amber-200/80 border border-amber-400/25 px-3 py-1.5 rounded-full w-fit">
          Open 24/7 &middot; Daytime Ward Visits by arrangement
        </div>
      </div>
      <div className="relative min-h-[320px] lg:min-h-full">
        <img
          src={HERO_PHOTOS.exterior.src}
          alt={HERO_PHOTOS.exterior.alt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute bottom-4 left-4 bg-[#1A1410]/80 backdrop-blur-sm border border-amber-400/25 text-white text-xs font-medium px-3 py-1.5 rounded-full">
          Lal Mandir Gate, Opp. Red Fort
        </span>
      </div>
    </div>
  );
}

// ───────────────────────── Option C: Full-Bleed + Unified Bottom Bar ─────────────────────────
function HeroOptionC() {
  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: '#1A1410' }}>
      <img
        src={HERO_PHOTOS.exterior.src}
        alt={HERO_PHOTOS.exterior.alt}
        className="w-full object-cover"
        style={{ height: 'min(70vh, 560px)' }}
      />
      {/* A light bottom-only gradient, not a flat overlay -- the building
          stays bright and fully visible; only the strip behind the text
          at the very bottom darkens for legibility. */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1A1410] to-transparent pointer-events-none" />
      <div className="absolute top-6 left-6 right-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
        <Eyebrow />
        <Heading className="text-2xl sm:text-3xl lg:text-4xl" />
      </div>

      <div className="relative z-10 -mt-8 mx-4 sm:mx-6 mb-6 pb-10">
        <div className="bg-[#1A1410]/85 backdrop-blur-md border border-amber-400/25 rounded-xl px-5 py-4 flex flex-wrap items-center gap-x-8 gap-y-3 justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block bg-green-500 text-white text-[0.62rem] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
              Open 24/7
            </span>
            <span className="text-white/80 text-sm">Emergency Intake &middot; Lal Mandir Gate</span>
          </div>
          <a href={HELPLINE_TEL} className="inline-flex items-center gap-2 text-white font-bold text-lg no-underline">
            <PhoneIcon size={16} color="#fff" />
            {HELPLINE_DISPLAY}
          </a>
          <span className="text-white/70 text-sm">
            <strong className="text-[#FFD27A] font-semibold">Daytime Ward Visits</strong> &middot; Confirm at Panchayat office
          </span>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Option D: Bento Hero ─────────────────────────
function HeroOptionD() {
  return (
    <div style={{ backgroundColor: '#1A1410' }}>
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 items-center pb-16">
        <div className="lg:col-span-5">
          <Eyebrow />
          <Heading className="text-3xl sm:text-4xl lg:text-5xl" />
          <Mission className="max-w-md text-base mb-6" />
          <CallAndDirections />
          <div className="mt-6">
            <GlassCard />
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 h-[340px] sm:h-[420px]">
            <PhotoTile photo={HERO_PHOTOS.exterior} label="Exterior" />
            <PhotoTile photo={HERO_PHOTOS.wards} label="Wards" />
            <PhotoTile photo={HERO_PHOTOS.plaque} label="Plaque" />
            <PhotoTile photo={HERO_PHOTOS.birds} label="Birds" />
          </div>
        </div>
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

export default function BirdsHospitalHero() {
  const [option, setOption] = useState('A');

  return (
    <>
      <OptionSwitcher option={option} setOption={setOption} />
      {option === 'A' && <HeroOptionA />}
      {option === 'B' && <HeroOptionB />}
      {option === 'C' && <HeroOptionC />}
      {option === 'D' && <HeroOptionD />}
    </>
  );
}
