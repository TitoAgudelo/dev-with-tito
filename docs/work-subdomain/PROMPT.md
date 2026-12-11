# Implementation prompt for Claude Code — work.tito.website

Copy everything below the line into Claude Code, opened at the root of `dev-with-tito`.

---

You are working in my Next.js 15 / React 19 / TypeScript repo `dev-with-tito` (my portfolio, tito.website). I'm adding a Spanish-only subdomain, **work.tito.website**, that sells digital services to local Colombian businesses and stores client requests in Supabase, with a private admin panel.

**Read first:** `docs/work-subdomain/DESIGN.md`. It is the approved design and the source of truth: concept "La conversación" (the landing is a chat between fictional local business owners and me), visual identity "Atardecer en la Sabana" (ink #1E1636, coral #FF5A3C, sun #FFC23D, lilac #B9A7FF, cream #FFF6EA; Anton display type; sticker-like client bubbles with hard shadows; timeline index; sticky composer), the `/solicitud` intro + 6-step form, and the `/admin` panel. Also follow `AGENTS.md`.

**Current state:** a first implementation already exists in the working tree, **uncommitted** (see `git status`): `app/(work)/*`, `app/components/negocios/*`, `app/negocios.css`, `app/admin.css`, `app/api/leads/`, `content/negocios.ts`, `content/solicitud.ts`, `lib/leads.ts`, `lib/lead-handler.ts`, `lib/admin-auth.ts`, `lib/admin-format.ts`, `middleware.ts`, `public/fonts/anton/`, `supabase/migrations/20261210000000_leads.sql`, `tests/leads.test.ts`, `tests/admin-auth.test.ts`.

## Your tasks

1. **Audit against the spec.** Go through DESIGN.md section by section and compare it with the code. List every gap or deviation before changing anything, then fix them. Do not redesign; if something in the spec seems wrong, ask me.
2. **Run it locally** with `npm run dev` and open `http://work.localhost:3000` (landing), `/solicitud`, `/privacidad` and `/admin`. Check desktop (1440px) and mobile (390px):
   - The timeline index highlights the chapter in view; bubbles reveal on scroll and are fully visible with reduced motion and without JS.
   - Quick replies open `/solicitud?need=…` with the option pre-selected; the composer sends its text to `/solicitud?desc=…` and the description arrives pre-filled; "Quiero este plan" pre-selects needs via `?plan=`.
   - Voice notes and FAQ bubbles expand on tap; nothing overflows horizontally on mobile except the intentional scrollers (attachments, quotes).
   - It must not look like WhatsApp and must not copy the Dribbble references.
3. **Quality pass:** keyboard navigation and visible focus everywhere, WCAG AA contrast (especially muted text on cream and cream text on coral), semantic headings (one `h1`), `alt`/`aria-hidden` on decorative mockups, no layout shift from the Anton font.
4. **Clean up:** delete the unused `public/negocios/doodles.svg` and any CSS/exports no longer referenced (e.g. leftovers from earlier iterations in `Visuals.tsx` or `app/negocios.css`).
5. **Checks:** `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` must all pass. Add tests if you change behaviour in `lib/`.
6. **Commit:** create a branch `feat/work-subdomain` and make small, logical commits (routing/middleware, data + API, form, landing, admin, docs). Show me the plan before committing; don't push.

## Constraints
- All user-facing copy stays in Spanish and lives in `content/negocios.ts` / `content/solicitud.ts`; keep `TODO(tito)` placeholders (prices, logos) — never invent prices or client logos, and don't draw brand logos in code.
- Don't touch the main portfolio (`app/(en)`, `app/(es)`) except where the middleware requires it.
- Never commit `.env*` files or `.claude/settings.local.json`.
- Env vars needed: `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `ADMIN_PASSWORD` (≥12 chars), `ADMIN_SESSION_SECRET` (≥32 chars). If any is missing locally, tell me instead of faking it.

## When you finish
Give me: what you changed and why, anything from DESIGN.md you couldn't implement, and the remaining steps for me (Supabase migration, Vercel domain + CNAME `work → cname.vercel-dns.com`, env vars, pending TODOs).
