"use client";

import { motion } from "framer-motion";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { QualificationFormValues } from "@/lib/validation";

const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

interface Props {
  isSubmitting: boolean;
  submitError: string | null;
}

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

function Field({ label, htmlFor, error, hint, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

const inputClass = cn(
  "w-full rounded-xl border-2 border-border bg-card px-4 py-3 text-sm text-foreground",
  "placeholder:text-muted-foreground",
  "transition-colors focus:border-accent focus:outline-none",
  "disabled:opacity-50"
);

const inputErrorClass = "border-red-400 focus:border-red-500";

export function StepContact({ isSubmitting, submitError }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext<QualificationFormValues>();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold">To send you your results</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          We will never share your information with anyone else.
        </p>
      </div>

      <Field label="Full Name" htmlFor="name" error={errors.name?.message}>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Juan dela Cruz"
          disabled={isSubmitting}
          className={cn(inputClass, errors.name && inputErrorClass)}
          {...register("name")}
        />
      </Field>

      <Field
        label="Mobile Number"
        htmlFor="phone"
        error={errors.phone?.message}
        hint="Format: 09171234567 or +639171234567"
      >
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="09171234567"
          disabled={isSubmitting}
          className={cn(inputClass, errors.phone && inputErrorClass)}
          {...register("phone")}
        />
      </Field>

      <Field
        label="Email Address"
        htmlFor="email"
        error={errors.email?.message}
        hint="Optional — for more detailed results"
      >
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="juan@email.com (optional)"
          disabled={isSubmitting}
          className={cn(inputClass, errors.email && inputErrorClass)}
          {...register("email")}
        />
      </Field>

      {submitError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {submitError}
        </div>
      )}

      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={isSubmitting ? {} : { scale: 1.03, y: -2 }}
        whileTap={isSubmitting ? {} : { scale: 0.97 }}
        transition={SPRING}
        className={cn(
          "w-full rounded-xl bg-primary text-primary-foreground",
          "h-14 text-base font-semibold",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-60"
        )}
      >
        {isSubmitting ? "Processing..." : "Get My Results →"}
      </motion.button>

      <p className="text-center text-xs text-muted-foreground">
        By submitting, you agree to our{" "}
        <a href="/privacy" target="_blank" className="underline hover:text-foreground">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
