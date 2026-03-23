"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PROJECTS } from "@/content/projects";
import { PAYMENT_SECTION } from "@/content/copy";
import { formatPeso, formatPesoCompact } from "@/lib/utils";

// Curated price-point examples derived from real unit model data.
// IDs match content/projects.ts — build will fail fast if they drift.
const TABLE_UNIT_IDS = ["sjm-lot-standard", "msd-studio-20", "cmtm-studio-small"] as const;

const ALL_UNIT_MODELS = PROJECTS.flatMap((p) =>
  p.unitModels.map((u) => ({ ...u, projectCity: p.city }))
);

const PAYMENT_ROWS = TABLE_UNIT_IDS.map((id) => {
  const unit = ALL_UNIT_MODELS.find((u) => u.id === id);
  if (!unit) throw new Error(`FinancingClarity: unit model "${id}" not found in content/projects.ts`);
  return {
    id: unit.id,
    label: unit.bedrooms > 0 ? `${unit.name} · ${unit.bedrooms}BR` : unit.name,
    location: unit.projectCity,
    totalPrice: unit.priceFrom,
    downPayment: Math.round(unit.priceFrom * (unit.downPaymentPercent / 100)),
    monthly: unit.monthlyEstimate,
  };
});

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

export function FinancingClarity() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold sm:text-3xl">{PAYMENT_SECTION.headline}</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            {PAYMENT_SECTION.subheadline}
          </p>
        </motion.div>

        {/* overflow-x-auto keeps grid readable on narrow viewports */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 overflow-x-auto"
        >
          <div className="min-w-[480px] overflow-hidden rounded-2xl border border-border">
            {/* Header row */}
            <div className="grid grid-cols-4 bg-secondary/60 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <span className="col-span-2">Unit</span>
              <span className="text-right">DP (20%)</span>
              <span className="text-right">Monthly</span>
            </div>

            {PAYMENT_ROWS.map((row, i) => (
              <div
                key={row.id}
                className={`grid grid-cols-4 px-4 py-4${
                  i < PAYMENT_ROWS.length - 1 ? " border-b border-border" : ""
                }`}
              >
                <div className="col-span-2">
                  <p className="text-sm font-semibold">{row.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {row.location} · {formatPesoCompact(row.totalPrice)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{formatPesoCompact(row.downPayment)}</p>
                </div>
                <div className="text-right">
                  <p className="text-base font-bold text-accent">{formatPeso(row.monthly)}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
          {PAYMENT_SECTION.disclaimer}
        </p>

        <div className="mt-8 text-center">
          <MotionLink
            href="/qualify"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground h-12 px-8 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Find out your exact monthly payment →
          </MotionLink>
        </div>
      </div>
    </section>
  );
}
