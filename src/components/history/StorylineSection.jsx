import { useCallback, useEffect, useRef, useState } from 'react';
import { STORY_ACTS } from '../../data/historyChronicle';
import TempleChip from './TempleChip';
import { ERA_META, templeName } from './templeLookup';

export default function StorylineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);

  // A card counts as "active" only while it crosses the middle band of the
  // viewport. The symmetrical rootMargin collapses the observer's root to a
  // thin strip at centre-screen, so exactly one act is current at a time —
  // no intersectionRatio arithmetic, and no flicker between neighbours.
  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = cards.indexOf(entry.target);
          if (index !== -1) setActiveIndex(index);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const goToAct = useCallback((index) => {
    const card = cardRefs.current[index];
    if (!card) return;
    setActiveIndex(index);
    const top = card.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  const activeAct = STORY_ACTS[activeIndex];

  return (
    <section style={{ backgroundColor: 'hsl(var(--cream))', padding: '4.5rem 0 5rem' }}>
      <div className="container-heritage">

        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#8A6420',
            display: 'block',
            marginBottom: '0.6rem',
          }}
        >
          The Chronicle
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
            color: 'hsl(var(--charcoal))',
            marginBottom: '0.6rem',
          }}
        >
          Five Chapters, Twelve Temples
        </h2>
        <p style={{ fontSize: '0.95rem', color: '#6B5547', lineHeight: 1.7, maxWidth: '40rem', marginBottom: '1.75rem' }}>
          One continuous account, following each shrine through the chapter in which it was
          founded, rebuilt, or rescued.
        </p>

        {/* Quick-jump pills */}
        <div className="storyline__pills" role="tablist" aria-label="Jump to a chapter">
          {STORY_ACTS.map((act, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={act.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goToAct(i)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: active ? '#fff' : ERA_META[act.eraGroup].color,
                  backgroundColor: active ? ERA_META[act.eraGroup].color : 'transparent',
                  border: `1.5px solid ${ERA_META[act.eraGroup].color}`,
                  borderRadius: '20px',
                  padding: '0.4rem 1rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'background-color 0.25s, color 0.25s',
                }}
              >
                {act.actLabel}
              </button>
            );
          })}
        </div>

        <div className="storyline__grid">

          {/* Left — the continuous act cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {STORY_ACTS.map((act, i) => {
              const era = ERA_META[act.eraGroup];
              const active = i === activeIndex;
              return (
                <article
                  key={act.id}
                  id={act.id}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className="heritage-card"
                  style={{
                    padding: '1.9rem 2rem',
                    borderLeft: `3px solid ${active ? era.color : 'transparent'}`,
                    transition: 'border-color 0.35s, box-shadow 0.35s',
                    scrollMarginTop: '7rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: era.color }}>
                      {act.actLabel}
                    </span>
                    <span style={{ width: '16px', height: '1px', backgroundColor: 'rgba(0,0,0,0.18)' }} />
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#8A6420',
                        backgroundColor: 'rgba(181, 139, 57,0.1)',
                        border: '1px solid rgba(181, 139, 57,0.25)',
                        borderRadius: '4px',
                        padding: '0.16rem 0.5rem',
                      }}
                    >
                      {act.era}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
                      color: 'hsl(var(--charcoal))',
                      lineHeight: 1.25,
                      marginBottom: '1.1rem',
                    }}
                  >
                    {act.title}
                  </h3>

                  {/* Shown only below the storyline's two-column breakpoint,
                      where the sticky frame is dropped. */}
                  <div className="storyline__card-photo">
                    <img src={act.photo.src} alt={act.photo.alt} loading="lazy" />
                    <p style={{ fontSize: '0.875rem', color: 'var(--c-muted)', marginTop: '0.5rem', lineHeight: 1.45 }}>
                      {act.photo.caption}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', marginBottom: '1.4rem' }}>
                    {act.narrative.map((para, p) => (
                      <p key={p} style={{ fontSize: '1rem', color: '#4A4A4A', lineHeight: 1.85 }}>
                        {para}
                      </p>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {act.templesLinked.map((slug) => <TempleChip key={slug} slug={slug} />)}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right — sticky archival frame, crossfading to the active act */}
          <aside className="storyline__frame-col">
            <div
              style={{
                border: '1px solid rgba(181, 139, 57,0.5)',
                borderRadius: '12px',
                padding: '0.65rem',
                backgroundColor: 'var(--surface-dark)',
                boxShadow: '0 16px 44px rgba(0,0,0,0.22)',
              }}
            >
              <div className="storyline__frame-stage">
                {STORY_ACTS.map((act, i) => (
                  <img
                    key={act.id}
                    src={act.photo.src}
                    alt={act.photo.alt}
                    aria-hidden={i !== activeIndex}
                    className="storyline__frame-img"
                    style={{ opacity: i === activeIndex ? 1 : 0 }}
            loading="lazy"
            decoding="async"
          />
                ))}
              </div>

              <div style={{ padding: '0.9rem 0.55rem 0.4rem' }}>
                <p
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'hsl(var(--gold))',
                    marginBottom: '0.4rem',
                  }}
                >
                  {activeAct.actLabel} • {activeAct.era}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    color: 'hsl(var(--ivory))',
                    lineHeight: 1.35,
                    marginBottom: '0.35rem',
                  }}
                >
                  {templeName(activeAct.photo.temple)}
                </p>
                <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.55 }}>
                  {activeAct.photo.caption}
                </p>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  <button
                    type="button"
                    onClick={() => goToAct(Math.max(0, activeIndex - 1))}
                    disabled={activeIndex === 0}
                    className="storyline__nav-btn"
                    style={{ opacity: activeIndex === 0 ? 0.35 : 1 }}
                  >
                    ← Prev Act
                  </button>
                  <button
                    type="button"
                    onClick={() => goToAct(Math.min(STORY_ACTS.length - 1, activeIndex + 1))}
                    disabled={activeIndex === STORY_ACTS.length - 1}
                    className="storyline__nav-btn"
                    style={{ opacity: activeIndex === STORY_ACTS.length - 1 ? 0.35 : 1 }}
                  >
                    Next Act →
                  </button>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}
