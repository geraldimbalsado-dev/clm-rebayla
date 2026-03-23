"use server";

import { createSupabaseServiceClient } from "@/lib/supabase/server";
import type { FunnelEvent, ActionResult } from "@/types";

export async function trackFunnelEvent(
  event: FunnelEvent,
  sessionId: string,
  leadId?: string,
  metadata?: Record<string, unknown>
): Promise<ActionResult<void>> {
  const supabase = createSupabaseServiceClient();

  const { error } = await supabase.from("funnel_events").insert({
    session_id: sessionId,
    lead_id: leadId ?? null,
    event,
    metadata: metadata ?? null,
  });

  if (error) {
    // Non-blocking — log but don't surface to user
    console.error("Funnel event error:", error);
    return { success: false, error: error.message };
  }

  return { success: true, data: undefined };
}
