// Vercel serverless function — receives a dharamshala booking request,
// validates it, stamps it with a reference ID, and hands it to the Panchayat
// Office notification hook.
//
// Phase 1 deliberately stops short of being a booking *system*: nothing here
// reserves a room or promises availability. It produces a structured,
// referenceable request that a person at the Panchayat Office confirms — which
// is how these houses actually allocate rooms.
//
// Node (not edge) runtime: notifyPanchayatOffice will eventually talk to SMTP
// or a database driver, neither of which is edge-friendly.
import {
  validateBookingPayload,
  generateReferenceId,
  formatRequestSummary,
} from '../src/lib/dharamshala-booking.js';
import { panchayatConfig } from '../src/lib/panchayat-config.js';

/**
 * Delivery hook for a validated request. Wiring is intentionally left to the
 * Panchayat's chosen provider — set the matching env vars and fill in one of
 * the branches below.
 *
 * Until then this logs the structured request, which on Vercel lands in the
 * function logs where it can still be retrieved — so a request is never
 * silently dropped even before delivery is configured.
 */
async function notifyPanchayatOffice({ referenceId, payload, property, summary }) {
  const record = {
    referenceId,
    receivedAt: new Date().toISOString(),
    propertyId: property.id,
    propertyName: property.name,
    bookingMode: property.bookingMode,
    checkIn: payload.checkIn,
    checkOut: payload.checkOut ?? null,
    roomType: payload.roomType ?? null,
    rooms: payload.rooms ?? null,
    adults: payload.adults,
    children: payload.children,
    fullName: payload.fullName,
    mobile: payload.mobile,
    email: payload.email || null,
    city: payload.city || null,
    govtIdType: payload.govtIdType,
    mealPreference: payload.mealPreference,
    notes: payload.notes || null,
  };

  // TODO(Panchayat): set RESEND_API_KEY + PANCHAYAT_NOTIFY_EMAIL to email the
  // office, or SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY to persist to a table.
  // Both paths get the same `record` shape above.
  const hasEmail = process.env.RESEND_API_KEY && process.env.PANCHAYAT_NOTIFY_EMAIL;
  const hasDb = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!hasEmail && !hasDb) {
    console.log('[dharamshala-booking] delivery not configured; request logged only:', JSON.stringify(record));
    console.log('[dharamshala-booking] summary:\n' + summary);
    return { delivered: false, via: 'log' };
  }

  // Deliberately not implemented against an unverified provider account —
  // whichever branch the Panchayat chooses gets built once its credentials
  // exist, against the stable `record` shape above.
  console.log('[dharamshala-booking] delivery configured but not yet implemented:', JSON.stringify(record));
  return { delivered: false, via: hasEmail ? 'email-pending' : 'db-pending' };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  // Vercel parses JSON bodies for us; a raw string can still arrive when the
  // content-type header is missing or odd.
  let payload = req.body;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      res.status(400).json({ error: 'Invalid JSON body' });
      return;
    }
  }

  const { valid, errors, property } = validateBookingPayload(payload);
  if (!valid) {
    res.status(400).json({ error: 'Validation failed', errors });
    return;
  }

  const referenceId = generateReferenceId();
  const summary = formatRequestSummary(payload, property, referenceId);

  try {
    await notifyPanchayatOffice({ referenceId, payload, property, summary });
  } catch (err) {
    // The guest still gets their reference ID: the request is recorded in the
    // function logs either way, and failing the whole submission here would
    // lose a request that has, in practice, already been captured.
    console.error('[dharamshala-booking] notification failed:', err);
  }

  const whatsappNumber = property.contactWhatsApp || panchayatConfig.officeWhatsApp;

  res.status(200).json({
    referenceId,
    status: 'received',
    whatsappPrefillText: summary,
    whatsappNumber: whatsappNumber || null,
  });
}
