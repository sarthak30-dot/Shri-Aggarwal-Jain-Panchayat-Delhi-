# 05 · Design system

**Direction:** Concept A, *Lal Patthar* (scored 92/100 in [04-concepts-and-scoring.md](04-concepts-and-scoring.md)).
**Implemented in:** `src/index.css` (tokens at the top of the file), with
`src/lib/institution.js` as the single source of truth for the official names.

The palette is not a preference. Lal Mandir means *the Red Temple*: it is built
of the same red sandstone as the Red Fort it faces across Chandni Chowk. The
site it replaced was built on `--saffron: 28 95% 53%`, a Hindu-coded orange
that appears nowhere on the building. Every colour below is taken from the
institution itself.

---

## 1 · Colour

### Named tokens

| Token | Hex | Role |
|---|---|---|
| `--c-lal` | `#9A2D24` | Lal Mandir sandstone red. Primary action, active indicators. |
| `--c-lal-bright` | `#B2392E` | Hover only. |
| `--c-maroon` | `#5E1A17` | Strong surfaces; headings on light. |
| `--c-maroon-deep` | `#431110` | Darkest surface: masthead strip, footer, dark bands. |
| `--c-gold` | `#B58B39` | Antique gold. Hairlines and small caps. |
| `--c-gold-deep` | `#8A6420` | Gold that clears AA as small text on ivory (5.23:1). |
| `--c-gold-on-sand` | `#6E4F17` | Gold for the sand band, where `--c-gold-deep` is only 3.93:1. |
| `--c-gold-light` | `#D4B16A` | Gold for dark surfaces only (7.76:1 on `--c-maroon-deep`). |
| `--c-ivory` | `#FFF9EF` | Page ground. |
| `--c-ivory-pure` | `#FFFCF7` | Raised surface (cards, masthead). |
| `--c-sand` | `#EADBC4` | Alternating band. |
| `--c-brown` | `#3A241B` | Body text — 11.4:1 on ivory. |
| `--c-ink` | `#241A14` | Headings — 15.3:1 on ivory. |
| `--c-muted` | `#6B5547` | Secondary text — 6.4:1 on ivory. |

### Gold is an accent, never a fill

Gold appears as hairlines, small-caps labels, rules and numerals. It is never
a background, never a gradient, and never a large text fill. Three golds exist
because one cannot clear AA on ivory, on sand and on maroon at once:

```
#B58B39  on #FFF9EF  2.98:1   decorative only — rules, hairlines
#8A6420  on #FFF9EF  5.23:1   small text on ivory
#6E4F17  on #EADBC4  5.52:1   small text on the sand band
#D4B16A  on #431110  7.76:1   text on the dark bands
```

### Legacy tokens

Roughly 150 call sites across the pages use `hsl(var(--saffron))` and friends.
Rather than rewrite each, the HSL triplets were **remapped** to the new palette,
so existing code inherits the redesign:

```css
--saffron:  4.6 62% 37%;   /* was orange #F97316 → now Lal red */
--gold:     40 52% 47%;
--cream:    37 100% 97%;
--charcoal: 22 29% 11%;    /* → ink. TEXT only; dark surfaces use --surface-dark */
--ivory:    38 100% 98%;
```

One trap this leaves, and why `--charcoal` is marked *text only*: it used to
serve as both the body-text colour and the dark-section background. Where both
roles survived in one component the result was text drawn in the colour of the
surface behind it. The history timeline did exactly that at 1.01:1 before it
was caught. New code should use the `--c-*` hex tokens.

### Era colours (the `/history` chronicle)

Five eras must stay distinguishable because the legend depends on it, but one
value cannot serve as text on light, as a fill behind white, *and* as text on
dark. Each era therefore carries two, in `src/components/history/templeLookup.js`:

| Era | `color` (light/fill) | `colorLight` (on dark) |
|---|---|---|
| Imperial camp | `#9E3326` | `#E9A594` |
| Shikhara patrons | `#1F5E38` | `#8FC3A3` |
| Living lanes | `#7A5A1C` | `#D9BC7C` |
| Partition sanctuary | `#4F3F7A` | `#B9ADDC` |
| Living stewardship | `#24536F` | `#9BC0D8` |

Measured 6.1–8.6:1 as text on ivory, 6.4–9.0:1 for white on the fill, and
6.9–7.8:1 as text on the maroon card.

---

## 2 · Typography

Two families, each covering **both Devanagari and Latin**, so nothing falls
back mid-sentence. The previous site set Hindi headings in Cinzel, which
contains no Devanagari glyphs at all — every Hindi heading was silently
rendered by a system font.

| Token | Family | Weights | Used for |
|---|---|---|---|
| `--font-display` | Tiro Devanagari Hindi | 400 regular + italic only | Headings, numerals, wordmark |
| `--font-body` | Mukta | 300–700 | Body, UI, labels |

Tiro has **no bold**. Headings are therefore `font-weight: 400`, and hierarchy
comes from size and space. This is a constraint of the typeface, not an
oversight; it also suits the restraint the Digambar ascetic tradition implies.

### Scale

