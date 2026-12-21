// Booking-request rules shared by the browser form and the serverless
// function (api/dharamshala-booking.js). Defining them once is the point:
// the client gets instant inline errors, the server re-checks the same
// rules on a payload it must never trust, and the two can't drift apart.
//
// Like src/data/dharamshala.js, this module is imported by a serverless
// function — keep it free of asset imports and browser-only globals.

// Explicit .js extension: Vite would resolve this without one, but plain
// Node ESM (scripts/dev-api-server.js) will not.
import { findDharamshala } from '../data/dharamshala.js';

export const GOVT_ID_TYPES = ['Aadhaar', 'Passport', 'Voter ID', 'Driving Licence'];

export const MEAL_PREFERENCES = [
  'Yes — Pre-sunset Chauvihar',
  'Yes — Regular Veg',
  'Not Needed',
];

export const MARYADA_CONSENT_TEXT =
  'I agree to abide by the Dharmashala Maryada (pure vegetarian premises, no alcohol/tobacco, valid Govt. ID at check-in, and final confirmation subject to Panchayat Office availability).';

const MAX_YATRIS = 40;

// Date-only comparison: a stay starting today is valid, so "past" means
// strictly before local midnight today rather than before this instant.
const isoDateRe = /^\d{4}-\d{2}-\d{2}$/;

function parseIsoDate(value) {
  if (typeof value !== 'string' || !isoDateRe.test(value)) return null;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  // Rejects things like 2026-02-31, which Date would silently roll forward.
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return date;
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

const isIntInRange = (value, min, max) =>
  Number.isInteger(value) && value >= min && value <= max;

// Indian 10-digit mobiles start 6-9; anything else must be an explicit
// international number so we don't silently accept a mistyped local one.
const indianMobileRe = /^[6-9]\d{9}$/;
const internationalRe = /^\+\d{8,15}$/;

export function isValidMobile(raw) {
  if (typeof raw !== 'string') return false;
  const value = raw.replace(/[\s-]/g, '');
  return indianMobileRe.test(value) || internationalRe.test(value);
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates a booking payload against the rules above and the target
 * property's own configuration.
 * @returns {{ valid: boolean, errors: Record<string, string>, property: object|null }}
 */
export function validateBookingPayload(payload) {
  const errors = {};
  const data = payload && typeof payload === 'object' ? payload : {};

  const property = findDharamshala(data.propertyId);
  if (!property) {
    errors.propertyId = 'Select one of the listed dharamshalas.';
  }

  const isRoomRequest = property ? property.bookingMode === 'room_request' : true;

  const checkIn = parseIsoDate(data.checkIn);
  const checkOut = parseIsoDate(data.checkOut);

  if (!checkIn) {
    errors.checkIn = 'Enter a valid check-in date.';
  } else if (checkIn < startOfToday()) {
    errors.checkIn = 'Check-in cannot be a past date.';
  }

  if (isRoomRequest) {
    if (!checkOut) {
      errors.checkOut = 'Enter a valid check-out date.';
    } else if (checkIn && checkOut <= checkIn) {
      errors.checkOut = 'Check-out must be after check-in.';
    }
  }

  if (isRoomRequest && property) {
    const labels = property.roomTypes.map((r) => r.label);
    if (!labels.includes(data.roomType)) {
      errors.roomType = 'Choose one of the available room categories.';
    }
  }

  const MAX_ROOMS = 15;
  if (isRoomRequest && !isIntInRange(data.rooms, 1, MAX_ROOMS)) {
    errors.rooms = `Enter between 1 and ${MAX_ROOMS} rooms.`;
  }

  if (!isIntInRange(data.adults, 1, MAX_YATRIS)) {
    errors.adults = `Enter between 1 and ${MAX_YATRIS} adults.`;
  }
  if (!isIntInRange(data.children, 0, MAX_YATRIS)) {
    errors.children = `Enter between 0 and ${MAX_YATRIS} children.`;
  }

  // City and notes are both optional context for the Panchayat Office, not
  // gating fields — only capped so a pasted essay can't blow out storage.
  if (data.city && String(data.city).trim().length > 60) {
    errors.city = 'Keep the city name under 60 characters.';
  }
  if (data.notes && String(data.notes).trim().length > 500) {
    errors.notes = 'Keep special notes under 500 characters.';
  }

  const fullName = typeof data.fullName === 'string' ? data.fullName.trim() : '';
  if (fullName.length < 2 || fullName.length > 80) {
    errors.fullName = "Enter the primary guest's full name.";
  }

  if (!isValidMobile(data.mobile)) {
    errors.mobile = 'Enter a 10-digit Indian mobile number, or an international number starting with +.';
  }

  if (data.email && !emailRe.test(String(data.email).trim())) {
    errors.email = 'Enter a valid email address, or leave it blank.';
  }

  if (!GOVT_ID_TYPES.includes(data.govtIdType)) {
    errors.govtIdType = 'Select the Government ID you will carry.';
  }

  if (!MEAL_PREFERENCES.includes(data.mealPreference)) {
    errors.mealPreference = 'Select a bhojanshala meal preference.';
  }

  if (data.maryadaConsent !== true) {
    errors.maryadaConsent = 'Please accept the Dharmashala Maryada to continue.';
  }

  return { valid: Object.keys(errors).length === 0, errors, property };
}

const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no I/O/0/1 — easier to read aloud over a phone

/** Builds a reference like SDJP-DH-20261208-7FQ2. */
export function generateReferenceId(now = new Date()) {
  const stamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('');
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += REF_ALPHABET[Math.floor(Math.random() * REF_ALPHABET.length)];
  }
  return `SDJP-DH-${stamp}-${suffix}`;
}

/** Plain-text summary used for the WhatsApp prefill, clipboard copy, and print slip. */
export function formatRequestSummary(payload, property, referenceId) {
  const lines = [
    'Shri Digambar Jain Panchayat — Dharamshala Request',
    `Reference: ${referenceId}`,
    '',
    `Property: ${property ? property.name : payload.propertyId}`,
    property && property.bookingMode === 'visit_inquiry'
      ? `Visit date: ${payload.checkIn}`
      : `Dates: ${payload.checkIn} to ${payload.checkOut}`,
  ];
  if (payload.roomType) lines.push(`Room type: ${payload.roomType}`);
  if (payload.rooms) lines.push(`Rooms requested: ${payload.rooms}`);
  lines.push(
    `Yatris: ${payload.adults} adult(s)${payload.children ? `, ${payload.children} child(ren)` : ''}`,
    `Primary guest: ${payload.fullName}`,
    `Mobile: ${payload.mobile}`,
  );
  if (payload.email) lines.push(`Email: ${payload.email}`);
  if (payload.city) lines.push(`Travelling from: ${payload.city}`);
  lines.push(
    `Govt. ID at check-in: ${payload.govtIdType}`,
    `Bhojanshala: ${payload.mealPreference}`,
  );
  if (payload.notes) lines.push(`Special notes: ${payload.notes}`);
  lines.push(
    '',
    'Maryada accepted by the guest. Confirmation subject to Panchayat Office availability.',
  );
  return lines.join('\n');
}
