import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page could not be found.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="max-w-sm">
        <p className="text-5xl font-bold text-accent" aria-hidden>
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold">Page Not Found</h1>
        <p className="mt-3 text-muted-foreground">
          This page may have been moved or removed. Go back to the homepage or browse available properties.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/properties"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            View Properties →
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
