# Implementation prompt for Claude Code — tito.website "hire-ready" redesign

Copy everything below the line into Claude Code at the root of `dev-with-tito`.

---

I need work, and my portfolio (tito.website) has to sell me much better. Implement `docs/home-redesign/DESIGN.md` — read it fully first, plus `AGENTS.md`. It covers three areas: the new home ("Field Log", sections 1–8), project presentation (section 9) and an About career timeline (section 10), plus site-wide hiring CTAs (section 11).

**Visual reference (approved by me):** `docs/home-redesign/mockup/`. Open `index.html` in a browser and look at `full-escritorio.png` (1440 px) and `full-movil.png` (mobile). Match its layout, spacing, typography and rhythm for the home sections below the hero. The mockup is static HTML with placeholder images: build it with the repo's real components, tokens and `content/` data, not by pasting its HTML/CSS. Where the mockup and DESIGN.md disagree, DESIGN.md wins (it is newer: e.g. row 04 is Ask Tito, and the projects/About sections 9–10 are not in the mockup, so follow the spec and the mockup's visual language for them).

Hard rules:
- **Keep the current hero exactly as it is** (HeroExperience + HeroBackground, its copy and styles). Take before/after screenshots to prove it is unchanged.
- No invented facts or metrics. Use only what is in `content/` or marked `TODO(tito)` for me to fill. Never show placeholder numbers for GitHub stats.
- All copy lives in `content/`; `content/career.ts` stays the single source for the timeline, the résumé PDF and Ask Tito.

Work in three phases on a branch `feat/hire-ready` from `origin/main` (merge-ready after each phase; show me the plan for each phase before committing; don't push):

1. **Home (sections 1–8):** audit the current home and list what you remove/reuse; build About (with the live Bogotá time strip and server-rendered fallback), Selected work 01–04 (Gametime, Fanatics, TaskRabbit, Ask Tito — until phase 2 adds its case study, row 04 links to `/ask`), GitHub activity (`lib/github-activity.ts`, GraphQL for `TitoAgudelo`, `GITHUB_TOKEN` server-side, 24 h cache, hidden if missing, tested stats functions), Worked from (`content/places.ts`, hidden until 2+ places), footer CTA; all SEO items in section 8 (keyword H2s, ≥ 500 visible words with a test, alt text, Toptal in `sameAs`, ItemList JSON-LD, host-aware robots/sitemap for work.tito.website, home lastmod).
2. **Projects (section 9):** add the Ask Tito and work.tito.website case studies (draft copy from the spec, facts taken from this repo's code — RAG pipeline, Supabase, admin, tests), the new cards (Agility Insurance, EPAM, Google Fiber, With Your Tribe with TODOs), the case-study template (header, "At a glance", screens with TODO placeholders, key decisions, outcome, next project, CTA) and the `/work` filter chips. Add the new routes to the sitemap.
3. **About (sections 10–11):** "Career at a glance" strip, the visual vertical timeline from `content/career.ts` (year markers, nested engagements, concurrent roles side by side on desktop, links to case studies), the "Open to" block, consistent "Work with me" CTAs, and regenerate the résumé PDF with `npm run build:resume`.

After each phase verify at 1440×900 and 390×844 with screenshots (one h1 per page, AA contrast, focus states, reduced motion, no horizontal overflow, no layout shift), run Lighthouse on `/`, `/work`, `/about` (SEO and Accessibility ≥ 95) and `npm run check`.

When done, list every `TODO(tito)` I still have to fill (places + photos, screenshots, With Your Tribe dates, Agility end date, GITHUB_TOKEN, optional recommendations) and anything you couldn't implement.
