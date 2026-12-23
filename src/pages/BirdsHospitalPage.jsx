import React from 'react';
import { Link } from 'react-router-dom';
import imgBirdsHospital from '../assets/birds_hospital_web.jpg';
import { panchayatConfig } from '../lib/panchayat-config';
import BirdsHospitalHero from '../components/BirdsHospitalHero';
import {
  HeartPulseIcon,
  AmbulanceIcon,
  StethoscopeIcon,
  FeatherIcon,
  AwardIcon,
  ClockIcon,
  HeartIcon,
  MapPinIcon,
  LeafIcon,
  DoveIcon,
  AlertIcon,
  WheatIcon,
  SproutIcon,
  AppleIcon,
  CarrotIcon,
  ArrowRightIcon,
  SunIcon,
  BanIcon,
  FootprintsIcon,
  CameraOffIcon,
} from '../components/icons';

// Solid-chip icon treatment for the Guiding Principles infographic: a flat
// accent-colored square chip with a white icon, one accent per card
// category, rather than the pale circular badges used on the Hero/stats
// strip -- chosen from 4 mocked-up options as the "flat dashboard" style.
function IconChip({ Icon, accent, size = 34 }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-lg shrink-0"
      style={{ width: size, height: size, backgroundColor: accent }}
    >
      <Icon size={Math.round(size * 0.52)} color="#fff" strokeWidth={2} />
    </span>
  );
}

const stats = [
  { Icon: FeatherIcon, number: '~16,000', label: 'Birds Treated Yearly' },
  { Icon: AwardIcon, number: '4.5 Lakh+', label: 'Treated Since 1929' },
  { Icon: ClockIcon, number: '24 / 7', label: 'Open Every Day' },
  { Icon: HeartIcon, number: '₹ 0', label: 'Cost to Any Bird' },
];

// Panels sliced out of the commissioned 4-panel services artwork, same
// treatment as the rescue-journey cards: headings stay as real type
// rather than being baked into the images.
const services = [
  {
    step: '01',
    Icon: HeartPulseIcon,
    image: '/images/birds-hospital/service-1-icu.webp',
    alt: 'A volunteer feeds sparrows beside species-labelled ICU enclosures for parakeets and pigeons',
    title: 'Species-Separated ICU',
    desc: 'Dedicated intensive-care wards keep parakeets, pigeons, and sparrows separated by species so every bird recovers without stress.',
    tag: 'Dedicated Species Wards',
  },
  {
    step: '02',
    Icon: AmbulanceIcon,
    image: '/images/birds-hospital/service-2-ambulance.webp',
    alt: 'Volunteers carry a rescued bird in a box to the Bird Ambulance on a Delhi street',
    title: 'Bird Ambulance',
    desc: 'A dedicated rescue ambulance responding to injured-bird calls across Delhi—the only service of its kind in the country.',
    tag: 'Across Delhi NCR',
  },
  {
    step: '03',
    Icon: StethoscopeIcon,
    image: '/images/birds-hospital/service-3-surgery.webp',
    alt: 'A veterinarian examines a pigeon while pointing at a wing X-ray on a lightbox',
    title: 'Surgery & Diagnostics',
    desc: 'X-ray imaging, diagnostics, and surgical procedures performed around the clock by qualified veterinarians and Jain volunteers.',
    tag: '24/7 Vet Care & X-Ray',
  },
  {
    step: '04',
    Icon: FeatherIcon,
    image: '/images/birds-hospital/service-4-release.webp',
    alt: 'A healed parakeet flies free from an opened rooftop enclosure above the temple skyline',
    title: 'Weekly Rooftop Release',
    desc: 'Every Saturday, healed birds fly free from our rooftop terrace—never caged again, and never returned to an owner.',
    tag: 'Every Saturday · Abhay Daan',
  },
];

