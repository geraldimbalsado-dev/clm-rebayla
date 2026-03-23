import type { QualificationAnswers, LeadScore_Result, LeadScore } from "@/types";
import { calcPaymentBreakdown } from "@/types";
import { PROJECTS, getProjectsByBudget } from "@/content/projects";

/**
 * Deterministic lead scoring.
 *
 * Score bands:
 *   hot  = 70–100  (ready to buy, good income, near-term move)
 *   warm = 40–69   (qualified but slower or tighter budget)
 *   cold = 0–39    (unqualified or just browsing)
 *
 * Pure function — safe to call client-side or server-side.
 */

function scoreFromBand(value: number): LeadScore {
  if (value >= 70) return "hot";
  if (value >= 40) return "warm";
  return "cold";
}

/** Max affordable total price based on income using Pag-IBIG DTI ~35% rule */
function maxAffordablePrice(monthlyIncome: number): number {
  const maxMonthly = monthlyIncome * 0.35;
  // At 6.5% / 20yr, monthly rate multiplier ≈ 0.00746
  const MONTHLY_RATE_MULTIPLIER = 0.00746;
  const loanAmount = maxMonthly / MONTHLY_RATE_MULTIPLIER;
  const totalPrice = loanAmount / 0.8; // assume 20% DP
  return Math.round(totalPrice);
}

export function scoreLeadQualification(answers: QualificationAnswers): LeadScore_Result {
  let scoreValue = 0;
  const reasons: string[] = [];

  // ── Income level (0–30 pts) ──────────────────────────────────────────────
  const maxPrice = maxAffordablePrice(answers.monthlyIncome);
  const canAfford = maxPrice >= answers.budget * 0.9; // allow 10% stretch

  if (answers.monthlyIncome >= 50_000) {
    scoreValue += 30;
    reasons.push("Strong income relative to your budget.");
  } else if (answers.monthlyIncome >= 30_000) {
    scoreValue += 22;
    reasons.push("Income is sufficient for most unit types.");
  } else if (answers.monthlyIncome >= 20_000) {
    scoreValue += 15;
    if (canAfford) reasons.push("You can qualify for entry-level units via Pag-IBIG.");
  } else if (answers.monthlyIncome >= 15_000) {
    scoreValue += 8;
    reasons.push("May qualify at the lowest price range using combined income.");
  } else {
    reasons.push("Additional information needed to fully assess eligibility.");
  }

  // ── Income-budget alignment (0–20 pts) ──────────────────────────────────
  if (canAfford) {
    scoreValue += 20;
  } else if (maxPrice >= answers.budget * 0.7) {
    scoreValue += 10;
    reasons.push("Budget is slightly above estimated affordability — solutions are available.");
  } else {
    reasons.push("A lower budget or co-borrower may be needed.");
  }

  // ── Move-in timing (0–25 pts) ────────────────────────────────────────────
  if (answers.moveInTiming === "asap") {
    scoreValue += 25;
    reasons.push("You're ready — RFO units are available.");
  } else if (answers.moveInTiming === "6_months") {
    scoreValue += 18;
    reasons.push("6 months — the perfect time to start the process now.");
  } else if (answers.moveInTiming === "1_year") {
    scoreValue += 10;
  } else {
    scoreValue += 2; // just_looking
  }

  // ── Employment status (0–15 pts) ────────────────────────────────────────
  if (answers.isEmployed) {
    scoreValue += 15;
  } else {
    scoreValue += 5;
    reasons.push("Self-employed or other income source — options are still available.");
  }

  // ── Existing loan penalty (–10 pts) ─────────────────────────────────────
  if (answers.hasExistingLoan) {
    scoreValue = Math.max(0, scoreValue - 10);
    reasons.push("Existing loan detected — this lowers your DTI but solutions exist.");
  }

  // ── Buyer type bonus (0–10 pts) ─────────────────────────────────────────
  if (answers.buyerType === "ofw") {
    scoreValue += 10;
    reasons.push("OFW — high qualification rate for Pag-IBIG and bank financing.");
  } else if (answers.buyerType === "first_time") {
    scoreValue += 8;
    reasons.push("First-time buyer — additional Pag-IBIG benefits apply.");
  } else if (answers.buyerType === "upgrader") {
    scoreValue += 6;
  } else {
    scoreValue += 4;
  }

  scoreValue = Math.min(100, Math.max(0, scoreValue));

  // ── Recommended projects ─────────────────────────────────────────────────
  const eligible = getProjectsByBudget(answers.budget);
  const recommendedProjects =
    eligible.length > 0
      ? eligible.map((p) => p.id)
      : PROJECTS.slice(0, 1).map((p) => p.id);

  // ── Estimated monthly ────────────────────────────────────────────────────
  const targetPrice =
    eligible.length > 0 ? eligible[0].priceFrom : PROJECTS[0].priceFrom;
  const breakdown = calcPaymentBreakdown(targetPrice);

  return {
    score: scoreFromBand(scoreValue),
    scoreValue,
    reasons,
    recommendedProjects,
    estimatedMonthly: breakdown.totalMonthly,
    maxAffordablePrice: maxPrice,
  };
}

export function getScoreLabel(score: LeadScore): string {
  switch (score) {
    case "hot":
      return "Highly Qualified";
    case "warm":
      return "Likely to Qualify";
    case "cold":
      return "May Need Assistance";
  }
}

export function getScoreColor(score: LeadScore): string {
  switch (score) {
    case "hot":
      return "text-green-700 bg-green-100";
    case "warm":
      return "text-yellow-700 bg-yellow-100";
    case "cold":
      return "text-slate-600 bg-slate-100";
  }
}
