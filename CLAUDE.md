# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Next.js 15 (App Router, React 19) buyer-conversion funnel website for an authorized broker selling Cebu Landmasters Casa Mira properties. Targets first-time homebuyers, OFWs, and working-class Filipino families. Primary goal: maximize qualified buyer inquiries. Uses Supabase for lead persistence, React Hook Form + Zod for the multi-step qualification form, framer-motion for animations, and shadcn/ui for UI primitives.

## Commands

```bash
npm run dev          # start dev server on port 3001 (Turbopack)
npm run build        # production build
npm run lint         # ESLint
npm run type-check   # tsc --noEmit
```

No test runner. No local Supabase — all DB work targets the remote Supabase project.

## Environment

Required (see `.env.example`):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL`

## Architecture

### Content layer (`src/content/`)
All marketing copy and product data lives here — never hardcode buyer-facing text in components.
- `copy.ts` — all CTA labels, headlines, site config, contact links
- `projects.ts` — Project and UnitModel data, filtering helpers
- `testimonials.ts` — buyer testimonials
- `faqs.ts` — FAQs with categories

### Types (`src/types/index.ts`)
All shared types, enums, and pure calculation helpers (`calcPaymentBreakdown`, `calcMonthlyAmortization`). Importable from both server and client contexts.

### Lead scoring (`src/lib/scoring/index.ts`)
Deterministic scoring logic. Input: `QualificationAnswers`. Output: `LeadScore_Result` (hot/warm/cold, 0–100 score value, recommended projects, estimated monthly). No AI — pure function, fully testable.

### Supabase clients
- `lib/supabase/server.ts` — Server Components and Server Actions (session-based)
- `lib/supabase/client.ts` — Client Components only
- Service role client in `server.ts` — used for lead/event inserts from server actions (bypasses RLS)

### Server Actions
- `lib/actions/leads.ts` — `submitLead()`: scores, persists to `leads` table
- `lib/actions/funnel-events.ts` — `trackFunnelEvent()`: fire-and-forget event tracking

### Module public APIs
App pages and components must import via module paths, not directly from `lib/`:
- `@/modules/leads` — lead submission (`submitLead`)
- `@/modules/funnel` — client-side tracking hook (`useTrack`), server action (`trackFunnelEvent`)
- `@/lib/validation` — Zod schemas and form types (use the index, not the sub-file directly)

### Components
- `components/marketing/` — homepage sections (Hero, WhyCasaMira, FeaturedProjects, etc.)
- `components/funnel/` — multi-step qualification form and step components
- `components/results/` — qualification results view and score badge
- `components/property/` — property detail page islands (PaymentCalculator, PropertyCTA, etc.)
- `components/layout/` — Navbar, Footer
- `components/ui/` — shadcn/ui primitives (do not modify directly)

### Funnel flow
1. Homepage → hero CTA → `/qualify`
2. Multi-step form (5 steps): buyer type → income → budget → timing → contact
3. On submit: score lead, persist to Supabase, redirect to `/results?leadId=...`
4. Results page: score badge, recommended projects, payment breakdown, contact CTAs

### Session tracking
`lib/session.ts` — `getSessionId()` returns a stable browser session ID (sessionStorage). Used as `session_id` for all `funnel_events` rows.

## Key Conventions

### Copy and content
Always import copy from `@/content/copy` — never write buyer-facing text inline in components. Numbers (prices, monthly estimates) come from `@/content/projects`.

### Payment display
Always show estimated monthly payment more prominently than total price. Use `calcPaymentBreakdown()` from `@/types` for consistent calculations. Standard assumptions: 20% DP, 20-year term, 6.5% Pag-IBIG rate.

### Styling
Tailwind 4 (CSS-first config in `globals.css`, no `tailwind.config.ts`). Design tokens:
- `--primary` / `text-primary` — CTA orange (buttons, urgency)
- `--accent` / `text-accent` — Brand green (trust, headers)
- `--brand-light` — soft green background tints
- shadcn/ui components for forms and cards; `cn()` from `@/lib/utils` for conditional classes

### Conversion rules
- Every section must have a visible CTA
- CTA hierarchy: "Tingnan Kung Qualify Ka" > "Makipag-usap sa Agent" > "Makita ang Property"
- Monthly payment must appear before total price in all property cards
- Trust signals (PSE-listed, 50+ communities, Pag-IBIG ready) appear near every CTA

### Mobile-first
All layouts default to single-column mobile. Desktop breakpoints at `md:` and `lg:`. Test all forms on 375px width.

## Database

Supabase project. Run migrations in order in the Supabase SQL Editor. No local migration runner.
1. `supabase/migrations/001_initial_schema.sql` — all tables, enums, RLS policies
2. `supabase/migrations/002_update_funnel_event_enum.sql` — adds funnel event types from Phases 4–5

Tables: `projects`, `unit_models`, `testimonials`, `faqs`, `leads`, `funnel_events`

Note: projects/unit_models/testimonials/faqs are managed via `src/content/` files (static data). The DB tables exist for future CMS use — current MVP reads from content files.