// Panels sliced out of the commissioned 4-panel rescue-journey artwork;
// the captions live here as real type rather than being baked into the
// images, so they stay selectable, translatable, and legible at any size.
const rescueSteps = [
  {
    step: '01',
    image: '/images/birds-hospital/rescue-step-1.webp',
    alt: 'A woman carries an injured parakeet in a cardboard box through Chandni Chowk to the hospital gate',
    title: 'Rescue & Arrival',
    desc: 'Place the bird in a ventilated cardboard box lined with soft cloth. Keep it dark and calm, and bring it to Lal Mandir Gate.',
    tag: '24/7 Direct Intake',
  },
  {
    step: '02',
    image: '/images/birds-hospital/rescue-step-2.webp',
    alt: 'A veterinarian examines a parakeet on an examination table while the rescuer watches',
    title: 'Gentle Checkup',
    desc: 'Qualified veterinarians immediately triage wing injuries, kite-string cuts, or dehydration upon arrival.',
    tag: 'Free Vet Triage',
  },
  {
    step: '03',
    image: '/images/birds-hospital/rescue-step-3.webp',
    alt: 'A recovering parakeet perches in a sunlit ward beside bowls of grain and water',
    title: 'Care & Recovery',
    desc: 'Recovering birds rest in quiet, species-separated wards with vegetarian grains, fluids, and daily care.',
    tag: 'Dedicated Wards',
  },
  {
    step: '04',
    image: '/images/birds-hospital/rescue-step-4.webp',
    alt: 'A healed parakeet takes flight from the hospital rooftop above the temple skyline',
    title: 'Free to Fly Again',
    desc: 'Once fully healed and flight-ready, every bird is released free from our rooftop terrace under Abhay Daan.',
    tag: 'Rooftop Release',
  },
];

const firstAidTips = [
  {
    Icon: AlertIcon,
    title: 'Kite-String (Manjha) Cuts',
    text: 'Never pull embedded string; keep the bird still and let our vets remove it safely.',
  },
  {
    Icon: SunIcon,
    title: 'Heatstroke & Dehydration',
    text: 'Move to shade; place 1–2 drops of water at the beak edge—never force-feed.',
  },
  {
    Icon: MapPinIcon,
    title: 'Transport to Chandni Chowk',
    text: 'Bring directly to Lal Mandir Gate, Opp. Red Fort (nearest Metro: Lal Quila / Chandni Chowk).',
  },
];

// Medallion accent is a solid category color (IconChip's white-on-solid
// treatment, same as Guiding Principles) -- the tag pill keeps its own
// pale per-category tint, which is a separate, lighter color on purpose.
const sevaCards = [
  {
    slug: 'grain-dana',
    Icon: WheatIcon,
    medallionAccent: '#92400E',
    tagLabel: 'Daily Feed',
    tagClass: 'bg-amber-50 text-amber-800 border-amber-200/70',
    title: 'Sponsor 1 Day of Grain (Dana)',
    desc: "Fund a full day's strictly vegetarian feed for every bird currently in care.",
    chips: ['Grains', 'Seeds', 'Fruits & Veggies'],
  },
  {
    slug: 'icu-medicines',
    Icon: HeartPulseIcon,
    medallionAccent: '#9A2D24',
    tagLabel: 'Critical Care',
    tagClass: 'bg-[#F7EDE6] text-[#8E2A21] border-[#E2C9BC]',
    title: 'Sponsor ICU Medicines',
    desc: 'Stock essential medicines and trauma supplies for critically injured birds in the avian ICU.',
    chips: ['Medicines', 'Dressings', 'ICU Supplies'],
  },
  {
    slug: 'ambulance-operations',
    Icon: AmbulanceIcon,
    medallionAccent: '#065F46',
    tagLabel: 'Delhi Rescue',
    tagClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/70',
    title: 'Support Bird Ambulance',
    desc: "Fund fuel and upkeep for Delhi's dedicated rescue ambulance responding to injured-bird calls.",
    chips: ['Fuel', 'Upkeep', 'Delhi NCR Pickup'],
  },
];

