# 09 · Summary of changes, and what is still missing

Branch `claude/trusting-carson-ugstl9`, five commits on top of the tag
`baseline-before-redesign`. **Nothing has been pushed or deployed.**

```
378 files changed, 4,242 insertions(+), 1,676 deletions(-)
```

---

## Summary of changes

### Identity

The site did not say whose it was. `<title>` was `jain-mandir`, the site
called itself "Heritage Connect", and the registered name of the Panchayat
appeared nowhere in the codebase. `src/lib/institution.js` now holds both
official names exactly as given, and they appear in the masthead, the footer
and the document title.

### Language

Hindi was effectively absent from the interface: 94% of the Devanagari in the
repository sat in data files, `<html lang="en">`, and Hindi headings were set
in Cinzel — a typeface with no Devanagari glyphs at all. The site is now
Hindi-first: Devanagari leads in navigation, headings and body, English
follows as secondary, `lang="hi"`, and both typefaces carry Devanagari and
Latin so nothing falls back mid-sentence.

### Design direction

Concept A, *Lal Patthar*, 92/100. The previous site was built on an orange
`--saffron` that appears nowhere on the building; Lal Mandir is red sandstone,
the same stone as the Red Fort it faces. Palette, type scale, spacing, radius
and motion are documented in [05-design-system.md](05-design-system.md).

### Structure

The splash gate is gone — it was a full-viewport dialog that locked scroll on
every route. Darshan timings moved from 9.6 px body text to a card of their
own plus a masthead strip. Four identical centred sections became four
distinct grounds. `/history` gained a sticky chapter index. Temple cards were
rebuilt; the index now opens with Lal Mandir.

### Accessibility

136 unique contrast failures → 4, all verified false positives.
Text floor 8.8 px → 12 px, body at 17 px. Skip link first on all ten routes,
40 of 40 focusable elements with a visible indicator, 0 targets under 24 px
across 90 route/width combinations, one `<h1>` per page.
Details in [07-accessibility-and-performance.md](07-accessibility-and-performance.md).

### Performance

| Route | Before | After |
|---|---|---|
| `/` | 7.52 MB | 1.55 MB |
| `/temples` | 12.72 MB | 2.15 MB |
| `/history` | 4.92 MB | 2.85 MB |
| `/donate` | 3.09 MB | 1.46 MB |

Route-level code splitting, responsive card images, staged hero backdrops,
site-wide lazy loading, image optimisation. `dist/` 95 MB → 81 MB.

### Religious and cultural constraints

Every constraint in Phase 9 was treated as binding:

- No religious content was reworded, abbreviated or re-cased.
- Both official names are reproduced exactly, including `पंचायत, (रजि.)`.
- No historical fact, timing or event was invented. Timings derive from
  `temples.js`; nothing was added.
- No symbol from another tradition was introduced. The four section icons are
  architectural and secular, and none is used as a Jain symbol.
- No idol image was altered, re-toned, cropped across a figure or replaced.
  Photographs were resized where oversized and nothing else.
- No AI-generated or stock imagery was added anywhere.
- Sacred symbols are not used as decorative icons.
- No commercial element was added.
- Where a photograph did not exist, the card has no image rather than a
  borrowed one.
- `panchayat-config.js` was left untouched, with its `pending_verification`
  values intact and stated as such in the footer.

---

## Deliverables

| # | Deliverable | Where |
|---|---|---|
| 1 | Plugin installation report | [01-tooling-report.md](01-tooling-report.md) |
| 2 | Audit of the existing site | [02-audit.md](02-audit.md) |
| 3 | Design research links | [03-research.md](03-research.md) — **see limitations** |
| 4 | Five design concepts | [04-concepts-and-scoring.md](04-concepts-and-scoring.md) |
| 5 | Scoring matrix | [04-concepts-and-scoring.md](04-concepts-and-scoring.md) |
| 6 | Three homepage previews | [`previews/index.html`](../../previews/index.html) |
| 7 | Recommended direction + reasoning | [04-concepts-and-scoring.md](04-concepts-and-scoring.md) |
| 8 | Palette and typography system | [05-design-system.md](05-design-system.md) |
| 9 | Redesigned website | the branch itself |
| 10 | Reusable components and tokens | [05-design-system.md](05-design-system.md) §3–4 |
| 11 | Before/after screenshots | [`screenshots/before/`](screenshots/before/), [`screenshots/after/`](screenshots/after/) |
| 12 | Mobile and desktop testing report | [06-testing-report.md](06-testing-report.md) |
| 13 | Accessibility and performance report | [07-accessibility-and-performance.md](07-accessibility-and-performance.md) |
| 14 | Summary of changes | this document |
| 15 | Remaining limitations | below |

Phase 11's three critique rounds are in [08-critique-rounds.md](08-critique-rounds.md).

---

## Remaining limitations

These are the honest gaps. Several are things the brief asked for that I could
not deliver, and they are listed plainly rather than papered over.

### 1 · Phase 1 — no plugins were installed

None of the eight requested tools could be installed. `/plugin install` is a
command the *user* types; `ListPlugins` returned empty; and the MCP hosts for
Refero, 21st.dev and the ui-ux-pro-max marketplace are blocked by this
container's network policy. [01-tooling-report.md](01-tooling-report.md) gives
the exact commands to run locally, with each tool's cost and auth
requirements. Nothing was installed and nothing was paid for.

### 2 · Phase 3 — zero design references were reviewed

