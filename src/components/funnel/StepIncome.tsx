"use client";

import { motion } from "framer-motion";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { QualificationFormValues } from "@/lib/validation";

const INCOME_OPTIONS = [
  { label: "Below ₱15,000", value: 12_000 },
  { label: "₱15,000 – ₱25,000", value: 20_000 },
  { label: "₱25,000 – ₱40,000", value: 32_500 },
  { label: "₱40,000 – ₱60,000", value: 50_000 },
  { label: "Above ₱60,000", value: 75_000 },
] as const;

const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

interface Props {
  onSelect: () => void;
}

export function StepIncome({ onSelect }: Props) {
  const { setValue, watch, formState: { errors } } = useFormContext<QualificationFormValues>();
  const selected = watch("monthlyIncome");

  return (
    <div>
      <h2 className="text-xl font-bold">What is your monthly income?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Include all sources of income.
      </p>

      <div className="mt-5 flex flex-col gap-2">
        {INCOME_OPTIONS.map((opt, i) => (
          <motion.button
            key={opt.value}
            type="button"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.06, ...SPRING }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              setValue("monthlyIncome", opt.value, { shouldValidate: true });
              onSelect();
            }}
            className={cn(
              "flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
              selected === opt.value
                ? "border-accent bg-accent/10"
                : "border-border bg-card hover:border-accent/40 hover:bg-accent/5"
            )}
          >
            <span className="text-sm font-medium text-foreground">{opt.label}</span>
            {selected === opt.value && (
              <span className="text-accent font-bold text-sm">✓</span>
            )}
          </motion.button>
        ))}
      </div>

      {errors.monthlyIncome && (
        <p className="mt-2 text-xs text-red-600">{errors.monthlyIncome.message}</p>
      )}
    </div>
  );
}
