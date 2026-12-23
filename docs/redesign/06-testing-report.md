# 06 · Testing report

All figures below were measured by Playwright against a production build
(`npm run build` → `vite preview`), not estimated. The scripts are throwaway
harnesses; what they measured is recorded here.

**Routes tested (10):** `/`, `/temples`, `/temples/lal-mandir`, `/history`,
`/birds-hospital`, `/dharamshala`, `/schools`, `/library`, `/donate`, `/nope-404`

---

## 1 · Responsive — 9 widths × 10 routes

Widths: **320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px**.
Each combination was checked for horizontal overflow, clipped text, and
interactive targets below 24 px (WCAG 2.2 AA 2.5.8).

| Pass | Combinations with problems |
|---|---|
| First run | 36 of 90 |
| After the first round of fixes | 18 of 90 |
| **Final** | **0 of 90** |

```
  320px  clean: 10/10      1024px  clean: 10/10
  375px  clean: 10/10      1280px  clean: 10/10
  390px  clean: 10/10      1440px  clean: 10/10
  430px  clean: 10/10      1920px  clean: 10/10
  768px  clean: 10/10
  route/width combinations with problems: 0 of 90
```

### What the failures actually were

**Horizontal overflow at 320 px.** `/schools` ran 40 px wide and `/temples`
20 px. Found by hiding subtrees one at a time until `scrollWidth` dropped. The
cause in every case was `repeat(auto-fill, minmax(320px, 1fr))`: such a track
cannot shrink below 320 px, so inside a 280 px content column it simply
overflows. Fixed with `minmax(min(320px, 100%), 1fr)` in `PhotoGallery`,
`TemplesPage`, `TempleDetailPage` and `DonatePage`. The trail itinerary had
the same shape in flexbox — `flex-shrink: 0; min-width: 68px` — and was
changed to shrink.

**Targets below 24 px.** The "All Temples" back control was a 92 × 16 hit
area; the birds-hospital donate link 187 × 23; the metro map marker 22 × 22
(set by Leaflet's `iconSize`, not CSS, so no stylesheet change would have
reached it). All now clear 24 px, and the two controls clear 44.

Leaflet's attribution links render at 15 px. They are required for
OpenStreetMap licence compliance and cannot be removed, so they are padded to
a real hit area instead. This is the one place on the site where a target is
smaller than the rest of the interface, and it is noted rather than hidden.

**The mantra player on phones.** Below 768 px the floating pill and the chat
launcher both sat over a 390 px column, and the pill landed squarely on the
darshan card — the one thing a visitor opens the homepage to read. First
assumed to be a screenshot artifact, since fixed elements position oddly in
tall clipped captures; re-checked at a true 390 × 844 viewport and it was
real. The player now sits in normal flow at the end of the page on phones and
floats only on desktop.

---

## 2 · Hindi rendering

Checked across all widths, since Devanagari breaks differently from Latin.

- **Font coverage.** Both families carry Devanagari *and* Latin, so no string
  falls back mid-sentence. The previous site set Hindi headings in Cinzel,
  which has no Devanagari glyphs at all.
- **No tracked-out Devanagari.** `letter-spacing` separates matras and the
  second half of conjuncts from their base glyph. A global `.deva` reset
  clears letter-spacing, text-transform and font-variant, because `.deva` is
  routinely nested inside tracked, uppercased Latin labels.
- **No mid-word breaks** observed at any width.
- **Numerals.** Devanagari digits are used for counts and ordinals only. Years
  and clock times stay in Western digits: ९ and ६ are near identical in Tiro
  at label sizes, and a misread darshan time is a factual error, not a
  cosmetic one. This was caught by reading a rendered screenshot, confirming
  the source bytes were correct, and concluding the typeface — not the data —
  was the problem.

---

## 3 · Text legibility

Count of text nodes rendering below 14 px, per page:

| Page | Before | After |
|---|---|---|
| `/` | 101 | 57 |
| `/temples` | 75 | 43 |
| `/history` | 38 | 31 |
| `/birds-hospital` | 63 | 37 |
| `/dharamshala` | 53 | 35 |
| `/donate` | 68 | 50 |
| `/library` | 32 | 31 |

