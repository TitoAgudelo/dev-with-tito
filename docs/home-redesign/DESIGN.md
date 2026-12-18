# tito.website — "Hire-ready" redesign spec: Field Log home, projects and career timeline

Status: approved for implementation (2026-12-17). Goal: help Tito get hired — every page must sell a senior engineer clearly and honestly. Scope: the home (`app/(en)/page.tsx` and its Spanish twin, sections 1–8), `/work` and `/work/[slug]` (section 9), `/about` (section 10) and site-wide hiring CTAs (section 11). `/expertise`, `/solutions`, `/ask`, `/rag` and `/contact` stay as they are. For `work.tito.website`, only its robots/sitemap (SEO item 9) is in scope; its pages are not.

## 1. Why
The current home is ~18–20 screens tall on desktop because of pinned GSAP scroll sections (case studies `+=240%` each, metrics `+=220%`). Visitors have to scroll too much before they see who Tito is and what he built. The new home must read in **4–5 screens**, with no pinned or scroll-jacked sections.

**Approved visual reference:** `docs/home-redesign/mockup/` — `index.html` (static mockup of the home below the hero), `full-escritorio.png` (1440 px) and `full-movil.png` (mobile). Implement its layout and visual language with real components and `content/` data; this spec wins where they differ (it is newer). Sections 9–10 have no mockup: reuse the same visual language.

Inspiration (mood only, do not copy layout, wording or visuals): cristianavila.com.br — a short, direct personal portfolio of a remote full-stack engineer with a real photo, numbered selected work, GitHub activity and the places he has worked from.

## 2. Concept: "Field Log"
The home reads like an engineer's logbook: every section opens with a small mono "log line" (time, place or coordinates), followed by plain, confident content. It is calm, typographic and photographic — the opposite of the current cinematic scroll story.

**The current hero stays exactly as it is** (`HeroExperience` + `HeroBackground`): Tito loves it. The redesign starts right after it.

Signature element (unique to Tito): a **live local-time strip** at the top of the About section — "4:33 PM in Bogotá · UTC−5 · overlaps the full US Eastern workday" — computed on the client, so remote clients immediately see time-zone fit.

## 3. Sections (top to bottom)

| # | Section | Content | Notes |
|---|---|---|---|
| 0 | Header | Keep the current site header and the floating Ask Tito launcher. | No changes. |
| 1 | Hero | **Keep the existing hero unchanged** (`app/components/experience/HeroExperience.tsx`, `HeroBackground.tsx`, its copy and styles). | Do not restyle, shorten or replace it. Only make sure the sections below it no longer depend on pinned scroll. |
| 2 | About | Live local-time strip as the section's log line, H2 "Senior full-stack & React Native engineer, remote from Bogotá.", then 3–4 sentences from `content/profile.ts` (`summary` + first sentence of `shortBiography`), two facts: "13+ years in production" (`yearsExperience`) and "Toptal since 2016". Link "More about me →" to `/about`. | Two-column on desktop: text left, facts right. |
| 3 | Selected work | H2 "Selected work: mobile, web and AI products". Four numbered rows **01–04**: Gametime, Fanatics, TaskRabbit and **Ask Tito (AI/RAG)** — the fourth row proves current AI engineering skill. Each: thumbnail with a descriptive `alt`, organization, title (H3), one-line outcome, 3–4 stack tags, link to its case study. "See all projects →". | Data from `content/projects.ts` (`featuredProjects`, see section 9). Hover: thumbnail scales slightly, row underline. No pinning. |
| 4 | GitHub activity | H2 "Building in the open on GitHub". Contribution calendar for the current year (52×7 grid), totals: contributions, active days, longest streak, public repos; top 3 languages. Toggle "Less / More" for the legend. | Server-fetched from the GitHub GraphQL API for `TitoAgudelo` with `GITHUB_TOKEN` (read-only, no scopes), revalidated every 24 h. If the token is missing or the call fails, hide the section — never show fake numbers. |
| 5 | Worked from | H2 "Remote software engineer, working from Colombia". 3 city cards with photo, city, country, coordinates in mono, "View photos" (optional). Below: "Next stops" chips. | Data in a new `content/places.ts`. Only real places Tito provides; hide the section until at least 2 exist. |
| 6 | Footer CTA + footer | H2 "Let's build something that holds up." + a lead sentence ("Hire a remote senior engineer for React Native apps, web platforms and AI products — available for contracts and full-time roles, overlapping US time zones.") + email, WhatsApp, résumé PDF, GitHub, LinkedIn. Small card: "Have a local business? See my services → work.tito.website". Back to top, © year. | |

