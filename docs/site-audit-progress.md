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

2026-12-08: PR #9 merged this branch (up to `83055f8`) into `main` and it deployed, ahead of the
index rebuild. The résumé privacy fix (`55ec55d`) went in with it. `chore/next-security-upgrade`
(`b2616f1`) is still not merged. Later commits on this branch are not in `main`.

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
| Time period behind the 40-60k figure | `content/projects.ts:98`, Gametime metrics |
| Team size, Gametime, Fanatics and TaskRabbit (other metrics too; shown only in development) | `content/projects.ts:103, 156, 209` |
| Reference price, one line each: amount, currency and unit (EN and ES) | `content/solutions.ts:159, 273` |
| Portrait photo: add to `public/` and set `{ src, width, height }` | `content/profile.ts:25` |

Also for the owner: review the Ask Tito mini case in `content/expertise.ts`, and the case study
constraints, decisions, trade-offs and lessons. After adding facts to `content/`, run
`npm run sync:data` and `npm run build:resume`, then reindex (**ask first**).

## Final state (2026-12-09)

Live (`main` at `7a53c95`, PR #10): the site audit work, the reindexed Ask Tito, the Spanish
no-information reply, the working chat model, and the near-miss eval, which passes 10 of 10 against
https://tito.website.

**Not live yet: the follow-up PR from `chore/site-audit-fixes`** (8 commits: the 0.35 `max_distance`
threshold, the Next.js security upgrade, the Kubernetes/Kafka orbit fix, Terraform and tools in
`data/`, the bilingual off-scope reply, 14px widget text with fixed padding, and these docs). The
database migration is already applied, so merging it is safe.

- Until it merges, production runs Next.js 15.5.25 with a critical advisory (the branch has 15.5.29;
  `npm audit --omit=dev` reports 0).
- `chore/next-security-upgrade` (`b2616f1`) is not in `main`. Once the follow-up PR merges, the
  branch is fully contained in it and can be closed.
- After the merge, rerun `npm run eval:near-misses -- https://tito.website`.

Done and verified: the migration (signature has `max_distance`, filters by model name, only the
service role can call it); on-topic and near-miss questions keep 5 passages at 0.35 and off-topic
keep 0; the reindex (191 chunks, all matching `data/`).

After any later change to `data/`, rerun `npm run ingest:gemini` (**ask first**: it is the
production index).

## Near-miss eval (2026-12-08)

`npm run eval:near-misses` asks the ten near misses through the chat route. 10 of 10 passed with
`anthropic/claude-haiku-5.5`, again with the threshold and Next.js 15.5.29.
No prompt tightening was needed; the refusal sentence now follows the question's language.

## Distance probe after reindexing (2026-12-08)

Reindexed at `3476752`: 191 chunks, 43 embedded, 148 reused, 33 outdated rows removed. All rows
are `gemini-embedding-001` and match `data/`.

| Questions (10 each) | Best match |
|---|---|
| On-topic | 0.160 - 0.261 (fifth passage up to 0.278) |
| Near miss | 0.206 - 0.301 |
| Off-topic | 0.434 - 0.509 |

`max_distance`: **0.35**, confirmed by the owner. On-topic questions keep 5 of 5 passages and
off-topic ones keep none, which returns the fixed "no information" reply. It does not filter near
misses: all ten still get context, so the system prompt has to refuse them.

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
- Stage number contrast at 768px: accepted by the owner as a mid-animation state (see
  "Documented audit exceptions").
- Orbit labels at 375px: they stayed on screen but piled on each other while animating (also on
  `main`). Fixed by removing the per-node `animation-delay`. At 320px they still overlap by about 13px.
- Header button on `/es/soluciones` at 768px: fits, next to the menu button.

Lighthouse for this branch was measured before the orbit change.

## Documented audit exceptions

Listed in `scripts/audit-exceptions.mjs`. `npm run audit:site` prints them and does not fail on them.

| Rule | Where | Why accepted |
|---|---|---|
| `color-contrast` | Case study stage number (`0N / 04`), home and contact at 768px with motion on | Sampled partway through the scroll-driven cross-fade. A visitor who stops scrolling there does see faded text. |

The same finding at another width, or on any other element, still fails the run.

## Working notes

- After changing roles or dates run `npm run sync:data` and `npm run build:resume`.
- Ask Tito does not filter on `distance` today: all five rows reach the model.
- Kubernetes is not part of the owner's experience: do not list it.
- Owner still to review the Ask Tito mini case in `content/expertise.ts`.
- Owner still to review the case study constraints, decisions, trade-offs and lessons.
