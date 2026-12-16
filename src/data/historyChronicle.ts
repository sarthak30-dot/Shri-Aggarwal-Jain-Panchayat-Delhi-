// Chronicle data for the /history page — the archival record of the 12 temples
// held by the Shri Digambar Jain Panchayat, Old Delhi.
//
// Every photograph referenced here is an authentic photograph of that temple
// already stored in this repository. Mori Gate and Sitaram Bazaar carry no
// photograph in this module: Mori Gate's only archival photo is portrait-
// oriented and Sitaram Bazaar has none on file, so both appear exclusively in
// text, timeline, and map entries until authentic landscape photography is
// supplied.

import lalMandirSanctum from '../assets/lal_mandir_interior_real_web.jpg';
import delhiGateAltars from '../assets/delhi_gate_mandir_darshan_web.jpg';
import nayaMandirAltar from '../assets/naya_mandir_darshan_web.jpg';
import nayaMandirSamavasarana from '../assets/gallery/naya-mandir/20260920_113816.jpg';
import badaMandirHall from '../assets/gallery/bada-mandir/20260920_111831.jpg';
import meruMandirShrine from '../assets/gallery/meru-mandir/20260920_120513.jpg';
import rajaBazaarSanctum from '../assets/gallery/raja-bazaar-mandir/raja-10.jpg';
import patparganjMulnayak from '../assets/gallery/patparganj-mandir/01.jpg';
import sabziMandiFacade from '../assets/sabzi_mandi_baraf_khana_facade_web.jpg';
import chhotaMandirAltars from '../assets/chota_mandir_darshan_web.jpg';

/** Slugs exactly as defined in `temples.js` — these drive `/temples/[slug]#history`. */
export type TempleSlug =
  | 'lal-mandir'
  | 'mori-gate-mandir'
  | 'kucha-seth-chhota-mandir'
  | 'kucha-seth-bada-mandir'
  | 'naya-mandir'
  | 'panchayati-mandir'
  | 'meru-jain-mandir'
  | 'sitaram-bazaar-mandir'
  | 'raja-bazaar-mandir'
  | 'patparganj-mandir'
  | 'sabzi-mandi-baraf-khana-mandir'
  | 'delhi-gate-mandir';

/** Era bands shared by the acts, the timeline, and the map, so all three stay in step. */
export type EraGroup =
  | 'imperial-camp'
  | 'shikhara-patrons'
  | 'living-lanes'
  | 'partition-sanctuary'
  | 'living-stewardship';

export type ActId = 'act-i' | 'act-ii' | 'act-iii' | 'act-iv' | 'act-v';

export interface HeroStat {
  readonly value: string;
  readonly label: string;
}

/** An authentic in-repo photograph, bound to the temple it actually depicts. */
export interface TemplePhoto {
  readonly src: string;
  readonly alt: string;
  readonly temple: TempleSlug;
  readonly caption: string;
}

export interface StoryAct {
  readonly id: ActId;
  readonly actLabel: string;
  readonly era: string;
  readonly eraGroup: EraGroup;
  readonly title: string;
  readonly photo: TemplePhoto;
  readonly secondaryPhoto?: TemplePhoto;
  readonly templesLinked: readonly TempleSlug[];
  readonly narrative: readonly string[];
}

export interface FolioCallout {
  readonly title: string;
  readonly detail: string;
  readonly temples: readonly TempleSlug[];
}

/** The four axes the two folios are compared along, side by side. */
export interface FolioComparison {
  readonly skyline: string;
  readonly sanctumPlacement: string;
  readonly craftsmanship: string;
  readonly landmarkShrines: readonly TempleSlug[];
}

export interface ArchitecturalFolio {
  readonly id: 'haveli' | 'shikhara';
  readonly label: string;
  readonly period: string;
  readonly title: string;
  readonly toggleLabel: string;
  readonly summary: string;
  readonly photos: readonly TemplePhoto[];
  readonly callouts: readonly FolioCallout[];
  readonly comparison: FolioComparison;
}

export interface CraftsmanshipCard {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly photos: readonly TemplePhoto[];
  readonly temples: readonly TempleSlug[];
}

export interface TimelineMilestone {
  readonly year: string;
  readonly eraGroup: EraGroup;
  readonly title: string;
  readonly description: string;
  readonly templeSlug: TempleSlug;
  readonly templeName: string;
}

export interface TempleMapPoint {
  readonly slug: TempleSlug;
  readonly name: string;
  readonly coordinates: readonly [number, number];
  readonly eraGroup: EraGroup;
  readonly address: string;
  readonly mulnayak: string;
  readonly href: string;
}

// ── 1. Hero statistics ─────────────────────────────────────────────

export const HISTORY_HERO_STATS = [
  { value: '535+', label: 'Years of Lineage (1491–Present)' },
  { value: '12', label: 'Panchayat Temples' },
  { value: '5', label: 'Historical Chapters' },
] as const satisfies readonly HeroStat[];

