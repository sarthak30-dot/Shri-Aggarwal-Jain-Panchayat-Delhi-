// Official UPI donation accounts for the two named causes that take direct
// donations: Lal Mandir seva and the Birds Hospital. This is deliberately a
// separate, narrower data source from panchayatConfig.donationBank (the
// general Panchayat account) in panchayat-config.js, which stays
// 'pending_verification' until the office confirms it — these two accounts
// are scoped to a single verified source each: a photographed "Scan & Pay"
// QR sticker, decoded and cross-checked against the UPI ID printed below it.
//
// Verification note (2026-12-21): both QR codes were decoded locally (Apple
// Vision, VNDetectBarcodesRequest) from the source photographs. Each
// decoded `upi://pay?pa=...` payload matches the UPI ID printed on its
// sticker exactly, confirming internal consistency between the printed
// text and the scannable code. What this does NOT confirm is bank-side
// ownership of the handle — that rests on these being genuine photographs
// of the Panchayat's own signage, which is outside what this codebase can
// verify on its own.

import lalMandirQr from '../assets/donate/lal-mandir-upi-qr.png';
import birdsHospitalQr from '../assets/donate/charity-birds-hospital-upi-qr.png';

export interface UpiDonationAccount {
  readonly id: 'lal-mandir' | 'birds-hospital';
  readonly title: string;
  readonly subtitle: string;
  readonly upiId: string;
  readonly merchantName: string;
  readonly qrImageSrc: string;
  readonly qrImageAlt: string;
  readonly accentTheme: 'maroon' | 'emerald';
  /** Incoming ?seva=... query values that should highlight this card. */
  readonly sevaQueryKeys: readonly string[];
}

export const UPI_DONATION_ACCOUNTS: readonly UpiDonationAccount[] = [
  {
    id: 'lal-mandir',
    title: 'Shree Digambar Jain Lal Mandir',
    subtitle: 'Temple Upkeep, Preservation & Daily Seva',
    upiId: 'SHREEDIGAMBER@rbl',
    merchantName: 'Shree Digamber Jain Lal',
    qrImageSrc: lalMandirQr,
    qrImageAlt: 'Official UPI QR code for Shree Digambar Jain Lal Mandir donations, payable to SHREEDIGAMBER@rbl',
    accentTheme: 'maroon',
    sevaQueryKeys: ['lal-mandir', 'temple', 'mandir', 'mandir-seva'],
  },
  {
    id: 'birds-hospital',
    title: 'Charity Birds Hospital',
    subtitle: 'Avian Rescue, Treatment & Compassionate Care',
    upiId: 'CHARITYBIRDSHOSPITAL@rbl',
    merchantName: 'Charity Birds Hospital',
    qrImageSrc: birdsHospitalQr,
    qrImageAlt: 'Official UPI QR code for Charity Birds Hospital donations, payable to CHARITYBIRDSHOSPITAL@rbl',
    accentTheme: 'emerald',
    sevaQueryKeys: ['birds-hospital', 'birds', 'avian', 'hospital'],
  },
] as const;

export function findDonationAccountBySeva(sevaParam: string | null): UpiDonationAccount | null {
  if (!sevaParam) return null;
  const needle = sevaParam.trim().toLowerCase();
  return UPI_DONATION_ACCOUNTS.find((a) => a.sevaQueryKeys.includes(needle)) ?? null;
}
