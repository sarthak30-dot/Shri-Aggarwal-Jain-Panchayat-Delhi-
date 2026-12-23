import { useMemo, useState } from 'react';
import { dharamshalaPlaces, COMMON_HOUSE_RULES } from '../data/dharamshala';
import { panchayatConfig } from '../lib/panchayat-config';
import DharamshalaBookingDrawer from '../components/DharamshalaBookingDrawer';
import DharamshalaImageFallback from '../components/DharamshalaImageFallback';
import {
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  ChevronDownIcon,
  SnowflakeIcon,
  DropletIcon,
  BedIcon,
  UsersIcon,
  BuildingIcon,
  TrainIcon,
  ArrowUpDownIcon,
  TvIcon,
  ShieldCheckIcon,
  UtensilsIcon,
  CalendarIcon,
  LandmarkIcon,
  CheckCircleIcon,
} from '../components/icons';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'delhi', label: 'Delhi' },
  { id: 'mahaveerji', label: 'Shri Mahaveerji' },
  { id: 'ac', label: 'AC Available' },
];

// A plain /\bac\b/i match is fooled by "Non-AC Room" — the hyphen is a
// non-word character, so "AC" still reads as its own whole word to regex
// word-boundary rules even though "Non-AC" means the opposite of AC.
const isActualAc = (text) => /\bac\b/i.test(text) && !/non-?ac/i.test(text);

// Keyword -> icon for amenity chips. Checked in order, so "Non-AC &
// dormitory" deliberately skips the AC rule (isActualAc guards against
// exactly that string) and falls through to the dorm/room rule instead.
// Falls through to CheckCircleIcon for anything unmatched rather than
// needing one icon per exact amenity string.
const AMENITY_ICON_RULES = [
  [(t) => isActualAc(t) || /air[- ]?con/i.test(t), SnowflakeIcon],
  [(t) => /water|\bro\b/i.test(t), DropletIcon],
  [(t) => /lift|elevator/i.test(t), ArrowUpDownIcon],
  [(t) => /\btv\b/i.test(t), TvIcon],
  [(t) => /metro|train|railhead/i.test(t), TrainIcon],
  [(t) => /temple|mandir|heritage|shrine/i.test(t), LandmarkIcon],
  [(t) => /hall|community|complex/i.test(t), BuildingIcon],
  [(t) => /kitchen|dining|veg|satvik/i.test(t), UtensilsIcon],
  [(t) => /room|dorm|lodging|bed/i.test(t), BedIcon],
  [(t) => /inquiry|visit/i.test(t), UsersIcon],
  [(t) => /festival|paryushana|capacity/i.test(t), CalendarIcon],
];
function amenityIcon(text) {
  const match = AMENITY_ICON_RULES.find(([test]) => test(text));
  return match ? match[1] : CheckCircleIcon;
}

function isInDelhi(place) {
  return /delhi/i.test(place.location);
}
function isInMahaveerji(place) {
  return /mahaveerji/i.test(place.location);
}
function hasAc(place) {
  return place.roomTypes.some((r) => isActualAc(r.label)) || place.amenities.some((a) => isActualAc(a));
}

function FilterPill({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        'rounded-full border px-4 py-2 text-[0.875rem] font-semibold transition-colors min-h-[44px] ' +
        (active
          ? 'border-[#D4B16A] bg-[#D4B16A] text-[#431110]'
          : 'border-[rgba(212,177,106,0.45)] bg-transparent text-[#F0E2C8] hover:border-[#D4B16A] hover:text-[#FFF9EF]')
      }
    >
      {children}
    </button>
  );
}