// ── 2. Story acts ──────────────────────────────────────────────────

export const STORY_ACTS = [
  {
    id: 'act-i',
    actLabel: 'Act I',
    era: '1491 – 1658 CE',
    eraGroup: 'imperial-camp',
    title: 'The Imperial Camp & The Walled City Gates',
    photo: {
      src: lalMandirSanctum,
      alt: 'The sanctum of Shree Digambar Jain Lal Mandir, Chandni Chowk, with its green Parshvanatha idol beneath a gold backdrop',
      temple: 'lal-mandir',
      caption: 'Lal Mandir, Chandni Chowk — the sanctum whose central idols were consecrated in 1491 CE',
    },
    secondaryPhoto: {
      src: delhiGateAltars,
      alt: 'The three-altar sanctum of Shree Digambar Jain Mandir, Delhi Gate, with a dark stone Mahavira flanked by white marble Tirthankaras',
      temple: 'delhi-gate-mandir',
      caption: 'Delhi Gate Mandir — recorded in 1947 as “a Jain Temple of Moghul times”',
    },
    templesLinked: ['lal-mandir', 'delhi-gate-mandir', 'mori-gate-mandir'],
    narrative: [
      'The lineage begins not with a building but with three statues. The central idols of Lal Mandir were consecrated in 1491 CE (Vikram Samvat 1548), predating the temple walls that would one day house them by 165 years — a date independently corroborated by the British architectural historian Gordon Sanderson.',
      'When Shah Jahan raised Shahjahanabad, its gates became the anchors of Jain settlement. Delhi Gate, completed in 1648 CE, opened the southern threshold toward Feroz Shah Kotla; the shrine beside it is among the walled city’s earliest surviving Digambar Jain temples. At the northern wall, the Mori Gate shrine served the Jain trading households settled near the Ridge, Tis Hazari, and Sabzi Mandi, and is recorded by the Panchayat in Jhalak Ek Nazar Mein as Shri Digambar Jain Tirth, Ram Bazar.',
      'In 1656 CE, Ramchand — a devout Jain soldier in the imperial Mughal army camp — discovered an idol of Bhagwan Parshvanatha, installed it in his camp quarters, and began daily worship. Fellow soldiers and citizens joined him, and the sanctuary became known as Lashkari Mandir, the Soldiers’ Temple, and from the adjacent military bazaar, Urdu Mandir.',
      'Two years later, in 1658 CE, Aurangzeb decreed that the ceremonial kettle-drum must fall silent during the evening Aarti. The drum is held to have kept beating on schedule without a human hand. The emperor came incognito, witnessed it, revoked his own ban, and granted imperial protection for unobstructed daily worship.',
    ],
  },
  {
    id: 'act-ii',
    actLabel: 'Act II',
    era: '1807 – 1846 CE',
    eraGroup: 'shikhara-patrons',
    title: 'The First Shikhara & The Merchant Patrons',
    photo: {
      src: nayaMandirAltar,
      alt: 'The gilded carved altar of Shree Digambar Jain Naya Mandir, Dharampura, framed by painted domes and guardian figures',
      temple: 'naya-mandir',
      caption: 'Naya Mandir, Dharampura — the altar beneath Delhi’s first formal Shikhara, raised in 1807 CE',
    },
    templesLinked: [
      'naya-mandir',
      'kucha-seth-bada-mandir',
      'meru-jain-mandir',
      'kucha-seth-chhota-mandir',
    ],
    narrative: [
      'Lala Harsukh Rai, imperial treasurer to Mughal Emperor Akbar II, spent ₹8 lakh and years of petitioning the court for a single permission: to raise a shikhara. In 1807 CE he became the first in Delhi to erect a temple spire under Mughal rule. To keep the work free of personal pride, he invited ordinary devotees to add their own small coins and gold pieces to the fund. Its 48-fluted spire carries the verses of Acharya Manatunga’s Bhaktamar Stotra in gold ink, and its walls the floral and avian pietra-dura inlay that gives the temple its name in the archival record.',
      'A dispute over precedence at that very temple produced the next. Lala Ishwari Prasad, arriving late for the morning Prakshal, was told by Raja Shagun Chand that the worship of God cannot be delayed for any person — and that if this offended him, he should build his own temple. He took it as a vow. Foundation work began in Kucha Seth in 1828, and after six years of labour Bada Mandir was consecrated in 1834 CE, its Mulnayak carved from rare Kasauti touchstone, one of only three such icons in India.',
      'In 1845 CE, Lala Mehar Chand Jain built Meru Mandir in the Dharampura cluster. Rather than a ground-floor sanctum he raised the shrine to the first storey, ringed by a forest of fluted marble columns, each crowned with its own miniature carved spire, beneath ceiling paintings of Nandishvara Dvipa — the eighth island-continent of Jain cosmology.',
      'The last of the four began in a dream. In 1840, Bhagwan Chandraprabhu appeared to Indraj, a jeweller’s employee, bound in ropes and imploring rescue; an Afghan merchant had been trying for two days to sell a confiscated ancient Jain idol in Dariba Kalan. Indraj liquidated his savings, mortgaged his family ornaments, and sold the lease of his shop to raise ₹500. He bought the statue and gave it — along with his own home as the building site — to the community. Chhota Mandir was dedicated in 1846 CE, directly opposite Bada Mandir.',
    ],
  },
  {
    id: 'act-iii',
    actLabel: 'Act III',
    era: '1878 – 1933 CE',
    eraGroup: 'living-lanes',
    title: 'The Living Lanes & Imperial New Delhi',
    photo: {
      src: rajaBazaarSanctum,
      alt: 'The sanctum of Shree Agrawal Digambar Jain Mandir, Raja Bazaar, with its black stone Parshvanath Mulnayak beneath a gilded arch',
      temple: 'raja-bazaar-mandir',
      caption: 'Raja Bazaar Mandir, Jaisinghpura — one of three landmarks spared when Connaught Place was built',
    },
    templesLinked: ['lal-mandir', 'sitaram-bazaar-mandir', 'raja-bazaar-mandir'],
    narrative: [
      'Until the 18th century Lal Mandir remained modest, housing a single altar. In 1878 CE, Lala Parasdas funded an ₹8 lakh restoration that transformed the single-altar shrine into the monumental red sandstone complex that stands today opposite the Red Fort.',
      'In the lanes behind it, the community was still founding shrines. Lala Pannalal Jain Aggarwal’s pre-Independence survey Jain Institutions in Delhi (The Jain Mitra Mandal, 1947; Catalog AC 3574) records under Kucha Pati Ram, Gali Inderwali: a Jain temple established in 1892, alongside the Jain Prem Sabha and the Neminath Keertan Mandal. It is the one precisely dated founding among the four temples most recently brought into the archival record, and it marks Shree 1008 Neminath Digambar Jain Mandir in Sitaram Bazaar as both a daily place of worship and a hub of devotional keertan.',
      'Then the imperial capital arrived. To build Connaught Place between 1929 and 1933, British planners evacuated the three historic villages of Madhoganj, Jaisinghpura, and Raja Ka Bazar, relocating their residents to Karol Bagh. As documented by Hindustan Times (2 June 2013), only three historic landmarks were spared and left untouched inside the new master plan: the ancient Hanuman Mandir, Jantar Mantar, and the Jain temple of Jaisinghpura — the Agrawal Digambar Jain Mandir recorded in 1947 as built by Lala Harsukh Rai, the same treasurer who had raised Naya Mandir in 1807.',
    ],
  },
  {
    id: 'act-iv',
    actLabel: 'Act IV',
    era: '1940s – 1947 CE',
    eraGroup: 'partition-sanctuary',
    title: 'The Sheesh Mahal & Partition Sanctuary',
    photo: {
      src: sabziMandiFacade,
      alt: 'The red sandstone street facade and polychrome arched pediment of Shree Digambar Jain Mandir, Sabzi Mandi Baraf Khana',
      temple: 'sabzi-mandi-baraf-khana-mandir',
      caption: 'Sabzi Mandi Baraf Khana — the Bagichi Babaji facade, documented in the 1940s archival survey',
    },
    templesLinked: ['sabzi-mandi-baraf-khana-mandir', 'panchayati-mandir'],
    narrative: [
      'The 1940s archival survey Jain Institutions in Delhi (Catalog AC 3574, Section XXVIV) formally listed the Bagichi Babaji sanctum of Old Subzi Mandi alongside six companion Jain institutions of the capital, placing its documented history firmly in the pre-Independence era. Behind its red sandstone facade lies a Sheesh Mahal — a glass-mosaic prayer hall whose mirrored ceiling and hand-painted pilgrimage murals surround the Atishaykari black stone Mulnayak, Shri 1008 Parshvanath Bhagwan, seated beneath a carved seven-hooded serpent canopy.',
      'In 1947, Partition turned a temple into a refuge. Panchayati Mandir in Dharampura became the principal sacred repository for ancient Tirthankara icons evacuated from Multan, preserving relics that would otherwise have been lost. The same sanctum holds the rare Navgrah Tirthankar Vedi — an altar of the Nine Planetary Tirthankaras with nine planetary idols for Grah Shanti — and a depiction of Goddess Padmavati seated on a swan, Hansvahini Ma Padmavati, found in very few temples anywhere in the country.',
    ],
  },
  {
    id: 'act-v',
    actLabel: 'Act V',
    era: '1990s – Present',
    eraGroup: 'living-stewardship',
    title: 'Across the Yamuna & Living Stewardship',
    photo: {
      src: patparganjMulnayak,
      alt: 'The glass-enclosed marble vedi of Pracheen Shree Digambar Jain Mandir, Patparganj, holding the black stone Parshvanath Mulnayak',
      temple: 'patparganj-mandir',
      caption: 'Patparganj Mandir — the Mulnayak altar raised above street level in the 1992–1998 Jeernoddhar',
    },
    templesLinked: ['patparganj-mandir', 'panchayati-mandir', 'lal-mandir'],
    narrative: [
      'Across the Yamuna, Pracheen Shree Digambar Jain Mandir had stood in Patparganj village for some 350 to 400 years, in a locality once known as Jain Nagar for the community gathered around it. The catastrophic Yamuna flood of 1924 submerged Patparganj for three to four days, collapsing homes and scattering most of its Jain families to Old Delhi, elsewhere in the city, and Uttar Pradesh. Through the decades when few households remained, the elders Lala Premchand Ji Jain and Brijmohan Das Ji Jain gave nearly sixty years between them to its daily worship and upkeep.',
      'Having sunk five to six feet below the rising street over almost four centuries of road-raising, the sanctum was lifted back into the light. The local Jain samaj rebuilt it during the Jeernoddhar of 1992 to 1998 — raised above road level and adorned with carved sandstone pillars, a decorative torana archway, and marble steps.',
      'Stewardship is the continuing chapter. Panchayati Mandir observes the grand Panchamrit bathing of Bhagwan Bahubali once every twelve years, mirroring the great Shravanabelagola ceremony in miniature. Lal Mandir keeps its daily rhythm opposite the Red Fort alongside the Charity Birds Hospital it shelters. Across all twelve shrines of the Panchayat — from Mori Gate in the north to Patparganj across the river — the worship begun in an imperial camp has never been interrupted.',
    ],
  },
] as const satisfies readonly StoryAct[];

