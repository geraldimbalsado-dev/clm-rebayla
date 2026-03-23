"use client";

import { motion } from "framer-motion";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { QualificationFormValues } from "@/lib/validation";
import type { BuyerType } from "@/types";

const OPTIONS: Array<{ value: BuyerType; label: string; desc: string }> = [
  { value: "first_time", label: "First Home", desc: "I'm buying a home for the first time" },
  { value: "upgrader", label: "Upgrader", desc: "I already own a home and want a bigger one" },
  { value: "ofw", label: "OFW", desc: "I'm working abroad" },
  { value: "investor", label: "Investor", desc: "I want to invest in real estate" },
];

const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

interface Props {
  onSelect: () => void;
}

export function StepBuyerType({ onSelect }: Props) {
  const { setValue, watch } = useFormContext<QualificationFormValues>();
  const selected = watch("buyerType");

  return (
    <div>
      <h2 className="text-xl font-bold">Which best describes you?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Choose the option that best fits your situation.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {OPTIONS.map((opt, i) => (
          <motion.button
            key={opt.value}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.07, ...SPRING }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setValue("buyerType", opt.value, { shouldValidate: true });
              onSelect();
            }}
            className={cn(
              "flex flex-col items-start gap-1 rounded-xl border-2 p-4 text-left transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
              selected === opt.value
                ? "border-accent bg-accent/10"
                : "border-border bg-card hover:border-accent/40 hover:bg-accent/5"
            )}
          >
            <span className="text-sm font-semibold text-foreground">{opt.label}</span>
            <span className="text-xs leading-snug text-muted-foreground">{opt.desc}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
