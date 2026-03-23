import type { Metadata } from "next";
import { QualificationForm } from "@/components/funnel";

export const metadata: Metadata = {
  title: "Check If You Qualify",
  description:
    "Answer a few questions and find out if you qualify. Takes only 2 minutes.",
};

export default function QualifyPage() {
  return (
    <div className="min-h-screen bg-secondary/20 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-md">
        {/* Brand anchor */}
        <p className="mb-6 text-center text-sm font-semibold text-accent">
          Cebu Landmasters Properties · Qualification
        </p>

        <QualificationForm />
      </div>
    </div>
  );
}