// ── 3. Architectural evolution ─────────────────────────────────────

export const ARCHITECTURAL_EVOLUTION = [
  {
    id: 'haveli',
    label: 'Folio A',
    period: 'Pre-1807',
    title: 'Haveli-Style Sanctums',
    toggleLabel: 'Pre-1807 Haveli Shrines',
    summary:
      'Before a spire could legally be raised, the walled city’s Jain shrines were built inward — concealed behind the flat street fronts of Shahjahanabad’s merchant lanes, with their richness turned toward the courtyard rather than the road.',
    photos: [
      {
        src: badaMandirHall,
        alt: 'The wide pillared prayer hall of Shree Digambar Jain Bada Mandir, Kucha Seth, with checkered marble flooring',
        temple: 'kucha-seth-bada-mandir',
        caption: 'Bada Mandir, Kucha Seth — the inward-facing hall of a haveli-plan sanctum',
      },
      {
        src: meruMandirShrine,
        alt: 'The first-floor shrine of Shree Digambar Jain Meru Mandir ringed by fluted marble columns beneath a painted ceiling',
        temple: 'meru-jain-mandir',
        caption: 'Meru Mandir — the shrine raised to the first storey among fluted marble pillar-spires',
      },
    ],
    callouts: [
      {
        title: 'Concealed Flat Street Roofline',
        detail:
          'The early Dharampura and Kucha Seth shrines were built without an exterior spire under Mughal rule, presenting the same unassuming flat street face as the havelis around them.',
        temples: ['kucha-seth-bada-mandir', 'kucha-seth-chhota-mandir', 'panchayati-mandir'],
      },
      {
        title: 'Inner Courtyard Acoustic Buffer',
        detail:
          'In Kucha Seth and Kucha Pati Ram the plan turns inward: polished marble, arched niches, and intricate carving face a courtyard that keeps the sanctum quiet and sheltered from the bazaar outside.',
        temples: ['kucha-seth-chhota-mandir', 'sitaram-bazaar-mandir'],
      },
      {
        title: 'Elevated Upper-Floor Garbhagriha',
        detail:
          'Meru Mandir places its main shrine on the first floor rather than at ground level, reached through a buff-coloured sandstone gateway — unusual among Old Delhi’s Jain temples.',
        temples: ['meru-jain-mandir'],
      },
      {
        title: 'Painted Domes & Sheesh Mahal Interiors',
        detail:
          'Interior surface, not exterior height, carried the ornament: Meru Mandir’s Nandishvara Dvipa ceiling paintings, and the mirrored glass-mosaic prayer hall of the Sabzi Mandi Baraf Khana sanctum.',
        temples: ['meru-jain-mandir', 'sabzi-mandi-baraf-khana-mandir'],
      },
    ],
    comparison: {
      skyline: 'A concealed flat street roofline — no exterior spire was permitted under Mughal rule.',
      sanctumPlacement:
        'Turned inward onto a courtyard, and at Meru Mandir lifted to the first storey rather than the ground floor.',
      craftsmanship:
        'Painted domes, the Nandishvara Dvipa ceiling, and mirror-work Sheesh Mahal interiors.',
      landmarkShrines: [
        'kucha-seth-bada-mandir',
        'kucha-seth-chhota-mandir',
        'meru-jain-mandir',
        'sabzi-mandi-baraf-khana-mandir',
      ],
    },
  },
  {
    id: 'shikhara',
    label: 'Folio B',
    period: 'Post-1807',
    title: 'Open Shikhara & Pietra-Dura Sanctums',
    toggleLabel: '1807+ Shikhara Shrines',
    summary:
      'Once Lala Harsukh Rai won permission for a spire in 1807, the sanctum could finally announce itself on the skyline — and the craft that had been confined to courtyards moved onto marble, stone, and the pillar in the open forecourt.',
    photos: [
      {
        src: nayaMandirAltar,
        alt: 'The carved and gilded Mughal-era altar of Shree Digambar Jain Naya Mandir with its painted domes and floral borders',
        temple: 'naya-mandir',
        caption: 'Naya Mandir — the sanctum beneath Delhi’s first formal temple spire',
      },
      {
        src: nayaMandirSamavasarana,
        alt: 'The Samavasarana pavilion at Shree Digambar Jain Naya Mandir, Dharampura',
        temple: 'naya-mandir',
        caption: 'Naya Mandir — the Samavasarana pavilion of the Adinath Mulnayak',
      },
    ],
    callouts: [
      {
        title: '1807 Formal Shikhara Breakthrough',
        detail:
          'Lala Harsukh Rai’s central 48-fluted Shikhara, inscribed with the verses of the Bhaktamar Stotra in gold ink, was the first formal temple spire raised in Delhi under Mughal rule.',
        temples: ['naya-mandir'],
      },
      {
        title: 'Mughal Pietra-Dura Marble Inlay',
        detail:
          'Floral and avian semi-precious stone inlay, with individual micro-feather textures sculpted directly into the stone, worked in the same idiom as the Taj Mahal.',
        temples: ['naya-mandir'],
      },
      {
        title: 'The Manastambha Pillar',
        detail:
          'The free-standing carved column of the open forecourt — the traditional Manastambha standing in the courtyard at Raja Bazaar, and the pillar-and-forecourt tradition carried on at Lal Mandir.',
        temples: ['raja-bazaar-mandir', 'lal-mandir'],
      },
      {
        title: 'Monumental 1878 Red-Sandstone Reconstruction',
        detail:
          'Lala Parasdas’s ₹8 lakh restoration turned a single-altar shrine into the monumental red Kota stone complex that faces the Red Fort today.',
        temples: ['lal-mandir'],
      },
    ],
    comparison: {
      skyline:
        'A 48-fluted Shikhara raised over the sanctum — the first formal temple spire in Delhi, 1807.',
      sanctumPlacement:
        'An open forecourt with a free-standing Manastambha standing before the shrine.',
      craftsmanship:
        'Pietra-dura semi-precious inlay in marble, and monumental red Kota sandstone.',
      landmarkShrines: ['naya-mandir', 'raja-bazaar-mandir', 'lal-mandir'],
    },
  },
] as const satisfies readonly ArchitecturalFolio[];

