# 08 · Critique rounds

Three passes over the built site, each with a different question in front of
it. Every round worked from screenshots of the production build at desktop
and mobile widths, plus measurement scripts where the eye is unreliable.

What follows is what each round actually found, including the things I got
wrong on the way.

---

## Round 1 — Visual design

**Question: does this look like one considered thing, or like a template?**

| Found | Resolution |
|---|---|
| Four consecutive homepage sections were the same centred stack: eyebrow, heading, paragraph, grid. Scrolling felt like one section repeating. | Four distinct section grounds (ivory / raised / sand / dark) with different internal structures: facts band, editorial numbered index, two-column split with a pull quote. |
| Section iconography was emoji — 🙏 🏛️ 👥. Emoji carry another culture's visual language, and a praying-hands glyph standing in for a Jain institution is both generic and slightly wrong. | Four stroke icons drawn for this site (`CauseIcon.jsx`): shikhara, bird, book, house. None is a Jain symbol, and none is used as one. |
| Buttons carried gradient + sheen sweep + shadow + translate on hover — four effects doing one job, and on the brief's avoid list. | A single solid fill, 3 px radius, one colour change on hover. |
| Gold was being used as a surface. | Gold restricted to hairlines, small caps and rules. Three gold values exist only because one cannot clear AA on ivory, sand and maroon at once. |
| Devanagari in an eyebrow was tracked out at `0.25em`, which split matras from their base glyphs. | Global `.deva` reset of letter-spacing, text-transform and font-variant. |
| The homepage hero read `स्थापित १९२९` and I read it back as "१६२६". | Source bytes were correct; the typeface was the problem. Years and clock times now stay in Western digits, with the restriction documented on `toDevanagariNumber()`. A misread founding year is a factual error, not a styling one. |

**A mistake worth recording.** I set `h1, h2, h3, .font-display { color: var(--c-ink) }`, which beat Tailwind's `.text-white` on the Temples hero through nothing more than source order — both are specificity (0,1,0). A utility class should not lose to a semantic one. `.font-display` now sets font only, never colour.

---

## Round 2 — User experience

**Question: can an elderly devotee find the darshan timing in ten seconds?**

At the start of this round, they could not.

| Found | Resolution |
|---|---|
| A full-viewport `role="dialog"` splash gate stood over every route and locked body scroll. Anyone wanting a timing had to recognise and dismiss a modal first. | Removed, at the user's direction. The mantra is an opt-in player, which also satisfies "no automatically playing audio". |
| Darshan timings rendered at **9.6 px** — the single most-looked-up fact on the site, in the smallest type on the page. | Promoted to a card of its own at display scale, and mirrored in the masthead strip as "आज के दर्शन". |
| The temple index opened with Mori Gate. Lal Mandir — the temple the site is *about* — appeared partway down. | Lal Mandir pinned first and filtered from the remainder. |
| The temple card placard wrapped to four lines and left empty half-cells. | DOM reorder, two-column grid, darshan spanning `1 / -1`. |
| `/history` ran 12,750 px on desktop and 19,935 px on mobile with no way to navigate it. | Sticky chapter nav with an IntersectionObserver picking the section with the largest intersection ratio. |
| The mantra player covered the darshan card on phones. | I first dismissed this as a screenshot artifact. It was real at 390 × 844. The player is now in normal flow on phones. |
| 320 px viewports overflowed on `/schools` and `/temples`. | `minmax(min(Npx, 100%), 1fr)` — a bare `minmax(Npx, 1fr)` track cannot shrink below `N`. |

---

## Round 3 — Professional quality

**Question: would this survive a professional audit, and does it honour the institution?**

| Found | Resolution |
|---|---|
| The library card used a temple photograph; the dharamshala card used a Naya Mandir interior. Both presented one thing as another. | Library switched to its real photograph. `dharamshala.js` has `image: null`, so the card now has no image at all (`.svc-card--noimg`) rather than a borrowed one. |
| The full registered name of the Panchayat appeared **nowhere in the codebase**. `<title>` was `jain-mandir`; the site called itself "Heritage Connect". | `src/lib/institution.js` as the single source of truth, reproducing the names exactly — the comma inside `पंचायत, (रजि.)`, the spelling `चांदनी`. Rendered in the masthead, footer and `<title>`. |
| The history timeline drew body text at **1.01:1** against its own background. | Confirmed pre-existing via `git show baseline-before-redesign:…`; fixed with a two-value era palette. |
| My own contrast checker reported "gold on gold at 1.02:1" — a thing that did not exist. | Two bugs: it started the background walk at `parentElement`, and composited alpha in the wrong direction. Rewritten. A broken measuring tool is worse than none. |
| `hero_temple.png` *grew* from 871 kB to 1,656 kB during optimisation. | Reverted, grep-confirmed unused, deleted along with three other unused assets. |
| The QR codes were obvious compression targets at 605 kB and 869 kB. | Rendering them showed photographs of printed stickers, not vectors. Greyscale and resize only, no quantisation. A mis-scanned payment code is not worth a few kilobytes. |
| `panchayat-config.js` holds `null` and `pending_verification` for phone, email, UPI and 80G. | Left exactly as it is. The footer states that contact details will be published once the Panchayat confirms them, rather than inventing any. This is the most correct file in the repository. |

---

## What the rounds did not resolve

- **No real-device or screen-reader testing** was possible here.
- **`/schools` still has an empty right half** in its hero. It needs either
  content the Panchayat supplies or a narrower layout; inventing content to
  fill it is not available to me.
- **Five routes** (`/library`, `/donate`, `/schools`, `/temples/lal-mandir`,
  `/nope-404`) received palette, contrast and legibility work but not the
  full Hindi-first editorial rework the homepage and `/temples` got.
