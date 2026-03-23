import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById, PROJECTS, PROJECT_STATUS_CONFIG } from "@/content/projects";
import { TESTIMONIALS } from "@/content/testimonials";
import { FAQS } from "@/content/faqs";
import { formatPeso, formatPesoCompact } from "@/lib/utils";
import {
  PropertyPageTracker,
  PaymentCalculator,
  PropertyCTA,
  StickyInquiryCTA,
} from "@/components/property";

interface Props {
  params: Promise<{ slug: string }>;
}

// ─── Static generation ────────────────────────────────────────────────────────

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) return { title: "Property Not Found" };
  return {
    title: `${project.name} | Cebu Landmasters Properties`,
    description: `${project.tagline} Monthly starting at ${formatPeso(project.monthlyFrom)}/month. ${project.location}.`,
  };
}

// ─── Shared constants ─────────────────────────────────────────────────────────

// FAQs shown on every property page — payment + process categories
const PROPERTY_FAQS = FAQS.filter(
  (f) => f.category === "payment" || f.category === "process"
).slice(0, 4);

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) notFound();

  const status = PROJECT_STATUS_CONFIG[project.status];
  const projectTestimonials = TESTIMONIALS.filter((t) => t.projectId === project.id);

  return (
    <>
      {/* Null-render client tracker */}
      <PropertyPageTracker projectId={project.id} projectName={project.name} />

      {/* pb-20 accounts for the StickyInquiryCTA bar height */}
      <div className="pb-20">

        {/* ── Hero banner ───────────────────────────────────────────────── */}
        <section className="relative overflow-hidden text-white">
          <Image
            src={project.heroImage}
            alt={project.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            {/* Breadcrumb */}
            <p className="text-xs text-white/60">
              <Link href="/properties" className="hover:text-white/90">
                Properties
              </Link>{" "}
              / {project.name}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}>
                {status.label}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{project.name}</h1>
            <p className="mt-1 text-white/70">{project.location}</p>
            <p className="mt-2 text-lg text-white/90 font-medium italic">{project.tagline}</p>

            {/* Affordability hook */}
            <div className="mt-6 inline-flex flex-col">
              <p className="text-xs text-white/60">Monthly starting at</p>
              <p className="text-4xl font-bold">
                {formatPeso(project.monthlyFrom)}
                <span className="text-lg font-normal text-white/70">/month</span>
              </p>
              <p className="text-xs text-white/60">
                Total price: {formatPesoCompact(project.priceFrom)} –{" "}
                {formatPesoCompact(project.priceTo)}
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">

          {/* ── About the project ──────────────────────────────────────── */}
          <section>
            <h2 className="text-xl font-bold">About {project.name}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>

            <ul className="mt-5 space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 shrink-0 font-bold text-accent">✓</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* ── Unit types ─────────────────────────────────────────────── */}
          <section>
            <h2 className="text-xl font-bold">Unit Types</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose the one that fits your family and budget.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.unitModels.filter((u) => u.isAvailable).map((unit) => (
                <div
                  key={unit.id}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold">{unit.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {unit.bedrooms}BR · {unit.bathrooms}T
                        {unit.floorArea && ` · ${unit.floorArea} sqm floor`}
                        {unit.lotArea && ` · ${unit.lotArea} sqm lot`}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                      Available
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl bg-secondary/60 px-4 py-3">
                    <p className="text-xs text-muted-foreground">Est. monthly</p>
                    <p className="text-xl font-bold text-accent">
                      {formatPeso(unit.monthlyEstimate)}
                      <span className="text-xs font-normal text-muted-foreground">/month</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Price: {formatPesoCompact(unit.priceFrom)} ·{" "}
                      DP ({unit.downPaymentPercent}%): {formatPesoCompact(unit.priceFrom * (unit.downPaymentPercent / 100))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Payment calculator ─────────────────────────────────────── */}
          <section>
            <h2 className="text-xl font-bold">Payment Calculator</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Select a unit type to see your monthly payment breakdown.
            </p>
            <div className="mt-5">
              <PaymentCalculator
                unitModels={project.unitModels.filter((u) => u.isAvailable)}
                projectId={project.id}
              />
            </div>
          </section>

          {/* ── The community ──────────────────────────────────────────── */}
          <section>
            <h2 className="text-xl font-bold">The Community</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {project.name} is designed for families who want a high standard of living
              without needing a high budget.
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.amenities.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 shrink-0 text-accent">·</span>
                  {a}
                </li>
              ))}
            </ul>
          </section>

          {/* ── Testimonials ───────────────────────────────────────────── */}
          {projectTestimonials.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Already Living Here</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {projectTestimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl border border-border bg-card p-5"
                  >
                    <div className="flex gap-0.5" aria-label={`${t.rating} stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={i < t.rating ? "text-yellow-400" : "text-gray-200"}
                          aria-hidden
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <blockquote className="mt-3 text-sm leading-relaxed text-foreground">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div className="mt-4 flex items-center gap-3">
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.30 0.14 255), oklch(0.22 0.10 255))",
                        }}
                        aria-hidden
                      >
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {t.buyerType} · {t.location}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── FAQ ────────────────────────────────────────────────────── */}
          <section>
            <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
            <dl className="mt-5 space-y-5">
              {PROPERTY_FAQS.map((faq) => (
                <div key={faq.id} className="border-b border-border pb-5">
                  <dt className="text-sm font-semibold">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-4">
              <Link
                href="/faq"
                className="text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                View all questions →
              </Link>
            </div>
          </section>

          {/* ── CTA section ────────────────────────────────────────────── */}
          <PropertyCTA projectId={project.id} projectName={project.name} />

        </div>
      </div>

      {/* Sticky bottom inquiry bar */}
      <StickyInquiryCTA projectId={project.id} projectName={project.name} monthlyFrom={project.monthlyFrom} />
    </>
  );
}
