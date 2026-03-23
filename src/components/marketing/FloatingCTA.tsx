"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTrack } from "@/modules/funnel";
import { SITE } from "@/content/copy";

const MotionLink = motion(Link);

export function FloatingCTA() {
  const track = useTrack();

  return (
    <div className="fixed bottom-5 right-4 z-50 sm:right-6">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.2 }}
      >
        <MotionLink
          href={SITE.messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("messenger_cta_click")}
          aria-label="Chat on Messenger"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="flex items-center justify-center rounded-full bg-blue-600 text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
          style={{ width: "3.25rem", height: "3.25rem" }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden>
            <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.914 1.318 5.52 3.396 7.296V22l3.104-1.704c.83.23 1.71.354 2.622.354 5.523 0 10-4.145 10-9.243C21.122 6.145 17.523 2 12 2zm1.07 12.45l-2.545-2.715-4.965 2.715 5.46-5.795 2.607 2.715 4.902-2.715-5.46 5.795z" />
          </svg>
        </MotionLink>
      </motion.div>
    </div>
  );
}
