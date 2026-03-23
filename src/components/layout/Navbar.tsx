"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { SITE } from "@/content/copy";
import { cn } from "@/lib/utils";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;
const NEON_TRANSITION_TEXT = { duration: 2.0, ease: "easeInOut" } as const;
const NEON_TRANSITION_BTN  = { duration: 1.2, ease: "easeInOut" } as const;
const NEON_BOX_ORANGE = "0 0 20px rgba(224,112,32,0.8), 0 0 40px rgba(224,112,32,0.35)";

const NAVBAR_H = 64;
const DARK_SECTION_OFFSET = 20; // compensates for rounded corners / visual border
const DARK_SECTION_IDS = ["qualify-teaser", "agent-card"];

const NAV_LINKS = [
  { href: "/properties", label: "Properties" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [onDarkSection, setOnDarkSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.7);
      const isOverDark = DARK_SECTION_IDS.some((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= NAVBAR_H - DARK_SECTION_OFFSET && rect.bottom > NAVBAR_H;
      });
      setOnDarkSection(isOverDark);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Non-homepage pages always have a light background — always dark text.
  // Homepage: white text over the dark hero, switches to dark after scrolling past it,
  // then back to white while the dark QualifyTeaser section is under the navbar.
  const useDarkText = pathname !== "/" || (scrolled && !onDarkSection);

  const baseShadow = useDarkText
    ? "0 1px 4px rgba(255,255,255,0.8)"
    : "0 1px 4px rgba(0,0,0,0.5)";

  // Glow matches text color — white glow on white text, dark glow on dark text
  const neonText = useDarkText
    ? "0 0 14px rgba(0,0,0,0.7), 0 0 28px rgba(0,0,0,0.3)"
    : "0 0 14px rgba(255,255,255,0.9), 0 0 28px rgba(255,255,255,0.35)";

  return (
    <header
      className="fixed top-0 z-50 w-full border-b border-white/10 backdrop-blur-md"
      style={{ background: "oklch(0.15 0.08 255 / 0.05)" }}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand */}
        <MotionLink
          href="/"
          style={{ textShadow: baseShadow }}
          whileHover={{ textShadow: neonText }}
          transition={NEON_TRANSITION_TEXT}
          className={cn(
            "flex items-center gap-2 font-semibold transition-colors duration-300",
            useDarkText ? "text-foreground" : "text-white"
          )}
        >
          <span className="text-base tracking-tight sm:hidden">{SITE.brokerageName}</span>
          <span className="hidden text-base tracking-tight sm:inline">{SITE.name} | {SITE.brokerageName}</span>
        </MotionLink>

        {/* Desktop nav links */}
        <div className="hidden sm:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <MotionLink
              key={link.href}
              href={link.href}
              style={{ textShadow: baseShadow }}
              whileHover={{ textShadow: neonText }}
              transition={NEON_TRANSITION_TEXT}
              className={cn(
                "text-sm transition-colors duration-300",
                useDarkText
                  ? "text-foreground hover:text-foreground/70"
                  : "text-white hover:text-white/80"
              )}
            >
              {link.label}
            </MotionLink>
          ))}
        </div>

        {/* Primary CTA — orange always, neon box-shadow glow */}
        <MotionLink
          href="/qualify"
          whileHover={{
            scale: 1.06,
            y: -1,
            boxShadow: NEON_BOX_ORANGE,
          }}
          whileTap={{ scale: 0.96 }}
          transition={{
            scale: SPRING,
            y: SPRING,
            boxShadow: NEON_TRANSITION_BTN,
          }}
          className={cn(
            "inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground",
            "h-9 px-4 text-sm font-medium focus-visible:outline-none",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
        >
          Get Qualified →
        </MotionLink>

      </nav>
    </header>
  );
}
