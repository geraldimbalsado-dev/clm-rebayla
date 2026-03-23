/**
 * Deterministic, personalized copy for the results page.
 * Pure function — safe to call server-side. No AI, no randomness.
 */

import type { Lead, LeadScore, BuyerType, MoveInTiming } from "@/types";

export interface ResultsMessaging {
  headline: string;
  subheadline: string;
  buyerContext: string;
  timingNote: string;
  nextStepPrompt: string;
}

function getFirstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? fullName;
}

const SCORE_COPY: Record<
  LeadScore,
  { headline: (name: string) => string; subheadline: string; nextStepPrompt: string }
> = {
  hot: {
    headline: (name) => `${name}, you qualify!`,
    subheadline:
      "Based on your income and budget, you have a strong chance of being approved for Pag-IBIG or bank financing.",
    nextStepPrompt:
      "Talk to our agent now. We're ready to help you start the process.",
  },
  warm: {
    headline: (name) => `${name}, there's a great opportunity for you!`,
    subheadline:
      "Your chances of qualifying are high — there are just a few things to prepare before applying.",
    nextStepPrompt:
      "Consult with our agent to find out the exact requirements and timeline.",
  },
  cold: {
    headline: (name) => `${name}, you've taken the right first step.`,
    subheadline:
      "We can't guarantee qualification just yet, but there are many ways to speed up the process.",
    nextStepPrompt: "Consultation is free — we'll help you plan your next steps.",
  },
};

const BUYER_TYPE_CONTEXT: Record<BuyerType, string> = {
  first_time:
    "As a first-time buyer, you get additional Pag-IBIG benefits — including lower interest rates and a higher loan ceiling.",
  ofw: "As an OFW, you can process your Pag-IBIG loan even while abroad. Our agent will assist with the entire process remotely.",
  upgrader:
    "Your existing property can strengthen your application. Flexible payment terms are available for upgraders.",
  investor:
    "Cebu Landmasters properties have strong rental demand and good resale value — one of the solid investments in Cebu.",
};

const TIMING_NOTE: Record<MoveInTiming, string> = {
  asap: "Ready-for-occupancy (RFO) units are available — you can move in as soon as possible.",
  "6_months":
    "Within 6 months, you can complete all the paperwork and be ready to move in.",
  "1_year":
    "You have plenty of time to prepare everything — from the down payment to loan approval.",
  just_looking:
    "Even if you're still exploring, the right time to start planning is now — the sooner you start, the more you can save.",
};

export function getResultsMessaging(lead: Lead): ResultsMessaging {
  const firstName = getFirstName(lead.name);
  const scoreCopy = SCORE_COPY[lead.score];
  return {
    headline: scoreCopy.headline(firstName),
    subheadline: scoreCopy.subheadline,
    buyerContext: BUYER_TYPE_CONTEXT[lead.buyer_type],
    timingNote: TIMING_NOTE[lead.move_in_timing],
    nextStepPrompt: scoreCopy.nextStepPrompt,
  };
}
