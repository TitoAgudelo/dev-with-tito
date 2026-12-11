# work.tito.website — Design spec: "La conversación" · "Atardecer en la Sabana"

Status: approved by Tito (2026-12-10). Implemented on branch feat/work-subdomain; this file is the source of truth for future changes.

## 1. Purpose

A Spanish-only landing on `work.tito.website` that sells digital services to **local Colombian businesses** (web pages, mobile apps, AI/WhatsApp assistants, online stores, custom systems) and turns visitors into **requests stored in Supabase**, managed from `/admin`.

## 2. Concept

The whole landing is **one chat conversation** between fictional local business owners and Tito:

| Character | Business | Role in the story |
|---|---|---|
| Doña Marta | Panadería La Espiga | The problem: "nobody finds me on Google" |
| Andrés | Taller Moto Express | "What exactly do you do?" / "How would working with you be?" |
| Laura | Consultorio Sonrisa | "Why should I trust you?" |
| Camilo | Emprendedor | "How much does it cost?" |

Tito answers on the right. Each section of a classic landing is told as a chat moment:

| Landing section | Chat device |
|---|---|
| Hero | Greeting bubble → giant headline bubble "HAZ CRECER TU NEGOCIO." → contact card (13+ años · 2016 Toptal · 24 h) → quick-reply chips |
| Value / pillars | Tito's reply with 5 numbered pillars (Presencia, Ventas, Atención, Operación, Crecimiento) |
| Services | "Attachments": 5 cards with illustrated UI mockups (web, app, chat, shop, dashboard) |
| Audience | Chips: restaurantes y comercios, salud y servicios, emprendedores, empresas establecidas |
| Trust | "Forwarded" message with the client grid + link preview of the Toptal profile + 3 reasons |
| Process | 4 **voice notes** (play button + waveform); tapping reveals the transcript |
| Plans | 3 **quote documents** ("Cotización · Plan.pdf"); the featured one is sun yellow with a coral stamp |
| FAQ | Owner question bubbles; tapping one reveals Tito's answer bubble |
| Closing | "Escribiendo…" indicator → final message with CTAs |
| Footer | Ink block with a giant "¿HABLAMOS?" |

**It must not look like WhatsApp** (no green palette, no doodle wallpaper, no chat-list sidebar) and must not copy the Dribbble references (Treza, Bonsai) that were only mood input.

## 3. Visual identity — "Atardecer en la Sabana"

### Palette (CSS variables in `app/negocios.css`, scoped to `.negocios`)

| Token | Hex | Use |
|---|---|---|
| `--c-ink` | `#1E1636` | Base: Tito's bubbles, index sidebar, footer, borders, hard shadows |
| `--c-ink-2` | `#2D2350` | Closing bubble |
| `--c-cream` | `#FFF6EA` | Page background, text on ink |
| `--c-paper` | `#FFFDF8` | Client bubbles, cards, header, composer |
| `--c-coral` | `#FF5A3C` (strong `#C9341A`) | Every call to action (ink text on coral), headline bubble, play buttons. Strong is for hover and small coral text on cream (AA) |
| `--c-sun` | `#FFC23D` | Highlights: featured plan, stickers, stats, ticks, footer title |
| `--c-lilac` | `#B9A7FF` | Secondary accent, decorative only (too light for focus rings) |
| `--c-focus` | `#5A39C2` | Focus rings (`--c-sun` on ink surfaces) |
| `--c-mint` | `#2FBF8F` | "Online" dot, success |
| `--c-sky` | `#7CC8FF` | Tone for one service/character |

Background: warm cream with large, soft radial gradients (sun, lilac, coral, sky) — no patterns.

### Typography
- Display: **Anton** (self-hosted, `public/fonts/anton/`, OFL licence included), uppercase, line-height 0.92. Used for the headline, card titles, stats, voice-note titles, "¿HABLAMOS?".
- Body: the site's Inter Variable.

