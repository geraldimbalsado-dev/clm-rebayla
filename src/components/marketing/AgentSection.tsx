"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/content/copy";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

export function AgentSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Your Broker
          </p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Talk to an Expert
          </h2>
          <p className="mt-3 text-muted-foreground">
            Free consultation — no pressure, full assistance all the way to key turnover.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          id="agent-card"
          className="mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Photo side */}
            <div
              className="relative min-h-[300px]"
              style={{
                background:
                  "linear-gradient(145deg, oklch(0.30 0.14 255) 0%, oklch(0.18 0.08 255) 100%)",
              }}
            >
              {/* Decorative pattern */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 0%, transparent 60%)",
                }}
              />
              <div className="relative flex h-full flex-col items-center justify-center gap-4 p-8 text-white">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative h-80 w-80 overflow-hidden rounded-full border-4 border-white/20 shadow-lg"
                >
                  <Image
                    src="/images/agent/rose-prof-pic-edited.png"
                    alt={SITE.agentName}
                    fill
                    className="object-cover object-top"
                    sizes="320px"
                  />
                </motion.div>
                <div className="text-center">
                  <p className="text-lg font-bold">{SITE.agentName}</p>
                  <p className="text-sm text-white/70">{SITE.brokerageName}</p>
                </div>
              </div>
            </div>

            {/* Info side */}
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <div className="space-y-0.5">
                <h3 className="text-xl font-bold">{SITE.agentName}</h3>
                <p className="font-medium text-accent">{SITE.brokerageName}</p>
              </div>

              <div className="mt-3 space-y-0.5 text-xs text-muted-foreground">
                <p>Real Estate Broker | LICENSE#: {SITE.licenseNumber}</p>
                <p>DHSUD COR No: {SITE.dhsudCorNo}</p>
                <p className="font-medium text-accent">OFW Remote Purchase Specialist</p>
              </div>

              <p className="mt-5 leading-relaxed text-muted-foreground">
                As an authorized Cebu Landmasters broker, I specialize in helping OFW
                families purchase from abroad. I handle the reservation, Pag-IBIG OFW
                processing, and all paperwork — so you don&apos;t need to fly home.
                Free consultation, no pressure.
              </p>

              <div className="mt-6 space-y-2.5 text-sm">
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-center gap-3 font-medium text-foreground transition-colors hover:text-accent"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-base">
                    📞
                  </span>
                  {SITE.phone}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-base">
                    ✉
                  </span>
                  {SITE.email}
                </a>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-base">
                    📍
                  </span>
                  <span className="leading-relaxed">{SITE.brokerageAddress}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <MotionLink
                  href={SITE.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING}
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  Chat on Messenger
                </MotionLink>
                <MotionLink
                  href="/qualify"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING}
                  className="inline-flex items-center justify-center rounded-xl border-2 border-accent/30 bg-accent/10 px-6 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent/20"
                >
                  Get Qualified
                </MotionLink>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
