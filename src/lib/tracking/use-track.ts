"use client";

import { useCallback } from "react";
import { getSessionId } from "@/lib/session";
import { trackFunnelEvent } from "@/lib/actions/funnel-events";
import type { FunnelEvent } from "@/types";

/**
 * Client-side hook for firing funnel events.
 * Automatically attaches session ID. Fire-and-forget — never throws.
 *
 * Usage:
 *   const track = useTrack();
 *   track("hero_cta_click");
 *   track("qualification_step_complete", { step: 2 });
 */
export function useTrack(leadId?: string) {
  const track = useCallback(
    (event: FunnelEvent, metadata?: Record<string, unknown>) => {
      const sessionId = getSessionId();
      void trackFunnelEvent(event, sessionId, leadId, metadata).catch(() => {
        // Tracking is non-critical — silently absorb failures
      });
    },
    [leadId]
  );

  return track;
}
