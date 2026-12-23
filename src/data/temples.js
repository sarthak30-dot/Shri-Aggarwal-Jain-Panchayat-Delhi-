import imgLalMandirJhanki     from '../assets/lal_mandir_interior_real_web.jpg';
import imgChotaMandir         from '../assets/chota_mandir_real_web.jpg';
import imgChotaMandirDarshan  from '../assets/chota_mandir_darshan_web.jpg';
import imgBadaMandir          from '../assets/bada_mandir_real_web.jpg';
import imgMoriGateMandirDarshan   from '../assets/mori_gate_mandir_darshan_web.jpg';
import imgPanchayatiMandir        from '../assets/panchayati_mandir_real_web.jpg';
import imgMeruMandir              from '../assets/meru_mandir_real_web.jpg';
import imgRajaBazaarMandir        from '../assets/raja_bazaar_mandir_real_web.jpg';
import imgDelhiGateMandirDarshan  from '../assets/delhi_gate_mandir_darshan_web.jpg';
import imgPatparganjMandirGate    from '../assets/patparganj_mandir_gate_web.jpg';
import imgSabziMandiBarafKhanaFacade from '../assets/sabzi_mandi_baraf_khana_facade_web.jpg';
// Hero-image audit swaps (2026-12) — landscape gallery shots that don't crop
// off the presiding idols the way the old portrait "_darshan_web" heroes did.
import imgBadaMandirHero       from '../assets/gallery/bada-mandir/20260920_111831.jpg';
import imgPanchayatiMandirHero from '../assets/gallery/panchayati-mandir/20260920_114814.jpg';
import imgMeruMandirHero       from '../assets/gallery/meru-mandir/20260920_120513.jpg';
import imgRajaBazaarMandirHero from '../assets/gallery/raja-bazaar-mandir/raja-10.jpg';
import imgPatparganjMandirHero from '../assets/gallery/patparganj-mandir/01.jpg';
// Requested swap — the Manastambha pillar shot from Naya Mandir's own gallery.
import imgNayaMandirHero       from '../assets/gallery/naya-mandir/20260920_113642.jpg';

const galleryOf = (globResult) =>
  Object.keys(globResult).sort().map((key) => globResult[key]);

const lalMandirGallery  = galleryOf(import.meta.glob('../assets/gallery/lal-mandir/*.jpg', { eager: true, import: 'default' }));
const badaMandirGallery = galleryOf(import.meta.glob('../assets/gallery/bada-mandir/*.jpg', { eager: true, import: 'default' }));
const chotaMandirGallery = galleryOf(import.meta.glob('../assets/gallery/chota-mandir/*.jpg', { eager: true, import: 'default' }));
const nayaMandirGallery = galleryOf(import.meta.glob('../assets/gallery/naya-mandir/*.jpg', { eager: true, import: 'default' }));
const moriGateMandirGallery = galleryOf(import.meta.glob('../assets/gallery/mori-gate-mandir/*.jpg', { eager: true, import: 'default' }));
const panchayatiMandirGallery = galleryOf(import.meta.glob('../assets/gallery/panchayati-mandir/*.jpg', { eager: true, import: 'default' }));
const meruMandirGallery = galleryOf(import.meta.glob('../assets/gallery/meru-mandir/*.jpg', { eager: true, import: 'default' }));
const rajaBazaarMandirGallery = galleryOf(import.meta.glob('../assets/gallery/raja-bazaar-mandir/*.jpg', { eager: true, import: 'default' }));
const delhiGateMandirGallery = galleryOf(import.meta.glob('../assets/gallery/delhi-gate-mandir/*.jpg', { eager: true, import: 'default' }));
const patparganjMandirGallery = galleryOf(import.meta.glob('../assets/gallery/patparganj-mandir/*.jpg', { eager: true, import: 'default' }));
const sabziMandiBarafKhanaMandirGallery = galleryOf(import.meta.glob('../assets/gallery/sabzi-mandi-baraf-khana-mandir/*.jpg', { eager: true, import: 'default' }));

/**
 * @typedef {Object} TempleVisitorInfo
 * @property {string} darshanTimings
 * @property {string} [abhishekTimings]
 * @property {string} nearestMetro
 * @property {string} walkingFromMetro
 * @property {string} googleMapsUrl
 * @property {string[]} etiquette
 */
