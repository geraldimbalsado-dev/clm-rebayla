"use client";

import { motion } from "framer-motion";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { QualificationFormValues } from "@/lib/validation";
import type { MoveInTiming } from "@/types";

const TIMING_OPTIONS: Array<{ value: MoveInTiming; label: string; desc: string }> = [
  { value: "asap", label: "Right away", desc: "I'm ready to move in" },
  { value: "6_months", label: "Within 6 months", desc: "I'm already preparing" },
  { value: "1_year", label: "Within 1 year", desc: "I still have time" },
  { value: "just_looking", label: "Just exploring", desc: "Looking around for now" },
];

const LOCATION_OPTIONS = [
  { value: "cebu_city", label: "Cebu City", desc: "CMT Guadalupe, Mivesa, Mivela" },
  { value: "mandaue", label: "Mandaue City", desc: "CMT Mandaue, Mandtra, North Grove" },
  { value: "north_cebu", label: "Danao / Toledo", desc: "Mirani Steps, San Jose Maria" },
  { value: "any", label: "Anywhere", desc: "Open to all locations" },
] as const;

const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

interface Props {
  onNext: () => void;
}

interface TogglePairProps {
  trueLabel: string;
  falseLabel: string;
  value: boolean | undefined;
  onChange: (v: boolean) => void;
  error?: string;
}

function TogglePair({ trueLabel, falseLabel, value, onChange, error }: TogglePairProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: trueLabel, val: true },
          { label: falseLabel, val: false },
        ].map(({ label, val }) => (
          <motion.button
            key={String(val)}
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING}
            onClick={() => onChange(val)}
            className={cn(
              "rounded-xl border-2 py-2.5 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
              value === val
                ? "border-accent bg-accent/10 text-accent"
                : "border-border bg-card text-foreground hover:border-accent/40 hover:bg-accent/5"
            )}
          >
            {label}
          </motion.button>
        ))}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function StepTiming({ onNext }: Props) {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<QualificationFormValues>();

  const moveInTiming = watch("moveInTiming");
  const isEmployed = watch("isEmployed");
  const hasExistingLoan = watch("hasExistingLoan");
  const preferredLocation = watch("preferredLocation");

  return (
    <div className="space-y-6">
      {/* Move-in timing */}
      <div>
        <h2 className="text-xl font-bold">When do you want to move in?</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          A few more details to make your results more accurate.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {TIMING_OPTIONS.map((opt, i) => (
            <motion.button
              key={opt.value}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.06, ...SPRING }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setValue("moveInTiming", opt.value, { shouldValidate: true })}
              className={cn(
                "flex flex-col gap-0.5 rounded-xl border-2 p-3 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                moveInTiming === opt.value
                  ? "border-accent bg-accent/10"
                  : "border-border bg-card hover:border-accent/40 hover:bg-accent/5"
              )}
            >
              <span className="text-sm font-semibold">{opt.label}</span>
              <span className="text-xs text-muted-foreground">{opt.desc}</span>
            </motion.button>
          ))}
        </div>
        {errors.moveInTiming && (
          <p className="mt-1 text-xs text-red-600">{errors.moveInTiming.message}</p>
        )}
      </div>

      {/* Employment */}
      <div>
        <p className="text-sm font-semibold">Are you employed?</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Includes self-employed, OFW, and those with regular income.
        </p>
        <div className="mt-2">
          <TogglePair
            trueLabel="Yes, employed"
            falseLabel="Not yet / Other"
            value={isEmployed}
            onChange={(v) => setValue("isEmployed", v, { shouldValidate: true })}
            error={errors.isEmployed?.message}
          />
        </div>
      </div>

      {/* Existing loan */}
      <div>
        <p className="text-sm font-semibold">Do you have an existing loan?</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Car loan, personal loan, or another Pag-IBIG loan.
        </p>
        <div className="mt-2">
          <TogglePair
            trueLabel="Yes"
            falseLabel="None"
            value={hasExistingLoan}
            onChange={(v) => setValue("hasExistingLoan", v, { shouldValidate: true })}
            error={errors.hasExistingLoan?.message}
          />
        </div>
      </div>

      {/* Preferred location (optional) */}
      <div>
        <p className="text-sm font-semibold">
          Where in Cebu? <span className="font-normal text-muted-foreground">(optional)</span>
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {LOCATION_OPTIONS.map((opt, i) => (
            <motion.button
              key={opt.value}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.06, ...SPRING }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                setValue(
                  "preferredLocation",
                  preferredLocation === opt.value ? undefined : opt.value
                )
              }
              className={cn(
                "flex flex-col gap-0.5 rounded-xl border-2 p-3 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                preferredLocation === opt.value
                  ? "border-accent bg-accent/10"
                  : "border-border bg-card hover:border-accent/40 hover:bg-accent/5"
              )}
            >
              <span className="text-xs font-semibold">{opt.label}</span>
              <span className="text-xs text-muted-foreground">{opt.desc}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <motion.button
        type="button"
        onClick={onNext}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={SPRING}
        className={cn(
          "w-full rounded-xl bg-accent text-white",
          "h-12 text-sm font-semibold",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        )}
      >
        Next →
      </motion.button>
    </div>
  );
}
