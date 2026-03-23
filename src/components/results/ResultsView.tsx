"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useTrack } from "@/modules/funnel";
import { SITE, CONTACT_SECTION } from "@/content/copy";
import { formatPeso, formatPesoCompact, cn } from "@/lib/utils";
import { ScoreBadge } from "./ScoreBadge";
import type { Lead, Project } from "@/types";
import type { ResultsMessaging } from "@/lib/results/messaging";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

const cardVariants = {
  visible: { y: 0 },
  hover: { y: -5, boxShadow: "0 16px 40px rgba(0,0,0,0.12)" },
};

const imageVariants = {
  visible: { scale: 1 },
  hover: { scale: 1.06 },
};

interface ResultsViewProps {
  lead: Lead;
  recommendedProjects: Project[];
  messaging: ResultsMessaging;
  leadId: string;
}

// ─── Project card (inline — used only here) ──────────────────────────────────

interface ProjectCardProps {
  project: Project;
  isPreferred: boolean;
  onSelect: (projectId: string) => void;
  index: number;
}

function ProjectCard({ project, isPreferred, onSelect, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
    >
      <motion.div
        variants={cardVariants}
        initial="visible"
        whileHover="hover"
        animate="visible"
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="h-full"
      >
        <Link
          href={`/properties/${project.id}`}
          onClick={() => onSelect(project.id)}
          className={cn(
            "group flex flex-col overflow-hidden rounded-2xl border bg-card h-full",
            isPreferred ? "border-accent/60" : "border-border"
          )}
        >
          {/* Image placeholder */}
          <motion.div
            variants={imageVariants}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="h-36 w-full shrink-0"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.30 0.14 255) 0%, oklch(0.22 0.10 255) 100%)",
            }}
            aria-hidden
          >
            <div className="flex h-full items-center justify-between px-4">
              <span className="text-sm font-medium text-white/70">{project.name}</span>
              {isPreferred && (
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold text-white">
                  Best match
                </span>
              )}
            </div>
          </motion.div>

          <div className="flex flex-1 flex-col gap-3 p-4">
            <div>
              <h3 className="font-bold">{project.name}</h3>
              <p className="text-xs text-muted-foreground">{project.location}</p>
            </div>

            {/* Monthly — most prominent */}
            <div className="rounded-xl bg-secondary/60 px-3 py-2">
              <p className="text-xs text-muted-foreground">Monthly starting at</p>
              <p className="text-xl font-bold text-accent">
                {formatPeso(project.monthlyFrom)}
                <span className="text-xs font-normal text-muted-foreground">/month</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Total: {formatPesoCompact(project.priceFrom)} – {formatPesoCompact(project.priceTo)}
              </p>
            </div>

            {/* First highlight */}
            {project.highlights[0] && (
              <p className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="mt-0.5 shrink-0 font-bold text-accent">✓</span>
                {project.highlights[0]}
              </p>
            )}

            <span className="mt-auto text-xs font-semibold text-accent group-hover:underline">
              View Property →
            </span>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function ResultsView({ lead, recommendedProjects, messaging, leadId }: ResultsViewProps) {
  const track = useTrack(leadId);

  // Fire results_viewed once on mount — leadId is captured in useTrack closure.
  useEffect(() => {
    track("results_viewed");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleProjectClick = (projectId: string) => {
    track("property_recommendation_clicked", { projectId });
  };

  const handleAgentClick = () => {
    track("talk_to_agent_clicked");
  };

  // The "preferred" project is the first one if location sorting placed it there.
  const preferredProjectId = recommendedProjects[0]?.id;

  return (
    <div className="mx-auto max-w-2xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">

      {/* ── Section 1: Score & headline ──────────────────────────────────── */}
      <section className="text-center">
        <p className="text-sm font-semibold text-accent">Cebu Landmasters · Your Results</p>

        <div className="mt-4 flex justify-center">
          <ScoreBadge score={lead.score} scoreValue={lead.score_value} />
        </div>

        <h1 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
          {messaging.headline}
        </h1>
        <p className="mt-3 text-muted-foreground">{messaging.subheadline}</p>
      </section>

      {/* ── Section 2: Affordability ─────────────────────────────────────── */}
      <section className="rounded-2xl border border-border bg-card p-6">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Your Estimated Monthly Payment
        </p>

        <p className="mt-2 text-4xl font-bold text-accent">
          {formatPeso(lead.estimated_monthly)}
          <span className="text-base font-normal text-muted-foreground">/month</span>
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          Based on 20% down payment, 20-year Pag-IBIG loan at ~6.5% interest
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted-foreground">Your budget</p>
            <p className="font-semibold">{formatPesoCompact(lead.budget)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Max you can afford</p>
            <p className="font-semibold">{formatPesoCompact(lead.max_affordable_price)}</p>
          </div>
        </div>
      </section>

      {/* ── Section 3: Qualification context ─────────────────────────────── */}
      {(lead.score_reasons.length > 0 || messaging.buyerContext) && (
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Based on Your Answers
          </h2>

          <ul className="mt-3 space-y-2.5">
            {lead.score_reasons.slice(0, 3).map((reason, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-0.5 shrink-0 text-accent">✓</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 rounded-xl bg-secondary/40 px-4 py-3">
            <p className="text-sm text-muted-foreground">{messaging.buyerContext}</p>
            <p className="text-sm text-muted-foreground">{messaging.timingNote}</p>
          </div>
        </section>
      )}

      {/* ── Section 4: Recommended properties ────────────────────────────── */}
      {recommendedProjects.length > 0 && (
        <section>
          <h2 className="text-xl font-bold">Properties For You</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Selected based on your budget and location.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {recommendedProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                isPreferred={project.id === preferredProjectId && recommendedProjects.length > 1}
                onSelect={handleProjectClick}
                index={i}
              />
            ))}
          </div>

          <div className="mt-4 text-center">
            <Link
              href="/properties"
              className="text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              View all properties →
            </Link>
          </div>
        </section>
      )}

      {/* ── Section 5: Agent CTA ──────────────────────────────────────────── */}
      <section
        className="rounded-2xl p-6 text-center sm:p-8"
        style={{
          background:
            "linear-gradient(145deg, oklch(0.30 0.14 255) 0%, oklch(0.18 0.10 255) 100%)",
        }}
      >
        <h2 className="text-xl font-bold text-white">What&apos;s next?</h2>
        <p className="mt-2 text-sm text-white/80">{messaging.nextStepPrompt}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <MotionLink
            href={SITE.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleAgentClick}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "inline-flex items-center justify-center rounded-xl",
              "bg-primary text-primary-foreground",
              "px-8 text-sm font-semibold",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            )}
            style={{ height: "3.25rem" }}
          >
            {CONTACT_SECTION.messengerCta}
          </MotionLink>
        </div>

        <p className="mt-4 text-xs text-white/50">
          Or call{" "}
          <a href={`tel:${SITE.phone}`} className="font-medium text-white/80 hover:text-white">
            {SITE.phone}
          </a>{" "}
          · Monday–Saturday, 8am–6pm
        </p>
      </section>

      {/* ── Section 6: Trust footer ───────────────────────────────────────── */}
      <section className="border-t border-border pt-6 text-center">
        <p className="text-xs text-muted-foreground">
          Free consultation · No obligation · Your information is confidential
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          <Link href="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
          {" · "}
          <Link href="/qualify" className="hover:underline">
            Retake the assessment
          </Link>
        </p>
      </section>
    </div>
  );
}