/**
 * @typedef {'verified'|'needs_photo'|'needs_verification'} TempleImageStatus
 * - verified: the photo on file genuinely shows this temple.
 * - needs_photo: no authentic photo exists yet — render TempleImageFallback
 *   instead of `image`/`detailHeroImage` rather than a wrong or placeholder photo.
 * - needs_verification: the photo on file is plausibly correct but hasn't
 *   been confirmed by the Panchayat — safe to show, flagged for follow-up.
 */
/**
 * @typedef {Object} Temple
 * @property {string} slug
 * @property {string} name
 * @property {string} [nameHi] Devanagari rendering of `name`. These names
 *   are Hindi to begin with — `name` is their romanisation — so this writes
 *   them back in their own script rather than translating anything. The
 *   exact official spelling of each is still pending Panchayat
 *   confirmation; only Lal Mandir's and the Panchayat's own names have been
 *   supplied verbatim (see lib/institution.js).
 * @property {string} established
 * @property {string} location
 * @property {number} lat
 * @property {number} lng
 * @property {string} tagline
 * @property {string} desc
 * @property {string[]} highlights
 * @property {string} moolnayak
 * @property {boolean} featured
 * @property {string|null} image
 * @property {TempleImageStatus} imageStatus
 * @property {string} [detailHeroImage]
 * @property {string} [detailHeroPosition]
 * @property {string[]} [images]
 * @property {Array<{src: string, title: string}>} videos
 * @property {TempleVisitorInfo} visitorInfo
 */

// Shared across every temple — Digambar Jain sanctum etiquette doesn't vary
// temple to temple, so this is defined once rather than repeated 12 times.
const STANDARD_TEMPLE_ETIQUETTE = [
  'Remove footwear before entering the sanctum',
  'No leather items inside: belts, wallets, bags',
  'Dress modestly: cover shoulders and legs',
  'Maintain respectful silence near the shrine',
];

