import { Link } from 'react-router-dom';
import { LAL_MANDIR, toDevanagariNumber } from '../lib/institution';

// The previous hero used hero_lal_mandir_web.jpg — a dusk street shot in
// which the shikharas are barely visible, scrimmed to 0.88 opacity black at
// the base, with the lower half of the frame given over to road and
// railings. This uses the temple's own hero photograph instead: daylight,
// blue sky, all three red sandstone shikharas legible, the white Gauri
// Shankar temple beside them.
//
// The floating-particle canvas and the full-height scrim are both gone. The
// photo now sits beside the text rather than under it, so no scrim is
// needed to make the type legible and the photograph is never darkened.
const HERO_IMAGE = '/images/temples/hero/lal-mandir.webp';

const Hero = () => {
  const established = (LAL_MANDIR.established || '1656').replace(/\s*CE$/, '');
  const metroMinutes = (LAL_MANDIR.walkingFromMetro || '').replace(/[^\d]/g, '');

  return (
    <section className="hero">
      <div className="container-heritage">
        <div className="hero__grid">
          <div className="hero__copy">
            <p className="hero__eyebrow">
              <span className="rule-gold hero__eyebrow-rule" aria-hidden="true" />
              <span className="label-caps">
                <span className="deva">स्थापित {toDevanagariNumber(established)}</span>
                {' · '}Est. {established}
              </span>
            </p>

            <h1 className="deva">दिल्ली का सबसे प्राचीन जैन मंदिर</h1>
            <p className="hero__en">{LAL_MANDIR.nameEn}</p>

            <p className="hero__lede deva">
              लाल किले के सामने खड़ी लाल पत्थर की तीन शिखरें — शाहजहाँनाबाद की सबसे
              पुरानी जैन साधना-स्थली, जहाँ साढ़े तीन सौ वर्षों से अखंड दीप जल रहा है।
            </p>

            {/* The utility answer, given the weight it deserves. These same
                timings were previously set at 9.6px inside a card placard. */}
            {LAL_MANDIR.darshanTimings && (
              <div className="darshan-card">
                <p className="darshan-card__head">
                  <span className="deva">आज के दर्शन</span>
                  <span className="label-caps">Darshan today</span>
                </p>
                <p className="darshan-card__time">{LAL_MANDIR.darshanTimings}</p>
                {LAL_MANDIR.nearestMetro && (
                  <p className="darshan-card__meta">
                    {metroMinutes && (
                      <span className="deva">
                        चांदनी चौक मेट्रो से {toDevanagariNumber(metroMinutes)} मिनट पैदल{' · '}
                      </span>
                    )}
                    {LAL_MANDIR.nearestMetro}
                    {LAL_MANDIR.walkingFromMetro ? `, ${LAL_MANDIR.walkingFromMetro}` : ''}
                  </p>
                )}
              </div>
            )}

            <div className="hero__cta">
              <Link to="/temples" className="btn-saffron">
                <span className="deva">सभी १२ मंदिर देखें</span>
              </Link>
              {LAL_MANDIR.googleMapsUrl && (
                <a
                  href={LAL_MANDIR.googleMapsUrl}
                  className="btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="deva">दिशा-निर्देश</span>
                </a>
              )}
            </div>
          </div>

          <figure className="hero__media">
            <img
              src={HERO_IMAGE}
              width="1440"
              height="1017"
              alt="श्री दिगम्बर जैन लाल मंदिर की तीन लाल बलुआ पत्थर की शिखरें, चांदनी चौक"
              fetchPriority="high"
              decoding="async"
            />
            <span className="hero__frame" aria-hidden="true" />
            <figcaption className="hero__cap deva">{LAL_MANDIR.nameHi}, चांदनी चौक</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
