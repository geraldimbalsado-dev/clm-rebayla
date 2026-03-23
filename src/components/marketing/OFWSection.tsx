"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTrack } from "@/modules/funnel";
import { OFW_SECTION, REMOTE_PROCESS, SITE } from "@/content/copy";
import { cn } from "@/lib/utils";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

export function OFWSection() {
  const track = useTrack();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            {OFW_SECTION.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            {OFW_SECTION.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            {OFW_SECTION.subheadline}
          </p>
        </motion.div>

        {/* ── Pain-point cards ───────────────────────────────────────────── */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {OFW_SECTION.painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="text-sm font-bold text-foreground">{point.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {point.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ── Remote process ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-14"
        >
          <h3 className="text-center text-xl font-bold">{REMOTE_PROCESS.headline}</h3>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REMOTE_PROCESS.steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.08 }}
                className="relative rounded-2xl border border-border bg-card p-5"
              >
                <p className="text-3xl font-bold text-accent/30">{step.step}</p>
                <p className="mt-2 text-sm font-bold text-foreground">{step.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── CTA ────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <MotionLink
            href={SITE.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("ofw_cta_click")}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "inline-flex items-center justify-center rounded-xl",
              "bg-primary text-primary-foreground",
              "h-14 px-10 text-base font-semibold",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            )}
          >
            {OFW_SECTION.cta}
          </MotionLink>
          <p className="text-xs text-muted-foreground">Free · Confidential · No pressure</p>
        </motion.div>

      </div>
    </section>
  );
}