function PropertyCard({ place, onBook }) {
  const isInquiry = place.bookingMode === 'visit_inquiry';
  return (
    <div className="dh2-card flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900">

      {/* 16:10 image header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {place.image ? (
          <img
            src={place.image}
            alt={place.name}
            className="dh2-card-img h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <DharamshalaImageFallback />
        )}
        <div className="dh2-scrim pointer-events-none absolute inset-0" />

        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[0.78rem] font-semibold text-white backdrop-blur-sm">
          {place.location}
        </span>

        {isInquiry && (
          <span className="absolute right-3 top-3 rounded-full bg-[#9A2D24] px-2.5 py-1 text-[0.78rem] font-bold uppercase tracking-wide text-white">
            Visit by Inquiry
          </span>
        )}

        <h3 className="absolute bottom-2.5 left-3 right-3 text-[1.05rem] font-bold leading-tight text-white drop-shadow">
          {place.name}
        </h3>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 px-4 py-4">
        <div className="flex items-start gap-1.5 text-[0.875rem] text-zinc-500 dark:text-zinc-400">
          <MapPinIcon size={14} />
          <span>{place.nearestLandmarkOrMetro}</span>
        </div>

        <p className="text-[0.95rem] leading-relaxed text-zinc-600 dark:text-zinc-300">{place.tagline}</p>

        <div className="flex flex-wrap gap-1.5">
          {place.amenities.map((a) => {
            const Icon = amenityIcon(a);
            return (
              <span
                key={a}
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-[0.875rem] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                <Icon size={12} />
                {a}
              </span>
            );
          })}
        </div>

        {place.roomTypes.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {place.roomTypes.map((r) => (
              <span key={r.label} className="dh-chip">{r.label}</span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => onBook(place.id)}
            className="flex-1 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-3.5 py-2 text-[0.875rem] font-semibold text-white transition-opacity hover:opacity-90"
          >
            {isInquiry ? 'Inquire About Visit' : 'Request Booking'}
          </button>
          <a
            href={place.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center rounded-lg border border-zinc-300 px-3 py-2 text-[0.875rem] font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Directions
          </a>
        </div>
      </div>
    </div>
  );
}

function GuidelineItem({ Icon, title, children }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
        <Icon size={15} />
      </span>
      <div>
        <p className="text-[0.875rem] font-semibold text-zinc-800 dark:text-zinc-100">{title}</p>
        <p className="text-[0.875rem] leading-relaxed text-zinc-500 dark:text-zinc-400">{children}</p>
      </div>
    </div>
  );
}

export default function DharamshaalaPage() {
  const [bookingPropertyId, setBookingPropertyId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [guidelinesOpen, setGuidelinesOpen] = useState(false);

  const filtered = useMemo(() => {
    switch (filter) {
      case 'delhi': return dharamshalaPlaces.filter(isInDelhi);
      case 'mahaveerji': return dharamshalaPlaces.filter(isInMahaveerji);
      case 'ac': return dharamshalaPlaces.filter(hasAc);
      default: return dharamshalaPlaces;
    }
  }, [filter]);

  return (
    <div className="dh2-page min-h-screen bg-white dark:bg-zinc-950">

      {/* Page header, on the same deep maroon band the other sections use. */}
      <div style={{ backgroundColor: 'var(--surface-dark)' }} className="py-10 md:py-14">
        <div className="container-heritage">
          <span className="label-caps" style={{ color: 'var(--c-gold-light)', display: 'block', marginBottom: '0.6rem' }}>
            <span className="deva">यात्री सेवा</span> · Yatri Seva
          </span>
          <h1 className="deva" style={{ color: 'var(--c-ivory)', fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', lineHeight: 1.2, marginBottom: '0.4rem' }}>
            धर्मशालाएँ एवं यात्री निवास
          </h1>
          <p style={{ color: 'var(--c-gold-light)', fontSize: '1rem', marginBottom: '0.9rem' }}>
            Dharamshalas &amp; Rest Houses
          </p>
          <p className="max-w-2xl" style={{ color: 'rgba(255,249,239,0.82)', fontSize: '1rem', lineHeight: 1.7 }}>
            Yatri seva for pilgrims travelling to Delhi and Shri Mahaveerji — rooms and visits arranged directly
            through the Panchayat Office.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.875rem] font-semibold" style={{ color: 'rgba(255,249,239,0.78)' }}>
            <span>4 Properties</span>
            <span style={{ color: 'var(--c-gold-light)' }}>•</span>
            <span>Delhi &amp; Shri Mahaveerji</span>
            <span style={{ color: 'var(--c-gold-light)' }}>•</span>
            <span>Yatri Seva</span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <FilterPill key={f.id} active={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </FilterPill>
            ))}
          </div>
        </div>
      </div>

      {/* Property grid */}
      <section className="py-8">
        <div className="container-heritage">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((place) => (
              <PropertyCard key={place.id} place={place} onBook={setBookingPropertyId} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="py-10 text-center text-[0.95rem] text-zinc-400">No properties match this filter.</p>
          )}
        </div>
      </section>

      {/* Guidelines accordion + Panchayat Office contact */}
      <section className="pb-14">
        <div className="container-heritage grid grid-cols-1 gap-5 lg:grid-cols-2">

          <div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setGuidelinesOpen((v) => !v)}
              aria-expanded={guidelinesOpen}
              className="flex w-full items-center justify-between bg-transparent px-5 py-4 text-left"
            >
              <span className="text-[1rem] font-bold text-zinc-900 dark:text-zinc-50">Yatri Stay Guidelines</span>
              <ChevronDownIcon
                size={18}
                color="#71717a"
                style={{ transition: 'transform 0.2s', transform: guidelinesOpen ? 'rotate(180deg)' : 'none' }}
              />
            </button>
            {guidelinesOpen && (
              <div className="flex flex-col gap-4 border-t border-zinc-100 px-5 py-4 dark:border-zinc-800">
                <GuidelineItem Icon={CalendarIcon} title="Check-in / Check-out">
                  Confirm exact timings with the Panchayat Office when your request is approved — these vary by
                  property and festival season.
                </GuidelineItem>
                <GuidelineItem Icon={ShieldCheckIcon} title="Government ID mandatory">
                  Every adult must carry a valid Government photo ID at check-in — Aadhaar, Passport, Voter ID, or
                  Driving Licence.
                </GuidelineItem>
                <GuidelineItem Icon={UtensilsIcon} title="Pure Vegetarian / Jain Maryada">
                  {COMMON_HOUSE_RULES.filter((r) => !r.startsWith('Valid Government')).join(' ')}
                </GuidelineItem>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-900">
            <p className="text-[1rem] font-bold text-zinc-900 dark:text-zinc-50">Panchayat Office</p>
            <div className="mt-3 flex flex-col gap-2.5 text-[0.875rem] text-zinc-600 dark:text-zinc-300">
              <div className="flex items-start gap-2">
                <MapPinIcon size={15} />
                <span>2513-15, Dharampura, Chandni Chowk, Delhi 110006</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPinIcon size={15} />
                <span>Lal Mandir, Chandni Chowk, Delhi 110006</span>
              </div>
              <div className="flex items-start gap-2">
                <PhoneIcon size={15} />
                <span>{panchayatConfig.officePhone || 'To be confirmed by the Panchayat Office'}</span>
              </div>
              {panchayatConfig.officeWhatsApp && (
                <a
                  href={`https://wa.me/${panchayatConfig.officeWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex w-fit items-center gap-2 rounded-lg bg-[#25D366] px-3.5 py-2 text-[0.875rem] font-semibold text-white"
                >
                  <WhatsAppIcon size={15} color="#fff" /> Message on WhatsApp
                </a>
              )}
            </div>
          </div>

        </div>
      </section>

      {bookingPropertyId && (
        <DharamshalaBookingDrawer
          propertyId={bookingPropertyId}
          onClose={() => setBookingPropertyId(null)}
        />
      )}
    </div>
  );
}
