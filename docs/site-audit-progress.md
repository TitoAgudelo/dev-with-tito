# Site audit — progress

Branch: `chore/site-audit-fixes`. Last updated 2026-12-08.

## Completed

| Work | Commit |
|---|---|
| Commit 0: personal details removed from the public résumé | `55ec55d` |
| Phase 1: one title and assistant name, undated résumé link, per-URL sitemap dates | `0294f8f` |
| Phase 2: single career timeline, résumé generator, `knowledge/` removed | `3f72fec` |
| Phase 3: Spanish shell, `<html lang>` per locale, sitemap alternates | `a11e625` |
| Follow-ups: Toptal ongoing, chat kept across reloads, "EN" badges | `392aaca` |
| Phase 4: case studies rewritten, metrics, diagrams, Solutions CTA | `5b8fd3c` |
| Case study URLs renamed, with redirects | `aac3602` |
| Phase 5: live AI demos featured, "In progress" cards, Ask Tito mini case | `9718124` |
| Query embeddings use `RETRIEVAL_QUERY` | `af03be2` |
| `match_career_documents` versioned, `max_distance` proposal, distance probe | `6448caf` |
| Phase 6: 30-minute booking button, reference price slot | `b15ac7d` |

Separate pushed branches off `main`, merged by the owner: `chore/next-security-upgrade`
(`b2616f1`, merge first) and `fix/resume-privacy` (`55ec55d`, merge second).

## Owner decisions

- Case study URLs are `/work/fanatics-trading-tower` and `/work/taskrabbit-react-native`, with
  permanent redirects from the old slugs.
- Gametime: 12/2025 – 10/2026, via Sombra.
- Current role: "Independent — direct engagements and Toptal".
- Fanatics: 2024, concurrent, listed before EPAM.
- EPAM: 2023 – 2025.
- `content/*.ts` is the single source of truth; `data/` is synced from it.
- No git history rewrite; the owner will make the repository private.
- Calendly: `calendly.com/titoarturoagudelo/30min`, labelled "Book a 30-min call" /
  "Agenda una llamada de 30 min".
- Do not merge into `main` until the case studies are rewritten and the Ask Tito index is rebuilt.
- Ask before reindexing Ask Tito in Supabase, and only after all content phases are done.
- AI case: use Ask Tito itself (architecture, retrieval, guardrails). Do not describe MyAdmin's AI search.

## Open `TODO(tito)`

| What | Where |
|---|---|
| Time period for 40–60k | `content/projects.ts`, Gametime metrics |
| Other metrics and team size, all three cases (shown only in development) | `content/projects.ts` |
| Photo | `content/profile.ts` |
| Reference price (EN and ES) | `content/solutions.ts` |

## Remaining

- **Retrieval threshold:** run `npm run probe:distances` (needs the owner's OK), pick a value,
  then apply `supabase/migrations/20261208000100_*` and pass `max_distance` from `lib/rag.ts`.
  Not applied yet. Do not run `supabase db push` before then: it would apply it.
- **Phase 7:** Lighthouse, axe, reduced motion, screenshots and console errors. The "before"
  scores need to come from `main`.
- **Wrap-up:** merge `main` after the two PRs (expect a lockfile conflict), rebuild Ask Tito's
  index with the owner's OK, and draft the PR description.

## Working notes

- After changing roles or dates run `npm run sync:data` and `npm run build:resume`.
- Ask Tito does not filter on `distance` today: all five rows reach the model.
- Owner still to review the Ask Tito mini case in `content/expertise.ts`.
- Owner still to review the case study constraints, decisions, trade-offs and lessons.
