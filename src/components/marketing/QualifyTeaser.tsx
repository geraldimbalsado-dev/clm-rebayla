"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTrack } from "@/modules/funnel";
import { QUALIFICATION_SECTION } from "@/content/copy";
import { cn } from "@/lib/utils";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

export function QualifyTeaser() {
  const track = useTrack();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-20px", "40px"]);

  return (
    <section id="qualify-teaser" ref={sectionRef} className="relative overflow-hidden py-16 sm:py-20">
      <motion.div
        className="absolute inset-0"
        style={{ y: imageY, scale: 1.1 }}
        aria-hidden
      >
        <Image
          src="/images/agent/goup-photo.jpg"
          alt=""
          fill
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          {QUALIFICATION_SECTION.headline}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/80">
          {QUALIFICATION_SECTION.subheadline}
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <MotionLink
            href="/qualify"
            onClick={() => track("qualification_started")}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "inline-flex items-center justify-center rounded-xl",
              "bg-primary text-primary-foreground",
              "h-14 px-10 text-base font-semibold",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            )}
          >
            {QUALIFICATION_SECTION.cta}
          </MotionLink>
          <p className="text-xs text-white/50">
            2 minutes only · Free · No obligation
          </p>
        </div>
      </div>
    </section>

  );
}