// ── 4. Sanctum craftsmanship ───────────────────────────────────────

export const SANCTUM_CRAFTSMANSHIP = [
  {
    id: 'pietra-dura',
    title: 'Pietra-Dura Marble Inlay',
    description:
      'Floral and avian semi-precious stone inlay set into marble, with micro-feather textures carved directly into the stone, framing the Adinath Mulnayak in its Samavasarana pavilion.',
    photos: [
      {
        src: nayaMandirAltar,
        alt: 'Pietra-dura inlay and gilded carving around the altar of Shree Digambar Jain Naya Mandir',
        temple: 'naya-mandir',
        caption: 'Naya Mandir, Dharampura',
      },
    ],
    temples: ['naya-mandir'],
  },
  {
    id: 'nandishvara-ceiling',
    title: 'Nandishvara Dvipa Cosmic Ceiling',
    description:
      'Ceiling and wall paintings depicting Nandishvara Dvipa, the eighth island-continent of Jain cosmology where the heavenly beings are held to gather — the imagery that gives Meru Mandir its name.',
    photos: [
      {
        src: meruMandirShrine,
        alt: 'The painted ceiling and fluted marble pillar-spires above the first-floor shrine of Meru Mandir',
        temple: 'meru-jain-mandir',
        caption: 'Meru Mandir, Dharampura',
      },
    ],
    temples: ['meru-jain-mandir'],
  },
  {
    id: 'gilded-triple-altars',
    title: 'Gilded Triple Altars',
    description:
      'The three-altar sanctum arrangement of the walled city — gilded altars set side by side beneath painted vaulting, the central Mulnayak flanked by its companion Tirthankaras.',
    photos: [
      {
        src: chhotaMandirAltars,
        alt: 'Three gilded altars and patterned walls in the sanctum of Shree Digambar Jain Chhota Mandir, Kucha Seth',
        temple: 'kucha-seth-chhota-mandir',
        caption: 'Chhota Mandir, Kucha Seth',
      },
      {
        src: delhiGateAltars,
        alt: 'The three-altar sanctum of Shree Digambar Jain Mandir, Delhi Gate, beneath painted Jain narrative murals',
        temple: 'delhi-gate-mandir',
        caption: 'Delhi Gate Mandir',
      },
    ],
    temples: ['kucha-seth-chhota-mandir', 'delhi-gate-mandir'],
  },
  {
    id: 'sheesh-mahal-facade',
    title: 'Sheesh Mahal & Sandstone Facade',
    description:
      'A red sandstone street facade with a polychrome arched pediment, opening onto a Sheesh Mahal prayer hall of mirror-work walls and a glass-mosaic ceiling above hand-painted pilgrimage murals.',
    photos: [
      {
        src: sabziMandiFacade,
        alt: 'The red sandstone facade and polychrome pediment of the Sabzi Mandi Baraf Khana Jain Mandir',
        temple: 'sabzi-mandi-baraf-khana-mandir',
        caption: 'Sabzi Mandi Baraf Khana, Bagichi Babaji',
      },
    ],
    temples: ['sabzi-mandi-baraf-khana-mandir'],
  },
] as const satisfies readonly CraftsmanshipCard[];

