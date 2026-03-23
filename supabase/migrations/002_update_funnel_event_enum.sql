-- ============================================================
-- Migration 002: Add funnel event types added in Phases 4–5
--
-- The funnel_event_type enum must stay in sync with the
-- FunnelEvent union in src/types/index.ts. Any mismatch causes
-- silent insert failures (swallowed by useTrack's .catch()).
--
-- Run in Supabase SQL Editor after 001_initial_schema.sql.
-- ============================================================

alter type funnel_event_type add value if not exists 'property_recommendation_clicked';
alter type funnel_event_type add value if not exists 'talk_to_agent_clicked';
alter type funnel_event_type add value if not exists 'property_page_viewed';
alter type funnel_event_type add value if not exists 'property_cta_clicked';
alter type funnel_event_type add value if not exists 'reserve_cta_clicked';