export default function BirdsHospitalPage() {
  return (
    <div style={{ minHeight: '100vh' }}>

      {/* Hero — Directional Backdrop, auto-advancing through all 4 real
          photos; see BirdsHospitalHero.jsx */}
      <BirdsHospitalHero />

      {/* Stats — overlaps the hero's bottom edge so there's no blank band */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-20 mb-8">
        <div className="bg-[#FFFCF7] border border-amber-500/25 rounded-2xl shadow-md overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-amber-900/10">
            {stats.map((s) => (
              <div key={s.label} className="px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#F7EDE6] text-[#8E2A21] flex items-center justify-center shrink-0">
                  <s.Icon size={20} color="currentColor" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-[#8E2A21] leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                    {s.number}
                  </div>
                  <div className="text-[0.875rem] sm:text-sm font-medium text-stone-600">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <div className="bg-[#FFFCF7] border border-amber-900/15 rounded-2xl overflow-hidden shadow-sm grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <div className="text-[0.875rem] font-bold tracking-wider uppercase text-[#8E2A21] mb-1">
              The Story &middot; Est. 1929
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 leading-[1.15] mb-3">
              A House in Kinari Bazaar That Became a Miracle
            </h2>
            <div className="text-[0.95rem] leading-[1.45] text-stone-700 space-y-2.5">
              <p>
                In 1929, Delhi's Jain community turned a small house in Kinari Bazaar into a free avian hospital&mdash;guided by Lord Mahavir's teaching of Ahimsa: non-violence toward every living being.
              </p>
              <p>
                Nearly a century later, qualified veterinarians and Jain volunteers work side by side here&mdash;caring for injured sparrows, pigeons, parakeets, and other vegetarian birds in the world's only dedicated charitable bird hospital.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-amber-900/10 flex flex-wrap gap-2">
              <span className="bg-white border border-amber-900/15 text-stone-800 text-[0.875rem] font-medium px-3 py-1.5 rounded-full">
                Ahimsa &mdash; Live &amp; Let Live
              </span>
              <span className="bg-white border border-amber-900/15 text-stone-800 text-[0.875rem] font-medium px-3 py-1.5 rounded-full">
                Qualified Vets + Volunteers
              </span>
              <span className="bg-white border border-amber-900/15 text-stone-800 text-[0.875rem] font-medium px-3 py-1.5 rounded-full">
                100% Vegetarian Avian Care
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[260px] lg:min-h-full p-6 sm:p-7 flex flex-col bg-[#F4EEE1] border-t border-amber-900/15 lg:border-t-0 lg:border-l">
            <div className="flex-1 min-h-[180px] rounded-sm overflow-hidden shadow-[0_10px_24px_-12px_rgba(0,0,0,0.25)] border border-amber-900/20 bg-[#FFFCF7] p-1.5">
              <div className="w-full h-full overflow-hidden rounded-[2px]">
                <img
                  src={imgBirdsHospital}
                  alt="Charity Birds Hospital exterior, Kinari Bazaar"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: '60% 40%' }}
            loading="lazy"
            decoding="async"
          />
              </div>
            </div>
            <div className="mt-2.5 text-center text-[0.78rem] tracking-wide uppercase text-[#6B5547]">
              Charity Birds Hospital &middot; Kinari Bazaar, Old Delhi
            </div>
          </div>
        </div>
      </div>

      {/* Found an Injured Bird? — First-Aid & Intake Guide */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <div className="text-[0.875rem] font-bold tracking-wider uppercase text-[#8E2A21]">First-Aid &amp; Intake Guide</div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 leading-tight">Found an Injured Bird?</h2>
          </div>
          <span className="bg-[#FFFCF7] border border-amber-900/15 text-stone-700 text-[0.875rem] font-medium px-3 py-1 rounded-full">
            4-Step Rescue Journey &middot; Open 24/7
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {rescueSteps.map(({ step, image, alt, title, desc, tag }, i) => (
            <div
              key={step}
              className="bg-[#FFFCF7] border border-amber-900/15 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-amber-600/40 transition-all flex flex-col animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-amber-900/10 bg-[#FFFCF7]">
                <img src={image} alt={alt} loading="lazy" className="w-full h-full object-cover object-top" />
                <span className="absolute top-3 left-3 bg-[#431110]/85 backdrop-blur-sm text-amber-300 text-[0.875rem] font-bold px-2.5 py-1 rounded-full">
                  {step}
                </span>
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-stone-900 leading-snug mb-1.5">{title}</h3>
                  <p className="text-[0.875rem] leading-[1.45] text-stone-600 mb-3">{desc}</p>
                </div>
                <span className="text-[0.78rem] font-semibold text-[#8E2A21] bg-[#F7EDE6] border border-[#E2C9BC] px-2.5 py-1 rounded-md self-start">
                  {tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 bg-[#FFFCF7] border border-amber-900/15 rounded-2xl p-4 sm:px-6">
          <div className="text-[0.78rem] font-bold tracking-wider uppercase text-[#6B5547] mb-3">
            Critical First-Aid Tips Before You Arrive
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:divide-x divide-amber-900/10">
            {firstAidTips.map(({ Icon, title, text }, i) => (
              <div key={title} className={`flex items-start gap-3 ${i > 0 ? 'md:pl-4' : ''}`}>
                <IconChip Icon={Icon} accent="#9A2D24" size={32} />
                <div>
                  <p className="text-sm font-bold text-stone-900 mb-0.5">{title}</p>
                  <p className="text-[0.875rem] text-stone-600 leading-snug">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ahimsa & Abhay Daan Principles */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <div className="text-[0.875rem] font-bold tracking-wider uppercase text-[#8E2A21]">Guiding Principles</div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 leading-tight">Ahimsa &amp; Abhay Daan</h2>
          </div>
          <span className="text-[0.875rem] font-medium text-stone-600 bg-[#FFFCF7] border border-amber-900/15 px-3 py-1 rounded-full">
            Non-Violence &middot; Vegetarian Care &middot; Freedom
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {/* Card 1 — Vegetarian Nutrition */}
          <div className="bg-[#FFFCF7] border border-amber-900/15 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <IconChip Icon={LeafIcon} accent="#4A7C3C" />
                <span className="font-bold text-stone-900">100% Vegetarian Diet</span>
              </div>
              <div className="grid grid-cols-2 gap-2 my-3">
                {[
                  { Icon: WheatIcon, label: 'Grains' },
                  { Icon: SproutIcon, label: 'Seeds' },
                  { Icon: AppleIcon, label: 'Fruits' },
                  { Icon: CarrotIcon, label: 'Vegetables' },
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 bg-[#FFFCF7] border border-amber-900/10 rounded-lg px-2.5 py-1.5">
                    <IconChip Icon={Icon} accent="#4A7C3C" size={26} />
                    <span className="text-[0.875rem] font-medium text-stone-700">{label}</span>
                  </div>
                ))}
              </div>
              <span className="inline-block bg-red-50 text-red-700 border border-red-200/70 text-[0.875rem] font-medium px-2.5 py-1 rounded-md">
                &#10005; Strictly No Meat Served
              </span>
            </div>
            <p className="text-sm leading-[1.45] text-stone-600 mt-3">
              Guided by Jain Ahimsa, every bird in our care receives purely vegetarian nutrition.
            </p>
          </div>

          {/* Card 2 — Bird of Prey Advisory */}
          <div className="bg-[#FDF5EB] border border-amber-600/30 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <IconChip Icon={AlertIcon} accent="#9A2D24" />
                <span className="font-bold text-stone-900">Found a Bird of Prey?</span>
              </div>
              <div className="my-3 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {['Kites', 'Eagles', 'Owls'].map((species) => (
                    <span key={species} className="bg-white border border-amber-900/15 text-stone-700 text-[0.875rem] font-medium px-2.5 py-1 rounded-full">
                      {species}
                    </span>
                  ))}
                </div>
                <div className="bg-white/80 border border-amber-600/20 rounded-lg px-3 py-2 flex items-center justify-between text-[0.875rem] font-semibold text-stone-800">
                  <span>Carnivorous Diet</span>
                  <ArrowRightIcon size={15} color="#B45309" strokeWidth={2} />
                  {panchayatConfig.raptorPartnerHelpline ? (
                    <a href={`tel:${panchayatConfig.raptorPartnerHelpline}`} className="underline decoration-dotted">
                      Wildlife Rescue
                    </a>
                  ) : (
                    <span>Wildlife Rescue</span>
                  )}
                </div>
              </div>
            </div>
            <p className="text-sm leading-[1.45] text-stone-700">
              Our vegetarian kitchen cannot treat raptors&mdash;contact a specialized wildlife rescue immediately to save time.
            </p>
          </div>

          {/* Card 3 — Vow of Freedom / Abhay Daan */}
          <div className="bg-[#FFFCF7] border border-amber-900/15 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <IconChip Icon={DoveIcon} accent="#0E7490" />
                <span className="font-bold text-stone-900">Abhay Daan &mdash; Freedom</span>
              </div>
              <div className="my-3 flex items-center justify-between gap-1 text-center bg-[#FFFCF7] rounded-xl p-3 border border-amber-900/10">
                {[
                  { Icon: HeartPulseIcon, label: 'Heal', accent: '#B8542A' },
                  { Icon: SunIcon, label: 'Rooftop Release', accent: '#CA8A04' },
                  { Icon: DoveIcon, label: 'Fly Free', accent: '#0E7490' },
                ].map(({ Icon, label, accent }, i) => (
                  <React.Fragment key={label}>
                    {i > 0 && <ArrowRightIcon size={14} color="#A8A29E" strokeWidth={2} />}
                    <div className="flex flex-col items-center gap-1 flex-1">
                      <IconChip Icon={Icon} accent={accent} size={30} />
                      <span className="text-[0.78rem] font-semibold text-stone-700 leading-tight">{label}</span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <span className="inline-block text-[0.875rem] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-md mb-2">
                Never Caged &middot; Never Returned to Owners
              </span>
            </div>
            <p className="text-sm leading-[1.45] text-stone-600">
              Every recovered bird is released free from our rooftop terrace as an act of Jain compassion.
            </p>
          </div>
        </div>

        {/* Sanctuary Etiquette */}
        <div className="mt-4 bg-[#FFFCF7] border border-amber-900/15 rounded-2xl p-4 sm:px-6">
          <div className="text-[0.78rem] font-bold tracking-wider uppercase text-[#6B5547] mb-3">Sanctuary Etiquette</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:divide-x divide-amber-900/10">
            {[
              { Icon: BanIcon, title: 'No Leather Items', text: 'No belts, wallets, or leather bags inside.' },
              { Icon: FootprintsIcon, title: 'Remove Footwear', text: 'Leave shoes at marked entry zones.' },
              { Icon: CameraOffIcon, title: 'No Flash Photos', text: 'Sudden light distresses ICU birds.' },
            ].map(({ Icon, title, text }, i) => (
              <div key={title} className={`flex items-start gap-3 ${i > 0 ? 'sm:pl-4' : ''}`}>
                <IconChip Icon={Icon} accent="#57534E" size={32} />
                <div>
                  <p className="text-sm font-bold text-stone-900 mb-0.5">{title}</p>
                  <p className="text-[0.875rem] text-stone-600 leading-snug">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <div className="text-[0.875rem] font-bold tracking-wider uppercase text-[#8E2A21]">What We Do</div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 leading-tight">Services</h2>
          </div>
          <span className="bg-[#FFFCF7] border border-amber-900/15 text-stone-700 text-[0.875rem] font-medium px-3 py-1 rounded-full">
            100% Free Avian Care &middot; Around the Clock
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {services.map(({ step, Icon, image, alt, title, desc, tag }, i) => (
            <div
              key={step}
              className="bg-[#FFFCF7] border border-amber-900/15 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-amber-600/40 transition-all flex flex-col sm:flex-row items-stretch animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="relative sm:w-48 md:w-52 shrink-0 aspect-[4/3] sm:aspect-auto sm:min-h-[240px] bg-[#FFFCF7] overflow-hidden border-b sm:border-b-0 sm:border-r border-amber-900/10">
                <img src={image} alt={alt} loading="lazy" className="w-full h-full object-cover object-top" />
                <span className="absolute top-3 left-3 bg-[#431110]/85 backdrop-blur-sm text-amber-300 text-[0.875rem] font-bold px-2.5 py-1 rounded-full">
                  {step}
                </span>
              </div>
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <span className="w-8 h-8 rounded-lg bg-[#F7EDE6] text-[#8E2A21] flex items-center justify-center mb-2.5">
                    <Icon size={18} color="currentColor" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-display font-bold text-lg text-stone-900 leading-snug mb-2">{title}</h3>
                  <p className="text-sm leading-[1.45] text-stone-600 mb-4">{desc}</p>
                </div>
                <span className="text-[0.78rem] font-semibold text-[#8E2A21] bg-[#F7EDE6] border border-[#E2C9BC] px-2.5 py-1 rounded-md self-start">
                  {tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support Jeev Daya Seva */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <div className="bg-[#FFFCF7] border border-amber-900/15 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <div className="text-[0.875rem] font-bold tracking-wider uppercase text-[#8E2A21]">Jeev Daya &middot; Compassion for Living Beings</div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 leading-tight">Support Jeev Daya Seva</h2>
            </div>
            <span className="bg-white border border-amber-900/15 text-stone-700 text-[0.875rem] font-medium px-3 py-1 rounded-full">
              100% Charitable &middot; Direct Bird Care
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {sevaCards.map(({ slug, Icon, medallionAccent, tagLabel, tagClass, title, desc, chips }) => (
              <Link
                key={slug}
                to={`/donate?cause=birds-hospital&seva=${slug}`}
                className="no-underline relative overflow-hidden bg-[#FFFCF7] border border-amber-900/15 rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-amber-600/40 transition-all group"
              >
                <span className="absolute -bottom-3 -right-3 w-24 h-24 text-amber-900/[0.04] pointer-events-none">
                  <Icon size={96} color="currentColor" strokeWidth={1.3} />
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <IconChip Icon={Icon} accent={medallionAccent} size={44} />
                    <span className={`text-[0.78rem] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full border ${tagClass}`}>
                      {tagLabel}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-stone-900 leading-snug mb-2">{title}</h3>
                  <p className="text-sm leading-[1.45] text-stone-600 mb-3.5">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {chips.map((chip) => (
                      <span key={chip} className="text-[0.78rem] font-medium text-stone-700 bg-[#FFFCF7] border border-amber-900/10 px-2.5 py-0.5 rounded-md">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto relative z-10 w-full py-2.5 px-4 rounded-xl bg-[#FFFCF7] border border-amber-900/15 text-stone-900 text-sm font-semibold flex items-center justify-between group-hover:bg-[#9A2D24] group-hover:text-white group-hover:border-[#9A2D24] transition-colors">
                  <span>Contribute</span>
                  <ArrowRightIcon size={16} color="currentColor" strokeWidth={2} />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-amber-900/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[0.875rem] text-stone-600">
            <div className="flex items-center gap-2">
              <HeartIcon size={15} color="#9A2D24" strokeWidth={1.8} />
              <span>Every contribution directly supports free vegetarian feed, veterinary care, and 24/7 rescues.</span>
            </div>
            <Link to="/donate" className="no-underline hover:underline font-semibold text-[#8E2A21] inline-flex items-center gap-1 min-h-[44px] py-2">
              All Seva &amp; Donation Options
              <ArrowRightIcon size={13} color="currentColor" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
