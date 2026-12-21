// NOTE: api/dharamshala-booking.js (a Vercel serverless function) imports this
// module to validate booking requests server-side, so it must stay free of
// image/asset imports — a `.jpg` import here would break the function build.
// Keep any artwork for these properties in the page component instead.

/**
 * @typedef {Object} RoomType
 * @property {string} label e.g. "AC Room", "Non-AC Room", "Dormitory"
 * @property {string} sahyogRashiNote Contribution amount is never published
 *   here — it is confirmed by the Panchayat Office per booking.
 */

/**
 * @typedef {Object} Bhojanshala
 * @property {boolean} available
 * @property {string} note Pure-vegetarian policy and, where it applies, the
 *   pre-sunset Chauvihar timing.
 */

/**
 * @typedef {Object} DharamshalaProperty
 * @property {string} id
 * @property {string} name
 * @property {string} hindiName
 * @property {string} location
 * @property {string} nearestLandmarkOrMetro
 * @property {"room_request"|"visit_inquiry"} bookingMode Udaseen Ashram is a
 *   monastic retreat rather than a lodging house, so it takes visit inquiries
 *   rather than room requests.
 * @property {RoomType[]} roomTypes Empty for visit_inquiry properties.
 * @property {Bhojanshala} bhojanshala
 * @property {string[]} houseRules
 * @property {string|null} contactPhone
 * @property {string|null} contactWhatsApp Digits only with country code, for
 *   the wa.me link format.
 * @property {string} tagline
 * @property {string} desc
 * @property {string[]} facilities
 * @property {string[]} amenities Short chip-friendly tags for the redesigned
 *   card grid — a subset/rephrasing of `facilities`, written to fit a pill.
 * @property {string|null} image A `public/`-folder path (plain string, never
 *   a bundler import — see the file-level note above) to a verified photo of
 *   this exact property, or null to render DharamshalaImageFallback. Null
 *   for any property we could not positively identify from a real photo —
 *   "Jain Bhavan" and "Udaseen Ashram" are both generic names shared by
 *   unrelated buildings/trusts across Delhi and Rajasthan, so a web search
 *   result can't be trusted to show *this* Panchayat's actual building.
 * @property {string} mapUrl A Google Maps search URL built from the
 *   property's own name/locality — not a fabricated precise pin, since we
 *   don't have Panchayat-verified coordinates for any of these four.
 */

// Shared across every property — the Maryada of a Jain dharamshala doesn't
// vary between houses, so it's written once rather than repeated four times.
// Exported so the page's "Yatri Stay Guidelines" accordion can reuse this
// verbatim instead of duplicating it — one Maryada text, not two to drift apart.
export const COMMON_HOUSE_RULES = [
  'Pure vegetarian premises — no meat, fish, or eggs anywhere on site',
  'No alcohol, tobacco, or intoxicants',
  'Valid Government photo ID mandatory for every adult at check-in',
  'Modest dress and quiet conduct, especially near prayer areas',
];

// Room categories are indicative of what each house generally offers. The
// sahyog rashi (contribution) is deliberately never published — it is set and
// confirmed by the Panchayat Office at the time of booking.
const SAHYOG_NOTE = 'Sahyog rashi confirmed by Panchayat Office at the time of booking';

