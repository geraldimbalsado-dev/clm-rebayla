import type { Metadata } from "next";
import { SITE } from "@/content/copy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Cebu Landmasters Properties uses and protects the personal information you provide in the qualification form.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: March 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-semibold text-foreground">Information We Collect</h2>
          <p className="mt-2">
            When you use our qualification form, we collect your name, phone number, optional
            email address, and responses to financial screening questions (income range, budget
            range, employment status). We also collect anonymous session data for funnel
            analytics.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-foreground">How We Use Your Information</h2>
          <p className="mt-2">
            Your information is used solely to assess your property eligibility and connect you
            with the appropriate Cebu Landmasters property and financing options. We do not sell or share
            your personal information with third parties other than Cebu Landmasters and
            accredited financing institutions as part of the home-buying process.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-foreground">Contact</h2>
          <p className="mt-2">
            For privacy concerns, contact us at{" "}
            <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">
              {SITE.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
