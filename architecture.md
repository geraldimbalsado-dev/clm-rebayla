# Architecture — Cebu Landmasters Properties

Next.js 15 (App Router, React 19) buyer-conversion funnel for an authorized broker selling Cebu Landmasters residential properties.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 App Router (RSC + Server Actions) |
| Styling | Tailwind CSS 4 (CSS-first config in `globals.css`) |
| UI primitives | shadcn/ui (`src/components/ui/`) |
| Forms | React Hook Form + Zod |
| Animations | framer-motion v12 (buttons, images, section entrances) |
| Database | Supabase (remote only — no local instance) |
| Tracking | Fire-and-forget Server Actions |

---

## Content Layer (`src/content/`)

All buyer-facing copy and product data lives here. **Never hardcode text or prices in components.**

| File | What lives here |
|---|---|
| `copy.ts` | `SITE` config, all CTA labels, headlines, contact URLs |
| `projects.ts` | 9 `Project` records + `UnitModel` arrays, filter helpers |
| `testimonials.ts` | Buyer testimonials (linked to projects via `projectId`) |
| `faqs.ts` | FAQs with categories (eligibility / payment / process / general) |

### Payment calculation

Defined in `src/types/index.ts` as pure helpers:

```
calcMonthlyAmortization(loanAmount, ratePerYear, termYears)
calcPaymentBreakdown(totalPrice, dpPercent?, ratePerYear?, termYears?)
```

Standard assumptions: **20% DP · 20-year term · 6.5% Pag-IBIG rate**.
`UnitModel.monthlyEstimate` is always computed at these standards.

---

## Project Portfolio (`src/content/projects.ts`)

9 residential properties. Sorted by `priceFrom` ascending for reference:

| Project ID | Location | Price From | Monthly From | Notes |
|---|---|---|---|---|
| `san-jose-maria` | Toledo City | ₱700,100 | ₱4,177 | 12% DP; large lot corrected to 153 sqm / ₱1.072M |
| `mirani-steps-danao` | Danao City | ₱2,440,000 | ₱14,554 | |
| `mivesa-garden-residences` | Banawa, Cebu City | ₱2,400,000 | ₱14,324 | RFO; range ₱2.4M–₱2.8M (estimate) |
| `casa-mira-towers-guadalupe` | Guadalupe, Cebu City | ₱3,500,000 | ₱20,885 | Pricing estimated; highlights say to contact agent |
| `casa-mira-towers-mandaue` | A.S. Fortuna, Mandaue | ₱3,650,000 | ₱21,778 | |
| `mandtra-residences` | Mandaue City | ₱3,760,000 | ₱22,436 | |
| `north-grove` | Pristina North, Mandaue | ₱5,515,776 | ₱32,906 | |
| `mivela-garden-residences` | Labangon, Cebu City | ₱7,990,000 | ₱47,678 | |
| `calle-104` | Cebu IT Park | ₱19,500,000 | ₱116,282 | 2BR 103 sqm; base price without parking (estimate) |

Featured (homepage grid): `san-jose-maria`, `mirani-steps-danao`, `mivesa-garden-residences`.

---

## Type System (`src/types/index.ts`)

All shared types. Safe to import from both server and client.

Key types: `Project`, `UnitModel`, `Testimonial`, `Faq`, `Lead`, `LeadScore_Result`, `QualificationAnswers`.

`UnitModel.bedrooms = 0` is used for studio and lot-only units. Components should display `"Studio"` or `"Lot Only"` (from `unit.name`) rather than `"0BR"` — the `FinancingClarity` component already handles this with `unit.bedrooms > 0 ? ... : unit.name`.

---

## Funnel Flow

```
/ (homepage)
  └─ /qualify (5-step form)
        ├─ Step 0: Buyer type (first_time / upgrader / ofw / investor)
        ├─ Step 1: Monthly income (bracket selection)
        ├─ Step 2: Total budget (bracket selection — 4 tiers up to ₱25M)
        ├─ Step 3: Move-in timing + employment + loan + preferred area (optional)
        │           Areas: cebu_city | mandaue | north_cebu | any
        └─ Step 4: Name + phone + email → submitLead()
              └─ /results?leadId=<uuid>[&loc=<area>]
```

The `loc` param drives project ordering in `getRecommendedProjects()`:

```
cebu_city  → mivesa-garden-residences (first)
mandaue    → casa-mira-towers-mandaue (first)
north_cebu → mirani-steps-danao (first)
any        → cheapest monthly first
```

---

## Lead Scoring (`src/lib/scoring/index.ts`)

Pure deterministic function. Input: `QualificationAnswers`. Output: `LeadScore_Result`.

| Factor | Points |
|---|---|
| Income ≥ ₱50k | +30 |
| Income ₱30–50k | +22 |
| Income ₱20–30k | +15 |
| Income ₱15–20k | +8 |
| Income-budget alignment (DTI 35%) | 0–20 |
| Move-in: ASAP / 6mo / 1yr / browsing | 25 / 18 / 10 / 2 |
| Employed | +15 |
| Existing loan | −10 |
| OFW / First-time / Upgrader / Investor | +10 / +8 / +6 / +4 |

Bands: **hot** ≥ 70 · **warm** 40–69 · **cold** < 40.

Budget eligibility uses `getProjectsByBudget(answers.budget)` → `p.priceFrom ≤ maxBudget`.

---

## Module Public APIs

