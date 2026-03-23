"use client";

import { useEffect, useRef, useState } from "react";

function parseStat(stat: string): { prefix: string; value: number; suffix: string } | null {
  const match = stat.match(/^([^0-9]*)(\d+)([^0-9]*)$/);
  if (!match) return null;
  return { prefix: match[1], value: parseInt(match[2], 10), suffix: match[3] };
}

export function AnimatedStat({ stat, className }: { stat: string; className?: string }) {
  const parsed = parseStat(stat);
  const [display, setDisplay] = useState(parsed ? `${parsed.prefix}0${parsed.suffix}` : stat);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const p = parseStat(stat);
    if (!p || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated.current) return;
        animated.current = true;

        const duration = 1400;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          setDisplay(`${p.prefix}${Math.round(eased * p.value)}${p.suffix}`);
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [stat]);

  return <span ref={ref} className={className}>{display}</span>;
}
