"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTrack } from "@/modules/funnel";
import { HERO } from "@/content/copy";
import { cn } from "@/lib/utils";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

export function HeroSection() {
  const track = useTrack();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Image moves up as the section scrolls out — creates parallax depth.
  // scale-110 on the wrapper gives 10% extra coverage so edges never show.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0px", "120px"]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden text-white -mt-16">
      {/* Parallax background image */}
      <motion.div
        className="absolute inset-0"
        style={{ y: imageY, scale: 1.1 }}
        aria-hidden
      >
        <Image
          src="/images/projects/CLI.jpg"
          alt=""
          fill
          priority
          className="object-cover"
        />
      </motion.div>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" aria-hidden />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-xs font-semibold uppercase tracking-widest text-white/60"
        >
          Cebu Landmasters
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
        >
          {HERO.headline}
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-5 max-w-xl text-lg leading-relaxed text-white/80"
        >
          {HERO.subheadline}
        </motion.p>

        {/* CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <MotionLink
            href="/qualify"
            onClick={() => track("hero_cta_click")}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "inline-flex items-center justify-center rounded-xl",
              "bg-primary text-primary-foreground",
              "h-14 px-8 text-base font-semibold",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            )}
          >
            {HERO.primaryCta}
          </MotionLink>

          <MotionLink
            href="/properties"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "inline-flex items-center justify-center rounded-xl",
              "border-2 border-white/25 bg-white/10 text-white",
              "h-14 px-8 text-base font-medium",
              "transition-colors hover:bg-white/20",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            )}
          >
            {HERO.secondaryCta}
          </MotionLink>
        </motion.div>

        {/* Trust micro-copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 flex items-center gap-2 text-sm text-white/60"
        >
          <span className="text-green-300 font-semibold">✓</span>
          {HERO.trustBadge}
        </motion.p>
      </div>
    </section>
  );
}