/** @type {Temple[]} */
export const temples = [
  // ── 1 ──────────────────────────────────────────────────────────
  {
    slug: 'lal-mandir',
    name: 'Shree Digambar Jain Lal Mandir',
    nameHi: 'श्री दिगम्बर जैन लाल मंदिर',
    established: '1656 CE',
    location: 'Chandni Chowk, opposite Red Fort',
    lat: 28.655778, lng: 77.236278, // exact — Wikipedia infobox, en.wikipedia.org/wiki/Sri_Digambar_Jain_Lal_Mandir
    tagline: "Delhi's oldest. History's witness.",
    desc: "Born from a soldier's tent in Shah Jahan's army, this 370-year-old red sandstone temple stands directly opposite the Red Fort. It is the only Jain sanctuary built at the gates of Mughal power. Its marble idols were installed in 1491 CE, predating the temple's walls by 165 years. The principal deity is Lord Parshvanatha, the 23rd Tirthankara.",
    highlights: ['Idols from 1491 CE — pre-date the walls', "Survived Aurangzeb's reign intact", 'Republic Day tableau landmark', 'Adjacent Charitable Birds Hospital (est. 1929)'],
    moolnayak: 'Lord Parshvanatha (23rd Tirthankara)',
    featured: true,
    image: '/temple-photos/lal-mandir-exterior.jpg',
    imageStatus: 'verified',
    detailHeroImage: imgLalMandirJhanki,
    detailHeroPosition: 'center top',
    images: lalMandirGallery,
    // Previously referenced /videos/lal-mandir-1.mp4 and -2.mp4, but those
    // files were never actually added to public/ — the <video> element was
    // silently loading the SPA's index.html instead (Vercel's catch-all
    // rewrite), not playable video. Empty until real footage is supplied.
    videos: [],
    visitorInfo: {
      darshanTimings: '6:00 AM – 9:30 PM',
      abhishekTimings: 'Confirm with the temple priest for the daily abhishek schedule',
      nearestMetro: 'Lal Qila Metro Station (Violet Line)',
      walkingFromMetro: '~5 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=15425595577222312313',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 2 ──────────────────────────────────────────────────────────
  {
    slug: 'mori-gate-mandir',
    name: 'Shree Digambar Jain Mandir, Mori Gate',
    nameHi: 'श्री दिगम्बर जैन मंदिर, मोरी गेट',
    established: 'Mughal era',
    location: 'Ram Bazar, Mori Gate, Delhi – 110006',
    lat: 28.664203, lng: 77.223739, // locality-level — OSM "Mori Gate" neighbourhood centroid (no street address available)
    tagline: 'Guardian at the northern threshold.',
    desc: "Situated just inside Mori Gate, one of Emperor Shah Jahan's original mid-17th-century northern defensive gateways of Shahjahanabad, this temple served as the spiritual anchor for Jain trading households settled in Old Delhi's northern quarters near the Ridge, Tis Hazari, and Sabzi Mandi. It is officially documented in the Prachin Shree Agarwal Digambar Jain Panchayat publication Jhalak Ek Nazar Mein as Shri Digambar Jain Tirth, Ram Bazar, Mori Gate, and listed in Jain temple directories as Shri Adinath Digambar Jain Mandir.",
    highlights: ['Just inside an original Shahjahanabad gate (mid-17th c.)', "Recorded in the Panchayat's Jhalak Ek Nazar Mein as Shri Digambar Jain Tirth, Ram Bazar", 'Northern-quarter community temple for Jain trading households'],
    moolnayak: 'Shri 1008 Bhagwan Adinath (1st Tirthankara) — seated white marble idol',
    featured: false,
    image: imgMoriGateMandirDarshan,
    imageStatus: 'verified',
    images: moriGateMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: '6:00 AM – 12:15 PM',
      nearestMetro: 'Kashmere Gate Metro Station (Red/Yellow/Violet lines)',
      walkingFromMetro: '~10 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=4191328341370700932',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 3 ──────────────────────────────────────────────────────────
  {
    slug: 'kucha-seth-chhota-mandir',
    name: 'Shree Digambar Jain Chhota Mandir, Kucha Seth',
    nameHi: 'श्री दिगम्बर जैन छोटा मंदिर, कूचा सेठ',
    established: 'Mughal era',
    location: 'Kucha Seth, Dariba Kalan, Old Delhi',
    lat: 28.65370, lng: 77.23280, // on the real Kucha Seth lane (OSM-geocoded), offset from Bada Mandir — exact building not individually addressed
    tagline: 'Where merchants kept the flame alive.',
    desc: "Kucha Seth, 'Lane of the Banker', is the oldest continuously inhabited merchant quarter of Shahjahanabad. This Chhota (smaller) Mandir served the Jain banking and trading families of Dariba Kalan, one of Asia's oldest silver jewellery markets. The lane's Jain residents were among the most influential financiers of the Mughal court.",
    highlights: ['In Asia\'s oldest silver market lane', 'Financed by Mughal-era Jain bankers', 'Chhota Mandir of the Seth community'],
    moolnayak: 'Lord Shantinatha (16th Tirthankara)',
    featured: false,
    image: imgChotaMandir,
    imageStatus: 'verified',
    detailHeroImage: imgChotaMandirDarshan,
    images: chotaMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: '5:00 – 11:00 AM, 6:30 – 8:30 PM',
      nearestMetro: 'Chandni Chowk Metro Station (Yellow Line)',
      walkingFromMetro: '~8 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=8612099422607898850',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 4 ──────────────────────────────────────────────────────────
  {
    slug: 'kucha-seth-bada-mandir',
    name: 'Shree Digambar Jain Bada Mandir, Kucha Seth',
    nameHi: 'श्री दिगम्बर जैन बड़ा मंदिर, कूचा सेठ',
    established: '1828–1834 CE',
    location: 'Kucha Seth, Dariba Kalan, Old Delhi',
    lat: 28.65375, lng: 77.23330, // on the real Kucha Seth lane (OSM-geocoded: 28.6537,77.2330), offset from Chhota Mandir — exact building not individually addressed
    tagline: 'Where an 800-year silence ended.',
    desc: "The grand sanctuary of the Kucha Seth merchant community. This Bada (larger) Mandir was the neighbourhood shrine of the Jain traders who financed an empire. In 1931, Acharya Shantisagar, the first fully initiated Digambara monk in eight centuries, visited this temple, marking the end of a profound spiritual exile that had lasted since the medieval period.",
    highlights: ['First Digambara monk in 800 years visited (1931)', "Inside Asia's oldest jewellery market", 'Mughal-era foundation stones'],
    moolnayak: 'Lord Parshvanatha (23rd Tirthankara)',
    featured: true,
    image: imgBadaMandir,
    imageStatus: 'verified',
    detailHeroImage: imgBadaMandirHero,
    images: badaMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: '6:00 AM – 12:00 PM, 6:00 – 9:00 PM',
      abhishekTimings: 'Confirm with the temple priest for the daily abhishek schedule',
      nearestMetro: 'Chandni Chowk Metro Station (Yellow Line)',
      walkingFromMetro: '~8 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=305522751477091857',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 5 ──────────────────────────────────────────────────────────
  {
    slug: 'naya-mandir',
    name: 'Shree Digambar Jain Naya Mandir',
    nameHi: 'श्री दिगम्बर जैन नया मंदिर',
    established: '1807 CE',
    location: 'Dharampura, Old Delhi',
    lat: 28.652778, lng: 77.231778, // exact — Wikipedia infobox, en.wikipedia.org/wiki/Naya_Mandir
    tagline: 'The temple that broke Mughal law.',
    desc: "Raja Harsukh Rai, imperial treasurer to Mughal Emperor Akbar II, spent ₹8 lakh and years lobbying the court for a single permission: to build a shikhara. He became the first in Delhi to erect a temple spire under Mughal rule. The temple's interior is among the best-preserved Mughal-era Jain interiors anywhere: intricate jali screens, carved marble pillars, and a 600-year-old illuminated manuscript kept inside.",
    highlights: ['First shikhara in Mughal Delhi', '1420 CE illuminated manuscript on site', 'Best-preserved Mughal-era Jain interior in Delhi'],
    moolnayak: 'Lord Adinatha (1st Tirthankara)',
    featured: true,
    image: '/temple-photos/naya-mandir-exterior.jpg',
    imageStatus: 'verified',
    detailHeroImage: imgNayaMandirHero,
    detailHeroPosition: 'center center',
    images: nayaMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: '6:00 AM – 12:00 PM',
      abhishekTimings: 'Confirm with the temple priest for the daily abhishek schedule',
      nearestMetro: 'Chandni Chowk Metro Station (Yellow Line)',
      walkingFromMetro: '~10 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=7090452275829558762',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 6 ──────────────────────────────────────────────────────────
  {
    slug: 'panchayati-mandir',
    name: 'Shree Agrawal Digambar Jain Panchayati Mandir',
    nameHi: 'श्री अग्रवाल दिगम्बर जैन पंचायती मंदिर',
    established: 'Mughal era',
    location: 'Dharampura, Old Delhi',
    lat: 28.65330, lng: 77.23140, // in the real Dharampura lane cluster (OSM neighbourhood-geocoded, near Naya Mandir) — exact building not individually addressed
    tagline: 'The seat of the Panchayat.',
    desc: "Administrative and spiritual nerve centre of the Agrawal Digambar Jain Samaj Panchayat, the governing body that has protected and managed all 12 temples for centuries. Every festival, every restoration, every charitable act of the community flows from this courtyard. Listed by the National Monuments Authority of India.",
    highlights: ['Seat of Panchayat governance', 'Listed — National Monuments Authority of India', 'Commands all 12 temples & institutions'],
    moolnayak: 'Lord Mahavira (24th Tirthankara)',
    featured: false,
    image: imgPanchayatiMandir,
    imageStatus: 'verified',
    detailHeroImage: imgPanchayatiMandirHero,
    images: panchayatiMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: 'Morning & Evening Darshan',
      nearestMetro: 'Chandni Chowk Metro Station (Yellow Line)',
      walkingFromMetro: '~9 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=9235435600950367233',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 7 ──────────────────────────────────────────────────────────
  {
    slug: 'meru-jain-mandir',
    name: 'Shree Digambar Jain Meru Mandir',
    nameHi: 'श्री दिगम्बर जैन मेरु मंदिर',
    established: '1845 CE',
    location: 'Old Delhi',
    lat: 28.65280, lng: 77.23230, // in the real Dharampura lane cluster (OSM neighbourhood-geocoded, near Naya Mandir) — exact building not individually addressed
    tagline: 'Named for the cosmic mountain.',
    // Date and architectural details from the on-site INTACH Delhi Chapter /
    // Municipal Corporation of Delhi / Delhi Tourism heritage plaque.
    desc: "Built in 1845 by Lala Mehar Chand Jain, this two-storeyed temple is entered through a buff-coloured sandstone gateway. Its main shrine sits on the first floor, ringed by a forest of fluted marble columns, each crowned with its own miniature carved spire, a striking architectural signature rarely seen elsewhere in Old Delhi. The ceiling carries wall paintings depicting Nandishvara Dvipa, the 8th island-continent of Jain cosmology, evoking the same cosmic symbolism as Mount Meru itself, the axis of the universe around which the 14 realms revolve.",
    highlights: ['Built 1845 CE by Lala Mehar Chand Jain', 'Forest of fluted marble pillar-shrines on the first floor', 'Ceiling paintings depict Nandishvara Dvipa'],
    moolnayak: 'Lord Parshvanatha (23rd Tirthankara)',
    featured: false,
    image: imgMeruMandir,
    imageStatus: 'verified',
    detailHeroImage: imgMeruMandirHero,
    images: meruMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: '5:00 AM – 12:00 PM',
      nearestMetro: 'Chandni Chowk Metro Station (Yellow Line)',
      walkingFromMetro: '~9 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=12284066997441348097',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 8 ──────────────────────────────────────────────────────────
  {
    slug: 'sitaram-bazaar-mandir',
    name: 'Shree Digambar Jain Mandir, Sitaram Bazaar',
    nameHi: 'श्री दिगम्बर जैन मंदिर, सीताराम बाज़ार',
    established: '1892 CE',
    location: '608, Kucha Pati Ram (Gali Inderwali), Sitaram Bazaar, Delhi – 110006',
    lat: 28.646232, lng: 77.230442, // OSM-geocoded — "Sitaram Bazar Road" centreline
    tagline: 'A sanctuary in the spice quarter.',
    desc: "Located at 608, Kucha Pati Ram (Gali Inderwali) off Sitaram Bazaar, one of Shahjahanabad's best-preserved lanes of carved havelis and merchant dwellings, this temple is dedicated to Shri 1008 Bhagwan Neminath. Its 1892 founding is verified in Lala Pannalal Jain Aggarwal's pre-Independence survey 'Jain Institutions in Delhi' (1947), and by the mid-20th century the shrine also served as a community hub for devotional keertan and fellowship under the Panchayat.",
    highlights: ["Founding year verified in the 1947 'Jain Institutions in Delhi' archival survey", 'Dedicated to Shri 1008 Bhagwan Neminath, the 22nd Tirthankara', "On one of Shahjahanabad's best-preserved carved-haveli lanes"],
    moolnayak: 'Shri 1008 Bhagwan Neminath (22nd Tirthankara)',
    featured: false,
    // Previously reused the Naya Mandir interior photo — a duplicate, not an
    // actual photo of this temple. Removed until an authentic photo is
    // sourced; TempleImageFallback renders in its place.
    image: null,
    imageStatus: 'needs_photo',
    videos: [],
    visitorInfo: {
      darshanTimings: '7:00 AM – 12:00 PM, 6:00 – 8:00 PM',
      nearestMetro: 'Chawri Bazar Metro Station (Yellow Line)',
      walkingFromMetro: '~7 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=10859117046337490689',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 9 ──────────────────────────────────────────────────────────
  {
    slug: 'raja-bazaar-mandir',
    name: 'Shree Agrawal Digambar Jain Mandir, Raja Bazaar',
    nameHi: 'श्री अग्रवाल दिगम्बर जैन मंदिर, राजा बाज़ार',
    established: 'Early 19th century CE',
    location: 'Jain Mandir Marg, Raja Bazaar Road, Jaisinghpura, Connaught Place, New Delhi – 110001',
    lat: 28.632126, lng: 77.213793, // OSM-geocoded — "Jain Mandir Marg," literally the lane named after this temple
    tagline: 'Where Old Delhi meets New Delhi in faith.',
    desc: "Standing opposite Shivaji Stadium near Connaught Place, this temple occupies the historic heart of Jaisinghpura / Raja Ka Bazar, a Mughal-era settlement along the old Qutb Road. Lala Pannalal Jain Aggarwal's 1947 survey 'Jain Institutions in Delhi' records it as the 'Aggarwal Jain Temple built by Lala Harsukh Rai,' the early-19th-century imperial treasurer who also built Naya Mandir in 1807. When British planners cleared Jaisinghpura and Raja Ka Bazar in the 1920s to build Connaught Place, this temple was one of only three historic landmarks spared and left untouched in the new master plan.",
    highlights: ['Built by Lala Harsukh Rai, the treasurer behind Naya Mandir (1807)', 'One of only 3 landmarks spared when Connaught Place was built (1929–33)', 'Black stone Parshvanath Mulnayak beneath a seven-hooded serpent canopy'],
    moolnayak: 'Shri 1008 Parshvanath Bhagwan — black stone idol beneath a seven-hooded serpent canopy',
    featured: false,
    image: imgRajaBazaarMandir,
    imageStatus: 'verified',
    detailHeroImage: imgRajaBazaarMandirHero,
    images: rajaBazaarMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: '5:30 AM – 12:30 PM, 6:00 – 9:00 PM',
      nearestMetro: 'Shivaji Stadium Metro Station (Airport Express Line)',
      walkingFromMetro: '~10 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=12677737314723760794',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 10 ──────────────────────────────────────────────────────────
  {
    slug: 'patparganj-mandir',
    name: 'Shree Digambar Jain Mandir, Patparganj',
    nameHi: 'श्री दिगम्बर जैन मंदिर, पटपड़गंज',
    established: 'c. 17th century (~350–400 years old)',
    location: 'Patparganj Village, East Delhi',
    lat: 28.611592, lng: 77.290564, // locality-level — OSM "Patparganj" administrative-area centroid (no street address available)
    tagline: "Hidden across the Yamuna since Shah Jahan's Delhi.",
    desc: "Pracheen Shree Digambar Jain Mandir stands in historic Patparganj village, across the Yamuna, and is documented as roughly 350 to 400 years old, dating to the Mughal era of Emperor Shah Jahan, when Delhi itself was being raised as Shahjahanabad. The surrounding locality was once known as 'Jain Nagar' for its thriving Jain community, a chapter nearly erased by the catastrophic 1924 Yamuna flood. Sunk 5–6 feet below the rising street over the centuries, the sanctum was elevated and rebuilt by the local Jain samaj during a 1992–1998 Jeernoddhar, and today houses the Atishaykari black stone Mulnayak of Shri 1008 Parshvanath Bhagwan.",
    highlights: [
      "~350–400 years old — dates to Emperor Shah Jahan's Shahjahanabad era",
      "Once the heart of 'Jain Nagar,' the pre-1924 Jain quarter of Patparganj",
      'Survived the catastrophic 1924 Yamuna flood that displaced its community',
      'Elevated and rebuilt in the 1992–1998 Jeernoddhar after sinking 5–6 feet below street level',
    ],
    moolnayak: 'Shri 1008 Parshvanath Bhagwan (23rd Tirthankara) — Atishaykari black stone idol',
    featured: false,
    image: imgPatparganjMandirGate,
    imageStatus: 'verified',
    detailHeroImage: imgPatparganjMandirHero,
    images: patparganjMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: '5:30 – 11:30 AM, 6:00 – 9:00 PM',
      nearestMetro: 'Mayur Vihar Extension Metro Station (Blue Line)',
      walkingFromMetro: '~12 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=14172431907367115520',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 11 ──────────────────────────────────────────────────────────
  {
    slug: 'sabzi-mandi-baraf-khana-mandir',
    name: 'Shree Digambar Jain Mandir, Sabzi Mandi Baraf Khana',
    nameHi: 'श्री दिगम्बर जैन मंदिर, सब्ज़ी मंडी बर्फ़ खाना',
    established: 'Pre-Independence heritage (Bagichi Babaji / Bhattarakji)',
    location: 'Bagichi Babaji, Baraf Khana, 3711–3962 Roshanara Road, Arya Pura, Old Subzi Mandi, North Delhi — 110007',
    lat: 28.669170, lng: 77.204430, // locality-level estimate — "Sabzi Mandi" itself isn't in OSM's index; cross-referenced against Roshanara Road/Pul Bangash, the nearest confirmed landmarks
    tagline: "A historic Sheesh Mahal sanctuary of Bhagwan Parshvanath in Old Subzi Mandi's trading heart.",
    desc: "Tucked inside Bagichi Babaji in the old Subzi Mandi quarter of North Delhi (once the city's largest wholesale vegetable market outside the walled city, anchored by the colonial-era Baraf Khana (ice house) and the estates of trader Lala Chunnamal) this Digambar Jain mandir has served the neighbourhood's Jain trading families for generations under the Bhattarakji lineage. A 1940s archival survey, 'Jain Institutions in Delhi' (catalog AC 3574, Section XXVIV), formally listed it alongside six companion Jain institutions of the capital, placing its documented history firmly in the pre-Independence era. Its sanctum today is a striking Sheesh Mahal, a glass-mosaic prayer hall whose mirrored ceiling and pilgrimage murals surround the Atishaykari black stone Mulnayak, Shri 1008 Parshvanath Bhagwan, seated beneath a carved seven-hooded serpent canopy.",
    highlights: [
      "Listed in 'Jhalak Ek Nazar Mein' and the 1940s 'Jain Institutions in Delhi' archival survey (catalog AC 3574)",
      'Named for Bagichi Babaji under the historic Bhattarakji lineage',
      'A glass-mosaic Sheesh Mahal prayer hall with mirror-work walls and pilgrimage murals',
      'Keeps a 40-day Atishay Darshan tradition at the Parshvanath sanctum',
    ],
    moolnayak: 'Shri 1008 Parshvanath Bhagwan (23rd Tirthankara) — Atishaykari black stone idol beneath a seven-hooded serpent canopy',
    featured: false,
    image: imgSabziMandiBarafKhanaFacade,
    imageStatus: 'verified',
    images: sabziMandiBarafKhanaMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: '5:30 AM – 12:00 PM, 5:00 PM – 8:00 PM',
      nearestMetro: 'Pul Bangash Metro Station (Red Line)',
      walkingFromMetro: '~3–5 minute walk (~250–300 m)',
      googleMapsUrl: 'https://maps.google.com/maps?cid=15073099821264165937',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },

  // ── 12 ──────────────────────────────────────────────────────────
  {
    slug: 'delhi-gate-mandir',
    name: 'Shree Digambar Jain Mandir, Delhi Gate',
    nameHi: 'श्री दिगम्बर जैन मंदिर, दिल्ली गेट',
    established: 'Mughal era',
    location: '281, Delhi Gate, New Delhi – 110002',
    lat: 28.639221, lng: 77.240810, // OSM-geocoded — "Delhi Gate" (the historic gate itself)
    tagline: 'First temple through the ancient gate.',
    desc: "Positioned at 281, Delhi Gate (the southern threshold of Shahjahanabad, built by Shah Jahan in 1648 CE) this temple is among the walled city's earliest surviving Digambar Jain shrines. Lala Pannalal Jain Aggarwal's 1947 survey 'Jain Institutions in Delhi' attests to its antiquity as 'a Jain Temple of Moghul times,' placing it beside the historic Daryaganj and Faiz Bazar Jain institutional corridor. Its three-altar sanctum houses a central dark stone Bhagwan Mahavira flanked by white marble idols of Bhagwan Parshvanatha and Bhagwan Adinatha, beneath painted Jain narrative murals.",
    highlights: ["Documented as 'a Jain Temple of Moghul times' in the 1947 archival survey", 'Southern threshold sentinel of Shahjahanabad, built 1648 CE', 'Three-altar sanctum: Mahavira flanked by Parshvanatha and Adinatha'],
    moolnayak: 'Bhagwan Mahavira (24th Tirthankara) — flanked by Bhagwan Parshvanatha and Bhagwan Adinatha',
    featured: false,
    image: imgDelhiGateMandirDarshan,
    imageStatus: 'verified',
    images: delhiGateMandirGallery,
    videos: [],
    visitorInfo: {
      darshanTimings: 'Morning & Evening Darshan',
      nearestMetro: 'Delhi Gate Metro Station (Violet Line)',
      walkingFromMetro: '~5 minute walk',
      googleMapsUrl: 'https://maps.google.com/maps?cid=13831135988190805776',
      etiquette: STANDARD_TEMPLE_ETIQUETTE,
    },
  },
];

// The 9 temples inside/at the edge of Shahjahanabad's walls, in visiting
// order — the walkable trail shown on TempleTrailMap and used by TempleCard
// to badge a card "Stop 0X" vs "Off-Trail". Single source of truth: both
// components import this instead of each keeping their own copy.
export const TRAIL_ORDER = [
  'mori-gate-mandir',
  'lal-mandir',
  'kucha-seth-bada-mandir',
  'kucha-seth-chhota-mandir',
  'naya-mandir',
  'panchayati-mandir',
  'meru-jain-mandir',
  'sitaram-bazaar-mandir',
  'delhi-gate-mandir',
];
