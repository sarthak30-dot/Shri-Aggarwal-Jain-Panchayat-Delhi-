import { useEffect, useMemo, useRef, useState } from 'react';
import { dharamshalaPlaces, findDharamshala } from '../data/dharamshala';
import {
  GOVT_ID_TYPES,
  MEAL_PREFERENCES,
  MARYADA_CONSENT_TEXT,
  validateBookingPayload,
  formatRequestSummary,
} from '../lib/dharamshala-booking';
import { CloseIcon, WhatsAppIcon } from './icons';

const todayIso = () => {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
};

// Local-date diff, not UTC — two 'YYYY-MM-DD' strings a calendar day apart
// should read as 1 night regardless of the viewer's timezone offset.
function nightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return null;
  const [y1, m1, d1] = checkIn.split('-').map(Number);
  const [y2, m2, d2] = checkOut.split('-').map(Number);
  const a = new Date(y1, m1 - 1, d1);
  const b = new Date(y2, m2 - 1, d2);
  const diff = Math.round((b - a) / 86400000);
  return diff > 0 ? diff : null;
}

const emptyForm = (propertyId) => ({
  propertyId,
  checkIn: '',
  checkOut: '',
  roomType: '',
  rooms: 1,
  adults: 1,
  children: 0,
  fullName: '',
  mobile: '',
  email: '',
  city: '',
  govtIdType: '',
  mealPreference: '',
  notes: '',
  maryadaConsent: false,
});