The smallest text on the site was **8.8 px**; it is now **12 px**, and the
only things at 12 px are map-pin numerals. Darshan timings were 9.6 px and
are now set at the display scale. The remaining sub-14 px nodes are small-caps
labels and metadata at 12–13.9 px, which is a deliberate hierarchy choice
rather than an oversight.

---

## 4 · Keyboard and focus

| Check | Result |
|---|---|
| Skip link is the first tab stop | **10 of 10 routes** |
| Tab order from page load | skip-link → nav brand → nav links → … |
| Focusable elements with a visible focus indicator (homepage) | **40 of 40** |
| Keyboard traps | none found |

The one failure was the chat input, which set `outline: none` and signalled
focus only by changing its border colour — not a visible indicator for someone
who cannot distinguish the hue. Its placeholder was also `#aaa` on `#FAFAFA`,
about 2.3:1. Both fixed.

The skip link was moved from `left: -9999px` to the clip-rect pattern so it is
reachable and announced properly.

---

## 5 · Links

| Check | Result |
|---|---|
| Unique internal links | 23, all resolving to real routes |
| Broken internal links | 0 |
| External links | 5 |
| `target="_blank"` without `rel="noopener"` | 0 |

Three links were initially reported broken; the checker was stripping `#`
fragments but not `?` query strings, so `/donate?cause=birds` looked like an
unknown route. The checker was wrong, not the links.

External destinations are limited to Google Maps, OpenStreetMap, Leaflet and
the published hospital telephone number.

---

## 6 · Images

| Page | Images failing to load |
|---|---|
| `/`, `/birds-hospital`, `/dharamshala`, `/schools`, `/donate`, `/library`, `/temples/lal-mandir`, `/nope-404` | 0 |
| `/temples`, `/history` | OpenStreetMap tiles only |

Every image served by the site itself loads. The unloaded items on `/temples`
and `/history` are `a/b/c.tile.openstreetmap.org` tiles, which this container's
network policy blocks — verified by listing the failing URLs, not assumed.

Four site images on `/history` also report as unloaded after a full scroll.
They sit inside `display: none` tabs with 0 × 0 boxes, which is lazy loading
working correctly: they load when their tab is opened.

One screenshot artifact is worth recording, because it wasted time: lazily
loaded images appear unloaded in a full-page capture unless the page is
scrolled through first. Every capture in `screenshots/after/` scrolls the full
document height in 400–500 px steps before the shutter.

---

## 7 · Build, lint and tests

| Check | Result |
|---|---|
| `npm install` | clean |
| `npm run build` | **passes** (~1.0 s), re-run throughout |
| `npx eslint src` — baseline (`baseline-before-redesign`) | 24 problems (23 errors, 1 warning) |
| `npx eslint src` — now | **17 problems (16 errors, 1 warning)** |
| Test suite | none exists in this project |

The baseline count was confirmed by stashing the redesign rather than assumed.
The 17 remaining are pre-existing and chiefly unused `React` default imports
under the new JSX transform. No error was introduced by the redesign.

One regression was caught and fixed during this work: staging the hero
backdrops first used a `setState` inside an effect watching the same value,
which `react-hooks` flags as a cascading render. Rewritten as a high-water
mark advanced in the interval itself; the count went back to 17.

---

## 8 · What was not tested

- **The live production site.** `jain-mandir.vercel.app` is blocked by this
  container's network policy, so every measurement above is against a local
  production build of this branch.
- **Real screen readers.** The checks here are structural — landmarks,
  headings, `aria-current`, focus order, visible indicators. No VoiceOver,
  NVDA or TalkBack pass was possible, and these do not substitute for one.
- **Real devices.** Emulated viewports only. Touch behaviour, Devanagari
  shaping in Safari and Samsung Internet, and actual network conditions in
  Delhi remain unverified.
- **Lighthouse.** Not installed in this container; page weight and request
  counts were measured directly instead.
