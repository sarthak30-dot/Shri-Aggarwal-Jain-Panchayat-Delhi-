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
 */

// Shared across every property — the Maryada of a Jain dharamshala doesn't
// vary between houses, so it's written once rather than repeated four times.
// The vegetarian-policy line is deliberately NOT here: it varies by whether a
// given house has a bhojanshala with its own onion/garlic restriction, so
// each property writes its own first rule instead of duplicating that detail
// in both the Bhojanshala note and the Maryada list.
const COMMON_HOUSE_RULES_TAIL = [
  'No alcohol, tobacco, or intoxicants',
  'Valid Govt. photo ID mandatory at check-in',
  'Modest attire & quiet conduct near prayer areas',
];

// Room categories are indicative of what each house generally offers. The
// sahyog rashi (contribution) is deliberately never published — it is set and
// confirmed by the Panchayat Office at the time of booking.
const SAHYOG_NOTE = 'Sahyog rashi confirmed on approval';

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
      note: 'Satvik kitchen · Pre-sunset Chauvihar on request',
    },
    houseRules: [
      '100% vegetarian · No onion/garlic in Bhojanshala',
      ...COMMON_HOUSE_RULES_TAIL,
    ],
    // TODO(Panchayat): confirm a direct line for this bhavan. Until then the
    // page falls back to the Panchayat Office contact in panchayat-config.js.
    contactPhone: null,
    contactWhatsApp: null,
    tagline: 'Community home in the heart of the capital.',
    desc: 'A Jain community hall and rest house in the heart of Old Delhi. Hosts pilgrims and Panchayat gatherings at nominal cost.',
    facilities: ['Pilgrim accommodation', 'Community hall', 'Prayer space', 'Jain kitchen (satvik meals)'],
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
      note: 'No bhojanshala — ask office for meal arrangements',
    },
    houseRules: [
      '100% vegetarian premises',
      ...COMMON_HOUSE_RULES_TAIL,
    ],
    // TODO(Panchayat): confirm the Mahaveerji bhavan caretaker's number.
    contactPhone: null,
    contactWhatsApp: null,
    tagline: "A pilgrim's home near the sacred shrine.",
    desc: "A pilgrim's home steps from the revered Shri Mahaveerji temple complex in Rajasthan. Comfortable, affordable stays for devotees travelling from Delhi for darshan.",
    facilities: ['Pilgrim rooms', 'Dharamshala lodging', 'Near main temple', 'Paryushana capacity'],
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
      note: 'Follows its own monastic meal discipline',
    },
    houseRules: [
      '100% vegetarian premises',
      ...COMMON_HOUSE_RULES_TAIL,
      'Silence during discourse & meditation',
    ],
    // TODO(Panchayat): confirm the ashram's contact for visit inquiries.
    contactPhone: null,
    contactWhatsApp: null,
    tagline: 'Detachment, discipline, and devotion.',
    desc: 'A retreat of the Udaseen monastic tradition, devoted to renunciation and detachment. Open to devotees seeking meditation, discourse, and guidance.',
    facilities: ['Meditation space', 'Religious discourse', 'Monastic guidance', 'Spiritual retreat'],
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
      note: 'Satvik dining · Pre-sunset Chauvihar on request',
    },
    houseRules: [
      '100% vegetarian · No onion/garlic in Bhojanshala',
      ...COMMON_HOUSE_RULES_TAIL,
      'Leather items left outside premises',
    ],
    // TODO(Panchayat): confirm the dharamshala desk number at Naya Mandir.
    contactPhone: null,
    contactWhatsApp: null,
    tagline: 'Rest, reflect, and return to practice.',
    desc: "Stay within the Naya Mandir complex, Delhi's first shikhara temple. Ideal for Paryushana, Mahavir Jayanti, and Diwali pilgrims seeking an on-site retreat.",
    facilities: ['Temple-side rooms', 'Festival capacity', 'Satvik dining', 'Library & prayer hall'],
  },
];

export const findDharamshala = (id) => dharamshalaPlaces.find((p) => p.id === id) || null;
