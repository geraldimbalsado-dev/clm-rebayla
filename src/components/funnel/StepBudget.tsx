"use client";

import { motion } from "framer-motion";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { QualificationFormValues } from "@/lib/validation";

const BUDGET_OPTIONS = [
  { label: "Up to ₱2M",     sublabel: "Lot · Toledo and affordable entry",          value: 2_000_000  },
  { label: "₱2M – ₱4M",     sublabel: "Studio condos · Danao and Cebu City",        value: 4_000_000  },
  { label: "₱4M – ₱8M",     sublabel: "Mid-range condos · Mandaue and Cebu City",   value: 8_000_000  },
  { label: "Above ₱8M",     sublabel: "Premium condos · IT Park and Labangon",      value: 25_000_000 },
] as const;

const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

interface Props {
  onSelect: () => void;
}

export function StepBudget({ onSelect }: Props) {
  const { setValue, watch, formState: { errors } } = useFormContext<QualificationFormValues>();
  const selected = watch("budget");

  return (
    <div>
      <h2 className="text-xl font-bold">What is your total budget?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        This is the total property price, not the monthly payment.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {BUDGET_OPTIONS.map((opt, i) => (
          <motion.button
            key={opt.value}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.07, ...SPRING }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setValue("budget", opt.value, { shouldValidate: true });
              onSelect();
            }}
            className={cn(
              "flex flex-col gap-0.5 rounded-xl border-2 p-4 text-left transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
              selected === opt.value
                ? "border-accent bg-accent/10"
                : "border-border bg-card hover:border-accent/40 hover:bg-accent/5"
            )}
          >
            <span className="text-base font-bold text-foreground">{opt.label}</span>
            <span className="text-xs text-muted-foreground">{opt.sublabel}</span>
          </motion.button>
        ))}
      </div>

      {errors.budget && (
        <p className="mt-2 text-xs text-red-600">{errors.budget.message}</p>
      )}
    </div>
  );
}
