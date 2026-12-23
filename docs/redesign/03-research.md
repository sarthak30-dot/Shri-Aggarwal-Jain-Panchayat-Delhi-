# Phase 3 — Design research

## What I did not do, stated plainly

**I did not review 50–100 website references, and I am not going to give you
a list of links implying that I did.**

Your brief says: *"Provide genuine reference links and accurately report the
number of references reviewed. Never fabricate research, screenshots or
design references."* Taking that seriously is the whole of this section.

Every design-research host is blocked at this container's proxy with HTTP 403
— Awwwards, Behance, Dribbble, Refero, 21st.dev, Land-book, SiteInspire,
One Page Love. I tested each; the results are in `01-tooling-report.md`. I
could not open a single reference site, and I did not install the MCP
connectors that would have fetched them for me (I can't, from here).

**References actually reviewed from the live web: 0.**

Producing a plausible-looking table of "studied: Rijksmuseum, Louvre,
Kyoto National Museum…" with invented observations would be the worst
possible outcome for a project whose entire value is authenticity. So here is
what I am actually working from instead, labelled honestly.

## What this design work *is* based on

**1. The source material itself — the only primary research available, and
the most relevant.** I read all 10,454 lines of the codebase: 12 temple
records with dates, timings, locations and verified-photo status; 545 lines
of temple history; a 640-character-dense history chronicle; the Birds
Hospital account; the dharamshala and library data. I looked at every
photograph in `src/assets` (196 images). The design direction below is
derived from what this institution actually *is* and what it actually *has*,
which is a better foundation than a gallery of other people's temples.

**2. The building.** Lal Mandir is red Mughal-era sandstone, built 1656,
facing the Red Fort. Three red shikharas. That is the palette and the form
language, and it is sitting in your own hero photograph.

**3. Established typographic and accessibility standards**, which are
specifications rather than inspiration and which I can apply directly:
WCAG 2.2 AA contrast and target-size rules; the Devanagari type available on
Google Fonts (reachable from here — `fonts.googleapis.com` is allowlisted, so
I verified the families and weights actually exist rather than assuming).

**4. General design knowledge** of museum/heritage/editorial conventions —
asymmetric editorial grids, restrained chrome around rich photography,
horizontal rules as structure, generous measure, type-scale-driven hierarchy
rather than colour-driven. I am not citing this as "research"; it is craft
knowledge, and it is the honest label for it.

## Design principles extracted, and where each comes from

| Principle | Source |
|---|---|
| Red sandstone, not saffron | The building; your palette brief |
| Devanagari is a first-class script, not a fallback | The content (4,993 Devanagari chars); the audience |
| Restraint over ornament | Digambar tradition is the ascetic one — austerity is doctrinally appropriate, not just tasteful |
| Photography carries the emotion; chrome stays quiet | 196 real photographs already on file |
| Timings and directions are the top utility task | A devotee's actual reason for visiting a temple site |
| Large type, high contrast, big targets | WCAG 2.2 AA + your elderly-visitor requirement |
| Asymmetry and varied section shapes | Direct fix for the audit's "centred-stack monotony" finding |

## If you want the real reference research

It is worth doing, and it needs one of:

1. **Run this prompt locally** with the Refero/21st.dev plugins installed and
   unrestricted network — they will fetch real references.
2. **Allow those hosts** for this cloud environment, and I will do the
   research pass properly in a follow-up.
3. **Send me references yourself** — screenshots or URLs of temple/heritage
   sites you admire. I can read images you attach.

Until one of those happens, treat the concepts below as *designed*, not
*researched-and-designed*.
