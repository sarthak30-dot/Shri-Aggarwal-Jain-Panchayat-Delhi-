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
  'imperial-camp': { label: 'The Imperial Camp & The Walled City Gates', color: '#B03A2E' },
  'shikhara-patrons': { label: 'The First Shikhara & The Merchant Patrons', color: '#1A6B3A' },
  'living-lanes': { label: 'The Living Lanes & Imperial New Delhi', color: '#B8860B' },
  'partition-sanctuary': { label: 'The Sheesh Mahal & Partition Sanctuary', color: '#5C4B8A' },
  'living-stewardship': { label: 'Across the Yamuna & Living Stewardship', color: '#2C5F8A' },
};
