import { HISTORY_HERO_STATS, STORY_ACTS } from '../../data/historyChronicle';

// The framed photograph is Lal Mandir's own sanctum — the same authentic
// image Act I opens with, pulled from the chronicle rather than re-imported.
const LAL_MANDIR_PHOTO = STORY_ACTS[0].photo;

export default function HistoryHero() {
  return (
    <section
      className="border-b-[3px]"
      style={{
        background: 'var(--surface-dark)',
        borderBottomColor: 'var(--c-gold)',
        padding: 'clamp(3rem, 6vw, 5rem) 0 clamp(3rem, 5vw, 4.5rem)',
      }}
    >
      <div className="container-heritage">
        <div className="history-hero__grid">

          {/* Left — eyebrow, title, intro, stats */}
          <div>
            <span
              className="block"
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--c-gold-light)',
                marginBottom: '1rem',
              }}
            >
              <span className="deva">शाहजहाँनाबाद का अभिलेख</span> · Shahjahanabad Archival Record
            </span>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.1rem)',
                color: 'hsl(var(--ivory))',
                lineHeight: 1.15,
                marginBottom: '0.6rem',
                textWrap: 'balance',
              }}
              className="deva"
            >
              पुरानी दिल्ली के ऐतिहासिक जैन मंदिर
            </h1>

            <p
              style={{
                fontSize: '1rem',
                letterSpacing: '0.04em',
                color: 'var(--c-gold-light)',
                marginBottom: '1.4rem',
              }}
            >
              Historic Jain Temples of Old Delhi
            </p>

            <p
              style={{
                fontSize: '1.02rem',
                color: 'rgba(255,249,239,0.80)',
                lineHeight: 1.85,
                marginBottom: '2.25rem',
                maxWidth: '34rem',
              }}
            >
              Twelve temples stand under the Shri Digambar Jain Panchayat, Old Delhi — from idols
              consecrated in 1491 to a sanctum raised back above the street in the 1990s. Their
              record runs unbroken through the gates of Shahjahanabad, the first shikhara permitted
              under Mughal rule, the building of Connaught Place, and Partition.
            </p>

            <div className="history-hero__stats">
              {HISTORY_HERO_STATS.map(({ value, label }) => (
                <div
                  key={label}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(181, 139, 57,0.38)',
                    borderRadius: 'var(--radius)',
                    padding: '1rem 1.15rem',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.75rem',
                      color: 'var(--c-gold-light)',
                      lineHeight: 1,
                    }}
                  >
                    {value}
                  </p>
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: 'rgba(255,249,239,0.72)',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      marginTop: '0.45rem',
                      lineHeight: 1.4,
                    }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — gold-framed archival photograph */}
          <figure
            style={{
              margin: 0,
              border: '1px solid rgba(181, 139, 57,0.45)',
              borderRadius: 'var(--radius)',
              padding: '0.6rem',
              background: 'rgba(255,255,255,0.03)',
              boxShadow: '0 18px 48px rgba(0,0,0,0.42)',
            }}
          >
            <img
              src={LAL_MANDIR_PHOTO.src}
              alt={LAL_MANDIR_PHOTO.alt}
              className="history-hero__photo"
            />
            <figcaption
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--c-gold-light)',
                textAlign: 'center',
                marginTop: '0.75rem',
                paddingBottom: '0.2rem',
              }}
            >
              Lal Mandir • 1656 CE • Chandni Chowk
            </figcaption>
          </figure>

        </div>
      </div>
    </section>
  );
}