Import these paths — never the underlying `lib/` files directly.

| Import path | Exports |
|---|---|
| `@/modules/leads` | `submitLead` |
| `@/modules/funnel` | `useTrack`, `trackFunnelEvent` |
| `@/lib/validation` | all Zod schemas and `QualificationFormValues` |
| `@/content/copy` | `SITE`, `HERO`, `PAYMENT_SECTION`, etc. |
| `@/content/projects` | `PROJECTS`, `FEATURED_PROJECTS`, `getProjectById`, `getProjectsByBudget` |

---

## Supabase Clients

| File | Usage |
|---|---|
| `src/lib/supabase/server.ts` | Server Components + Server Actions (session + service-role) |
| `src/lib/supabase/client.ts` | Client Components only |

Service-role client in `server.ts` bypasses RLS for lead/event inserts.
Tables: `leads`, `funnel_events`. Static data (projects/faqs/etc.) is read from `src/content/`, not the DB.

---

## Design Tokens (Tailwind 4 / `globals.css`)

```
--primary          → CTA orange  (buttons, urgency)
--accent           → Brand navy  (headers, trust signals)
--secondary        → Soft navy   (card backgrounds, tints)
--brand-light      → Light tint  (section backgrounds)
```

Navy oklch: `oklch(0.30 0.14 255)` dark · `oklch(0.35 0.15 255)` accent · `oklch(0.18 0.10 255)` darkest.

---

## Conversion Rules (non-negotiable)

1. Every section must have a visible CTA.
2. Monthly payment appears **before** total price everywhere.
3. Trust signals (PSE-listed, 50+ communities, Pag-IBIG ready) appear near every CTA.
4. CTA hierarchy: "Tingnan Kung Qualify Ka" → "Makipag-usap sa Agent" → "Makita ang Property".
5. All layouts mobile-first (375px baseline), desktop at `md:` / `lg:`.

---

## Known Pending Items

| Item | Status |
|---|---|
| 38 Park Avenue project | Excluded — no pricelist available |
| Astra Corporate Center | Excluded — commercial/office, not residential |

## Completed Items

| Item | Notes |
|---|---|
| WhatsApp removal | Done — all 9 files updated; only Messenger CTA remains |
| framer-motion animations | All buttons (`MotionLink`, `motion.button`) and images (variants propagation for card hover zoom) animated across all pages |
| Hero background image | `CLI.jpg` with `bg-black/55` overlay replaces solid blue gradient in `HeroSection.tsx` |
| `PropertiesGrid` client component | Extracted from `app/properties/page.tsx` to satisfy Server Component + `metadata` constraint |
| Project pricing corrections | San Jose Maria (12% DP, large lot corrected), Mivesa (range estimate), CMT Guadalupe (estimated disclaimer), Calle 104 (base price without parking, renamed to 2BR) |

---

## Component Map

```
src/
├── app/
│   ├── page.tsx                    Homepage (all marketing sections)
│   ├── qualify/page.tsx            5-step qualification form
│   ├── results/page.tsx            Score + recommendations (server-rendered)
│   ├── properties/page.tsx         All properties listing
│   ├── properties/[slug]/page.tsx  Property detail
│   ├── about/page.tsx              Agent contact page
│   ├── faq/page.tsx                FAQ accordion
│   └── privacy/page.tsx            Privacy policy
├── components/
│   ├── marketing/                  Homepage sections
│   │   ├── HeroSection             Headline + dual CTA
│   │   ├── TrustStrip              4 trust signals
│   │   ├── WhyCasaMira             Value props
│   │   ├── QualifyTeaser           CTA call-out
│   │   ├── FeaturedProjects        Property cards grid
│   │   ├── FinancingClarity        Payment comparison table
│   │   ├── AgentSection            Broker bio + photo
│   │   ├── TestimonialsSection     Buyer quotes
│   │   ├── FinalCTA                Bottom CTA
│   │   └── FloatingCTA             Sticky button
│   ├── funnel/                     Qualification form
│   │   ├── QualificationForm       Orchestrator (state + submit)
│   │   ├── FunnelProgress          Progress bar
│   │   ├── StepBuyerType           Step 0
│   │   ├── StepIncome              Step 1
│   │   ├── StepBudget              Step 2
│   │   ├── StepTiming              Step 3 (timing + location)
│   │   └── StepContact             Step 4 (contact + submit)
│   ├── results/                    Results page
│   │   ├── ResultsView             Full results layout
│   │   └── ScoreBadge              hot/warm/cold indicator
│   ├── property/                   Property detail page islands
│   │   ├── PropertiesGrid          Animated grid for /properties page (client component)
│   │   ├── PaymentCalculator       Interactive unit selector
│   │   ├── PropertyCTA             Contact agent
│   │   ├── StickyInquiryCTA        Sticky bottom bar
│   │   └── PropertyPageTracker     View tracking
│   └── layout/
│       ├── Navbar                  Transparent top nav
│       └── Footer                  Contact + legal
└── lib/
    ├── scoring/index.ts            Lead scoring (pure fn)
    ├── results/recommendations.ts  Project ordering for results
    ├── results/messaging.ts        Personalized results copy
    ├── actions/leads.ts            submitLead() server action
    ├── actions/funnel-events.ts    trackFunnelEvent() server action
    ├── session.ts                  Browser session ID
    └── validation/qualification.ts Zod schemas (5 steps + full)
```
