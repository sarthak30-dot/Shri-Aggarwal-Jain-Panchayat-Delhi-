# Phase 1 — Tooling, plugins and MCP connectors

**Verified on:** 23 December 2026, inside a Claude Code *cloud* session
(isolated container, restricted outbound network).

## The honest headline

**I could not install any of the requested plugins from this session**, and
five of the eight could not have been used even if installed. Two reasons,
both verifiable rather than assumed:

1. **`/plugin install` is a command you type into Claude Code.** It is not
   something this session can execute on your behalf — there is no tool
   exposed to me that installs plugins or edits your marketplace list. I can
   only report and give you the exact commands (below).
2. **This container's network allowlist blocks every design-research host.**
   I tested, and each returned HTTP 403 at the proxy:

   | Host | Result |
   |---|---|
   | `refero.design` | 403 — blocked |
   | `21st.dev` | 403 — blocked |
   | `www.awwwards.com` | 403 — blocked |
   | `dribbble.com` | 403 — blocked |
   | `www.behance.net` | 403 — blocked |
   | `land-book.com` | 403 — blocked |
   | `www.siteinspire.com` | 403 — blocked |
   | `onepagelove.com` | 403 — blocked |
   | `jain-mandir.vercel.app` | 403 — blocked |

   `fonts.googleapis.com` and `fonts.gstatic.com` *are* allowed, so webfonts
   work normally.

Because the live URL is blocked, **the audit in `02-audit.md` was performed
against the repository built and served locally** (`npm run build` +
`vite preview`), which is the same code Vercel deploys. That is the stronger
source of truth anyway.

## Installation / availability report

| Plugin / MCP | Status here | Functionality | Free/Paid | Auth required | What I used instead |
|---|---|---|---|---|---|
| **frontend-design** (Anthropic) | **Not installed.** No plugins are enabled on this account (`ListPlugins` → empty). | Premium frontend aesthetics, anti-generic layouts | Free | No | Applied the same discipline manually — see `04-concepts-and-scoring.md` |
| **ui-ux-pro-max** | **Not installed.** Third-party marketplace, not added. | Design-system & palette recommendations | Free (community) | No | Hand-built design system, `05-design-system.md` |
| **Refero MCP** | **Not installed, and unusable here** — `refero.design` is 403 at the proxy. | Website design reference research | Freemium | Yes (account) | See research-limits note in `03-research.md` |
| **21st.dev MCP** | **Not installed, and unusable here** — `21st.dev` is 403. | Premium UI component inspiration | Freemium | Yes (API key) | Components authored from scratch |
| **Impeccable** | **Not installed, and unusable here** — `impeccable.style` is not on the allowlist. | Automated design critique | Paid tiers | Yes | Ran my own 3-round critique with Playwright screenshots (`07-critique-rounds.md`) |
| **Playwright** | ✅ **Available and used** — not as the MCP plugin, but as the pre-installed `playwright` **library** (v1.63.0) with bundled Chromium. | Screenshots, responsive + a11y testing | Free | No | Used directly. This is strictly more capable than the MCP wrapper for batch testing. |
| **shadcn/ui MCP** | **Not installed.** Also a poor fit: shadcn is React + Tailwind **with Preflight**, and this project deliberately disables Preflight (see `tailwind.config.js`). Dropping shadcn in would fight the existing 1,990-line hand-authored stylesheet. | Accessible component primitives | Free | No | Wrote accessible primitives directly; kept Radix-style a11y semantics without the dependency |
| **Figma MCP** | ✅ **Connected and enabled** in this session. | Design-to-code | Free tier | Already authed | **Not used** — you have no Figma file for this project, and your own brief says "configure this only if relevant Figma files are available." |

Also connected but irrelevant here: Supabase, Vercel. (Vercel's MCP is
connected, so when you *do* want to deploy, I can do it through that — but
I have not, per your instruction.)

## If you want the plugins — exact steps (run these locally)

Run in Claude Code on your own machine, in the project directory:

```bash
claude
```

Then, inside the session:

```
/plugin install frontend-design@claude-plugins-official
```

```
/plugin install playwright@claude-plugins-official
```

```
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
```

```
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

```
/plugin marketplace add referodesign/refero_skill
```

```
/plugin install refero@refero
```

**Caveats, so you are not surprised:**

- I could not verify the two third-party marketplace slugs
  (`nextlevelbuilder/ui-ux-pro-max-skill`, `referodesign/refero_skill`)
  against their repositories, because github.com page fetches for them were
  not something I could confirm from here. They are reproduced exactly as you
  supplied them. If a slug 404s, `/plugin marketplace list` will tell you.
- **Refero and 21st.dev need accounts/API keys.** Add keys to your local
  `.env` or the MCP server config — never commit them.
- **Impeccable** is a paid product. I did not sign up for anything, per your
  "do not purchase subscriptions" rule.
- 21st.dev and shadcn MCP are configured as **MCP servers**, not `/plugin`
  installs — they go in `.mcp.json` or your user-level MCP config.

## What this means for the work

Nothing in Phases 2 and 5–12 depended on those plugins. The one phase that
genuinely degraded is **Phase 3 (research)** — I cannot browse galleries, so
I will not claim to have reviewed 50–100 references. `03-research.md` says
exactly what I did and did not do.
