import type { Metadata } from "next";
import Link from "next/link";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { getResultsMessaging } from "@/lib/results/messaging";
import { getRecommendedProjects } from "@/lib/results/recommendations";
import { ResultsView } from "@/components/results";
import type { Lead } from "@/types";

export const metadata: Metadata = {
  title: "Your Results",
  description: "See your personalized property recommendations and estimated monthly payment.",
  robots: { index: false }, // personal results — exclude from search
};

interface Props {
  searchParams: Promise<{ leadId?: string; loc?: string }>;
}

// ─── Fallback shown when leadId is absent or lead cannot be found ─────────────

function NoLeadFallback() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="max-w-sm">
        <div className="mb-4 text-5xl" aria-hidden>
          🏠
        </div>
        <h1 className="text-2xl font-bold">Complete Your Assessment</h1>
        <p className="mt-3 text-muted-foreground">
          To see your personalized results, please complete the 2-minute qualification form first.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/qualify"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Start the Assessment →
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ResultsPage({ searchParams }: Props) {
  const { leadId, loc } = await searchParams;

  // Guard: missing or malformed leadId (rejects garbage before hitting Supabase)
  if (!leadId || !UUID_REGEX.test(leadId)) {
    return <NoLeadFallback />;
  }

  // Fetch lead — service client bypasses RLS (results page uses UUID as access token pattern)
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .eq("id", leadId)
    .single();

  // Guard: lead not found or DB error (Supabase not configured, invalid UUID, etc.)
  if (error || !data) {
    return <NoLeadFallback />;
  }

  const lead = data as Lead;

  // Compute recommendations and messaging server-side — no client bundle cost
  const recommendedProjects = getRecommendedProjects(lead, loc);
  const messaging = getResultsMessaging(lead);

  return (
    <ResultsView
      lead={lead}
      recommendedProjects={recommendedProjects}
      messaging={messaging}
      leadId={leadId}
    />
  );
}
