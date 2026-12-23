# Phase 2 — Audit of the existing website

**Method.** The live URL is blocked by this container's network policy, so I
built the repository (`npm run build`, clean — no errors) and served it with
`vite preview`, then drove it with Playwright 1.63 + Chromium. Every number
below is measured, not estimated.

**Recoverable baseline preserved:** git tag `baseline-before-redesign` →
commit `7f6aaf3`. Restore at any time with
`git checkout baseline-before-redesign`.

**Screenshots captured:** 9 routes × 3 viewports (1440 / 768 / 390), full-page.

---

## Verdict in one paragraph

The *content* is the best thing here and it is genuinely impressive — twelve
temples with establishment dates, darshan timings, metro distances, a mapped
walking trail with real distances, a researched history chronicle, the Birds
Hospital story. That research is the asset. The *presentation* is working
against it: a full-screen splash gate hides everything on arrival, the brand
on screen is "Heritage Connect" rather than the institution's real name, the
palette is saffron (Hindu-coded) rather than the Lal Mandir's own red
sandstone, the display typeface has no Devanagari at all, darshan timings are
set at 9.6px, and the homepage ships 6.78 MB.

---

## 1. The blocking issue: the splash gate

`src/components/NamokarPlayer.jsx` renders a full-viewport `role="dialog"`
over **every route, on every page load**, with `document.body.overflow =
'hidden'`. It shows "Heritage Connect / Begin Darshan 🙏" and nothing else.

This is why the Home, Temples and History screenshots all look identical —
they are all the gate, not three heroes.

Why this has to go, concretely:

- **Every deep link is blocked.** Someone sent `/donate` or `/temples` sees a
  splash screen, not what they came for.
- **It is not dismissible except by the one button.** No Escape, no close
  control, no focus trap, and focus is never moved into the dialog — so a
  keyboard or screen-reader user is stranded behind it.
- **It starts audio.** Your own Phase 8 brief says "avoid automatically
  playing audio." It is technically gesture-gated, but the button says "Begin
  Darshan", not "Enter with sound" — the user is not consenting to audio.
- **It is not remembered.** `entered` is component state, so a hard refresh
  re-gates you. (The *pause* preference persists; the gate does not.)
- **It costs you the first 2 seconds of every visit** and contributes a
  second `<h1>` to every page.

The Namokar Mantra is worth keeping. It should be an *offer*, not a *toll gate*.

## 2. Identity

| On screen now | Should be |
|---|---|
| "Heritage Connect" (navbar wordmark) | श्री दिगम्बर जैन लाल मंदिर / the Panchayat |
| "Heritage Connect Delhi" (footer) | प्राचीन श्री अग्रवाल दिगम्बर जैन पंचायत (रजि.), धर्मपुरा, दिल्ली-06 |
| "Panchayat • Old Delhi" (10px) | the registered name, legibly |
| `<title>jain-mandir</title>` | the temple's name |

"Heritage Connect" reads like a heritage-tech startup. The official names you
gave me appear **nowhere in the UI chrome** — the full Panchayat name appears
nowhere in the codebase at all. For a registered religious institution this is
the single biggest credibility gap.

## 3. Language — Hindi is effectively absent

4,993 Devanagari characters exist in the codebase, but **94% of them sit in
data files** (`temples.js`, `ChatWidget.jsx`, `historyChronicle.ts`). The
interface itself — navigation, buttons, headings, body copy, labels, footer —
is English-only.

Worse: `<html lang="en">` is hardcoded, so every Devanagari string on the page
is announced by screen readers with an English voice.

And the display face, **Cinzel, contains no Devanagari glyphs at all** — it is
a Roman inscriptional capital. Every Hindi heading silently falls back to the
browser's default sans. You get Trajan column capitals next to a system
Devanagari fallback.

## 4. Colour and cultural fit