**References actually reviewed from the live web: 0.** Awwwards, Behance,
Dribbble, Refero, 21st.dev, Land-book, SiteInspire and One Page Love all
return `403` through this container's proxy. The brief asked for 50–100
references *and* said never to fabricate research or references. Those two
instructions collide here, and I followed the second. There is no list of
fifty plausible-looking URLs in this repository, because I did not open fifty
pages. [03-research.md](03-research.md) explains the reasoning.

### 3 · The live site was never seen

`jain-mandir.vercel.app` is blocked from this container. Every "before"
measurement and screenshot is from a local production build of the baseline
commit, not the deployed site. If production has drifted from this branch's
baseline, the comparison is to the repository, not to what visitors see.

### 4 · No screen-reader or real-device testing

Structural checks only. No VoiceOver, NVDA or TalkBack pass; no physical
phone; no verification of Devanagari shaping in Safari or Samsung Internet.
For a site whose stated audience includes elderly devotees, this is the gap
I would close first.

### 5 · Five routes did not get the full treatment

`/library`, `/donate`, `/schools`, `/temples/lal-mandir` and `/nope-404`
received palette, contrast, legibility and responsive fixes, but not the
Hindi-first editorial rework the homepage and `/temples` got. `/schools` still
has an empty right half in its hero.

### 6 · No events or announcements section exists

Phase 7 asked for one. The audit found no event data anywhere in the
repository, and Phase 9 forbids inventing event information. So none was
built. When the Panchayat supplies real dates, the section can be added
against `section--sand` and the existing card components.

### 7 · Contact details are still unpublished

`panchayat-config.js` holds `null` and `pending_verification` for phone,
WhatsApp, email, UPI ID and 80G registration. These need the Panchayat, not a
designer. Until then the footer says so.

### 8 · 17 lint problems remain

Down from 24 at baseline, none introduced by this work. They are chiefly
unused `React` default imports under the new JSX transform — a mechanical
cleanup, deliberately kept out of a redesign diff.

### 9 · Images could go further

75 MB of source images remain. The card thumbnails here were generated by
hand into `public/thumbs/`; proper build-time responsive variants for the
galleries would be better, and is the clearest remaining performance win.

### 10 · Not deployed

Per your instruction, nothing has been pushed to the remote or deployed.
Everything is local on `claude/trusting-carson-ugstl9`. To restore the
original at any point:

```bash
git checkout baseline-before-redesign
```

---

## Amendment — the homepage was reverted

After reviewing the before/after comparison, the homepage was returned to its
pre-redesign appearance on request. The redesign stands on the inner pages;
`/` does not.

**How the two coexist.** `src/pages/HomePage.jsx`, `Hero.jsx`, `AboutSection.jsx`
and `HeroCanvas.jsx` are the baseline files, restored from the tag. The
homepage subtree is wrapped in `.legacy-home`, which re-declares the baseline
custom properties (orange `--saffron`, Cinzel/Outfit) and re-states the 20
baseline rules the redesign had changed. Nothing leaks: `--saffron` resolves
to the redesign value on every other route, verified route by route.

`TempleCard` is shared with `/temples`, so the baseline version was copied to
`TempleCardLegacy.jsx` for the homepage rather than reverted in place.

**English copy was rewritten** on the restored homepage to remove
machine-written phrasing, using only facts already in the repository:

| Was | Now |
|---|---|
| "12 Temples. One Sacred Faith. Eternal Heritage." | "Twelve Jain temples in the lanes of Old Delhi, the oldest built in 1656." |
| "Preserving the spiritual legacy and architectural wonders of Old Delhi since 1656 CE. Guided by the values of Ahimsa and compassion." | "Kept by the Shri Digambar Jain Panchayat under the vow of Ahimsa, along with four dharamshalas, three schools, a manuscript library and the Charitable Birds Hospital." |
| "A Living Legacy of Compassion & Heritage" | "Custodians of twelve temples" |
| "Beyond the Temples" | "Dharamshalas and the Library" |
| "the Panchayat ensures every devotee has a home away from home" | the four rest houses named |
| "open to researchers and devotees seeking spiritual study" | "Open during Panchayat office hours" |
| "Our mission is to preserve this spiritual inheritance for future generations…" | "The work is repair, schooling, the care of animals, and the daily rites that have gone on in these temples since 1656." |

Counts are sourced: 12 temples in `temples.js`, 4 entries in `dharamshala.js`,
3 in `schools.js`. No fact was invented to fill a gap. The Birds Hospital
teaser was left alone — it was already concrete and specific.

Religious content was preserved throughout: Ahimsa is still named in the hero,
the five vows and the Jain Cosmology panel are untouched.

---

## Amendment 2 — the old header is back on every route

`Navbar.jsx` is the baseline component again: "Heritage Connect / Panchayat ·
Old Delhi", English links, orange Donate, fixed at 90px (70px scrolled). Its
fonts and colours are re-declared under `.site-header`. Two invisible changes
remain: `aria-current` on the active link, and the mobile-menu reset moved out
of an effect. `<main>` now pads for the fixed header on every route except `/`.

This gives up some of what the redesign claimed above:

- The official registered names and today's darshan timing are no longer in the
  masthead. The names remain in the footer.
- Navigation is English only, against the Hindi-first choice on inner pages.
- The header's Donate button was then darkened (#C2410C to #A8370A), so its
  white text meets AA. The homepage's orange buttons are unchanged.
- The "Panchayat · Old Delhi" line is 10px (8px scrolled), below the 12px floor.

The contrast and text-size figures in documents 06 and 07 predate this change.
