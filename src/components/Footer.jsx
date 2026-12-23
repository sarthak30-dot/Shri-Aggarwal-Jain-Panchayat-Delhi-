import { Link } from 'react-router-dom';
import { PANCHAYAT, LAL_MANDIR } from '../lib/institution';
import { panchayatConfig } from '../lib/panchayat-config';

// The footer is where a religious institution states who it is. This one
// previously read "Heritage Connect Delhi" and carried no address, no
// contact and no registered name.
//
// Contact details come from panchayat-config.js, which deliberately holds
// nulls until the Panchayat verifies them. Nothing here invents a phone
// number or an email — a field that isn't confirmed renders as a note
// saying so, not as a plausible-looking placeholder.
const templeLinks = [
  { hi: 'सभी १२ मंदिर', en: 'All 12 temples', to: '/temples' },
  { hi: 'इतिहास',       en: 'History',        to: '/history' },
];

const serviceLinks = [
  { hi: 'पक्षी चिकित्सालय', en: 'Birds Hospital', to: '/birds-hospital' },
  { hi: 'धर्मशालाएँ',       en: 'Dharamshalas',   to: '/dharamshala' },
  { hi: 'पुस्तकालय',        en: 'Library',        to: '/library' },
  { hi: 'विद्यालय',         en: 'Schools',        to: '/schools' },
];

const FooterColumn = ({ titleHi, titleEn, links }) => (
  <div className="foot__col">
    <h2 className="foot__head">
      <span className="deva">{titleHi}</span>
      <span className="foot__head-en">{titleEn}</span>
    </h2>
    <ul>
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to}>
            <span className="deva">{l.hi}</span>
            <span className="foot__link-en">{l.en}</span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => (
  <footer className="site-footer">
    <div className="container-heritage">
      <span className="rule-gold foot__rule" aria-hidden="true" />

      <div className="foot__grid">
        <div className="foot__identity">
          <h2 className="foot__org deva">{PANCHAYAT.nameHi}</h2>
          <p className="foot__org-en">{PANCHAYAT.nameEn}</p>
          <address className="foot__address">
            <span className="deva">{PANCHAYAT.addressHi}</span>
            <br />
            <span className="deva">{LAL_MANDIR.fullHi}</span>
          </address>

          <dl className="foot__contact">
            {panchayatConfig.birdsHospitalHelpline && (
              <>
                <dt className="deva">पक्षी चिकित्सालय हेल्पलाइन</dt>
                <dd>
                  <a href={`tel:${panchayatConfig.birdsHospitalHelpline}`}>
                    {panchayatConfig.birdsHospitalHelpline}
                  </a>
                  <span className="foot__contact-note deva"> · २४ घंटे</span>
                </dd>
              </>
            )}
            {panchayatConfig.officePhone ? (
              <>
                <dt className="deva">पंचायत कार्यालय</dt>
                <dd><a href={`tel:${panchayatConfig.officePhone}`}>{panchayatConfig.officePhone}</a></dd>
              </>
            ) : (
              <>
                <dt className="deva">पंचायत कार्यालय</dt>
                <dd className="foot__pending deva">
                  संपर्क नंबर पंचायत द्वारा पुष्टि के बाद प्रकाशित किया जाएगा
                </dd>
              </>
            )}
          </dl>
        </div>

        <FooterColumn titleHi="मंदिर" titleEn="Temples" links={templeLinks} />
        <FooterColumn titleHi="सेवाएँ" titleEn="Services" links={serviceLinks} />

        <div className="foot__col">
          <h2 className="foot__head">
            <span className="deva">सहयोग</span>
            <span className="foot__head-en">Support</span>
          </h2>
          <Link to="/donate" className="btn-saffron foot__donate">
            <span className="deva">दान करें</span>
          </Link>
        </div>
      </div>

      <div className="foot__bottom">
        <span className="deva">© {new Date().getFullYear()} {PANCHAYAT.fullHi}</span>
        <span className="deva foot__jai">जय जिनेन्द्र</span>
      </div>
    </div>
  </footer>
);

export default Footer;
