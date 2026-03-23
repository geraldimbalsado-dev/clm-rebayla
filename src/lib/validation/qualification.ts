import { z } from "zod";

// ─── Step-level schemas ───────────────────────────────────────────────────────
// Used for per-step validation in the multi-step funnel form.
// Note: Zod v4 uses `error` instead of `required_error`/`invalid_type_error`.

export const stepBuyerTypeSchema = z.object({
  buyerType: z.enum(["first_time", "upgrader", "investor", "ofw"], {
    error: "Please select who you are.",
  }),
});

export const stepIncomeSchema = z.object({
  monthlyIncome: z.number({ error: "Please select your monthly income." }).min(1),
});

export const stepBudgetSchema = z.object({
  budget: z.number({ error: "Please select your budget." }).min(1),
});

export const stepTimingSchema = z.object({
  moveInTiming: z.enum(["asap", "6_months", "1_year", "just_looking"], {
    error: "Please select when you want to move in.",
  }),
  hasExistingLoan: z.boolean({ error: "Please indicate if you have an existing loan." }),
  isEmployed: z.boolean({ error: "Please indicate if you are employed." }),
  preferredLocation: z
    .enum(["cebu_city", "mandaue", "north_cebu", "any"])
    .optional(),
});

export const stepContactSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .min(2, "Please enter your full name."),
  phone: z
    .string({ error: "Please enter your mobile number." })
    .regex(/^(\+?63|0)9\d{9}$/, "Please enter a valid Philippine mobile number (e.g. 09171234567)."),
  // Accept valid email, empty string, or undefined
  email: z.union([z.email("Invalid email address."), z.literal(""), z.undefined()]),
});

// ─── Step index map ───────────────────────────────────────────────────────────
// Used by the form to validate only the active step before advancing.

export const STEP_SCHEMAS = [
  stepBuyerTypeSchema,  // step 0
  stepIncomeSchema,     // step 1
  stepBudgetSchema,     // step 2
  stepTimingSchema,     // step 3
  stepContactSchema,    // step 4
] as const;

export const TOTAL_STEPS = STEP_SCHEMAS.length;

// ─── Fields per step ──────────────────────────────────────────────────────────
// Explicit field lists for per-step trigger() calls in React Hook Form.

export const STEP_FIELDS = [
  ["buyerType"],
  ["monthlyIncome"],
  ["budget"],
  ["moveInTiming", "isEmployed", "hasExistingLoan"],  // preferredLocation is optional, skip
  ["name", "phone", "email"],
] as const;

// ─── Full qualification schema ────────────────────────────────────────────────
// Used by the form resolver and for final validation before lead submission.

export const qualificationSchema = z.object({
  buyerType: stepBuyerTypeSchema.shape.buyerType,
  monthlyIncome: stepIncomeSchema.shape.monthlyIncome,
  budget: stepBudgetSchema.shape.budget,
  moveInTiming: stepTimingSchema.shape.moveInTiming,
  hasExistingLoan: stepTimingSchema.shape.hasExistingLoan,
  isEmployed: stepTimingSchema.shape.isEmployed,
  preferredLocation: stepTimingSchema.shape.preferredLocation,
  name: stepContactSchema.shape.name,
  phone: stepContactSchema.shape.phone,
  email: stepContactSchema.shape.email,
});

export type QualificationFormValues = z.infer<typeof qualificationSchema>;

// ─── Server-side answers schema ───────────────────────────────────────────────
// Validates QualificationAnswers arriving at server actions.
// Composed from step schemas so validation rules stay in one place.
// Note: email is a clean string | undefined here (empty string already stripped
// by QualificationForm before calling submitLead).

export const answersSchema = z.object({
  buyerType: stepBuyerTypeSchema.shape.buyerType,
  monthlyIncome: stepIncomeSchema.shape.monthlyIncome,
  budget: stepBudgetSchema.shape.budget,
  moveInTiming: stepTimingSchema.shape.moveInTiming,
  hasExistingLoan: stepTimingSchema.shape.hasExistingLoan,
  isEmployed: stepTimingSchema.shape.isEmployed,
  name: stepContactSchema.shape.name,
  phone: stepContactSchema.shape.phone,
  email: z.email().optional(),
});
