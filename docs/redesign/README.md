# Redesign — श्री दिगम्बर जैन लाल मंदिर, चांदनी चौक

Work on branch `claude/trusting-carson-ugstl9`.
**Nothing has been pushed to the remote or deployed.**

---

## Documents

| | |
|---|---|
| [01 · Tooling report](01-tooling-report.md) | What was asked for, what could be installed (nothing), and the commands to run locally |
| [02 · Audit](02-audit.md) | Measured audit of the existing site |
| [03 · Research](03-research.md) | Design-reference research, and why it returned zero |
| [04 · Concepts and scoring](04-concepts-and-scoring.md) | 15 directions, 5 shortlisted, scored out of 100 |
| [05 · Design system](05-design-system.md) | Palette, typography, tokens, components |
| [06 · Testing report](06-testing-report.md) | 9 widths × 10 routes, Hindi rendering, keyboard, links |
| [07 · Accessibility and performance](07-accessibility-and-performance.md) | WCAG 2.2 AA, contrast, page weight |
| [08 · Critique rounds](08-critique-rounds.md) | Three passes: visual, UX, professional quality |
| [09 · Summary and limitations](09-summary-and-limitations.md) | What changed, and what is still missing |

## Previews

Three homepage directions, viewable locally:

```bash
npx vite preview --outDir previews --port 4180
# or just open previews/index.html in a browser
```

| | Score | |
|---|---|---|
| [A · Lal Patthar](../../previews/a-lal-patthar.html) | **92/100** | **Chosen** — red sandstone editorial |
| [B · Shwet](../../previews/b-shwet.html) | 87/100 | Ivory spiritual minimalism |
| [C · Darshan](../../previews/c-darshan.html) | 78/100 | Photographic, image-led |

## Screenshots

- [`screenshots/before/`](screenshots/before/) — 13 captures of the baseline
- [`screenshots/after/`](screenshots/after/) — 13 captures of the redesign

Both sets are full-page, desktop (1440 px) and mobile (390 px), scrolled
through before capture so lazily loaded images are present.

---

> **Note:** the homepage was later reverted to its pre-redesign appearance on
> request; the redesign stands on the inner pages. See the amendment at the end
> of [09-summary-and-limitations.md](09-summary-and-limitations.md). Figures
> below were measured before that revert.

## Headline numbers

| | Before | After |
|---|---|---|
| Homepage weight | 7.52 MB | **1.55 MB** |
| `/temples` weight | 12.72 MB | **2.15 MB** |
| Contrast failures (10 routes) | 136 | **4**, all false positives |
| Responsive problems (9 widths × 10 routes) | 36 | **0 of 90** |
| Smallest text on the site | 8.8 px | **12 px** |
| Lint problems | 24 | **17** |

---

## Restoring the original

The baseline is tagged. Nothing was overwritten.

```bash
git checkout baseline-before-redesign
```

To compare any file against it:

```bash
git diff baseline-before-redesign -- src/index.css
```
