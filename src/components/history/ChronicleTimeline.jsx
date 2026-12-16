import { Link } from 'react-router-dom';
import { CHRONOLOGICAL_TIMELINE } from '../../data/historyChronicle';
import { ERA_META } from './templeLookup';

// Milestones keep their chronological order but are banded by era, so each
// chapter of the storyline above has a matching stretch of the timeline.
const bandMilestones = () =>
  CHRONOLOGICAL_TIMELINE.reduce((bands, milestone) => {
    const last = bands[bands.length - 1];
    if (last && last.eraGroup === milestone.eraGroup) last.milestones.push(milestone);
    else bands.push({ eraGroup: milestone.eraGroup, milestones: [milestone] });
    return bands;
  }, []);

export default function ChronicleTimeline() {
  const bands = bandMilestones();

  return (
    <section style={{ backgroundColor: 'hsl(var(--charcoal))', padding: '5rem 0' }}>
      <div className="container-heritage">
        <span
          style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'hsl(var(--saffron))',
            display: 'block',
            marginBottom: '0.6rem',
          }}
        >
          Chronological Timeline
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
            color: 'hsl(var(--ivory))',
            marginBottom: '0.6rem',
          }}
        >
          Sixteen Milestones, 1491 to the Present
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.45)', marginBottom: '3rem' }}>
          Every milestone links to the temple it belongs to.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {bands.map((band) => {
            const era = ERA_META[band.eraGroup];
            return (
              <div key={band.eraGroup}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.75rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: era.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
                    {era.label}
                  </span>
                </div>

                <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>
                  <div style={{ position: 'absolute', left: '10px', top: 0, bottom: 0, width: '2px', backgroundColor: era.color, opacity: 0.45 }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {band.milestones.map((m) => (
                      <div key={`${m.year}-${m.title}`} style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-2.5rem', top: '5px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'hsl(var(--charcoal))', border: `2px solid ${era.color}` }} />
                        <p style={{ fontSize: '0.76rem', fontWeight: 700, color: 'hsl(var(--saffron))', letterSpacing: '0.06em', marginBottom: '0.3rem' }}>
                          {m.year}
                        </p>
                        <h3 style={{ fontSize: '1rem', color: 'hsl(var(--ivory))', marginBottom: '0.45rem' }}>{m.title}</h3>
                        <p style={{ fontSize: '0.89rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: '0.5rem', maxWidth: '680px' }}>
                          {m.description}
                        </p>
                        <Link
                          to={`/temples/${m.templeSlug}#history`}
                          style={{ fontSize: '0.78rem', fontWeight: 600, color: 'hsl(var(--saffron))', textDecoration: 'none' }}
                        >
                          {m.templeName} →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
