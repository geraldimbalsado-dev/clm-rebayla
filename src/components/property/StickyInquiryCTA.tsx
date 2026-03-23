"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTrack } from "@/modules/funnel";
import { SITE } from "@/content/copy";
import { formatPeso, cn } from "@/lib/utils";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

interface Props {
  projectId: string;
  projectName: string;
  monthlyFrom: number;
}

export function StickyInquiryCTA({ projectId, projectName, monthlyFrom }: Props) {
  const track = useTrack();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3 sm:px-6">
        {/* Label — hidden on very small screens to keep buttons clear */}
        <p className="hidden shrink-0 text-xs text-muted-foreground sm:block">
          <span className="font-semibold text-foreground">{projectName}</span>
          <br />
          Starting at {formatPeso(monthlyFrom)}/month
        </p>

        <div className="flex flex-1 gap-2">
          <MotionLink
            href={SITE.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("reserve_cta_clicked", { projectId, projectName, channel: "messenger", source: "sticky" })
            }
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "flex-1 inline-flex items-center justify-center rounded-xl",
              "bg-primary text-primary-foreground",
              "h-11 px-4 text-sm font-semibold",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            )}
          >
            Talk to Agent
          </MotionLink>

          <MotionLink
            href="/qualify"
            onClick={() =>
              track("property_cta_clicked", { projectId, cta: "qualify", source: "sticky" })
            }
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING}
            className={cn(
              "inline-flex items-center justify-center rounded-xl",
              "border-2 border-accent/40 bg-accent/10 text-accent",
              "h-11 px-4 text-sm font-semibold",
              "transition-colors hover:bg-accent/20",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            )}
          >
            Qualify →
          </MotionLink>
        </div>
      </div>
    </div>
  );
}
