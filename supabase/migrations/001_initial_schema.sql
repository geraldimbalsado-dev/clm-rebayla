-- ============================================================
-- Casa Mira Cebu — Initial Schema
-- Run in Supabase SQL Editor
-- ============================================================

-- ── Extensions ───────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── Enums ────────────────────────────────────────────────────

create type buyer_type as enum ('first_time', 'upgrader', 'investor', 'ofw');
create type move_in_timing as enum ('asap', '6_months', '1_year', 'just_looking');
create type lead_score as enum ('hot', 'warm', 'cold');
create type lead_status as enum ('new', 'contacted', 'qualified', 'converted', 'lost');
create type funnel_event_type as enum (
  'hero_cta_click',
  'qualification_started',
  'qualification_step_complete',
  'qualification_completed',
  'results_viewed',
  'payment_calculator_used',
  'messenger_cta_click',
  'whatsapp_cta_click',
  'lead_submitted'
);
create type project_status as enum ('available', 'selling_fast', 'few_units_left', 'sold_out');

-- ── projects ─────────────────────────────────────────────────
create table projects (
  id            text primary key,
  name          text not null,
  developer     text not null default 'Cebu Landmasters',
  location      text not null,
  city          text not null,
  tagline       text,
  description   text,
  status        project_status not null default 'available',
  price_from    numeric not null,
  price_to      numeric not null,
  monthly_from  numeric not null,
  hero_image    text,
  amenities     text[] not null default '{}',
  highlights    text[] not null default '{}',
  is_featured   boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ── unit_models ───────────────────────────────────────────────
create table unit_models (
  id                  text primary key,
  project_id          text not null references projects(id) on delete cascade,
  name                text not null,
  floor_area          numeric not null,
  lot_area            numeric,
  bedrooms            int not null,
  bathrooms           int not null,
  price_from          numeric not null,
  monthly_estimate    numeric not null,
  down_payment_pct    numeric not null default 0.20,
  image               text,
  is_available        boolean not null default true,
  created_at          timestamptz not null default now()
);

create index unit_models_project_id_idx on unit_models(project_id);

-- ── testimonials ─────────────────────────────────────────────
create table testimonials (
  id            uuid primary key default uuid_generate_v4(),
  name          text not null,
  location      text,
  buyer_type    text,
  quote         text not null,
  project_name  text,
  rating        int not null default 5 check (rating between 1 and 5),
  image_url     text,
  is_active     boolean not null default true,
  display_order int not null default 0,
  created_at    timestamptz not null default now()
);

-- ── faqs ─────────────────────────────────────────────────────
create table faqs (
  id            uuid primary key default uuid_generate_v4(),
  question      text not null,
  answer        text not null,
  category      text not null default 'general',
  display_order int not null default 0,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ── leads ────────────────────────────────────────────────────
create table leads (
  id                      uuid primary key default uuid_generate_v4(),
  name                    text not null,
  phone                   text not null,
  email                   text,
  buyer_type              buyer_type not null,
  monthly_income          numeric not null,
  budget                  numeric not null,
  move_in_timing          move_in_timing not null,
  has_existing_loan       boolean not null default false,
  is_employed             boolean not null default true,
  score                   lead_score not null,
  score_value             int not null,
  score_reasons           text[] not null default '{}',
  recommended_project_ids text[] not null default '{}',
  estimated_monthly       numeric,
  max_affordable_price    numeric,
  status                  lead_status not null default 'new',
  notes                   text,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now()
);

create index leads_score_idx on leads(score);
create index leads_status_idx on leads(status);
create index leads_created_at_idx on leads(created_at desc);

-- ── funnel_events ─────────────────────────────────────────────
create table funnel_events (
  id          uuid primary key default uuid_generate_v4(),
  session_id  text not null,
  lead_id     uuid references leads(id) on delete set null,
  event       funnel_event_type not null,
  metadata    jsonb,
  created_at  timestamptz not null default now()
);

create index funnel_events_session_idx on funnel_events(session_id);
create index funnel_events_lead_idx on funnel_events(lead_id);
create index funnel_events_event_idx on funnel_events(event);
create index funnel_events_created_at_idx on funnel_events(created_at desc);

-- ── RLS ──────────────────────────────────────────────────────
-- All tables are write-only from the public (anon) client for leads and events.
-- Read access is for service role only (no public admin panel in MVP).

alter table projects enable row level security;
alter table unit_models enable row level security;
alter table testimonials enable row level security;
alter table faqs enable row level security;
alter table leads enable row level security;
alter table funnel_events enable row level security;

-- Public can read projects, unit_models, testimonials, faqs
create policy "Public read projects" on projects for select using (true);
create policy "Public read unit_models" on unit_models for select using (true);
create policy "Public read testimonials" on testimonials for select using (is_active = true);
create policy "Public read faqs" on faqs for select using (is_active = true);

-- Public can insert leads and funnel_events (anon inserts via server action)
-- Note: server actions use the service role client which bypasses RLS.
-- These policies are for if you ever allow direct client-side writes.
create policy "Anon insert leads" on leads for insert with check (true);
create policy "Anon insert funnel_events" on funnel_events for insert with check (true);

-- ── updated_at trigger ────────────────────────────────────────
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger leads_updated_at
  before update on leads
  for each row execute function set_updated_at();
