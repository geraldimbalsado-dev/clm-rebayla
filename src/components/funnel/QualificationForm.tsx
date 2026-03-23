"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  qualificationSchema,
  TOTAL_STEPS,
  STEP_FIELDS,
  type QualificationFormValues,
} from "@/lib/validation";
import { submitLead } from "@/modules/leads";
import { useTrack } from "@/modules/funnel";
import type { QualificationAnswers } from "@/types";

import { FunnelProgress } from "./FunnelProgress";
import { StepBuyerType } from "./StepBuyerType";
import { StepIncome } from "./StepIncome";
import { StepBudget } from "./StepBudget";
import { StepTiming } from "./StepTiming";
import { StepContact } from "./StepContact";

export function QualificationForm() {
  const router = useRouter();
  const track = useTrack();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Fire qualification_started once on mount (catches direct navigation to /qualify).
  const startTracked = useRef(false);
  useEffect(() => {
    if (!startTracked.current) {
      startTracked.current = true;
      track("qualification_started");
    }
  }, [track]);

  const methods = useForm<QualificationFormValues>({
    resolver: zodResolver(qualificationSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
    },
  });

  const { trigger, handleSubmit } = methods;

  const advanceStep = useCallback(
    (from: number) => {
      track("qualification_step_complete", { step: from });
      setCurrentStep(from + 1);
    },
    [track]
  );

  // Called by auto-advance step components after setValue.
  const autoAdvance = useCallback(async () => {
    const fields = [...STEP_FIELDS[currentStep]] as Array<keyof QualificationFormValues>;
    const valid = await trigger(fields);
    if (valid) {
      setTimeout(() => advanceStep(currentStep), 150);
    }
  }, [currentStep, trigger, advanceStep]);

  // Called by explicit-next step components.
  const handleNext = useCallback(async () => {
    const fields = [...STEP_FIELDS[currentStep]] as Array<keyof QualificationFormValues>;
    const valid = await trigger(fields);
    if (valid) advanceStep(currentStep);
  }, [currentStep, trigger, advanceStep]);

  const handleBack = useCallback(() => {
    setCurrentStep((s) => Math.max(0, s - 1));
    setSubmitError(null);
  }, []);

  const onSubmit = handleSubmit(async (values) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const { preferredLocation, email: rawEmail, ...rest } = values;
      const answers: QualificationAnswers = {
        ...rest,
        email: rawEmail !== "" ? rawEmail : undefined,
      };

      const result = await submitLead(answers);

      if (!result.success) {
        setSubmitError(result.error);
        return;
      }

      const { leadId, score } = result.data;
      track("qualification_completed", { leadId, score, preferredLocation });

      const params = new URLSearchParams({ leadId });
      if (preferredLocation) params.set("loc", preferredLocation);
      router.push(`/results?${params.toString()}`);
    } catch {
      setSubmitError("An error occurred. Please refresh the page and try again.");
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit} noValidate>
        <FunnelProgress currentStep={currentStep} totalSteps={TOTAL_STEPS} />

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          {currentStep === 0 && <StepBuyerType onSelect={autoAdvance} />}
          {currentStep === 1 && <StepIncome onSelect={autoAdvance} />}
          {currentStep === 2 && <StepBudget onSelect={autoAdvance} />}
          {currentStep === 3 && <StepTiming onNext={handleNext} />}
          {currentStep === 4 && (
            <StepContact isSubmitting={isSubmitting} submitError={submitError} />
          )}
        </div>

        {/* Back navigation — shown for all steps except step 0 */}
        {currentStep > 0 && !isSubmitting && (
          <motion.button
            type="button"
            onClick={handleBack}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="mt-4 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back
          </motion.button>
        )}

        {/* Trust micro-copy on contact step */}
        {currentStep === 4 && (
          <p className="mt-4 text-center text-xs text-muted-foreground">
            2,000+ families now living in Cebu Landmasters communities
          </p>
        )}
      </form>
    </FormProvider>
  );
}