## 4. Visual identity
Keep the portfolio's existing brand so the rest of the site still matches:
- Background `#090a20` (current `themeColor`) for hero and footer; warm off-white `#f6f5f2` (current `--color-canvas`) for the content sections — alternating dark/light gives rhythm without long scroll.
- Accent: existing `--color-accent` `#7c3aed` used sparingly (availability dot, links, focus).
- Type: Space Grotesk Variable for headings, Inter Variable for body, the existing mono stack for log lines, times and coordinates.
- Photography for the new sections: real city photos and project thumbnails, slightly desaturated with a subtle grain; no illustrations, no avatars, no cyberpunk/matrix effects (consistent with the root `DESIGN.md`).
- Motion: short fade/translate reveals (≤ 400 ms) via IntersectionObserver or Framer Motion; respect `prefers-reduced-motion`. No GSAP pinning, no Lenis-dependent effects on the home.

## 5. Content and data
- All copy in `content/` (EN and ES), no hardcoded strings in components.
- New: `content/places.ts` (`{ city, country, lat, lng, photo, photos?: url }[]` and `nextStops: string[]`).
- New: `lib/github-activity.ts` (GraphQL `contributionsCollection` + `repositories(ownerAffiliations: OWNER, privacy: PUBLIC)` languages), with a typed result and a tested pure function for streak/active-day calculations.

## 6. Inputs needed from Tito
1. 2–4 cities he has worked from, with one photo each, and the "next stops".
2. Thumbnails for the four selected projects (or reuse `public/images/projects/*.png`).
3. A GitHub fine-grained token with no extra permissions → `GITHUB_TOKEN` in `.env.local` and Vercel.

## 7. Acceptance
- SEO items 1–10 from section 8 are done; Lighthouse SEO and Accessibility ≥ 95 on the home.
- Home height ≤ 5 viewport heights at 1440×900 and ≤ 9 at 390×844.
- One `h1`, AA contrast, visible focus, works without JS (except live time and reveals).
- The hero renders and behaves exactly as before (compare screenshots before/after).
- `npm run check` passes; old home components that are no longer used are removed.

## 8. SEO and content (audit of the live home, 2026-12-16)

What is already right (keep it): title "Tito Agudelo — Senior Software Engineer | React Native, AI & Solutions Architecture", a meta description naming Gametime, Fanatics and TaskRabbit, canonical `https://tito.website`, OG image 1200×630, and an H1 that contains "Tito Agudelo · Senior Software Engineer · Bogotá / Remote" (inside the hero, which stays). `buildHomeStructuredData()` defines WebSite, Person, ProfilePage and Service.

Gaps found and the fix for each:

| # | Gap | Fix |
|---|---|---|
| 1 | Current H2s are clever but carry no search terms ("Evidence over theater", "Architecture is not the diagram"). | Use the keyword-bearing H2s listed in section 3 (role, stack, Bogotá/Colombia, remote). Keep the personality in the body copy and log lines. |
| 2 | Short pages risk thin content. The live home has ~700 visible words. | The new home must keep **≥ 500 visible words** of real text: About paragraph, one outcome line per project, CTA lead. Count them in a test. |
| 3 | No `alt` text on home images. | Every new image gets a descriptive `alt` ("Gametime app onboarding screens", "Bogotá skyline"); decorative ones `alt=""`. |
| 4 | Live time strip is client-only. | Server-render a stable fallback ("Bogotá · UTC−5 · overlaps the US Eastern workday") and hydrate the live time on the client, so crawlers and no-JS users see the text. |
| 5 | GitHub numbers must be crawlable. | Render the stats on the server (cached 24 h), not in a client fetch. |
| 6 | Person schema has no image and misses profiles. | Add Toptal (`https://www.toptal.com/resume/tito-arturo-agudelo-florez`) to `sameAs`. When a real photo exists, set `profile.photo` so `Person.image` is emitted (it can live on `/about` even if the home has no photo). |
| 7 | Featured work is not in structured data. | Add an `ItemList` of the 4 selected projects (`CreativeWork` with name, url, `author: {"@id": personId}`) to the home graph. |
| 8 | The JSON-LD could not be detected by an external fetch of the live page. | Verify it renders in the HTML (view-source) and passes Google's Rich Results Test; fix if missing. |
| 9 | `work.tito.website` is in no sitemap, and on that host `/robots.txt` points to the main sitemap. | Make `app/robots.ts` and `app/sitemap.ts` host-aware: on `work.*` list `/`, `/solicitud`, `/privacidad` with `https://work.tito.website` URLs and disallow `/admin` and `/api/`. Register both hosts (or the domain property) in Google Search Console. |
| 10 | Home `lastmod` is stale. | Bump `content/pages.ts` home `updatedAt` when this ships. |
| 11 | Heavy scroll libraries on the home hurt Core Web Vitals. | Removing pinned GSAP sections and Lenis effects from the home should improve INP/CLS; keep the hero's background but make sure it does not block LCP (the H1 text is the LCP element). |
| 12 | Internal links. | Footer card linking to `https://work.tito.website` (Spanish, local businesses) and every project row linking to its case study. |

Out of scope for this branch but recommended next: a Spanish home (`/es`) with `hreflang` alternates, since only `/solutions` ↔ `/es/soluciones` has them today.

## 9. Projects — present the work like a senior engineer

