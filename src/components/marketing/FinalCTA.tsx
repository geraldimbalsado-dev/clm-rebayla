"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTrack } from "@/modules/funnel";
import { CONTACT_SECTION, SITE } from "@/content/copy";
import { cn } from "@/lib/utils";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

export function FinalCTA() {
  const track = useTrack();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold sm:text-3xl">{CONTACT_SECTION.headline}</h2>
        <p className="mt-3 text-muted-foreground">{CONTACT_SECTION.subheadline}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <MotionLink
            href={SITE.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("messenger_cta_click")}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-xl",
              "bg-primary text-primary-foreground",
              "h-14 px-8 text-base font-semibold",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            )}
          >
            {CONTACT_SECTION.messengerCta}
          </MotionLink>
          <MotionLink
            href={SITE.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("ofw_assistance_cta_click")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-xl",
              "border-2 border-accent/40 bg-accent/10 text-accent",
              "h-14 px-8 text-base font-semibold",
              "transition-colors hover:bg-accent/20",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            )}
          >
            {CONTACT_SECTION.ofwCta}
          </MotionLink>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Or call{" "}
          <a href={`tel:${SITE.phone}`} className="font-medium text-foreground hover:underline">
            {SITE.phone}
          </a>{" "}
          · Monday–Saturday, 8am–6pm
        </p>
      </div>
    </section>
  );
}
