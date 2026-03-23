import { TESTIMONIALS } from "@/content/testimonials";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-200"} aria-hidden>
          ★
        </span>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-secondary/30 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            They&apos;re already living there — hear what they say.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Real stories from our buyers.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border border-border bg-card p-6 flex flex-col"
            >
              <StarRating rating={t.rating} />

              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="mt-4 flex items-center gap-3">
                {/* Avatar placeholder */}
                <div
                  className="h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.30 0.14 255), oklch(0.22 0.10 255))",
                  }}
                  aria-hidden
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.buyerType} · {t.location}
                  </p>
                </div>
                <span className="ml-auto text-xs text-muted-foreground">{t.projectName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