### 9.1 What to show
Published case studies today: Gametime, Fanatics, TaskRabbit. Add **two own products** (they show current, hands-on full-stack + AI work and can be described without NDA limits) and turn the "additional work" into proper cards:

| Project | Type | One-line pitch (draft, Tito to confirm) | Stack |
|---|---|---|---|
| Gametime — new-user activation | Case study (existing) | Activation flows for a funnel of 40–60k new users, with experiments, messaging and deep links. | React Native, TypeScript, Statsig, Braze, Bitrise |
| Fanatics — Trading Tower | Case study (existing) | Typed, chart-heavy trading interfaces generated from OpenAPI contracts and wired to Go services. | React, TypeScript, Ant Design, OpenAPI, Go |
| TaskRabbit — React Native to TypeScript | Case study (existing) | Migrated a live React Native app to TypeScript and added Detox tests without pausing product work. | React Native, TypeScript, Jest, Detox |
| **Ask Tito** — RAG assistant on tito.website | **New case study** (own product) | A grounded AI assistant that answers questions about my career from a curated knowledge base, with retrieval, citations and near-miss evaluation. | Next.js, Supabase pgvector, Gemini embeddings, OpenRouter LLMs, TypeScript |
| **work.tito.website** — lead capture for local businesses | **New case study** (own product) | A Spanish chat-style landing, 6-step request form and private admin pipeline, shipped end to end in days. | Next.js App Router, Supabase (RLS), Resend, middleware subdomain routing, Node test runner |
| Agility Insurance — MyAdmin | Card | Role-based insurance portal. | Next.js, GraphQL, Azure Pipelines |
| EPAM Systems | Card | Lead Software Engineer; infrastructure as code with Terraform. | React, Node.js, Terraform |
| Google Fiber | Card | Website redesign with Web Components. | Web Components, JavaScript |
| Food is Good · iGrafx | Cards (existing `additionalWork`) | As today. | As today |
| With Your Tribe | Card — `TODO(tito)`: confirm period | Cross-platform communication platform for remote teams in LATAM: demos, mobile/web messaging protocols, new features. | React Native, Node.js (confirm) |

Rule: no invented metrics. Use only numbers already in `content/` (40–60k users, 15+ engineers mentored, 13+ years) or numbers Tito provides.

### 9.2 Case study template (`/work/[slug]`)
Top to bottom, scannable in under a minute:
1. **Header**: organization, title, period, role, stack chips, and a one-sentence impact line.
2. **At a glance** box: Problem · My role · What I built · Result (4 short lines) — this is what recruiters read.
3. **Screens**: 2–4 images or device mockups with captions (`TODO(tito)` for real screenshots; NDA-safe illustrations otherwise).
4. **Key decisions** (existing `decisions`) as numbered cards: decision → why → trade-off.
5. **Outcome** and **What I'd do next**.
6. **Next project** link + "Work with me" CTA.

### 9.3 `/work` page
- H1 "Software engineering work: mobile, web and AI products".
- Filter chips: All · Mobile · Web · AI · Full-stack (client-side, URL `?filter=`), default All.
- Featured case studies as large cards (image, number, title, impact line, stack); the rest as compact cards.

## 10. About — career timeline that sells

Keep the About page structure, but replace the current career list with a **visual vertical timeline** built from `content/career.ts` (single source, also used by the résumé PDF and Ask Tito):

- **Career at a glance** strip above it: "13+ years" · "Toptal since 2016" · "15+ engineers mentored" · "React Native · TypeScript · Node.js · AI".
- **Timeline** (newest first): a vertical line with year markers (2026 → 2013); each entry shows role, organization, period (`formatPeriod`), 2–3 highlights, stack chips, and nested engagements (Fanatics, EPAM, TaskRabbit, Google Fiber) as smaller cards under the freelance years. Concurrent roles sit side by side on desktop, stacked on mobile.
- Each entry links to its case study when one exists.
- Entries reveal on scroll (≤ 300 ms fade), static with reduced motion; fully readable without JS.
- Add `startDate`/`endDate` to the About JSON-LD as `hasOccupation` / `worksFor` history only if it validates in the Rich Results Test; otherwise skip.
- Below the timeline: **"Open to"** block — "Senior / Staff full-stack, React Native or AI engineering roles · Full-time remote or contract · Overlapping US time zones · Spanish native, professional English" + buttons "Download résumé" and "Work with me".

## 11. Hire-me positioning (site-wide)
- Header CTA "Work with me" goes to `/contact` (or `#contact`), never to a dead anchor.
- Availability chip ("● Available for work") in the About section and the footer.
- Résumé PDF regenerated from `content/career.ts` (`npm run build:resume`) after the content changes.
- Every case study and the About page end with the same CTA block.

## 12. Inputs needed from Tito (in addition to section 6)
1. Real screenshots (or permission to use NDA-safe mockups) for each case study.
2. Confirm the With Your Tribe period and stack, and the Agility Insurance end date.
3. Any public recommendations (LinkedIn/Toptal) he wants quoted — optional; never invent testimonials.