### Shape language
- **Tito bubbles**: solid ink, cream text, radius 1.3rem, bottom-right corner 0.35rem.
- **Client bubbles**: paper, 2px ink border, **hard offset shadow** `3px 3px 0 ink`, top-left corner 0.35rem; the name is a small rotated colored "sticker" pill.
- Cards, buttons, header, composer: 2px ink border + hard shadow (4px, 6px for emphasis). Buttons press in on `:active`.
- Slight rotations (±1–8°) on the headline bubble, attachments, stickers and stamps. Never on body text blocks.

### Layout
- Desktop (>1080px): left **timeline index** (ink column: times 9:00…9:25, labels, dots; the chapter in view is highlighted coral/sun via IntersectionObserver) + conversation column (max 52rem).
- Floating pill header (avatar "TA" in sun, name, online status, coral CTA; on mobile the CTA reads "Cotizar").
- **Sticky composer** at the bottom: whatever the visitor types becomes `/solicitud?desc=…` and pre-fills the form; empty state shows a mic button that opens WhatsApp.
- Mobile: single column, index hidden, quotes and attachments scroll horizontally with snap.

### Motion
- Bubbles slide/scale in on scroll (`data-reveal` + IntersectionObserver), enabled only by JS and disabled with `prefers-reduced-motion`.
- Typing dots animation; no pinned scroll, no scroll-jacking.

## 4. Request flow (`/solicitud`)
1. **Intro (preamble)**: left — pill "COTIZA TU PROYECTO", title "Tu proyecto a tiempo y dentro del presupuesto", lead, ink "Empezar" button, 5 expandable benefits (Alcance claro, Cronograma por semanas, Precio por escrito, Avances que puedes ver, Soporte). Right — ink panel with soft gradients and a white card that changes per benefit (scope checklist, weekly planning, proposal split, progress chips, support chat).
2. **6-step form**: needs (multi-select) · description · timeline + optional date · budget range · business name + sector · contact (name, WhatsApp, optional email, Habeas Data consent). Pre-fills from `?need=`, `?plan=`, `?desc=` and UTM params. Honeypot field.
3. Success state with a WhatsApp follow-up button.

## 5. Files

| Area | Path |
|---|---|
| Copy (all texts, characters, plans, FAQ) | `content/negocios.ts` |
| Form steps, labels, errors, intro copy, options, consent version | `content/solicitud.ts` |
| Landing | `app/components/negocios/NegociosPage.tsx` |
| Chat primitives (Msg, Avatar, DateChip, SystemNote, Chapter) | `app/components/negocios/ChatParts.tsx` |
| Client behaviour (reveal, index highlight, composer) | `app/components/negocios/ChatClient.tsx` |
| UI mockup illustrations | `app/components/negocios/Visuals.tsx` |
| Header/footer for form and legal pages | `app/components/negocios/NegociosShell.tsx` |
| Intro + form | `SolicitudFlow.tsx`, `RequestForm.tsx` |
| Styles | `app/negocios.css` (admin: `app/admin.css`) |
| Routes | `app/(work)/negocios`, `solicitud`, `privacidad`, `admin/*`; `app/api/leads` |
| Subdomain routing | `middleware.ts` (`work.*` → `/negocios`; main-domain work routes redirect to the subdomain) |
| Database | `supabase/migrations/20261210000000_leads.sql` |

## 6. Open items (owner: Tito)
- ~~Plan "desde" prices and budget ranges~~ — done: Presencia $1.500.000, Negocio $4.500.000, A la medida $12.000.000; budget ranges bracket them (ids `5_12m`, `mas_12m`).
- Official client logos in `public/logos/` (monogram tiles until then); confirm any NDA-restricted names.
- Huckberry is confirmed (on Tito's Toptal profile: React developer, e-commerce with Next.js).
- Review the privacy policy text (Ley 1581 de 2012).
- Run the Supabase migration; set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`; add `work.tito.website` in Vercel + CNAME `work → cname.vercel-dns.com`.
- Optionally replace the fictional characters with real clients who agree to appear.

## 7. Guardrails
- Spanish copy, warm and plain (no jargon); keep "tú".
- WCAG AA contrast (CTA text on coral is ink, not white; focus ring `--c-focus`); visible focus rings; content fully readable without JS.
- No WhatsApp branding/colors beyond the official wa.me links; no copied third-party designs or logos drawn in code.
