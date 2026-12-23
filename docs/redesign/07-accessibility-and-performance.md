# 07 · Accessibility and performance report

Target: **WCAG 2.2 AA**. Measured against a local production build.

---

## Part A — Accessibility

### A1 · Contrast

Every text node on 10 routes was walked, its effective background composited
down through every translucent layer, and the ratio computed.

| Pass | Unique failures |
|---|---|
| Baseline | **136** |
| Final | **4**, all verified false positives |

The four remaining are card titles sitting on a photograph with a sibling
scrim element. The checker reads the element's own background and sees white
on `#f4f4f5`; it cannot see the scrim, because the scrim is a sibling rather
than an ancestor. Rather than argue with the tool, the real painted pixels
behind one such title were sampled: **mean 9.81:1, worst-case lightest pixel
8.79:1**, against a requirement of 3.0 for text at that size. The scrim was
also deepened (`rgba(36,26,20,0.88)` at the base, reaching to 30%) because
the original left the lowest band at about 1.1:1.

Two bugs in my own checker are worth recording, because both produced
confident wrong answers:

1. It began the background walk at `el.parentElement`, so any element with
   its own background was measured against the wrong colour.
2. It composited alpha layers while walking *up* the tree, which is the wrong
   order. This produced a phantom "gold on gold at 1.02:1" that did not exist.

Rewritten to collect all layers first, then composite down onto white.

### A2 · Real contrast failures found and fixed

| Where | Was | Now |
|---|---|---|
| History timeline body text | 1.01:1 — text in the colour of its own background | 6.85–7.77:1 |
| History timeline headings | 1.19:1 | 6.35–9.03:1 |
| Temple red on the dark band | 2.09:1 | 7.76:1 (gold-light) |
| Dharamshala card titles over photo | ~1.1:1 at the base of the scrim | 8.79:1 worst pixel |
| Gold small caps on the sand band | 3.93:1 | 5.52:1 |
| Chat input placeholder | ~2.3:1 | passes |
| School type pills | red/blue/green on near-white | 8.20 / 6.21 / 11.69:1 |

The timeline failure was **pre-existing**, not introduced here — confirmed
with `git show baseline-before-redesign:…`, which set the section background
and the heading to the same `hsl(var(--charcoal))`.

### A3 · Structure, keyboard and motion

| Criterion | Status |
|---|---|
| 1.3.1 Info and relationships | Landmarks, one `<h1>` per page (was two), real heading order |
| 1.4.1 Use of colour | Active nav carries underline + `aria-current`, not colour alone |
| 1.4.3 Contrast (minimum) | See A1 |
| 1.4.4 Resize text | Fluid `clamp()` scale; no fixed-px layout text |
| 2.1.1 Keyboard | All interactive elements reachable; no traps found |
| 2.4.1 Bypass blocks | Skip link, first tab stop on all 10 routes |
| 2.4.7 Focus visible | 40 of 40 focusable elements on the homepage |
| 2.5.8 Target size (minimum) | 0 targets below 24 px across 90 route/width combinations |
| 3.1.1 Language of page | `<html lang="hi">` (was `en`, on a site now Hindi-first) |
| 2.3.3 Animation from interactions | `prefers-reduced-motion` honoured throughout |

### A4 · Specifically for elderly devotees

The brief asked for this explicitly, and it drove several decisions:

- **17 px body floor** (`--step-0`), with darshan timings set at display scale.
  They were 9.6 px.
- **48 px tap targets** — double the WCAG minimum.
- **The splash gate is gone.** A full-viewport `role="dialog"` stood over
  every route and locked body scroll. A visitor who wanted the darshan timing
  had to understand and dismiss a modal first. The mantra is now an opt-in
  player, which also satisfies the brief's "no automatically playing audio".
- **No moving text**, no carousel that advances what you are reading, no
  hover-dependent content.
- **Timings are stated plainly**, in a card of their own, in Hindi, with
  Western digits for the clock.

### A5 · Not verified

No screen-reader pass (VoiceOver, NVDA, TalkBack) was possible in this
container. The checks above are structural. They do not substitute for
testing with an actual assistive-technology user, and for a site serving
elderly devotees that gap is worth closing before launch.

---

## Part B — Performance

### B1 · Page weight

Baseline and redesign were each built and served, then measured identically
(Playwright, 1440 px, `networkidle`, summing every response body):

| Route | Before | After | Change |
|---|---|---|---|
| `/` | 7.52 MB | **1.55 MB** | −79% |
| `/temples` | 12.72 MB | **2.15 MB** | −83% |
| `/history` | 4.92 MB | **2.85 MB** | −42% |
| `/donate` | 3.09 MB | **1.46 MB** | −53% |

This matters more here than on most sites: the audience is in Chandni Chowk,
largely on phones, often on congested mobile data. 12.7 MB to see a list of
temples is not a design detail.

### B2 · What produced the reduction

**Route-level code splitting.** One 684 kB chunk meant every first-time
visitor downloaded Leaflet and the entire history chronicle before they could
read the darshan timings. The homepage now loads eagerly; the other nine
routes are `lazy()`.

```
  index        323.70 kB   gzip 102.37 kB
  leaflet      148.80 kB   gzip  43.37 kB     only /temples and /history
  HistoryPage   53.41 kB   gzip  14.73 kB
  TempleDetail  48.30 kB   gzip  14.74 kB
  …14 chunks total
```

**Responsive card images.** Temple cards render at about 370 px wide but were
loading the 1200–1600 px originals — roughly ten times the pixels needed. The
same photographs serve the detail pages and the lightbox, so they could not
simply be shrunk; 640 w companions were generated instead and the card offers
both through `srcset`. `src/data/thumbManifest.js` lists only the stems
actually written, so a candidate can never point at a missing file.

**Staged hero backdrops.** The Temples and Birds Hospital heroes had every
backdrop in the DOM from first paint, so the browser fetched all seven — about
1.4 MB — before the visitor had seen the second. Each now mounts the first
time it becomes active. Verified: 1 image at load, 2 after one advance, 3
after two, with exactly one visible throughout.

**Lazy loading.** 0 of 38 homepage images were lazy at baseline. Below-the-fold
images across the site now are; the masthead mark and page heroes stay eager,
since a lazy LCP image is slower, not faster.

**Image optimisation.** Source images 140.3 MB → 75 MB; `dist/` 95 MB → 81 MB.

### B3 · Two things deliberately *not* compressed

**The donation QR codes.** They were 605 kB and 869 kB and looked like obvious
candidates. Rendering them showed they are photographs of printed stickers,
not generated vectors — quantising them risks a code that will not scan.
Greyscale and a resize to 800 px only, no palette reduction: 605 → 288 kB and
869 → 276 kB. A mis-scanned payment code is not an acceptable trade for a few
kilobytes.

**Idol and darshan photographs.** Resized where oversized, never re-toned,
sharpened or recoloured.

### B4 · Not measured

- **Lighthouse / Core Web Vitals.** Not installed in this container. Page
  weight, request counts and chunk sizes were measured directly instead; LCP,
  CLS and INP on real hardware are unknown.
- **Real-world latency.** Measured over localhost.
- **The remaining 75 MB of source images.** Most are gallery originals that
  are never served at full size to a card. Proper build-time responsive
  variants for the galleries, rather than the hand-generated thumbnails used
  here for the cards, is the clearest remaining win.