```
--step--1  0.9rem
--step-0   1.0625rem   17px — the body floor, set for elderly readers
--step-1   1.1875rem
--step-2   clamp(1.2rem,  1.8vw, 1.45rem)
--step-3   clamp(1.5rem,  2.4vw, 1.9rem)
--step-4   clamp(1.9rem,  3.6vw, 2.9rem)
--step-5   clamp(2.4rem,  5.4vw, 4.1rem)
--measure  34rem
```

A legibility floor was applied across the whole codebase, not just new code:
labels ≥ 12.5px, captions ≥ 14px, prose ≥ 15.2px. The audit had found text at
8.8px, and darshan timings — the single most-read fact on the site — at 9.6px.

### Two Devanagari rules that are easy to get wrong

**Never track out Devanagari.** Letter-spacing separates a matra or the second
half of a conjunct from its base glyph. Because `.deva` is routinely nested
inside tracked, uppercased Latin labels and inherits from them, the reset is
global rather than per-call-site:

```css
.deva {
  font-family: var(--font-display);
  letter-spacing: normal;
  text-transform: none;
  font-variant: normal;
}
```

**Years and clock times stay in Western digits.** ९ (9) and ६ (6) are near
identical in Tiro at label sizes. A misread count is harmless; a misread
founding year or darshan time is a factual error the site is putting in front
of a devotee. `toDevanagariNumber()` in `src/lib/institution.js` carries this
restriction in its doc comment, and is used only for counts and list ordinals.

---

## 3 · Space, shape and motion

| Token | Value | Note |
|---|---|---|
| `--section-y` | `clamp(3.5rem, 7vw, 6.5rem)` | Vertical section rhythm |
| `--tap` | `48px` | Interactive target floor |
| `--radius` | `3px` | Near-square. Heavily rounded cards were on the brief's avoid list |
| `--hairline` | `1px solid rgba(181,139,57,0.38)` | The main dividing device |
| `--transition-fast` | `0.22s cubic-bezier(.2,.7,.3,1)` | Hover, focus |
| `--transition-smooth` | `0.45s cubic-bezier(.2,.7,.3,1)` | Section and panel changes |

Motion is limited to opacity and small translations, and every animated
component checks `prefers-reduced-motion`. There is no parallax, no floating
decoration, no sheen sweep, and no moving text. Buttons were rewritten from
gradient + sheen + shadow + translate to a single solid fill.

### Grid

Card grids use `repeat(auto-fill, minmax(min(Npx, 100%), 1fr))`. The `min()`
matters: a bare `minmax(Npx, 1fr)` track cannot shrink below `N`, which pushed
`/temples` 20px and `/schools` 40px past a 320px viewport.

---

## 4 · Components

Defined in `src/index.css`, used across the pages.

| Class | What it is |
|---|---|
| `.site-header` / `.nav-strip` / `.nav-link` | Sticky masthead: maroon utility strip over an ivory nav bar |
| `.hero` / `.darshan-card` | Homepage hero and the today's-darshan panel |
| `.section--ivory` / `--raised` / `--sand` / `--dark` | The four section grounds |
| `.sec-head` + `.label-caps` | Section heading block: eyebrow, h2, standfirst |
| `.facts` / `.fact` | Sand statistics band |
| `.split` / `.pull-quote` | Two-column text-and-image with a quote device |
| `.tindex` | Editorial numbered temple index |
| `.heritage-card` / `.tcard-*` / `.temple-card-placard` | Temple card and its darshan placard |
| `.twoup` / `.svc-card` / `.svc-card--noimg` | Service cards; the `--noimg` variant exists so a card with no verified photograph is not given a borrowed one |
| `.chapter-nav` | Sticky chapter index for the chronicle |
| `.site-footer` | Full registered name, bilingual columns, contact list |
| `.btn-saffron` / `.btn-outline` | Solid and hairline actions |

### Accessibility built into the components

- Skip link is the first focusable element on every route.
- One `<h1>` per page (was two — the splash gate contributed a second).
- Every interactive target ≥ 44px; WCAG 2.2 AA requires 24px.
- Focus is never signalled by colour alone; the active nav tab carries an
  underline and `aria-current` as well as a colour change.
- All 40 focusable elements on the homepage show a visible focus indicator.

---

## 5 · Names are not styled, they are quoted

`src/lib/institution.js` is the only place the official names are written:

```js
PANCHAYAT.fullHi  // प्राचीन श्री अग्रवाल दिगम्बर जैन पंचायत, (रजि.), धर्मपुरा, दिल्ली-06
LAL_MANDIR.fullHi // श्री दिगम्बर जैन लाल मंदिर चांदनी चौक, दिल्ली-06
```

Reproduced exactly as the Panchayat gave them, including the comma inside
`पंचायत, (रजि.)` and the anusvara spelling `चांदनी`. Darshan timings are derived
from `temples.js` rather than duplicated, so they cannot drift. Nothing in the
design system restyles, abbreviates or re-cases these strings.

`src/lib/panchayat-config.js` is deliberately untouched: it holds `null` and
`pending_verification` for the phone, WhatsApp, email, UPI ID and 80G details,
and the footer renders an explicit "संपर्क नंबर पंचायत द्वारा पुष्टि के बाद प्रकाशित
किया जाएगा" note in their place rather than inventing a number.
