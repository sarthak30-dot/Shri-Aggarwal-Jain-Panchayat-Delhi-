// Single source of truth for the institution's official names.
//
// These strings are reproduced EXACTLY as the Panchayat supplied them,
// including the comma placement in "पंचायत, (रजि.)" and the anusvara
// spelling "चांदनी" rather than "चाँदनी". Do not "tidy" the punctuation or
// respell anything here — this is a registered religious body and its
// legal name is not ours to edit. Anything that needs the name reads it
// from this file rather than retyping it.
//
// The site previously showed "Heritage Connect" / "Heritage Connect Delhi"
// in the navbar and footer, and the real registered name appeared nowhere
// in the codebase at all.

import { temples } from '../data/temples';

/** The governing body. */
export const PANCHAYAT = {
  nameHi: 'प्राचीन श्री अग्रवाल दिगम्बर जैन पंचायत, (रजि.)',
  addressHi: 'धर्मपुरा, दिल्ली-06',
  fullHi: 'प्राचीन श्री अग्रवाल दिगम्बर जैन पंचायत, (रजि.), धर्मपुरा, दिल्ली-06',
  // Romanisation for the English line and for lang="en" contexts. This is a
  // transliteration of the Hindi above, not a separate registered name.
  nameEn: 'Prachin Shri Agrawal Digambar Jain Panchayat (Regd.)',
  addressEn: 'Dharampura, Delhi-06',
};

const lalMandir = temples.find((t) => t.slug === 'lal-mandir');

/** The principal temple. */
export const LAL_MANDIR = {
  nameHi: 'श्री दिगम्बर जैन लाल मंदिर',
  localityHi: 'चांदनी चौक, दिल्ली-06',
  fullHi: 'श्री दिगम्बर जैन लाल मंदिर चांदनी चौक, दिल्ली-06',
  // Kept in step with data/temples.js rather than duplicated, so the
  // header strip and the temple's own page can never disagree.
  nameEn: lalMandir?.name ?? 'Shree Digambar Jain Lal Mandir',
  localityEn: 'Chandni Chowk · Delhi-06',
  established: lalMandir?.established ?? '1656 CE',
  darshanTimings: lalMandir?.visitorInfo?.darshanTimings ?? null,
  nearestMetro: lalMandir?.visitorInfo?.nearestMetro ?? null,
  walkingFromMetro: lalMandir?.visitorInfo?.walkingFromMetro ?? null,
  googleMapsUrl: lalMandir?.visitorInfo?.googleMapsUrl ?? null,
};

/** Devanagari numerals, for years and counts set in the display face. */
/**
 * Western digits → Devanagari digits.
 *
 * Use for counts and list ordinals only. Do NOT use for years, dates or
 * clock times: ९ and ६ are hard to tell apart in Tiro Devanagari Hindi, and a
 * misread year or darshan time is a factual error rather than a cosmetic one.
 * Years and times stay in Western digits throughout the site.
 */
const DEVA_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
export const toDevanagariNumber = (value) =>
  String(value).replace(/[0-9]/g, (d) => DEVA_DIGITS[Number(d)]);
