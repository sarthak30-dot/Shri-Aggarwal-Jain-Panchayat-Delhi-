// Archival historical records translated from the Shahjahanabad manuscript.
// Keyed by the same slug used in temples.js — the detail page does a lookup by slug.
// Only temples with manuscript coverage have entries here; missing = no history section shown.

export const templeHistoryMap = {

  'lal-mandir': {
    name: 'Shri Digambar Jain Lal Mandir Ji',
    alternateNames: ['Lashkari Mandir', 'Urdu Mandir'],
    locality: 'Opposite Red Fort, Chandni Chowk',
    city: 'Delhi-6',
    eraEstablished: '1656 CE (Reign of Mughal Emperor Shah Jahan)',
    consecrationDate: 'Original central idols 1491 CE (VS 1548); Reconstructed 1878 CE',
    prominentFigures: [
      'Ramchand (devout Jain soldier)',
      'Emperor Aurangzeb',
      'Lala Parasdas (1878 CE patron)',
      'Acharya Shantisagar Ji Maharaj',
      'Gordon Sanderson (British historian)',
    ],
    moolnayakDeity: 'Shri 1008 Bhagwan Parshvanatha — Manokamna Purna (Wish-Fulfilling)',
    architecturalHighlights: [
      'Monumental red Kota stone exterior built opposite the Red Fort',
      'Inner vaults and spires adorned with hand-painted pure gold leaf murals',
      'Officially designated protected heritage monument by the Archaeological Survey of India (ASI)',
      'Dedicated sanctum for Goddess Padmavati alongside the principal altar',
    ],
    historicalEvents: [
      {
        title: 'Origins as Lashkari Mandir (1656 CE)',
        period: '1656 CE',
        description:
          "Founded by Ramchand, a devout Jain soldier in the imperial Mughal army camp (Lashkar). He discovered an ancient idol of the 23rd Tirthankara, Bhagwan Parshvanatha, installed it in his camp quarters, and began daily worship. Fellow soldiers and local citizens joined; the sanctuary became celebrated as 'Lashkari Mandir' (Soldiers' Temple). The adjacent military bazaar gave it another name: 'Urdu Mandir.'",
      },
      {
        title: "Aurangzeb's Farman & The Drum Miracle (1658 CE)",
        period: '1658 CE',
        description:
          "After seizing power, Aurangzeb issued an imperial decree banning the ceremonial kettle-drum (Naggada) during evening Aarti. By divine intervention, the drum continued beating automatically on schedule without any human contact. Aurangzeb visited incognito, witnessed the miracle, revoked his ban, and granted imperial protection for unobstructed daily worship. British historian Gordon Sanderson corroborated this account in 'The List of Muhammadan and Hindu Monuments.'",
      },
      {
        title: 'Historic Consecration of the Central Idols (1491 CE)',
        period: '1491 CE (VS 1548)',
        description:
          'The three sacred statues at the central altar were originally consecrated in 1491 CE (Vikram Samvat 1548) — predating the temple walls by 165 years. This date was independently corroborated by British historian Gordon Sanderson.',
      },
      {
        title: 'Grand Reconstruction by Lala Parasdas (1878 CE)',
        period: '1878 CE',
        description:
          'Until the 18th century the complex remained modest, housing a single altar. Lala Parasdas funded an extensive 8 lakh rupee restoration, transforming the single-altar shrine into the monumental red sandstone complex seen today opposite the Red Fort.',
      },
      {
        title: 'ASI Heritage Recognition & Multan Idols',
        period: 'Post-1947',
        description:
          'The Archaeological Survey of India designated the monument an official protected heritage structure. Following the 1947 partition, sacred Tirthankara idols were safely transported from Multan (now Pakistan) and consecrated in dedicated new altars here.',
      },
    ],
    uniqueFeatures: [
      "Houses Delhi's renowned Charity Birds Hospital (Pakshi Aspatal) — free veterinary surgery, treatment, and sanctuary for injured birds",
      'Welcomed Acharya Shantisagar Ji Maharaj during his historic arrival in North India — a revered centre for monk gatherings and Chaturmas',
      'Manuscript source: Pages 1 & 3 of the Shahjahanabad archival record',
    ],
  },

  'mori-gate-mandir': {
    name: 'Shri Adinath Digambar Jain Mandir, Mori Gate',
    sourceNote: "Compiled from the Prachin Shree Agarwal Digambar Jain Panchayat publication 'Jhalak Ek Nazar Mein' (archived at jainsamaj.org/MoriGate) and Jain temple directory listings",
    alternateNames: ['Shri Digambar Jain Tirth, Ram Bazar, Mori Gate'],
    locality: 'Ram Bazar, Mori Gate',
    city: 'Delhi – 110006',
    eraEstablished: 'Mughal era (mid-17th century, reign of Emperor Shah Jahan) — exact founding year not yet verified',
    moolnayakDeity: 'Shri 1008 Bhagwan Adinath — seated white marble idol, 1st Tirthankara',
    architecturalHighlights: [
      'Gilded, hand-painted altar housing the seated marble Adinath Mulnayak beneath an ornate canopy',
      'Flanked by two further white marble Tirthankara idols seated at either side',
      'A row of brass Tirthankara figures, standing and seated, set before the marble altar',
    ],
    historicalEvents: [
      {
        title: "Within Shahjahanabad's Northern Wall",
        period: 'Mid-17th century CE',
        description:
          "Mori Gate was one of Emperor Shah Jahan's original defensive gateways in the northern wall of Shahjahanabad. Situated just inside it, this temple served as the spiritual anchor for Jain trading households settled in Old Delhi's northern quarters near the Ridge, Tis Hazari, and Sabzi Mandi.",
      },
      {
        title: "Documented in Jhalak Ek Nazar Mein",
        period: 'Historical',
        description:
          "Officially recorded by the Prachin Shree Agarwal Digambar Jain Panchayat in its publication Jhalak Ek Nazar Mein as 'Shri Digambar Jain Tirth, Ram Bazar, Mori Gate,' and separately listed in Jain temple directories as 'Shri Adinath Digambar Jain Mandir.'",
      },
    ],
    uniqueFeatures: [
      "Archival Note: the temple's Mughal-era northern-gate context and Panchayat lineage are well established, but the exact founding year and patron inscription are pending on-site marble plaque verification.",
    ],
  },

  'naya-mandir': {
    name: 'Shri Digambar Jain Naya Mandir Ji',
    alternateNames: ['New Temple Dharampura', "Delhi's First Shikhara Temple"],
    locality: 'Dharampura, Chandni Chowk',
    city: 'Delhi-6',
    eraEstablished: '1807 CE',
    prominentFigures: [
      'Lala Harsukh Rai Ji (Royal Treasurer — builder of 53 Jain temples)',
      'Pandit Daulatram Ji (Author of Chhahdhala)',
    ],
    moolnayakDeity: 'Shri 1008 Adinath Bhagwan — White Marble in Samavasarana Pavilion',
    architecturalHighlights: [
      'Exquisite floral and avian pietra-dura semi-precious stone inlay — individual micro-feather textures sculpted directly into stone, comparable to the Taj Mahal',
      'Central 48-fluted Shikhara inscribed with Acharya Manatunga\'s Bhaktamar Stotra verses in pure gold ink — Delhi\'s first formal temple spire under Mughal rule',
      'Vault ceiling murals rendered in natural organic vegetable pigments and plant-juice extracts',
      'Outer doorways framed in solid silver engraved with the Namokar Mantra and the 24 Tirthankaras',
      'No electric lighting in the sanctum — all rituals conducted solely under natural daylight (Shuddha Terapanth tradition)',
    ],
    historicalEvents: [
      {
        title: 'Construction by Lala Harsukh Rai Ji (1807 CE)',
        period: '1807 CE',
        description:
          "Erected at an immense cost of 8 lakh rupees when daily wages were only 4 annas for masons. To keep the endeavour free from personal pride, Lala Harsukh Rai invited ordinary devotees to contribute small coins and gold pieces, uniting the entire community.",
      },
      {
        title: "Delhi's First Raised Spire (Shikhara)",
        period: '1807 CE',
        description:
          "Following Lal Mandir — which bore no exterior spire during Mughal rule — Naya Mandir became the first Jain shrine in Delhi built with a formal raised Shikhara, earning the name 'Naya Mandir' (New Temple).",
      },
      {
        title: 'Samadhi Marana of Pandit Daulatram Ji',
        description:
          'The revered philosopher, scholar, and poet who authored Chhahdhala attained his final ascetic demise (Samadhi Marana) at this sanctum — one of the most distinguished spiritual events in Old Delhi Jain history.',
      },
      {
        title: 'Hastinapur Idol Relocation',
        description:
          'The prominent idol of Shri 1008 Shantinath Bhagwan currently venerated at the great pilgrimage centre of Hastinapur was originally relocated from Naya Mandir.',
      },
      {
        title: 'Bicentennial Vidhan Milestone (December 2024)',
        period: 'December 2024',
        description:
          'The temple community completed its 200th consecutive monthly Vidhan ritual — a testament to unbroken liturgical continuity spanning two centuries.',
      },
    ],
    uniqueFeatures: [
      'Shastra Bhandar: ~1,800 ancient manuscripts in Prakrit and Apabhramsha, including rare texts inscribed in gold ink',
      'Annual ceremonial gemstone Abhisheka held exclusively on Anant Chaturdashi',
      'Consecrated under the strict Digambar Shuddha Terapanth Aamnaya tradition',
      'Manuscript source: Pages 13 & selected pages of the Shahjahanabad archival record',
    ],
  },

  'kucha-seth-bada-mandir': {
    name: 'Shri Digambar Jain Bada Mandir Ji',
    alternateNames: ['Kucha Seth Bada Mandir'],
    locality: 'Kucha Seth, Dariba Kalan',
    city: 'Delhi-6',
    eraEstablished: '1828–1834 CE',
    consecrationDate: '1834 CE',
    prominentFigures: [
      'Lala Saligram (Imperial Treasurer / Khazanchi, 1825 CE)',
      'Nagar Seth Lala Gulab Rai (founding lineage)',
      'Lala Ishwari Prasad (builder)',
      'Raja Shagun Chand (the challenger)',
    ],
    moolnayakDeity: 'Shri 1008 Adinath Bhagwan — Rare Kasauti (Touchstone) Stone',
    architecturalHighlights: [
      "Moolnayak sculpted from pure Kasauti (touchstone) — one of only three such icons in all of India; the mineral is exceptionally hard and requires extraordinary skill to carve",
      'Vault ceilings decorated with gold-embossed murals depicting the Panch Kalyanaks and biographies of celebrated Digambar ascetics',
      '270 consecrated idols across five extensive altars — collections exceeding many stand-alone temples',
    ],
    historicalEvents: [
      {
        title: "The Lineage of Royal Treasurers",
        description:
          "The temple's founding family traces back to Nagar Seth Lala Gulab Rai. His sixth-generation descendant, Lala Saligram, managed Mughal-British transition finances and was appointed Imperial Treasurer (Khazanchi) in 1825. By 1877 he served as official government treasurer for Delhi, Gurgaon, and Karnal, honoured at the Delhi Durbar as Honorary Magistrate. His street is still called 'Khazanchi Wali Gali.'",
      },
      {
        title: 'The Incident at Naya Mandir & Ishwari Prasad\'s Vow (1828 CE)',
        period: '1828 CE',
        description:
          "Lala Saligram's son, Lala Ishwari Prasad, routinely performed the morning ceremonial bath (Prakshal) with Raja Shagun Chand at Naya Mandir. One morning Ishwari Prasad arrived late; the Raja had finished. When Ishwari Prasad objected, Raja Shagun Chand challenged: 'The worship of God cannot be delayed for any person. If this offends you, why do you not build your own temple?' Taking this as a personal vow, Ishwari Prasad resolved to build an architectural counterpart.",
      },
      {
        title: 'Construction & Consecration (1828–1834 CE)',
        period: '1828–1834 CE',
        description:
          "Foundation work began in 1828 in Kucha Seth — the historic cul-de-sac of jewellers in Dariba Kalan, populated by wealthy Jain merchant families since the reign of Shah Jahan. After six years of labour, the temple was consecrated in 1834 as 'Bada Mandir.'",
      },
    ],
    uniqueFeatures: [
      '2,000-year-old Parshvanatha statue with Panchbalyati figures; a 700-year-old Tirthankara statue',
      "Standing (Khadgasana) Bhagwan Shreyansanatha idol — recovered from an ancient orchard well before consecration",
      'Historic intellectual seat (Gaddi) for scholastic philosophical debate and textual analysis across North India',
      'Manuscript source: Pages 4 & 5 of the Shahjahanabad archival record',
    ],
  },

  'kucha-seth-chhota-mandir': {
    name: 'Shri Digambar Jain Chhota Mandir Ji',
    alternateNames: ['Kucha Seth Chhota Mandir'],
    locality: 'Kucha Seth, Dariba Kalan',
    city: 'Delhi-6',
    eraEstablished: '1840–1846 CE',
    prominentFigures: [
      'Indraj (jeweller\'s employee & devotee)',
      'Lala Ishwari Prasad (co-patron)',
      'Gordon Sanderson (British historian — documented the rescue)',
    ],
    moolnayakDeity: 'Shri 1008 Chandraprabhu Bhagwan — 8th Tirthankara',
    architecturalHighlights: [
      'Erected directly opposite Bada Mandir on residential land donated by Indraj — built without prior planning, inspired entirely by devotion',
      'Six altars: the miraculous Chandraprabhu idol, five altars of ancient stone and metallic figures, and a shrine to Goddess Padmavati',
      'Classic Shahjahanabad haveli style — an unassuming street face typical of Old Delhi homes conceals an interior of polished white marble, arched niches, and intricate carving, built inward-facing to keep the sanctum quiet and sheltered from the bazaar outside',
    ],
    historicalEvents: [
      {
        title: 'Twin Shrines of Kucha Seth',
        period: 'c. 1824–1840 CE',
        description:
          "Kucha Seth — 'the lane of the wealthy merchants' — was home to affluent Agrawal Digambar Jain financiers, court jewellers, and sarrafs (money changers) who worked the Dariba Kalan jewellery market. Shri Digambar Jain Bada Mandir rose first, around 1824, as the neighbourhood's larger congregational complex. Chhota Mandir followed in 1840, in the twilight decades of the Mughal Empire under Bahadur Shah Zafar, built as a smaller, more intimate sanctuary for the immediate neighbourhood's daily puja and abhisheka — a quieter counterpart just across the lane from its larger neighbour.",
      },
      {
        title: 'The Dream of Indraj & The Afghan Merchant',
        period: '~1840 CE',
        description:
          "An Afghan merchant arrived in Dariba Kalan attempting to sell a confiscated ancient Jain idol. Negotiations failed for two days. That night, Bhagwan Chandraprabhu appeared in Indraj's dream — bound in ropes, imploring rescue. The next morning, Indraj liquidated his savings, mortgaged his family ornaments, and sold the lease rights to his jeweller's shop to raise 500 rupees. He purchased the statue and presented it — along with his own home as the building site — to the Jain community.",
      },
      {
        title: 'British Historical Documentation',
        description:
          "This act of devotion was recorded by British architectural historian Gordon Sanderson in his official government documentation — making it one of the few Old Delhi temple origin stories with independent colonial-era corroboration.",
      },
      {
        title: 'Construction & Dedication (1840–1846 CE)',
        period: '1840–1846 CE',
        description:
          "Construction began in 1840, supported by Lala Ishwari Prasad. Six years later the temple was dedicated as 'Chhota Mandir' — situated directly opposite Bada Mandir in Kucha Seth.",
      },
    ],
    uniqueFeatures: [
      'Built without prior planning — an entirely spontaneous act of faith and sacrifice',
      'One of the few Old Delhi temples whose miraculous origin is corroborated by British archival records',
      'Manuscript source: Page 6 of the Shahjahanabad archival record',
    ],
  },

  'panchayati-mandir': {
    name: 'Panchayati Mandir Ji',
    alternateNames: ['Old Delhi Panchayati Jain Mandir'],
    locality: 'Kinari Bazaar, Old Delhi',
    city: 'Delhi-6',
    eraEstablished: 'Historical Shahjahanabad',
    prominentFigures: [
      'Local Old Delhi Jain Panchayat (custodians)',
      'Multan Refugee Community (1947)',
    ],
    moolnayakDeity: 'Shri 1008 Munisuvrata Nath & Shri 1008 Neminath Bhagwan',
    architecturalHighlights: [
      'Navgrah Tirthankar Vedi — a dedicated altar for the Nine Planetary Tirthankaras with nine planetary idols for astrological peace (Grah Shanti)',
      'Sandstone Parshvanatha icon enthroned upon an intricate multi-coiled serpent',
      'Rare idol seated on a closed Kamandalu-shaped lotus pedestal',
      'Ground-floor shrine dedicated to Kshetrapal Baba featuring detailed gold-leaf artwork',
    ],
    historicalEvents: [
      {
        title: 'Partition Sanctuary — Multan Evacuation (1947)',
        period: '1947',
        description:
          'Served as the primary sacred repository for ancient Tirthankara icons evacuated from Multan (now Pakistan) during the 1947 Partition of India — preserving relics that would otherwise have been lost forever.',
      },
      {
        title: '12-Year Bahubali Mahamastakabhisheka Tradition',
        description:
          'Observes the sacred grand Panchamrit bathing ritual of Bhagwan Bahubali once every 12 years — mirroring the great Shravanabelagola ceremony in miniature.',
      },
      {
        title: 'Rare Iconographic Emblems (Chinha Parivartan)',
        description:
          'Houses rare idols documenting historical modifications to sectarian iconographic emblems (Chinha Parivartan) — an invaluable visual record of intra-Jain sectarian history.',
      },
    ],
    uniqueFeatures: [
      "Rare depiction of Goddess Padmavati seated on a swan — 'Hansvahini Ma Padmavati' — an iconographic form found in very few temples nationally",
      'Manuscript source: Page 11 of the Shahjahanabad archival record',
    ],
  },

  'meru-jain-mandir': {
    name: 'Shri Digambar Jain Meru Mandir',
    alternateNames: ['Meru Jain Mandir', 'Shri Digambar Jain Meruji Mandir'],
    locality: 'Dharampura, Old Delhi',
    city: 'Delhi-6',
    eraEstablished: '1845 CE',
    prominentFigures: [
      'Lala Mehar Chand Jain (founder & patron, 1845)',
    ],
    moolnayakDeity: 'Lord Parshvanatha (23rd Tirthankara)',
    architecturalHighlights: [
      'Entered through a buff-coloured sandstone gateway with intricately painted wooden doors',
      'Two-storeyed structure — the main shrine sits on the first floor, not the ground floor',
      'First-floor shrine ringed by a forest of fluted marble columns, each crowned with its own miniature carved spire',
    ],
    historicalEvents: [
      {
        title: 'Built by Lala Mehar Chand Jain (1845 CE)',
        period: '1845 CE',
        description:
          "Lala Mehar Chand Jain built the temple in 1845, in the Dharampura cluster where Old Delhi's Jain merchant and financier families had been settling since Shahjahanabad's earliest decades. Rather than a ground-floor sanctum, he raised the shrine to the first storey — reached through a carved sandstone gateway — and surrounded it with a dense colonnade of fluted marble pillars, each one topped with its own small carved spire, so the shrine itself appears to stand inside a stone forest.",
      },
      {
        title: 'Nandishvara Dvipa on the Ceiling',
        description:
          "The temple takes its popular name, Meru Mandir, from the ceiling and wall paintings above the shrine, which depict Nandishvara Dvipa — the 8th island-continent of Jain cosmology, a realm of celebration where all heavenly beings are believed to gather for eternal festivity. The imagery evokes the same cosmic symbolism as Mount Meru itself, the mountain at the axis of the universe around which Jain cosmology's 14 realms revolve.",
      },
    ],
    uniqueFeatures: [
      'Shrine raised to the first floor rather than ground level — unusual among Old Delhi\'s Jain temples',
      'Documented by an on-site INTACH Delhi Chapter / Municipal Corporation of Delhi / Delhi Tourism heritage plaque, and independently by Delhi heritage historian Rana Safvi',
    ],
  },

  'patparganj-mandir': {
    name: 'Pracheen Shree Digambar Jain Mandir, Patparganj',
    sourceNote: 'Compiled from the Jinagam heritage documentary (published 12 May 2019) — on-camera field accounts from devotees, residents, and the temple caretaker',
    alternateNames: ['प्राचीन श्री दिगम्बर जैन मन्दिर जी, पटपड़गंज (गाँव), दिल्ली'],
    locality: 'Patparganj Village, East Delhi',
    city: 'Delhi',
    eraEstablished: 'c. 17th century CE (Mughal era, reign of Emperor Shah Jahan)',
    prominentFigures: [
      'Lala (Babu) Premchand Ji Jain (~60 years of seva)',
      'Brijmohan Das Ji Jain (~60 years of seva)',
      'Joginder Das Jain (caretaker, ~40 years of seva)',
      'Mukesh Kumar Jain (resident since 1965)',
      'Suresh Chandra Jain (devotee, 30+ years)',
    ],
    moolnayakDeity: 'Shri 1008 Parshvanath Bhagwan — Atishaykari black stone idol, seated in Padmasana beneath a seven-hooded serpent canopy',
    architecturalHighlights: [
      'Carved sandstone torana archway and pillars framing the elevated entrance',
      'Elevated marble staircase raised above the original, long-sunken sanctum',
      'Glass-enclosed marble vedi adorned with Ashtamangala symbols, flanked by two metal Tirthankara idols',
      'Hand-painted wall murals of sacred pilgrimage sites, including Shri Girnarji Siddhakshetra',
    ],
    historicalEvents: [
      {
        title: 'Mughal-Era Founding',
        period: 'c. 17th century',
        description:
          "Established during the reign of Mughal Emperor Shah Jahan, alongside the founding of Shahjahanabad and the fortified settlement that arose at Patparganj village, across the Yamuna from the walled city.",
      },
      {
        title: "Jain Nagar — The Pre-1924 Settlement",
        period: 'Pre-1924',
        description:
          "The locality around the temple was widely known as 'Jain Nagar,' home to a flourishing Jain community centred on daily worship here.",
      },
      {
        title: 'The Great Yamuna Flood',
        period: '1924',
        description:
          "A catastrophic Yamuna flood submerged Patparganj for three to four days, collapsing homes and displacing most Jain families to Old Delhi (near Lal Mandir), other parts of Delhi, and Uttar Pradesh.",
      },
      {
        title: 'Return & Preservation',
        period: 'Post-1947',
        description:
          "Jain families gradually returned after Independence. Even in the decades when few Jain households remained, elders Lala (Babu) Premchand Ji Jain and Brijmohan Das Ji Jain dedicated nearly 60 years between them to daily worship and upkeep, later joined by caretaker Joginder Das Jain (~40 years), safeguarding the shrine as its old wooden walls deteriorated and encroachment threatened the grounds.",
      },
      {
        title: 'The Grand Jeernoddhar',
        period: '1992–1998',
        description:
          "Having sunk 5 to 6 feet below rising street levels over nearly four centuries of road-raising in the surrounding village, the sanctum was elevated and rebuilt by the local Jain samaj — raised above road level and adorned with carved sandstone pillars, a decorative torana archway, and marble steps.",
      },
      {
        title: 'The Atishay of the Chhatra & Nag Devta',
        description:
          "Longtime resident Mukesh Kumar Jain recounts a family experience from his parents' shop behind the temple: after a ceremonial chhatra (canopy) above Bhagwan Parshvanath was stolen, his father vowed to offer a replacement, but a temporary plastic chhatra was placed instead on an elder's practical advice. That same evening, a black serpent — revered as Nag Devta, guardian Kshetrapal of Parshvanath Bhagwan — emerged beneath the family's almirah and sat calmly before his parents. Once they folded their hands and pledged to offer the promised chhatra the next morning, the serpent vanished without harming anyone.",
      },
    ],
    uniqueFeatures: [
      "Survived the 1924 Yamuna flood that displaced the Jain Nagar community for over two decades",
    ],
  },

  'sabzi-mandi-baraf-khana-mandir': {
    name: 'Shree Digambar Jain Mandir, Sabzi Mandi Baraf Khana',
    sourceNote: "Compiled from 'Jhalak Ek Nazar Mein' (Prachin Shree Agarwal Digambar Jain Panchayat), the 'Jain Institutions in Delhi' archival catalog (AC 3574), and the Stavan Jain Temple Directory",
    alternateNames: ['श्री पार्श्वनाथ दिगम्बर जैन मन्दिर (बगीची बाबाजी / भट्टारक जी), बरफ खाना, पुरानी सब्ज़ी मंडी'],
    locality: 'Bagichi Babaji, Baraf Khana, Old Subzi Mandi',
    city: 'North Delhi',
    eraEstablished: 'Pre-Independence (documented by the 1940s)',
    moolnayakDeity: 'Shri 1008 Parshvanath Bhagwan — Atishaykari black stone idol beneath a seven-hooded serpent canopy',
    architecturalHighlights: [
      'Red sandstone street facade with a polychrome arched pediment inscribed in Hindi',
      'Sheesh Mahal prayer hall — a glass-mosaic ceiling above hand-painted pilgrimage murals',
      'Main Garbhagriha framed by a carved marble torana, with mirror-work walls',
      'U-shaped marble offering tables flanking the central sanctum',
    ],
    historicalEvents: [
      {
        title: '19th-Century Baraf Khana & Old Subzi Mandi Quarter',
        period: '19th century',
        description:
          "The Bagichi Babaji sanctum took root in the Old Subzi Mandi quarter of North Delhi, a bustling trading locality anchored by the colonial-era Baraf Khana (ice house) and the estates of the trader Lala Chunnamal.",
      },
      {
        title: 'Bagichi Babaji Lineage',
        period: 'Historical',
        description:
          "The mandir has been maintained under the Bhattarakji lineage associated with Bagichi Babaji, serving the Jain trading families settled around the Old Subzi Mandi market.",
      },
      {
        title: 'Pre-1947 Archival Survey',
        period: '1940s',
        description:
          "The 1940s archival survey 'Jain Institutions in Delhi' (catalog AC 3574, Section XXVIV) formally listed this mandir alongside six companion Jain institutions of the capital, placing its documented history firmly in the pre-Independence era.",
      },
      {
        title: 'Living Heritage — Sheesh Mahal & Daily Seva',
        period: 'Present day',
        description:
          "The sanctum's Sheesh Mahal prayer hall continues in daily use, with the community keeping a 40-day Atishay Darshan tradition at the Parshvanath Bhagwan sanctum.",
      },
    ],
    uniqueFeatures: [
      "Keeps a 40-Day Atishay Darshan tradition at the Parshvanath Bhagwan sanctum, drawing devotees for a sustained period of heightened darshan.",
    ],
  },

  'sitaram-bazaar-mandir': {
    name: 'Shree 1008 Neminath Digambar Jain Mandir, Sitaram Bazaar',
    sourceNote: "Compiled from Lala Pannalal Jain Aggarwal's 'Jain Institutions in Delhi' (The Jain Mitra Mandal, 1947; Digital Library of India Catalog AC 3574)",
    locality: '608, Kucha Pati Ram (Gali Inderwali), Sitaram Bazaar',
    city: 'Delhi – 110006',
    eraEstablished: '1892 CE',
    moolnayakDeity: 'Shri 1008 Bhagwan Neminath (22nd Tirthankara)',
    architecturalHighlights: [
      "Set within Kucha Pati Ram (Gali Inderwali) — one of Shahjahanabad's best-preserved lanes of carved haveli balconies and merchant dwellings",
    ],
    historicalEvents: [
      {
        title: 'A Lane of Merchant Havelis',
        period: '17th century onward',
        description:
          "Sitaram Bazaar and its side lane, Kucha Pati Ram, grew as a residential quarter of Shahjahanabad's traders and merchants, celebrated by Old Delhi heritage chroniclers as one of the best-preserved stretches of carved haveli architecture in the walled city.",
      },
      {
        title: 'Verified Founding in the 1947 Archival Survey',
        period: '1892 CE',
        description:
          "Lala Pannalal Jain Aggarwal's pre-Independence survey 'Jain Institutions in Delhi' (Delhi: The Jain Mitra Mandal, 1947, Catalog AC 3574) records under Kucha Pati Ram (Gali Inderwali): '(1) A Jain Temple established in 1892 (6). (2) Jain Prem Sabha (6). (3) Neminath Keertan Mandal (6).' This is the only one of the four remaining temples with a precisely dated founding year in the archival record.",
      },
      {
        title: 'A Hub for Keertan and Fellowship',
        period: 'Mid-20th century',
        description:
          "By the mid-20th century the shrine functioned not only as a daily place of worship but also as an active cultural hub for devotional music (keertan) and community fellowship, home to both the Jain Prem Sabha and the Neminath Keertan Mandal recorded alongside it.",
      },
    ],
    uniqueFeatures: [
      "The only one of the four remaining temples with a precisely dated, archivally verified founding year (1892 CE).",
    ],
  },

  'raja-bazaar-mandir': {
    name: 'Shree Agrawal Digambar Jain Mandir, Raja Bazaar',
    sourceNote: "Compiled from Lala Pannalal Jain Aggarwal's 'Jain Institutions in Delhi' (1947) and Hindustan Times, 'A village that made way for CP' (2 June 2013)",
    alternateNames: ['Aggarwal Jain Temple, Jaisinghpura'],
    locality: 'Jain Mandir Marg, Raja Bazaar Road, Jaisinghpura',
    city: 'Connaught Place, New Delhi – 110001',
    eraEstablished: 'Early 19th century CE',
    prominentFigures: [
      'Lala Harsukh Rai (imperial treasurer to Mughal Emperor Akbar II; also built Naya Mandir, 1807)',
    ],
    moolnayakDeity: 'Shri 1008 Parshvanath Bhagwan — black stone idol beneath a seven-hooded serpent canopy and gilded arch',
    architecturalHighlights: [
      'Black stone Parshvanath Mulnayak under a gilded arch, with white marble side altars',
      'A dedicated Padmavati Devi shrine',
      'Checkered marble flooring beneath a painted dome ceiling',
      'A traditional Manastambha in the temple courtyard',
    ],
    historicalEvents: [
      {
        title: 'Jaisinghpura — A Mughal-Era Settlement',
        period: 'Mughal era',
        description:
          "The temple occupies the historic heart of Jaisinghpura / Raja Ka Bazar, a settlement along the old Qutb Road connecting Shahjahanabad to Qutb Minar, named after Maharaja Sawai Jai Singh II of Jaipur.",
      },
      {
        title: "Built by Lala Harsukh Rai",
        period: 'Early 19th century',
        description:
          "Lala Pannalal Jain Aggarwal's 1947 survey 'Jain Institutions in Delhi' (Section X — New Delhi, Raja Ka Bazar) explicitly records it as the 'Aggarwal Jain Temple built by Lala Harsukh [Rai],' connecting its patronage to the same early-19th-century imperial treasurer to Mughal Emperor Akbar II who built Naya Mandir in Dharampura in 1807 CE.",
      },
      {
        title: 'Spared for the Construction of Connaught Place',
        period: '1929–1933',
        description:
          "In the 1920s, British planners evacuated the three historic villages of Madhoganj, Jaisinghpura, and Raja Ka Bazar — relocating residents to Karol Bagh — to build Connaught Place. As documented by Hindustan Times (2 June 2013), only three historic landmarks were spared and left untouched within New Delhi's master plan: the ancient Hanuman Mandir, Jantar Mantar, and this Jain temple in Jaisinghpura.",
      },
    ],
    uniqueFeatures: [
      "One of only three historic structures (alongside Hanuman Mandir and Jantar Mantar) left standing when Connaught Place was carved out of three evacuated villages.",
    ],
  },

  'delhi-gate-mandir': {
    name: 'Prachin Shree Digambar Jain Mandir, Delhi Gate',
    sourceNote: "Compiled from Lala Pannalal Jain Aggarwal's 'Jain Institutions in Delhi' (1947, Section XIII — Delhi Gate)",
    locality: '281, Delhi Gate',
    city: 'New Delhi – 110002',
    eraEstablished: 'Mughal era (archivally recorded by 1947)',
    moolnayakDeity: 'Bhagwan Mahavira (24th Tirthankara) — central dark stone idol, flanked by white marble Bhagwan Parshvanatha and Bhagwan Adinatha',
    architecturalHighlights: [
      'Three-altar sanctum: a central dark stone Mahavira flanked by white marble Parshvanatha and Adinatha',
      'Painted Jain narrative murals throughout the sanctum',
    ],
    historicalEvents: [
      {
        title: "Shahjahanabad's Southern Threshold",
        period: '1648 CE',
        description:
          "Delhi Gate, built by Emperor Shah Jahan in 1648 CE, was the southern threshold of Shahjahanabad, leading toward Feroz Shah Kotla and the older medieval settlements of Delhi. Positioned at 281, Delhi Gate, this temple is among the walled city's earliest surviving Digambar Jain shrines.",
      },
      {
        title: "'A Jain Temple of Moghul Times'",
        period: 'Archivally recorded by 1947',
        description:
          "Lala Pannalal Jain Aggarwal's 'Jain Institutions in Delhi' (1947, Section XIII — Delhi Gate) explicitly attests to its antiquity as '(1) A Jain Temple of Moghul times (5),' placing it right beside the historic Daryaganj and Faiz Bazar Jain institutional corridor — which included the All India Digambar Jain Parishad and The Veer weekly, founded in 1923.",
      },
    ],
    uniqueFeatures: [
      "Among the walled city's earliest surviving Digambar Jain shrines, standing at Shahjahanabad's southern gate since the Mughal era.",
    ],
  },

};

// Convenience lookup — returns null if no history exists for a given temple slug
export function getTempleHistory(slug) {
  return templeHistoryMap[slug] ?? null;
}
