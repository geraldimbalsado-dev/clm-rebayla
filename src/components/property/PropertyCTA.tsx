"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTrack } from "@/modules/funnel";
import { SITE, CONTACT_SECTION } from "@/content/copy";
import { cn } from "@/lib/utils";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

interface Props {
  projectId: string;
  projectName: string;
}

export function PropertyCTA({ projectId, projectName }: Props) {
  const track = useTrack();

  return (
    <section
      className="rounded-2xl p-6 text-center sm:p-8"
      style={{
        background:
          "linear-gradient(145deg, oklch(0.30 0.14 255) 0%, oklch(0.18 0.10 255) 100%)",
      }}
    >
      <h2 className="text-xl font-bold text-white">Interested in {projectName}?</h2>
      <p className="mt-2 text-sm text-white/80">
        Free property presentation and consultation — no obligation.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <MotionLink
          href={SITE.messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track("reserve_cta_clicked", { projectId, projectName, channel: "messenger" })
          }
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

      <div className="mt-5 border-t border-white/20 pt-5">
        <MotionLink
          href="/qualify"
          onClick={() => track("property_cta_clicked", { projectId, cta: "qualify" })}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={SPRING}
          className="text-sm font-medium text-white/80 underline-offset-4 hover:text-white hover:underline"
        >
          Or check if you qualify first →
        </MotionLink>
      </div>

      <p className="mt-3 text-xs text-white/40">
        Free · Confidential · No pressure
      </p>
    </section>
  );
}