Current palette is built on `--saffron: 28 95% 53%` (#F97316-ish) with gold
accents. Two problems:

- **Saffron reads as Hindu-coded.** Jain institutional colour in North India
  leans deep red / maroon / ivory.
- **The temple is literally called Lal Mandir — the Red Temple.** Its red
  sandstone is the single most recognisable thing about it. The site does not
  use that colour anywhere. Your proposed maroon/temple-red palette is not an
  arbitrary preference; it is the building.

Also: the swastika is used as a decorative roundel motif in `AboutSection`.
It is a legitimate and important Jain symbol, but your Phase 9 rule says not
to use sacred symbols as casual decoration, and the roundel it sits in is a
thin empty circle that reads as unfinished.

## 5. Typography and hierarchy

- Cinzel (display) + Outfit (body). Cinzel is all-caps Roman — elegant, but
  European-classical and Devanagari-less.
- **38 separate text nodes below 14px on the homepage alone.**
- **Darshan timings and their labels are set at 9.6px.** This is the exact
  information your brief says must be large and readable for elderly
  visitors. It is currently the smallest text on the site.
- Headings skip levels and there are **two `<h1>`s on every page** (gate + page).
- No skip link.

## 6. Layout and rhythm

Every content section is the same shape: centred eyebrow → centred heading →
centred 580px subtitle → grid → centred button, with uniform `6rem` padding.
Four sections in a row do this on the homepage. It is the most recognisable
"generated layout" pattern there is, and it flattens the difference between a
370-year-old temple trail and a list of services.

Specific layout faults:

- Temple cards have ragged heights (middle card taller than its neighbours).
- Card metadata strip sits *above* the temple's name — you read "1656 CE
  / 6:00 AM / 5 minute walk" before you learn which temple it is.
- `/history` is **12,750px tall on desktop, 19,935px on mobile**, mostly
  unbroken paragraph text in a narrow column.
- The homepage shows 3 of 12 temples; "Beyond the Temples" uses 🏛️ and 📜
  emoji as section icons.
- Buttons are uppercase + letter-spaced + gradient + sheen-sweep + drop
  shadow — four effects where one would do.

## 7. What is genuinely good (keep it)

- **No horizontal overflow at any of 390 / 768 / 1440.** The responsive work
  is solid.
- Landmarks are correct (`main`, `nav`, `header`, `footer`, one each).
- Every `<img>` has an `alt` attribute.
- The nav already has a light/dark treatment with a non-colour active
  indicator (underline), which is a thoughtful a11y detail.
- `panchayat-config.js` refuses to invent phone numbers or bank details and
  marks them `pending_verification`. That is exactly right and I will not
  touch it.
- `TemplesHero` deliberately excludes the 5 temples without verified photos
  rather than showing a wrong one.
- The trail map with real walking distances is a genuinely original feature.

## 8. Performance — measured

| Metric | Value |
|---|---|
| Homepage transfer | **6.78 MB** |
| `dist/` total | **95 MB** |
| Images in build | 196 files, **82 MB** |
| JS bundle | 684 kB (204 kB gzip), single chunk, no code splitting |
| Images with `loading="lazy"` | **0 of 38** on `/temples` |
| Images with width/height | **0** → cumulative layout shift on every page |
| Heaviest single asset | 948 kB JPEG |
| UPI QR code PNG | **872 kB** (should be ~15 kB) |

No `<meta name="description">`. No Open Graph tags. `<title>` is `jain-mandir`.

## 9. Keep / improve / redesign / remove

**Keep as-is**
- All content, data files, temple research, history chronicle
- `panchayat-config.js` placeholder discipline
- Trail map, booking drawer, chat widget logic
- Responsive container approach

**Improve**
- Temple cards (name first, timings legible, equal heights)
- History page (break the text walls, add imagery, cut length)
- Footer (add the real institutional identity, address, contact)
- All images (compress, lazy-load, dimension)

**Redesign**
- Colour system → Lal Mandir red / maroon / ivory
- Typography → Devanagari-capable across both scripts
- Hero (one per page, page-specific, properly cropped)
- Section rhythm (break the centred-stack monotony)
- Header (real institutional identity, bilingual nav)

**Remove**
- The splash gate as a *gate* (keep the mantra as an optional player)
- Emoji used as section iconography
- The button sheen-sweep and gradient stack
- The second `<h1>`

**Add** (only where real content already exists)
- Darshan timings surfaced prominently on the homepage — the data is already
  in `temples.js`
- Bilingual labels throughout
- `<title>`, meta description, OG tags, `lang` switching