// A text-query Maps search, not a precise pin — honest given we don't have
// Panchayat-verified coordinates for any of these four properties.
const mapSearchUrl = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** @type {DharamshalaProperty[]} */
export const dharamshalaPlaces = [
  {
    id: 'jain-bhavan-delhi',
    name: 'Jain Bhavan — Delhi',
    nameHindi: 'जैन भवन — दिल्ली',
    hindiName: 'जैन भवन — दिल्ली',
    location: 'Old Delhi',
    nearestLandmarkOrMetro: 'Chandni Chowk Metro (Yellow Line) — short walk',
    bookingMode: 'room_request',
    roomTypes: [
      { label: 'AC Room', sahyogRashiNote: SAHYOG_NOTE },
      { label: 'Non-AC Room', sahyogRashiNote: SAHYOG_NOTE },
      { label: 'Dormitory', sahyogRashiNote: SAHYOG_NOTE },
    ],
    bhojanshala: {
      available: true,
      note: 'Pure vegetarian satvik kitchen. Pre-sunset Chauvihar meals can be arranged — mention it in your request so the kitchen can plan timing.',
    },
    houseRules: [
      ...COMMON_HOUSE_RULES,
      'No onion or garlic is used or permitted in the bhojanshala',
    ],
    // TODO(Panchayat): confirm a direct line for this bhavan. Until then the
    // page falls back to the Panchayat Office contact in panchayat-config.js.
    contactPhone: null,
    contactWhatsApp: null,
    tagline: 'Community home in the heart of the capital.',
    desc: 'A Jain community hall and rest house located in the heart of Old Delhi. Jain Bhavan serves as a gathering point for pilgrims, community meetings, and religious events organised by the Shri Digambar Jain Panchayat. Accommodation is available for visiting Jain devotees at nominal cost.',
    facilities: ['Pilgrim accommodation', 'Community hall', 'Prayer space', 'Jain kitchen (satvik meals)'],
    amenities: ['AC & Non-AC rooms', 'Satvik kitchen', 'Community hall', 'Central Old Delhi'],
    // No verified photo of this specific building — see the typedef note above.
    image: null,
    mapUrl: mapSearchUrl('Jain Bhavan, Chandni Chowk, Old Delhi'),
  },
  {
    id: 'jain-bhavan-mahaveerji',
    name: 'Jain Bhavan — Mahaveerji',
    nameHindi: 'जैन भवन — महावीरजी',
    hindiName: 'जैन भवन — महावीरजी',
    location: 'Mahaveerji, Rajasthan',
    nearestLandmarkOrMetro: 'Shri Mahaveerji temple complex — nearest railhead Shri Mahaveerji station',
    bookingMode: 'room_request',
    roomTypes: [
      { label: 'Non-AC Room', sahyogRashiNote: SAHYOG_NOTE },
      { label: 'Dormitory', sahyogRashiNote: SAHYOG_NOTE },
    ],
    bhojanshala: {
      available: false,
      note: 'No dedicated bhojanshala on record for this bhavan — ask the Panchayat Office about current meal arrangements, particularly during pilgrimage season.',
    },
    houseRules: COMMON_HOUSE_RULES,
    // TODO(Panchayat): confirm the Mahaveerji bhavan caretaker's number.
    contactPhone: null,
    contactWhatsApp: null,
    tagline: "A pilgrim's home near the sacred shrine.",
    desc: 'Located near the revered Shri Mahaveerji temple complex in Rajasthan — one of the most important Digambara Jain pilgrimage destinations — this Jain Bhavan provides comfortable and affordable accommodation for pilgrims travelling from Delhi for darshan.',
    facilities: ['Pilgrim rooms', 'Dharamshala-style lodging', 'Proximity to main temple', 'Paryushana special arrangements'],
    amenities: ['Non-AC & dormitory', 'Near Mahaveerji temple', 'Paryushana capacity'],
    // No verified photo — "Jain Bhavan" / "Mahaveerji" turns up a dozen
    // similarly named, differently run dharamshalas in this pilgrimage town.
    image: null,
    mapUrl: mapSearchUrl('Shri Mahaveerji temple, Rajasthan'),
  },
  {
    id: 'udaseen-ashram',
    name: 'Udaseen Ashram',
    nameHindi: 'उदासीन आश्रम',
    hindiName: 'उदासीन आश्रम',
    location: 'Old Delhi',
    nearestLandmarkOrMetro: 'Chandni Chowk Metro (Yellow Line) — short walk',
    // A monastic retreat, not a lodging house: visitors ask about coming for
    // discourse or meditation rather than requesting a room.
    bookingMode: 'visit_inquiry',
    roomTypes: [],
    bhojanshala: {
      available: false,
      note: 'The ashram follows its own monastic meal discipline — please ask before planning a visit around meal times.',
    },
    houseRules: [
      ...COMMON_HOUSE_RULES,
      'Observe silence during discourse and meditation hours',
    ],
    // TODO(Panchayat): confirm the ashram's contact for visit inquiries.
    contactPhone: null,
    contactWhatsApp: null,
    tagline: 'Detachment, discipline, and devotion.',
    desc: 'The Udaseen Ashram is connected to the Udaseen monastic tradition — a sect known for its emphasis on complete renunciation and detachment from worldly affairs. The ashram provides a place of spiritual retreat, meditation, and religious discourse. It is open to devotees seeking guidance in the path of liberation.',
    facilities: ['Meditation space', 'Religious discourse', 'Monastic guidance', 'Spiritual retreat'],
    amenities: ['Peaceful premises', 'Visit by inquiry', 'Temple proximity'],
    // No verified photo — "Udaseen Ashram" is a generic name for an entire
    // separate (non-Jain) monastic tradition with unrelated ashrams across Delhi.
    image: null,
    mapUrl: mapSearchUrl('Udaseen Ashram, Old Delhi'),
  },
  {
    id: 'naya-mandir-dharamshala',
    name: 'Naya Mandir Dharamshala',
    nameHindi: 'नया मंदिर धर्मशाला',
    hindiName: 'नया मंदिर धर्मशाला',
    location: 'Dharampura, Old Delhi',
    nearestLandmarkOrMetro: 'Inside the Naya Mandir complex, Dharampura — Chandni Chowk Metro (Yellow Line)',
    bookingMode: 'room_request',
    roomTypes: [
      { label: 'Non-AC Room', sahyogRashiNote: SAHYOG_NOTE },
      { label: 'Dormitory', sahyogRashiNote: SAHYOG_NOTE },
    ],
    bhojanshala: {
      available: true,
      note: 'Satvik dining on the temple premises. Pre-sunset Chauvihar meals can be arranged — mention it in your request so the kitchen can plan timing.',
    },
    houseRules: [
      ...COMMON_HOUSE_RULES,
      'No onion or garlic is used or permitted in the bhojanshala',
      'Leather items must be left outside the temple premises',
    ],
    // TODO(Panchayat): confirm the dharamshala desk number at Naya Mandir.
    contactPhone: null,
    contactWhatsApp: null,
    tagline: 'Rest, reflect, and return to practice.',
    desc: "Part of the Naya Mandir complex — Delhi's first shikhara temple — the Dharamshala offers accommodation directly within the temple premises. Pilgrims visiting for major festivals such as Paryushana, Mahavir Jayanti, or Diwali can stay on-site, waking to the morning bells and the scent of incense from the sanctum.",
    facilities: ['Temple-side accommodation', 'Festival season capacity', 'Satvik dining arrangements', 'Access to library and prayer hall'],
    amenities: ['Heritage complex', 'Temple access', 'Satvik dining', 'Near Chandni Chowk Metro'],
    // The real gateway of the Naya Mandir complex this dharamshala sits
    // inside — already verified and in use elsewhere on this site.
    image: '/temple-photos/naya-mandir-exterior.jpg',
    mapUrl: mapSearchUrl('Naya Mandir, Dharampura, Chandni Chowk, Delhi 110006'),
  },
];

export const findDharamshala = (id) => dharamshalaPlaces.find((p) => p.id === id) || null;