function Field({ label, htmlFor, error, children, hint }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-[0.875rem] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
      >
        {label}
      </label>
      {children}
      {hint && !error && <span className="text-[0.875rem] text-zinc-400 dark:text-zinc-500">{hint}</span>}
      {error && (
        <span className="text-[0.875rem] font-medium text-red-600 dark:text-red-400" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

const inputClass =
  'w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-[0.95rem] text-zinc-900 outline-none ' +
  'transition-colors focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 ' +
  'dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-50 dark:focus:border-amber-400';

export default function DharamshalaBookingDrawer({ propertyId, onClose }) {
  const [form, setForm] = useState(() => emptyForm(propertyId));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const firstFieldRef = useRef(null);
  const previouslyFocused = useRef(null);

  const property = findDharamshala(form.propertyId);
  const isInquiry = property?.bookingMode === 'visit_inquiry';
  const nights = useMemo(() => nightsBetween(form.checkIn, form.checkOut), [form.checkIn, form.checkOut]);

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
      if (previouslyFocused.current instanceof HTMLElement) previouslyFocused.current.focus();
    };
  }, [onClose]);

  const update = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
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
      rooms: isInquiry ? undefined : Number(form.rooms),
      adults: Number(form.adults),
      children: Number(form.children),
      fullName: form.fullName.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      notes: form.notes.trim(),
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
    <div
      className="fixed inset-0 z-[1200] flex justify-end bg-zinc-900/40 backdrop-blur-[2px]"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bkd-title"
        className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-zinc-200 bg-white shadow-2xl animate-[bkd-slide-in_0.3s_cubic-bezier(0.16,1,0.3,1)] dark:border-zinc-700 dark:bg-zinc-900"
      >
        {/* Light, bordered header — never the heavy dark box the old modal used */}
        <div className="flex items-start justify-between gap-3 border-b border-zinc-200 bg-white px-5 py-4 dark:border-zinc-700 dark:bg-zinc-900">
          <div>
            <p className="text-[0.78rem] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              Shri Digambar Jain Panchayat
            </p>
            <h2 id="bkd-title" className="mt-0.5 text-lg font-bold text-zinc-900 dark:text-zinc-50">
              {result ? 'Request Received' : title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md bg-transparent p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {result ? (
          <div className="flex flex-col gap-4 px-5 py-5">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
              <p className="text-[0.78rem] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                Your reference ID
              </p>
              <p className="my-1.5 font-mono text-xl font-bold tracking-wide text-zinc-900 dark:text-zinc-50">
                {result.referenceId}
              </p>
              <p className="text-[0.875rem] leading-relaxed text-zinc-700 dark:text-zinc-300">
                This is a <strong>request</strong>, not a confirmed booking. The Panchayat Office will confirm
                availability and the sahyog rashi. Please quote this reference when you follow up.
              </p>
            </div>

            <pre className="whitespace-pre-wrap rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-[0.875rem] leading-relaxed text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {summaryText}
            </pre>

            <div className="flex flex-wrap gap-2">
              {result.whatsappNumber ? (
                <a
                  className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-[0.875rem] font-semibold text-white transition-opacity hover:opacity-90"
                  href={`https://wa.me/${result.whatsappNumber}?text=${encodeURIComponent(summaryText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={17} color="#fff" /> Send on WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-lg bg-amber-500 px-4 py-2.5 text-[0.875rem] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {copied ? 'Copied to clipboard' : 'Copy Request Summary'}
                </button>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg border border-zinc-300 bg-transparent px-4 py-2.5 text-[0.875rem] font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Print / Save Slip
              </button>
            </div>
            {!result.whatsappNumber && (
              <p className="text-[0.875rem] italic leading-relaxed text-zinc-500 dark:text-zinc-400">
                The office WhatsApp number is still being confirmed — copy this summary and carry or send it
                when you contact the Panchayat Office.
              </p>
            )}
            {submitError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[0.875rem] text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300" role="alert">
                {submitError}
              </p>
            )}
          </div>
        ) : (
          <form className="flex flex-col gap-4 px-5 py-5" onSubmit={handleSubmit} noValidate>
            <Field label="Property" htmlFor="bkd-property" error={errors.propertyId}>
              <select
                id="bkd-property"
                className={inputClass}
                ref={firstFieldRef}
                value={form.propertyId}
                onChange={(e) => update('propertyId', e.target.value)}
              >
                {dharamshalaPlaces.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field
                label={isInquiry ? 'Preferred Visit Date' : 'Check-in Date'}
                htmlFor="bkd-checkin"
                error={errors.checkIn}
              >
                <input
                  id="bkd-checkin"
                  type="date"
                  className={inputClass}
                  min={todayIso()}
                  value={form.checkIn}
                  onChange={(e) => update('checkIn', e.target.value)}
                />
              </Field>
              {!isInquiry && (
                <Field label="Check-out Date" htmlFor="bkd-checkout" error={errors.checkOut}>
                  <input
                    id="bkd-checkout"
                    type="date"
                    className={inputClass}
                    min={form.checkIn || todayIso()}
                    value={form.checkOut}
                    onChange={(e) => update('checkOut', e.target.value)}
                  />
                </Field>
              )}
            </div>

            {!isInquiry && nights && (
              <p className="-mt-2 text-[0.875rem] font-medium text-amber-700 dark:text-amber-400">
                {nights} night{nights > 1 ? 's' : ''}
              </p>
            )}

            {!isInquiry && (
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label="Room Type"
                  htmlFor="bkd-roomtype"
                  error={errors.roomType}
                  hint={property?.roomTypes[0]?.sahyogRashiNote}
                >
                  <select
                    id="bkd-roomtype"
                    className={inputClass}
                    value={form.roomType}
                    onChange={(e) => update('roomType', e.target.value)}
                  >
                    <option value="">Select…</option>
                    {property?.roomTypes.map((r) => (
                      <option key={r.label} value={r.label}>{r.label}</option>
                    ))}
                  </select>
                </Field>
                <Field label="No. of Rooms" htmlFor="bkd-rooms" error={errors.rooms}>
                  <input
                    id="bkd-rooms"
                    type="number"
                    min="1"
                    max="15"
                    className={inputClass}
                    value={form.rooms}
                    onChange={(e) => update('rooms', e.target.value === '' ? '' : Number(e.target.value))}
                  />
                </Field>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <Field label="Adults" htmlFor="bkd-adults" error={errors.adults}>
                <input
                  id="bkd-adults"
                  type="number"
                  min="1"
                  max="40"
                  className={inputClass}
                  value={form.adults}
                  onChange={(e) => update('adults', e.target.value === '' ? '' : Number(e.target.value))}
                />
              </Field>
              <Field label="Children" htmlFor="bkd-children" error={errors.children}>
                <input
                  id="bkd-children"
                  type="number"
                  min="0"
                  max="40"
                  className={inputClass}
                  value={form.children}
                  onChange={(e) => update('children', e.target.value === '' ? '' : Number(e.target.value))}
                />
              </Field>
            </div>

            <Field label="Primary Guest — Full Name" htmlFor="bkd-name" error={errors.fullName}>
              <input
                id="bkd-name"
                type="text"
                className={inputClass}
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Mobile / WhatsApp"
                htmlFor="bkd-mobile"
                error={errors.mobile}
                hint="10-digit Indian number"
              >
                <input
                  id="bkd-mobile"
                  type="tel"
                  className={inputClass}
                  value={form.mobile}
                  onChange={(e) => update('mobile', e.target.value)}
                />
              </Field>
              <Field label="City" htmlFor="bkd-city" error={errors.city}>
                <input
                  id="bkd-city"
                  type="text"
                  className={inputClass}
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                />
              </Field>
            </div>

            <Field label="Email (optional)" htmlFor="bkd-email" error={errors.email}>
              <input
                id="bkd-email"
                type="email"
                className={inputClass}
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Government ID (carried at check-in)" htmlFor="bkd-id" error={errors.govtIdType}>
                <select
                  id="bkd-id"
                  className={inputClass}
                  value={form.govtIdType}
                  onChange={(e) => update('govtIdType', e.target.value)}
                >
                  <option value="">Select…</option>
                  {GOVT_ID_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Bhojanshala Meal" htmlFor="bkd-meal" error={errors.mealPreference}>
                <select
                  id="bkd-meal"
                  className={inputClass}
                  value={form.mealPreference}
                  onChange={(e) => update('mealPreference', e.target.value)}
                >
                  <option value="">Select…</option>
                  {MEAL_PREFERENCES.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </Field>
            </div>

            {property && !property.bhojanshala.available && form.mealPreference.startsWith('Yes') && (
              <p className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-[0.875rem] leading-relaxed text-orange-800 dark:border-orange-900/50 dark:bg-orange-950/30 dark:text-orange-300">
                Note: {property.name} has no bhojanshala on record — {property.bhojanshala.note}
              </p>
            )}

            <Field label="Special Notes (optional)" htmlFor="bkd-notes" error={errors.notes}>
              <textarea
                id="bkd-notes"
                rows={2}
                className={inputClass}
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
              />
            </Field>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/60 px-3.5 py-3 text-[0.875rem] leading-relaxed text-zinc-700 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-zinc-300">
              <input
                type="checkbox"
                className="mt-0.5 shrink-0"
                checked={form.maryadaConsent}
                onChange={(e) => update('maryadaConsent', e.target.checked)}
              />
              <span>{MARYADA_CONSENT_TEXT}</span>
            </label>
            {errors.maryadaConsent && (
              <span className="text-[0.875rem] font-medium text-red-600 dark:text-red-400" role="alert">
                {errors.maryadaConsent}
              </span>
            )}

            {submitError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[0.875rem] text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300" role="alert">
                {submitError}
              </p>
            )}

            <div className="sticky bottom-0 -mx-5 mt-2 flex gap-2 border-t border-zinc-200 bg-white px-5 py-4 dark:border-zinc-700 dark:bg-zinc-900">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-2.5 text-[0.95rem] font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Sending…' : isInquiry ? 'Send Inquiry' : 'Send Booking Request'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-zinc-300 bg-transparent px-4 py-2.5 text-[0.95rem] font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
