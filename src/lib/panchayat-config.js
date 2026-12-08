// Central place for contact/helpline/donation details the Panchayat hasn't
// verified yet. Every field below is a deliberate placeholder — null or
// "pending_verification" — rather than a guessed phone number or bank
// account. Populate these once the Panchayat confirms the real values; every
// page that needs this info (BirdsHospitalPage, DonatePage, etc.) should
// read from here rather than hardcoding its own copy.

/**
 * @typedef {Object} DonationBankInfo
 * @property {"active"|"pending_verification"} status
 * @property {string} accountName
 * @property {string|null} upiId
 * @property {string} pan80GNote
 */

/**
 * @typedef {Object} PanchayatConfig
 * @property {string|null} officePhone
 * @property {string|null} officeWhatsApp
 * @property {string|null} officeEmail
 * @property {string|null} birdsHospitalHelpline
 * @property {string|null} birdsHospitalWhatsApp
 * @property {string|null} raptorPartnerHelpline
 * @property {DonationBankInfo} donationBank
 */

/** @type {PanchayatConfig} */
export const panchayatConfig = {
  // TODO(Panchayat): confirm and fill in the office landline/mobile number.
  officePhone: null,
  // TODO(Panchayat): confirm WhatsApp number, digits only with country code
  // (e.g. "919811111111"), as required by the wa.me link format.
  officeWhatsApp: null,
  // TODO(Panchayat): confirm the office's monitored email address.
  officeEmail: null,
  // TODO(Panchayat): confirm the Birds Hospital's 24/7 emergency intake
  // number — this is the number rescuers call when they find an injured bird.
  birdsHospitalHelpline: null,
  // TODO(Panchayat): confirm WhatsApp number for the Birds Hospital, digits
  // only with country code, for the wa.me link format.
  birdsHospitalWhatsApp: null,
  // TODO(Panchayat): confirm a wildlife-rescue partner's number for
  // carnivorous birds of prey (kites, eagles, owls) — the Birds Hospital's
  // own vegetarian-only kitchen can't feed these species, so this needs to
  // point somewhere that actually can.
  raptorPartnerHelpline: null,

  donationBank: {
    // Flip to "active" only once the Panchayat has verified every field
    // below against the real bank/UPI records — never guess these.
    status: 'pending_verification',
    // TODO(Panchayat): confirm the exact registered account name donations
    // should be made out to.
    accountName: 'Shri Digambar Jain Panchayat, Old Delhi',
    // TODO(Panchayat): confirm the UPI ID.
    upiId: null,
    // TODO(Panchayat): confirm 80G registration number/validity for this note.
    pan80GNote: '80G tax-exemption certificate details pending confirmation — contact the Panchayat office directly for current status.',
  },
};
