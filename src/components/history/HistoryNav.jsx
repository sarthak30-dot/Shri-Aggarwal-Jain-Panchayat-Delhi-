import { useEffect, useRef, useState } from 'react';

// The chronicle runs to roughly 13,000px on desktop and 20,000px on a phone.
// That length is not a fault — it is a genuine archival record of twelve
// temples — but it was previously navigable only by scrolling, with no way to
// tell where you were or to return to a chapter. This strip sits under the
// masthead and tracks the reader's position.
//
// Labels only. No historical claim is made or restated here, and the English
// line is the chapter's own heading, not a paraphrase.
const CHAPTERS = [
  { id: 'storyline',    hi: 'कथा',            en: 'The Chronicle' },
  { id: 'architecture', hi: 'स्थापत्य',         en: 'Architecture' },
  { id: 'craftsmanship',hi: 'शिल्प',           en: 'Craftsmanship' },
  { id: 'timeline',     hi: 'कालक्रम',         en: 'Timeline' },
  { id: 'heritage-map', hi: 'धरोहर मानचित्र',  en: 'Heritage Map' },
];

export default function HistoryNav() {
  const [active, setActive] = useState(null);
  const ratios = useRef(new Map());

  useEffect(() => {
    const sections = CHAPTERS
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    // Whichever chapter occupies most of the viewport wins. Picking the first
    // intersecting section instead makes the indicator jump backwards as a
    // long chapter's tail scrolls past.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.current.set(e.target.id, e.intersectionRatio));
        let best = null;
        let bestRatio = 0;
        ratios.current.forEach((ratio, id) => {
          if (ratio > bestRatio) { bestRatio = ratio; best = id; }
        });
        setActive(bestRatio > 0.02 ? best : null);
      },
      { threshold: [0, 0.02, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="chapter-nav" aria-label="अध्याय · Chapters">
      <div className="container-heritage">
        <ul className="chapter-nav__list">
          {CHAPTERS.map(({ id, hi, en }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="chapter-nav__link"
                aria-current={active === id ? 'true' : undefined}
              >
                <span className="deva chapter-nav__hi">{hi}</span>
                <span className="chapter-nav__en">{en}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
