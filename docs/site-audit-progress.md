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

Separate pushed branches off `main`, for the owner to merge: `chore/next-security-upgrade`
(`b2616f1`, merge first) and `fix/resume-privacy` (`55ec55d`, merge second). Checked 2026-12-08:
neither is in `origin/main` (`4678b9c`), and `origin/chore/site-audit-fixes` is behind the local branch.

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
- `match_career_documents` may be restricted to `service_role`.
- AI case: use Ask Tito itself (architecture, retrieval, guardrails). Do not describe MyAdmin's AI search.

## Open `TODO(tito)`

| What | Where |
|---|---|
| Time period for 40–60k | `content/projects.ts`, Gametime metrics |
| Other metrics and team size, all three cases (shown only in development) | `content/projects.ts` |
| Photo | `content/profile.ts` |
| Reference price (EN and ES) | `content/solutions.ts` |

## Remaining, in this order (owner decision, 2026-12-08)

1. Phase 7: done.
2. The owner merges the privacy and Next.js PRs; then merge `main` into
   `chore/site-audit-fixes` and resolve the lockfile.
3. Rebuild the Ask Tito index (**ask first**).
4. Rerun `npm run probe:distances` and propose a threshold.
5. Apply `supabase/migrations/20261208000100_*` and pass that threshold as `max_distance` from
   `lib/rag.ts` (**ask first**). Do not run `supabase db push` before this: it would apply it.
6. Push and draft the PR description.

## Distance probe before reindexing (provisional)

181 indexed rows, all `gemini-embedding-001`; 30 no longer match `data/` (190 chunks now); no
orphaned files. Best match: on-topic 0.160–0.261, off-topic 0.434–0.509. No threshold chosen.
The off-topic set is clearly unrelated, so ten near-miss questions were added afterwards. They
have not been run yet; they are reported separately and do not move the midpoint.

## Phase 7 results (`862edd7`, `20b21a5`)

Lighthouse, median of 3, four pages, mobile and desktop:

| | `main` | this branch |
|---|---|---|
| Performance | 100 | 99-100 |
| Accessibility | 96 home, 100 others | 100 |
| Best practices, SEO | 100 | 100 |
| Mobile LCP | 0.90 s | 1.05 s |
| Mobile CLS (`/about`) | 0.042 | 0.07 |

axe, same script on both, page/viewport runs with a finding: serious contrast 17 to 1, other
serious 1 to 0, moderate 20 to 0. `/rag` no longer scrolls sideways. The 404s the script reports
on `main` are the two case study URLs renamed on this branch.

Re-audited 2026-12-08, both columns above reproduced against `main` at `4678b9c`.

- Chat transcript: reachable by keyboard, visible focus ring and scrolls with the keys at 375 and 1440px.
- Stage number contrast at 768px: left as is. It fails only partway through the scroll-driven
  cross-fade, so `npm run audit:site` still exits 1. A visitor who stops scrolling there does see
  faded text.
- Orbit labels at 375px: they stayed on screen but piled on each other while animating (also on
  `main`). Fixed by removing the per-node `animation-delay`. At 320px they still overlap by about 13px.
- Header button on `/es/soluciones` at 768px: fits, next to the menu button.

Lighthouse for this branch was measured before the orbit change.

## Working notes

- After changing roles or dates run `npm run sync:data` and `npm run build:resume`.
- Ask Tito does not filter on `distance` today: all five rows reach the model.
- The degree in `content/resume.ts` is not in `data/`, so Ask Tito cannot answer about it.
- Owner still to review the Ask Tito mini case in `content/expertise.ts`.
- Owner still to review the case study constraints, decisions, trade-offs and lessons.
