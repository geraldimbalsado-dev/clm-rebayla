import type { Metadata } from "next";
import { FAQS } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Common questions about buying a Casa Mira home — eligibility, monthly payments, Pag-IBIG, and the buying process.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Questions &amp; Answers</h1>
      <p className="mt-2 text-muted-foreground">
        Everything you need to know before buying a home.
      </p>

      <dl className="mt-10 space-y-6">
        {FAQS.map((faq) => (
          <div key={faq.id} className="border-b border-border pb-6">
            <dt className="font-semibold">{faq.question}</dt>
            <dd className="mt-2 text-sm text-muted-foreground leading-relaxed">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
