import React, { useEffect, useRef, useState } from 'react';
import { dharamshalaPlaces, findDharamshala } from '../data/dharamshala';
import {
  GOVT_ID_TYPES,
  MEAL_PREFERENCES,
  MARYADA_CONSENT_TEXT,
  validateBookingPayload,
  formatRequestSummary,
} from '../lib/dharamshala-booking';

const todayIso = () => {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
};

const emptyForm = (propertyId) => ({
  propertyId,
  checkIn: '',
  checkOut: '',
  roomType: '',
  adults: 1,
  children: 0,
  fullName: '',
  mobile: '',
  email: '',
  govtIdType: '',
  mealPreference: '',
  maryadaConsent: false,
});

function Field({ label, htmlFor, error, children, hint }) {
  return (
    <div className="bk-field">
      <label className="bk-label" htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && !error && <span className="bk-hint">{hint}</span>}
      {error && <span className="bk-error" role="alert">{error}</span>}
    </div>
  );
}

export default function DharamshalaBookingModal({ propertyId, onClose }) {
  const [form, setForm] = useState(() => emptyForm(propertyId));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);
  const previouslyFocused = useRef(null);

  const property = findDharamshala(form.propertyId);
  const isInquiry = property?.bookingMode === 'visit_inquiry';

  // Escape to close, and lock background scroll while the dialog is up.
  useEffect(() => {
    previouslyFocused.current = document.activeElement;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstFieldRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      // Return focus to whatever opened the dialog, so keyboard users don't
      // get dumped back at the top of the document.
      if (previouslyFocused.current instanceof HTMLElement) previouslyFocused.current.focus();
    };
  }, [onClose]);

  const update = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      // Switching property invalidates a room type that belonged to the old
      // one — clear it rather than silently submitting a mismatch.
      if (key === 'propertyId') next.roomType = '';
      return next;
    });
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const payload = {
      ...form,
      adults: Number(form.adults),
      children: Number(form.children),
      fullName: form.fullName.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
      // A visit inquiry has no checkout/room — don't send stale values.
      checkOut: isInquiry ? undefined : form.checkOut,
      roomType: isInquiry ? undefined : form.roomType,
    };

    const { valid, errors: clientErrors } = validateBookingPayload(payload);
    if (!valid) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/dharamshala-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        // The server re-runs the same validation; surface its field errors
        // inline rather than as one opaque failure message.
        if (data?.errors) setErrors(data.errors);
        setSubmitError(data?.error || `Request failed (${res.status}). Please try again.`);
        return;
      }

      setResult({ ...data, payload });
    } catch {
      setSubmitError('Could not reach the Panchayat server. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const summaryText = result
    ? result.whatsappPrefillText || formatRequestSummary(result.payload, property, result.referenceId)
    : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setSubmitError('Could not copy automatically — please select the summary text and copy it manually.');
    }
  };

  const title = isInquiry ? 'Inquire About a Visit' : 'Request a Room';

  return (
    <div className="bk-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div
        className="bk-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bk-title"
        ref={dialogRef}
      >
        <div className="bk-header">
          <div>
            <p className="bk-eyebrow">Shri Digambar Jain Panchayat</p>
            <h2 className="bk-title" id="bk-title">{result ? 'Request Received' : title}</h2>
          </div>
          <button type="button" className="bk-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        {result ? (
          <div className="bk-body">
            <div className="booking-slip">
              <p className="bk-ref-label">Your reference ID</p>
              <p className="bk-ref">{result.referenceId}</p>
              <p className="bk-note">
                This is a <strong>request</strong>, not a confirmed booking. The Panchayat Office will
                confirm availability and the sahyog rashi. Please quote this reference when you follow up.
              </p>
              <pre className="bk-summary">{summaryText}</pre>
            </div>

            <div className="bk-actions">
              {result.whatsappNumber ? (
                <a
                  className="bk-btn bk-btn--whatsapp"
                  href={`https://wa.me/${result.whatsappNumber}?text=${encodeURIComponent(summaryText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send via WhatsApp to Panchayat Office
                </a>
              ) : (
                <button type="button" className="bk-btn bk-btn--primary" onClick={handleCopy}>
                  {copied ? 'Copied to clipboard' : 'Copy Request Summary'}
                </button>
              )}
              <button type="button" className="bk-btn bk-btn--ghost" onClick={() => window.print()}>
                Print / Save Request Slip
              </button>
            </div>
            {!result.whatsappNumber && (
              <p className="bk-pending-note">
                The office WhatsApp number is still being confirmed — copy this summary and carry or send it
                when you contact the Panchayat Office.
              </p>
            )}
            {submitError && <p className="bk-submit-error" role="alert">{submitError}</p>}
          </div>
        ) : (
          <form className="bk-body" onSubmit={handleSubmit} noValidate>
            <Field label="Property" htmlFor="bk-property" error={errors.propertyId}>
              <select
                id="bk-property"
                className="bk-input"
                ref={firstFieldRef}
                value={form.propertyId}
                onChange={(e) => update('propertyId', e.target.value)}
              >
                {dharamshalaPlaces.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </Field>

            <div className="bk-row">
              <Field
                label={isInquiry ? 'Preferred Visit Date' : 'Check-in Date'}
                htmlFor="bk-checkin"
                error={errors.checkIn}
              >
                <input
                  id="bk-checkin"
                  className="bk-input"
                  type="date"
                  min={todayIso()}
                  value={form.checkIn}
                  onChange={(e) => update('checkIn', e.target.value)}
                />
              </Field>
              {!isInquiry && (
                <Field label="Check-out Date" htmlFor="bk-checkout" error={errors.checkOut}>
                  <input
                    id="bk-checkout"
                    className="bk-input"
                    type="date"
                    min={form.checkIn || todayIso()}
                    value={form.checkOut}
                    onChange={(e) => update('checkOut', e.target.value)}
                  />
                </Field>
              )}
            </div>

            {!isInquiry && (
              <Field
                label="Room Type"
                htmlFor="bk-roomtype"
                error={errors.roomType}
                hint={property?.roomTypes[0]?.sahyogRashiNote}
              >
                <select
                  id="bk-roomtype"
                  className="bk-input"
                  value={form.roomType}
                  onChange={(e) => update('roomType', e.target.value)}
                >
                  <option value="">Select a room category…</option>
                  {property?.roomTypes.map((r) => (
                    <option key={r.label} value={r.label}>{r.label}</option>
                  ))}
                </select>
              </Field>
            )}

            <div className="bk-row">
              <Field label="Adults" htmlFor="bk-adults" error={errors.adults}>
                <input
                  id="bk-adults"
                  className="bk-input"
                  type="number"
                  min="1"
                  max="40"
                  value={form.adults}
                  onChange={(e) => update('adults', e.target.value === '' ? '' : Number(e.target.value))}
                />
              </Field>
              <Field label="Children" htmlFor="bk-children" error={errors.children}>
                <input
                  id="bk-children"
                  className="bk-input"
                  type="number"
                  min="0"
                  max="40"
                  value={form.children}
                  onChange={(e) => update('children', e.target.value === '' ? '' : Number(e.target.value))}
                />
              </Field>
            </div>

            <Field label="Primary Guest — Full Name" htmlFor="bk-name" error={errors.fullName}>
              <input
                id="bk-name"
                className="bk-input"
                type="text"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
              />
            </Field>

            <div className="bk-row">
              <Field
                label="Mobile / WhatsApp"
                htmlFor="bk-mobile"
                error={errors.mobile}
                hint="10-digit Indian number, or international with +"
              >
                <input
                  id="bk-mobile"
                  className="bk-input"
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => update('mobile', e.target.value)}
                />
              </Field>
              <Field label="Email (optional)" htmlFor="bk-email" error={errors.email}>
                <input
                  id="bk-email"
                  className="bk-input"
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                />
              </Field>
            </div>

            <div className="bk-row">
              <Field label="Government ID (carried at check-in)" htmlFor="bk-id" error={errors.govtIdType}>
                <select
                  id="bk-id"
                  className="bk-input"
                  value={form.govtIdType}
                  onChange={(e) => update('govtIdType', e.target.value)}
                >
                  <option value="">Select ID type…</option>
                  {GOVT_ID_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Bhojanshala Meal Preference" htmlFor="bk-meal" error={errors.mealPreference}>
                <select
                  id="bk-meal"
                  className="bk-input"
                  value={form.mealPreference}
                  onChange={(e) => update('mealPreference', e.target.value)}
                >
                  <option value="">Select preference…</option>
                  {MEAL_PREFERENCES.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </Field>
            </div>

            {property && !property.bhojanshala.available && form.mealPreference.startsWith('Yes') && (
              <p className="bk-inline-note">
                Note: {property.name} has no bhojanshala on record — {property.bhojanshala.note}
              </p>
            )}

            <label className="bk-consent">
              <input
                type="checkbox"
                checked={form.maryadaConsent}
                onChange={(e) => update('maryadaConsent', e.target.checked)}
              />
              <span>{MARYADA_CONSENT_TEXT}</span>
            </label>
            {errors.maryadaConsent && <span className="bk-error" role="alert">{errors.maryadaConsent}</span>}

            {submitError && <p className="bk-submit-error" role="alert">{submitError}</p>}

            <div className="bk-actions">
              <button type="submit" className="bk-btn bk-btn--primary" disabled={submitting}>
                {submitting ? 'Sending…' : isInquiry ? 'Send Inquiry' : 'Send Booking Request'}
              </button>
              <button type="button" className="bk-btn bk-btn--ghost" onClick={onClose}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
