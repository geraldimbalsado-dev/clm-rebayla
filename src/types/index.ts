// ─── Enums & Unions ─────────────────────────────────────────────────────────

export type BuyerType = "first_time" | "upgrader" | "investor" | "ofw";
export type MoveInTiming = "asap" | "6_months" | "1_year" | "just_looking";
export type LeadScore = "hot" | "warm" | "cold";
export type LeadStatus = "new" | "contacted" | "qualified" | "converted" | "lost";
export type FunnelEvent =
  | "hero_cta_click"
  | "qualification_started"
  | "qualification_step_complete"
  | "qualification_completed"
  | "results_viewed"
  | "payment_calculator_used"
  | "messenger_cta_click"
  | "lead_submitted"
  | "property_recommendation_clicked"
  | "talk_to_agent_clicked"
  | "property_page_viewed"
  | "property_cta_clicked"
  | "reserve_cta_clicked"
  | "ofw_cta_click"
  | "ofw_assistance_cta_click";

export type ProjectStatus = "available" | "selling_fast" | "few_units_left" | "sold_out";

// ─── Content Types ───────────────────────────────────────────────────────────

export interface Project {
  id: string;
  name: string;
  developer: string;
  location: string;
  city: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  priceFrom: number;
  priceTo: number;
  monthlyFrom: number; // estimated monthly at standard terms
  heroImage: string;
  galleryImages: string[];
  amenities: string[];
  highlights: string[];
  unitModels: UnitModel[];
  mapUrl?: string;
  isFeatured: boolean;
}

export interface UnitModel {
  id: string;
  projectId: string;
  name: string;
  floorArea: number; // sqm
  lotArea?: number; // sqm, for house-and-lot
  bedrooms: number;
  bathrooms: number;
  priceFrom: number;
  monthlyEstimate: number; // at standard 20% DP, 20-year term
  downPaymentPercent: number;
  image?: string;
  isAvailable: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  buyerType: string;
  quote: string;
  projectId: string;
  projectName: string;
  rating: number;
  image?: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: "eligibility" | "payment" | "process" | "general";
  order: number;
}

// ─── Lead & Funnel ───────────────────────────────────────────────────────────

export interface QualificationAnswers {
  buyerType: BuyerType;
  monthlyIncome: number;
  budget: number;
  moveInTiming: MoveInTiming;
  hasExistingLoan: boolean;
  isEmployed: boolean;
  name: string;
  phone: string;
  email?: string;
}

export interface LeadScore_Result {
  score: LeadScore;
  scoreValue: number; // 0–100
  reasons: string[];
  recommendedProjects: string[]; // project IDs
  estimatedMonthly: number;
  maxAffordablePrice: number;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  buyer_type: BuyerType;
  monthly_income: number;
  budget: number;
  move_in_timing: MoveInTiming;
  has_existing_loan: boolean;
  is_employed: boolean;
  score: LeadScore;
  score_value: number;
  score_reasons: string[];
  recommended_project_ids: string[];
  estimated_monthly: number;
  max_affordable_price: number;
  status: LeadStatus;
  created_at: string;
  updated_at: string;
}

export interface FunnelEventRecord {
  id: string;
  session_id: string;
  lead_id?: string;
  event: FunnelEvent;
  metadata?: Record<string, unknown>;
  created_at: string;
}

// ─── Payment Calculator ───────────────────────────────────────────────────────

export interface PaymentBreakdown {
  totalPrice: number;
  downPaymentPercent: number;
  downPaymentAmount: number;
  loanAmount: number;
  termYears: number;
  annualInterestRate: number;
  monthlyAmortization: number;
  monthlyMiscFees: number; // association dues, insurance estimate
  totalMonthly: number;
}

/** Standard Pag-IBIG / bank terms estimate */
export function calcMonthlyAmortization(
  loanAmount: number,
  annualRate: number,
  termYears: number
): number {
  if (loanAmount <= 0) return 0;
  const r = annualRate / 12;
  const n = termYears * 12;
  if (r === 0) return loanAmount / n;
  return (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export function calcPaymentBreakdown(
  totalPrice: number,
  downPaymentPercent = 0.2,
  termYears = 20,
  annualInterestRate = 0.065 // ~6.5% Pag-IBIG estimate
): PaymentBreakdown {
  const downPaymentAmount = totalPrice * downPaymentPercent;
  const loanAmount = totalPrice - downPaymentAmount;
  const monthlyAmortization = calcMonthlyAmortization(loanAmount, annualInterestRate, termYears);
  const monthlyMiscFees = Math.round(totalPrice * 0.001); // ~0.1% per month (dues + insurance)
  const totalMonthly = monthlyAmortization + monthlyMiscFees;
  return {
    totalPrice,
    downPaymentPercent,
    downPaymentAmount,
    loanAmount,
    termYears,
    annualInterestRate,
    monthlyAmortization: Math.round(monthlyAmortization),
    monthlyMiscFees,
    totalMonthly: Math.round(totalMonthly),
  };
}

// ─── Server Action Result ─────────────────────────────────────────────────────

export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };
