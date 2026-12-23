import { TEMPLE_MAP_POINTS } from '../../data/historyChronicle';

// slug -> the temple's map entry (name, address, mulnayak, era, href).
// Kept out of the component files so Fast Refresh only ever sees components there.
export const TEMPLE_BY_SLUG = Object.fromEntries(
  TEMPLE_MAP_POINTS.map((temple) => [temple.slug, temple])
);

export const templeName = (slug) => TEMPLE_BY_SLUG[slug]?.name ?? slug;

export const templeHref = (slug) => TEMPLE_BY_SLUG[slug]?.href ?? `/temples/${slug}#history`;

// Era bands shared by the storyline, the timeline and the map. Presentation
// only — the chronicle data module stays purely about the temples.
export const ERA_META = {
  // Each era carries two values because the same colour is used in three
  // roles: as text on the ivory sections, as a solid chip/pin fill behind
  // white, and as text on the dark maroon timeline cards. One value cannot
  // clear 4.5:1 in all three. `color` is the dark variant (light surfaces and
  // fills); `colorLight` is for text on the dark band. Measured ratios:
  //   color on #FFF9EF   6.1 – 8.6 : 1      white on color   6.4 – 9.0 : 1
  //   colorLight on card 6.9 – 7.8 : 1
  // The hues are muted towards the heritage palette but kept distinguishable,
  // because the era legend depends on telling five bands apart.
  'imperial-camp':       { label: 'The Imperial Camp & The Walled City Gates', color: '#9E3326', colorLight: '#E9A594' },
  'shikhara-patrons':    { label: 'The First Shikhara & The Merchant Patrons', color: '#1F5E38', colorLight: '#8FC3A3' },
  'living-lanes':        { label: 'The Living Lanes & Imperial New Delhi',     color: '#7A5A1C', colorLight: '#D9BC7C' },
  'partition-sanctuary': { label: 'The Sheesh Mahal & Partition Sanctuary',    color: '#4F3F7A', colorLight: '#B9ADDC' },
  'living-stewardship':  { label: 'Across the Yamuna & Living Stewardship',    color: '#24536F', colorLight: '#9BC0D8' },
};

// Shared era-filter pills for the map and the timeline, so both filter the
// same 12 temples the same way. The chronicle data carries 5 narrative era
// groups (one per story act); these 4 filter buckets group them by period —
// "living-lanes" sits with "Colonial & Partition" rather than "19th Century"
// because its own narrative is explicitly the colonial-era construction of
// Connaught Place (Raja Bazaar spared, 1929-33), not just its 1878/1892 dates.
export const FILTER_CATEGORIES = [
  { id: 'all', label: 'All 12', eraGroups: null },
  { id: 'mughal-era', label: 'Mughal Era', eraGroups: ['imperial-camp'] },
  { id: '19th-century', label: '19th Century', eraGroups: ['shikhara-patrons'] },
  { id: 'colonial-partition', label: 'Colonial & Partition', eraGroups: ['living-lanes', 'partition-sanctuary'] },
  { id: 'living-revival', label: 'Living Revival', eraGroups: ['living-stewardship'] },
];

export const matchesFilter = (eraGroup, filterId) => {
  const filter = FILTER_CATEGORIES.find((f) => f.id === filterId);
  return !filter?.eraGroups || filter.eraGroups.includes(eraGroup);
};
