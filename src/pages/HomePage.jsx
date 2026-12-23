import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { temples, TRAIL_ORDER } from '../data/temples';
import { PANCHAYAT, toDevanagariNumber } from '../lib/institution';
import imgBirdsHospital from '../assets/birds_hospital_web.jpg';
import imgCourtyard from '../assets/lal_mandir_real_web.jpg';
import imgLibrary from '../assets/library_sahitya_sadhan_web.jpg';

// The previous homepage ran the same section shape four times — centred
// eyebrow, centred heading, centred 580px subtitle, grid, centred button.
// Each section below is deliberately a different shape: a bleeding hero, a
// data band, an asymmetric split, an editorial list, a full-bleed dark
// band, then a two-up. Nothing here is new content; it is the same
// material given a hierarchy.

// Lal Mandir first — it is the temple this site is about — then the walking
// trail in visiting order. TRAIL_ORDER itself begins at Mori Gate, which is
// right for the walk (it is the northern gate) but wrong for a homepage.
const indexTemples = ['lal-mandir', ...TRAIL_ORDER.filter((s) => s !== 'lal-mandir')]
  .map((slug) => temples.find((t) => t.slug === slug))
  .filter(Boolean)
  .slice(0, 6);

// `deva: false` keeps a value in Western digits. Years are never converted —
// see the note on toDevanagariNumber in src/lib/institution.js.
const FACTS = [
  { labelHi: 'स्थापना',           value: '1656',  enHi: 'Founded 1656 CE',   deva: false },
  { labelHi: 'मंदिर',             value: '12',    enHi: 'Temples in trust',  deva: true  },
  { labelHi: 'वर्ष',              value: '370',   enHi: 'Years of seva',     deva: true, suffix: '+' },
  { labelHi: 'पक्षी चिकित्सालय',  value: '1929',  enHi: 'Birds Hospital',    deva: false },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ── Facts band ── */}
      <div className="facts">
        <div className="container-heritage">
          <dl className="facts__grid">
            {FACTS.map((f) => (
              <div className="fact" key={f.labelHi}>
                <dt className="deva">{f.labelHi}</dt>
                <dd className="deva">
                  {f.deva ? toDevanagariNumber(f.value) : f.value}{f.suffix || ''}
                  <small>{f.enHi}</small>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* ── The Panchayat ── */}
      <section className="section section--raised">
        <div className="container-heritage">
          <div className="split">
            <div className="prose">
              <div className="sec-head" style={{ marginBottom: '1.3rem' }}>
                <span className="label-caps">
                  <span className="deva">पंचायत के विषय में</span> · The Panchayat
                </span>
                <h2 className="deva">साढ़े तीन सौ वर्षों की अविरल सेवा</h2>
              </div>
              <p className="deva">
                {PANCHAYAT.fullHi} — पुरानी दिल्ली की जैन धरोहर की संरक्षक संस्था।
                मुग़लकाल से आज तक इस पंचायत ने बारह मंदिरों, धर्मशालाओं, विद्यालयों और
                विश्वप्रसिद्ध जैन पक्षी चिकित्सालय की स्थापना और रक्षा की है।
              </p>
              <blockquote className="pull-quote deva">
                “अहिंसा परमो धर्मः — हर जीव की रक्षा ही सच्ची उपासना है।”
              </blockquote>
              <p>
                The Panchayat&rsquo;s work is not only architectural. It is a continuous act
                of custodianship: restoring sanctums, keeping the lamps lit, running a free
                hospital for birds, and holding open a library of manuscripts for anyone who
                comes to study.
              </p>
              <p style={{ marginTop: '1.5rem' }}>
                <Link to="/history" className="btn-outline">
                  <span className="deva">पंचायत का इतिहास पढ़ें</span>
                </Link>
              </p>
            </div>

            <figure className="split__media">
              <img
                src={imgCourtyard}
                width="1050"
                height="1400"
                alt="श्री दिगम्बर जैन लाल मंदिर का प्रांगण और संगमरमर का फ़र्श"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="deva">लाल मंदिर प्रांगण · The courtyard, Lal Mandir</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── Temple index ── */}
      <section className="section section--ivory">
        <div className="container-heritage">
          <div className="sec-head">
            <span className="label-caps">
              <span className="deva">बारह मंदिर</span> · The twelve temples
            </span>
            <h2 className="deva">शाहजहाँनाबाद की जैन धरोहर</h2>
            <p className="deva">
              लाल किले के द्वार से व्यापारिक गलियों होते हुए धर्मपुरा के आँगन तक — एक पैदल
              मार्ग, जो साढ़े तीन सौ वर्ष पुराना है।
            </p>
          </div>

          <div className="tindex">
            {indexTemples.map((t, i) => (
              <Link className="tindex__row" to={`/temples/${t.slug}`} key={t.slug}>
                <span className="tindex__n deva">{toDevanagariNumber(String(i + 1).padStart(2, '0'))}</span>
                <span>
                  <span className="tindex__name deva">{t.nameHi || t.name}</span>
                  <span className="tindex__loc">{t.location}</span>
                </span>
                <span className="tindex__est">{t.established}</span>
                <span className="tindex__time">
                  <span className="deva">दर्शन</span>
                  {t.visitorInfo?.darshanTimings || '—'}
                </span>
              </Link>
            ))}
          </div>

          <div className="actions-row">
            <Link to="/temples" className="btn-saffron">
              <span className="deva">सभी १२ मंदिर</span>
            </Link>
            <Link to="/temples#trail-map" className="btn-outline">
              <span className="deva">पैदल मार्ग का नक़्शा</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Birds Hospital ── */}
      <section className="section section--dark on-dark">
        <div className="container-heritage">
          <div className="split split--even">
            <div>
              <span className="label-caps">
                <span className="deva">स्थापित १९२९</span> · चांदनी चौक
              </span>
              <h2 className="deva" style={{ marginTop: '0.7rem' }}>जैन पक्षी चिकित्सालय</h2>
              <p className="deva" style={{ marginTop: '1rem', maxWidth: 'var(--measure)' }}>
                विश्व का एकमात्र समर्पित पक्षी चिकित्सालय — २४ घंटे, ३६५ दिन खुला। हर वर्ष
                सोलह हज़ार से अधिक पक्षियों का निःशुल्क उपचार। यहाँ आई.सी.यू. है, एम्बुलेंस
                है, और कोई शुल्क नहीं है।
              </p>
              <div className="statrow">
                <div><strong className="deva">१६,०००</strong><span>birds / year</span></div>
                <div><strong className="deva">४.५ लाख</strong><span>since 1929</span></div>
                <div><strong className="deva">₹०</strong><span>cost to all</span></div>
              </div>
              <Link to="/birds-hospital" className="btn-outline btn-outline--invert">
                <span className="deva">पूरी कहानी पढ़ें</span>
              </Link>
            </div>
            <figure className="split__media">
              <img
                src={imgBirdsHospital}
                width="800"
                height="600"
                alt="जैन पक्षी चिकित्सालय, चांदनी चौक"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* ── Beyond the temples ── */}
      <section className="section section--raised">
        <div className="container-heritage">
          <div className="sec-head">
            <span className="label-caps">
              <span className="deva">सेवाएँ</span> · Beyond the temples
            </span>
            <h2 className="deva">धर्मशाला एवं पुस्तकालय</h2>
          </div>
          <div className="twoup">
            <article className="heritage-card svc-card svc-card--noimg">
              <span className="rule-gold svc-card__rule" aria-hidden="true" />
              <div className="svc-card__body">
                <h3 className="deva">धर्मशालाएँ</h3>
                <p className="deva">
                  नया मंदिर के पास यात्री-निवास से लेकर महावीरजी, राजस्थान के जैन भवन तक —
                  पंचायत हर श्रद्धालु के लिए विश्राम की व्यवस्था करती है।
                </p>
                <Link to="/dharamshala" className="svc-card__more">
                  <span className="deva">सभी धर्मशालाएँ देखें</span> →
                </Link>
              </div>
            </article>

            <article className="heritage-card svc-card">
              <img
                src={imgLibrary}
                alt="साहित्य साधन पुस्तकालय का संग्रह"
                loading="lazy" decoding="async"
              />
              <div className="svc-card__body">
                <h3 className="deva">साहित्य साधन पुस्तकालय</h3>
                <p className="deva">
                  दुर्लभ जैन पांडुलिपियों, शास्त्रों और शोध-ग्रंथों का संग्रह — शोधार्थियों
                  और साधकों के लिए खुला।
                </p>
                <Link to="/library" className="svc-card__more">
                  <span className="deva">पुस्तकालय देखें</span> →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
