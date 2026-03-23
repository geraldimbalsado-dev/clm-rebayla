import type { Faq } from "@/types";

export const FAQS: Faq[] = [
  // Eligibility
  {
    id: "faq-1",
    question: "Do I need a high income to qualify?",
    answer:
      "No. For properties starting at ₱1.5M, the minimum monthly income needed is approximately ₱15,000–₱20,000 for Pag-IBIG financing. Spouses' incomes may be combined. Talk to our agent to assess your eligibility.",
    category: "eligibility",
    order: 1,
  },
  {
    id: "faq-2",
    question: "Can OFWs apply?",
    answer:
      "Yes. Many OFWs invest in Cebu Landmasters properties. The Pag-IBIG Fund has a program for OFW members. A spouse or relative living in the Philippines may act as attorney-in-fact for the process.",
    category: "eligibility",
    order: 2,
  },
  {
    id: "faq-3",
    question: "Do I need a large upfront amount to get started?",
    answer:
      "The typical down payment is 20% of the purchase price, payable in installments over 24 months. That means for a ₱1.5M property, the monthly DP is only about ₱12,500 per month while the loan is being prepared.",
    category: "eligibility",
    order: 3,
  },
  // Payment
  {
    id: "faq-4",
    question: "How much is the monthly payment?",
    answer:
      "It depends on the unit price and financing terms. For a ₱1.5M rowhouse with 20% DP on a 20-year Pag-IBIG loan (~6.5% interest), the estimated monthly amortization is approximately ₱8,500–₱9,000. Use our payment calculator for a more detailed breakdown.",
    category: "payment",
    order: 4,
  },
  {
    id: "faq-5",
    question: "Pag-IBIG or bank financing — which is better?",
    answer:
      "For most first-time buyers, Pag-IBIG is more accessible because of its lower interest rates (6.5% vs. 7–10% from banks) and simpler requirements. Bank financing is better when the loan amount exceeds the Pag-IBIG limit, or when faster approval is needed.",
    category: "payment",
    order: 5,
  },
  {
    id: "faq-6",
    question: "Are there other fees besides the monthly amortization?",
    answer:
      "Yes. There are homeowner's association dues (~₱500–₱1,000/month) and property insurance (usually included in the loan). These are small compared to the amortization and are typically already included in our estimates.",
    category: "payment",
    order: 6,
  },
  // Process
  {
    id: "faq-7",
    question: "How long does the process take from inquiry to turnover?",
    answer:
      "Typically: 1–2 weeks to reserve and submit documents, 1–3 months for loan processing (Pag-IBIG/bank), then it depends on the construction status of the unit — RFO (ready-for-occupancy) units are faster, usually 30–60 days after loan approval.",
    category: "process",
    order: 7,
  },
  {
    id: "faq-8",
    question: "Do I need to visit the office in person to inquire?",
    answer:
      "No. You can inquire and receive a full property presentation online via Messenger or WhatsApp. A site visit is recommended before reserving, but not required. Most of the process can be done online or through the agent.",
    category: "process",
    order: 8,
  },
  // General
  {
    id: "faq-9",
    question: "Who is Cebu Landmasters?",
    answer:
      "Cebu Landmasters Inc. (CLI) is one of the most recognized real estate developers in Visayas and Mindanao. They have built over 50 projects and are known for quality construction, transparent processes, and reliable turnover. They are listed on the Philippine Stock Exchange (PSE).",
    category: "general",
    order: 9,
  },
  {
    id: "faq-10",
    question: "Is investing in Cebu Landmasters safe?",
    answer:
      "Cebu Landmasters is a PSE-listed company with a clear financial track record. Their quality has been proven across over 50 communities in Cebu and Visayas. For additional peace of mind, all units come with a title (TCT/CCT) and HLURB license.",
    category: "general",
    order: 10,
  },
];

export const FAQ_BY_CATEGORY = {
  eligibility: FAQS.filter((f) => f.category === "eligibility"),
  payment: FAQS.filter((f) => f.category === "payment"),
  process: FAQS.filter((f) => f.category === "process"),
  general: FAQS.filter((f) => f.category === "general"),
};