// ── 5. Chronological timeline ──────────────────────────────────────

export const CHRONOLOGICAL_TIMELINE = [
  {
    year: '1491 CE',
    eraGroup: 'imperial-camp',
    title: 'Central Idols Consecrated',
    description:
      'The three statues of the central altar are consecrated in Vikram Samvat 1548 — predating the temple walls by 165 years, a date corroborated by Gordon Sanderson.',
    templeSlug: 'lal-mandir',
    templeName: 'Shree Digambar Jain Lal Mandir',
  },
  {
    year: '1648 CE',
    eraGroup: 'imperial-camp',
    title: 'Shahjahanabad’s Southern Threshold',
    description:
      'Shah Jahan completes Delhi Gate, the southern gate of the walled city leading toward Feroz Shah Kotla; the shrine beside it is among the earliest surviving Digambar Jain temples of Shahjahanabad.',
    templeSlug: 'delhi-gate-mandir',
    templeName: 'Shree Digambar Jain Mandir, Delhi Gate',
  },
  {
    year: 'Mid-17th century',
    eraGroup: 'imperial-camp',
    title: 'The Northern Gate Shrine',
    description:
      'Just inside Mori Gate, in the northern wall of Shahjahanabad, a shrine anchors the Jain trading households settled near the Ridge, Tis Hazari, and Sabzi Mandi — recorded by the Panchayat as Shri Digambar Jain Tirth, Ram Bazar.',
    templeSlug: 'mori-gate-mandir',
    templeName: 'Shri Adinath Digambar Jain Mandir, Mori Gate',
  },
  {
    year: '1656 CE',
    eraGroup: 'imperial-camp',
    title: 'Lashkari Mandir Founded',
    description:
      'Ramchand, a devout Jain soldier in the imperial Mughal camp, installs an idol of Bhagwan Parshvanatha in his quarters; the sanctuary becomes known as the Soldiers’ Temple.',
    templeSlug: 'lal-mandir',
    templeName: 'Shree Digambar Jain Lal Mandir',
  },
  {
    year: '1658 CE',
    eraGroup: 'imperial-camp',
    title: 'The Drum Miracle & Imperial Protection',
    description:
      'Aurangzeb bans the ceremonial kettle-drum at the evening Aarti; the drum is held to have continued beating untouched. The emperor witnesses it incognito, revokes the ban, and grants protection for daily worship.',
    templeSlug: 'lal-mandir',
    templeName: 'Shree Digambar Jain Lal Mandir',
  },
  {
    year: '1807 CE',
    eraGroup: 'shikhara-patrons',
    title: 'Delhi’s First Formal Shikhara',
    description:
      'Lala Harsukh Rai, imperial treasurer to Akbar II, spends ₹8 lakh and years of petitioning to raise the first formal temple spire in Delhi under Mughal rule, inscribed with the Bhaktamar Stotra in gold ink.',
    templeSlug: 'naya-mandir',
    templeName: 'Shree Digambar Jain Naya Mandir',
  },
  {
    year: '1828–1834 CE',
    eraGroup: 'shikhara-patrons',
    title: 'A Vow Kept in Kucha Seth',
    description:
      'Challenged by Raja Shagun Chand to build his own temple, Lala Ishwari Prasad begins work in 1828; six years later Bada Mandir is consecrated, its Mulnayak carved from rare Kasauti touchstone.',
    templeSlug: 'kucha-seth-bada-mandir',
    templeName: 'Shree Digambar Jain Bada Mandir, Kucha Seth',
  },
  {
    year: '1845 CE',
    eraGroup: 'shikhara-patrons',
    title: 'The Cosmic Mountain Shrine',
    description:
      'Lala Mehar Chand Jain builds Meru Mandir, raising the shrine to the first storey among fluted marble columns, each crowned with its own miniature spire, beneath paintings of Nandishvara Dvipa.',
    templeSlug: 'meru-jain-mandir',
    templeName: 'Shree Digambar Jain Meru Mandir',
  },
  {
    year: '1846 CE',
    eraGroup: 'shikhara-patrons',
    title: 'A Temple Built From a Dream',
    description:
      'After Bhagwan Chandraprabhu appears to him bound in ropes in 1840, Indraj sells his shop lease and mortgages his family ornaments to rescue the idol, giving his own home as the site; Chhota Mandir is dedicated in 1846.',
    templeSlug: 'kucha-seth-chhota-mandir',
    templeName: 'Shree Digambar Jain Chhota Mandir, Kucha Seth',
  },
  {
    year: '1878 CE',
    eraGroup: 'living-lanes',
    title: 'The Red-Sandstone Reconstruction',
    description:
      'Lala Parasdas funds an ₹8 lakh restoration that transforms the single-altar shrine into the monumental red Kota stone complex standing opposite the Red Fort today.',
    templeSlug: 'lal-mandir',
    templeName: 'Shree Digambar Jain Lal Mandir',
  },
  {
    year: '1892 CE',
    eraGroup: 'living-lanes',
    title: 'A Founding Fixed in the Record',
    description:
      'Jain Institutions in Delhi (1947, Catalog AC 3574) records under Kucha Pati Ram, Gali Inderwali: a Jain temple established in 1892, alongside the Jain Prem Sabha and the Neminath Keertan Mandal.',
    templeSlug: 'sitaram-bazaar-mandir',
    templeName: 'Shree 1008 Neminath Digambar Jain Mandir, Sitaram Bazaar',
  },
  {
    year: '1924 CE',
    eraGroup: 'living-lanes',
    title: 'The Great Yamuna Flood',
    description:
      'A catastrophic flood submerges Patparganj for three to four days, collapsing homes and scattering the Jain families of the quarter once known as Jain Nagar, settled around this roughly 400-year-old shrine.',
    templeSlug: 'patparganj-mandir',
    templeName: 'Pracheen Shree Digambar Jain Mandir, Patparganj',
  },
  {
    year: '1929–1933 CE',
    eraGroup: 'living-lanes',
    title: 'Spared for Connaught Place',
    description:
      'Madhoganj, Jaisinghpura, and Raja Ka Bazar are evacuated to Karol Bagh so Connaught Place can be built. Only three landmarks are left untouched: Hanuman Mandir, Jantar Mantar, and this temple built by Lala Harsukh Rai.',
    templeSlug: 'raja-bazaar-mandir',
    templeName: 'Shree Agrawal Digambar Jain Mandir, Raja Bazaar',
  },
  {
    year: '1940s',
    eraGroup: 'partition-sanctuary',
    title: 'The Sheesh Mahal Documented',
    description:
      'The archival survey Jain Institutions in Delhi (AC 3574, Section XXVIV) lists the Bagichi Babaji sanctum of Old Subzi Mandi, whose mirrored Sheesh Mahal hall surrounds a black stone Parshvanath beneath a seven-hooded canopy.',
    templeSlug: 'sabzi-mandi-baraf-khana-mandir',
    templeName: 'Shree Digambar Jain Mandir, Sabzi Mandi Baraf Khana',
  },
  {
    year: '1947 CE',
    eraGroup: 'partition-sanctuary',
    title: 'Sanctuary for the Multan Relics',
    description:
      'At Partition, Panchayati Mandir becomes the principal repository for ancient Tirthankara icons evacuated from Multan, sheltering them alongside its rare Navgrah Tirthankar Vedi of nine planetary idols.',
    templeSlug: 'panchayati-mandir',
    templeName: 'Panchayati Mandir, Dharampura',
  },
  {
    year: '1992–1998',
    eraGroup: 'living-stewardship',
    title: 'The Grand Jeernoddhar',
    description:
      'Having sunk five to six feet below the rising street over four centuries, the sanctum is raised above road level by the local Jain samaj and adorned with carved sandstone pillars, a torana archway, and marble steps.',
    templeSlug: 'patparganj-mandir',
    templeName: 'Pracheen Shree Digambar Jain Mandir, Patparganj',
  },
] as const satisfies readonly TimelineMilestone[];

// ── 6. Temple map points ───────────────────────────────────────────

export const TEMPLE_MAP_POINTS = [
  {
    slug: 'lal-mandir',
    name: 'Shree Digambar Jain Lal Mandir',
    coordinates: [28.655778, 77.236278],
    eraGroup: 'imperial-camp',
    address: 'Chandni Chowk, opposite Red Fort',
    mulnayak: 'Lord Parshvanatha (23rd Tirthankara)',
    href: '/temples/lal-mandir#history',
  },
  {
    slug: 'mori-gate-mandir',
    name: 'Shree Digambar Jain Mandir, Mori Gate',
    coordinates: [28.664203, 77.223739],
    eraGroup: 'imperial-camp',
    address: 'Ram Bazar, Mori Gate, Delhi – 110006',
    mulnayak: 'Shri 1008 Bhagwan Adinath (1st Tirthankara) — seated white marble idol',
    href: '/temples/mori-gate-mandir#history',
  },
  {
    slug: 'delhi-gate-mandir',
    name: 'Shree Digambar Jain Mandir, Delhi Gate',
    coordinates: [28.639221, 77.24081],
    eraGroup: 'imperial-camp',
    address: '281, Delhi Gate, New Delhi – 110002',
    mulnayak: 'Bhagwan Mahavira (24th Tirthankara) — flanked by Bhagwan Parshvanatha and Bhagwan Adinatha',
    href: '/temples/delhi-gate-mandir#history',
  },
  {
    slug: 'naya-mandir',
    name: 'Shree Digambar Jain Naya Mandir',
    coordinates: [28.652778, 77.231778],
    eraGroup: 'shikhara-patrons',
    address: 'Dharampura, Old Delhi',
    mulnayak: 'Lord Adinatha (1st Tirthankara)',
    href: '/temples/naya-mandir#history',
  },
  {
    slug: 'kucha-seth-bada-mandir',
    name: 'Shree Digambar Jain Bada Mandir, Kucha Seth',
    coordinates: [28.65375, 77.2333],
    eraGroup: 'shikhara-patrons',
    address: 'Kucha Seth, Dariba Kalan, Old Delhi',
    mulnayak: 'Lord Parshvanatha (23rd Tirthankara)',
    href: '/temples/kucha-seth-bada-mandir#history',
  },
  {
    slug: 'meru-jain-mandir',
    name: 'Shree Digambar Jain Meru Mandir',
    coordinates: [28.6528, 77.2323],
    eraGroup: 'shikhara-patrons',
    address: 'Dharampura, Old Delhi',
    mulnayak: 'Lord Parshvanatha (23rd Tirthankara)',
    href: '/temples/meru-jain-mandir#history',
  },
  {
    slug: 'kucha-seth-chhota-mandir',
    name: 'Shree Digambar Jain Chhota Mandir, Kucha Seth',
    coordinates: [28.6537, 77.2328],
    eraGroup: 'shikhara-patrons',
    address: 'Kucha Seth, Dariba Kalan, Old Delhi',
    mulnayak: 'Lord Shantinatha (16th Tirthankara)',
    href: '/temples/kucha-seth-chhota-mandir#history',
  },
  {
    slug: 'sitaram-bazaar-mandir',
    name: 'Shree Digambar Jain Mandir, Sitaram Bazaar',
    coordinates: [28.646232, 77.230442],
    eraGroup: 'living-lanes',
    address: '608, Kucha Pati Ram (Gali Inderwali), Sitaram Bazaar, Delhi – 110006',
    mulnayak: 'Shri 1008 Bhagwan Neminath (22nd Tirthankara)',
    href: '/temples/sitaram-bazaar-mandir#history',
  },
  {
    slug: 'raja-bazaar-mandir',
    name: 'Shree Agrawal Digambar Jain Mandir, Raja Bazaar',
    coordinates: [28.632126, 77.213793],
    eraGroup: 'living-lanes',
    address: 'Jain Mandir Marg, Raja Bazaar Road, Jaisinghpura, Connaught Place, New Delhi – 110001',
    mulnayak: 'Shri 1008 Parshvanath Bhagwan — black stone idol beneath a seven-hooded serpent canopy',
    href: '/temples/raja-bazaar-mandir#history',
  },
  {
    slug: 'sabzi-mandi-baraf-khana-mandir',
    name: 'Shree Digambar Jain Mandir, Sabzi Mandi Baraf Khana',
    coordinates: [28.66917, 77.20443],
    eraGroup: 'partition-sanctuary',
    address:
      'Bagichi Babaji, Baraf Khana, 3711–3962 Roshanara Road, Arya Pura, Old Subzi Mandi, North Delhi — 110007',
    mulnayak:
      'Shri 1008 Parshvanath Bhagwan (23rd Tirthankara) — Atishaykari black stone idol beneath a seven-hooded serpent canopy',
    href: '/temples/sabzi-mandi-baraf-khana-mandir#history',
  },
  {
    slug: 'panchayati-mandir',
    name: 'Shree Agrawal Digambar Jain Panchayati Mandir',
    coordinates: [28.6533, 77.2314],
    eraGroup: 'partition-sanctuary',
    address: 'Dharampura, Old Delhi',
    mulnayak: 'Lord Mahavira (24th Tirthankara)',
    href: '/temples/panchayati-mandir#history',
  },
  {
    slug: 'patparganj-mandir',
    name: 'Shree Digambar Jain Mandir, Patparganj',
    coordinates: [28.611592, 77.290564],
    eraGroup: 'living-stewardship',
    address: 'Patparganj Village, East Delhi',
    mulnayak: 'Shri 1008 Parshvanath Bhagwan (23rd Tirthankara) — Atishaykari black stone idol',
    href: '/temples/patparganj-mandir#history',
  },
] as const satisfies readonly TempleMapPoint[];
