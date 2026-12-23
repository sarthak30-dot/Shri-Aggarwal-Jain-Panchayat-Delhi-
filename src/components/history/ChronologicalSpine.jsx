import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CHRONOLOGICAL_TIMELINE } from '../../data/historyChronicle';
import { ERA_META, FILTER_CATEGORIES, matchesFilter } from './templeLookup';

function MilestoneCard({ milestone, side }) {
  const era = ERA_META[milestone.eraGroup];
  return (
    <Link
      to={`/temples/${milestone.templeSlug}#history`}
      className={`spine-card spine-card--${side}`}
      style={{ borderColor: `${era.colorLight}55` }}
    >
      <p style={{ fontSize: '0.875rem', fontWeight: 700, color: era.colorLight, letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
        {milestone.year}
      </p>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: 'var(--c-ivory)', lineHeight: 1.3, marginBottom: '0.5rem' }}>
        {milestone.title}
      </h3>
      <p style={{ fontSize: '0.95rem', color: 'rgba(255,249,239,0.82)', lineHeight: 1.7, marginBottom: '0.6rem' }}>
        {milestone.description}
      </p>
      <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--c-gold-light)' }}>
        {milestone.templeName} →
      </p>
    </Link>
  );
}

export default function ChronologicalSpine() {
  const [activeFilter, setActiveFilter] = useState('all');
  const milestones = CHRONOLOGICAL_TIMELINE.filter((m) => matchesFilter(m.eraGroup, activeFilter));

  return (
    <section style={{ backgroundColor: 'var(--surface-dark)', padding: '5rem 0' }}>
      <div className="container-heritage">

        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--c-gold-light)',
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
          1491 to the Present
        </h2>
        <p style={{ fontSize: '0.95rem', color: 'rgba(255,249,239,0.75)', marginBottom: '2.25rem' }}>
          Select any milestone to read the full archival record of the temple it belongs to.
        </p>

        {/* Era filter pills — same categories as the map below */}
        <div className="spine__pills" role="tablist" aria-label="Filter the timeline by era">
          {FILTER_CATEGORIES.map((f) => {
            const active = f.id === activeFilter;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(f.id)}
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: active ? 'hsl(var(--charcoal))' : 'hsl(var(--gold))',
                  backgroundColor: active ? 'hsl(var(--gold))' : 'transparent',
                  border: '1.5px solid hsl(var(--gold))',
                  borderRadius: '24px',
                  padding: '0.45rem 1.05rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'background-color 0.25s, color 0.25s',
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {milestones.length ? (
          <div className="spine">
            <div className="spine__line" aria-hidden="true" />
            {milestones.map((m, i) => (
              <div key={`${m.year}-${m.title}`} className="spine__row">
                <div className="spine__side spine__side--left">
                  {i % 2 === 0 && <MilestoneCard milestone={m} side="left" />}
                </div>

                <div className="spine__dot-col">
                  <span className="spine__dot" style={{ borderColor: ERA_META[m.eraGroup].colorLight }} />
                </div>

                <div className="spine__side spine__side--right">
                  {i % 2 === 1 && <MilestoneCard milestone={m} side="right" />}
                </div>

                {/* Mobile collapses to a single column — every card renders
                    here regardless of parity, and the two desktop sides
                    above are hidden instead (see index.css). */}
                <div className="spine__mobile-card">
                  <MilestoneCard milestone={m} side="mobile" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,249,239,0.75)', padding: '2rem 0' }}>
            No milestones in this era band.
          </p>
        )}
      </div>
    </section>
  );
}
