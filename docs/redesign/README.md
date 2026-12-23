# Redesign — deliverables index

Work carried out 23 December 2026 on branch `claude/trusting-carson-ugstl9`.
Nothing has been deployed and nothing has been pushed.

**Recoverable baseline:** git tag `baseline-before-redesign` → `7f6aaf3`.
`git checkout baseline-before-redesign` restores the site exactly as it was.

## Documents

| | Phase | File |
|---|---|---|
| 1 | Tooling, plugins, MCP connectors — what's installable and what isn't | [`01-tooling-report.md`](01-tooling-report.md) |
| 2 | Audit of the existing website | [`02-audit.md`](02-audit.md) |
| 3 | Design research — and an honest account of its limits | [`03-research.md`](03-research.md) |
| 4–5 | Fifteen directions, five shortlisted, scoring matrix, recommendation | [`04-concepts-and-scoring.md`](04-concepts-and-scoring.md) |

## Homepage previews

Three standalone, fully responsive homepages built from the Panchayat's real
content and real photographs. Open the HTML directly, or view the captures.

| Concept | Source | Desktop | Mobile |
|---|---|---|---|
| **A — लाल पत्थर · Lal Patthar** (recommended, 92/100) | [`previews/a-lal-patthar.html`](../../previews/a-lal-patthar.html) | [capture](screenshots/previews/A-desktop.jpg) | [capture](screenshots/previews/A-mobile.jpg) |
| **B — श्वेत · Shwet** (87/100) | [`previews/b-shwet.html`](../../previews/b-shwet.html) | [capture](screenshots/previews/B-desktop.jpg) | [capture](screenshots/previews/B-mobile.jpg) |
| **C — दर्शन · Darshan** (78/100) | [`previews/c-darshan.html`](../../previews/c-darshan.html) | [capture](screenshots/previews/C-desktop.jpg) | [capture](screenshots/previews/C-mobile.jpg) |

To view them locally:

```bash
cd previews && python3 -m http.server 4180
```

Then open <http://127.0.0.1:4180/>.

## Before — the existing site

Captured from a local production build (the live Vercel URL is blocked from
this container).

- [Home, desktop](screenshots/before/desktop-home.jpg) ·
  [tablet](screenshots/before/tablet-home.jpg) ·
  [mobile](screenshots/before/mobile-home.jpg)
- [Temples](screenshots/before/desktop-temples.jpg) ·
  [History](screenshots/before/desktop-history.jpg) ·
  [Donate](screenshots/before/desktop-donate.jpg)

Note: the Home, Temples and History captures all show the same screen. That
is not a mistake — it is the splash gate described in the audit, which covers
every route on load.

## Still to come (pending your choice of direction)

- Phase 6 — the design system written up as tokens and components
- Phases 7–9 — redesign rolled out across all 12 pages
- Phases 10–11 — testing at nine widths, WCAG 2.2 AA, three critique rounds
- Phase 12 — before/after comparison and final reports
