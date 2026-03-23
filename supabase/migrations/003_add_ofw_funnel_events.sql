-- ============================================================
-- Migration 003: Add OFW funnel event types
--
-- Keeps funnel_event_type enum in sync with FunnelEvent union
-- in src/types/index.ts.
--
-- Run in Supabase SQL Editor after 002_update_funnel_event_enum.sql.
-- ============================================================

alter type funnel_event_type add value if not exists 'ofw_cta_click';
alter type funnel_event_type add value if not exists 'ofw_assistance_cta_click';
