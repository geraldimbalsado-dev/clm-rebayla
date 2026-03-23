"use server";

import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { scoreLeadQualification } from "@/lib/scoring";
import { answersSchema } from "@/lib/validation";
import type { QualificationAnswers, ActionResult, Lead } from "@/types";

export async function submitLead(
  answers: QualificationAnswers
): Promise<ActionResult<{ leadId: string; score: Lead["score"] }>> {
  // Server-side re-validation — server actions are callable directly via POST,
  // so TypeScript types alone provide no runtime protection.
  const parsed = answersSchema.safeParse(answers);
  if (!parsed.success) {
    console.warn("submitLead: invalid payload rejected", parsed.error.issues);
    return { success: false, error: "Your answers are invalid. Please try again." };
  }

  const validAnswers = parsed.data;
  const scoring = scoreLeadQualification(validAnswers);
  const supabase = createSupabaseServiceClient();

  const { data, error } = await supabase
    .from("leads")
    .insert({
      name: validAnswers.name,
      phone: validAnswers.phone,
      email: validAnswers.email ?? null,
      buyer_type: validAnswers.buyerType,
      monthly_income: validAnswers.monthlyIncome,
      budget: validAnswers.budget,
      move_in_timing: validAnswers.moveInTiming,
      has_existing_loan: validAnswers.hasExistingLoan,
      is_employed: validAnswers.isEmployed,
      score: scoring.score,
      score_value: scoring.scoreValue,
      score_reasons: scoring.reasons,
      recommended_project_ids: scoring.recommendedProjects,
      estimated_monthly: scoring.estimatedMonthly,
      max_affordable_price: scoring.maxAffordablePrice,
      status: "new",
    })
    .select("id, score")
    .single();

  if (error) {
    console.error("Lead insert error:", error);
    return { success: false, error: "Unable to save your information. Please try again." };
  }

  return { success: true, data: { leadId: data.id, score: data.score } };
}
