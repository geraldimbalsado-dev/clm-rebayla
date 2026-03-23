"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, PROJECT_STATUS_CONFIG } from "@/content/projects";
import { formatPeso, formatPesoCompact } from "@/lib/utils";
import type { ProjectStatus } from "@/types";

const MotionLink = motion(Link);
const SPRING = { type: "spring", stiffness: 400, damping: 17 } as const;

const cardVariants = {
  visible: { y: 0 },
  hover: { y: -6, boxShadow: "0 20px 48px rgba(0,0,0,0.12)" },
};

const imageVariants = {
  visible: { scale: 1 },
  hover: { scale: 1.07 },
};

const STATUS_URGENCY: Record<ProjectStatus, number> = {
  selling_fast: 0,
  few_units_left: 1,
  available: 2,
  sold_out: 3,
};

const sortedProjects = [...PROJECTS].sort((a, b) => {
  if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
  return STATUS_URGENCY[a.status] - STATUS_URGENCY[b.status];
});

export function PropertiesGrid() {
  return (
    <>
      {/* Project cards */}
      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {sortedProjects.map((project, i) => {
          const status = PROJECT_STATUS_CONFIG[project.status];
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: "easeOut", delay: (i % 3) * 0.1 }}
            >
              <motion.article
                variants={cardVariants}
                initial="visible"
                whileHover="hover"
                animate="visible"
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card h-full"
              >
                <div className="relative h-40 w-full shrink-0 overflow-hidden">
                  <motion.div
                    variants={imageVariants}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={project.heroImage}
                      alt={project.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </motion.div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end px-4 pb-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.color}`}
                    >
                      {status.label}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-5">
                  <div>
                    <h2 className="text-lg font-bold">{project.name}</h2>
                    <p className="text-sm text-muted-foreground">{project.location}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Affordability — monthly first */}
                  <div className="rounded-xl bg-secondary/60 px-4 py-3">
                    <p className="text-xs text-muted-foreground">Monthly starting at</p>
                    <p className="text-2xl font-bold text-accent">
                      {formatPeso(project.monthlyFrom)}
                      <span className="text-xs font-normal text-muted-foreground">/month</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Total: {formatPesoCompact(project.priceFrom)} –{" "}
                      {formatPesoCompact(project.priceTo)}
                    </p>
                  </div>

                  {/* Amenities preview */}
                  <ul className="space-y-1">
                    {project.amenities.slice(0, 3).map((a) => (
                      <li key={a} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="mt-0.5 shrink-0 font-bold text-accent">·</span>
                        {a}
                      </li>
                    ))}
                  </ul>

                  <MotionLink
                    href={`/properties/${project.id}`}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING}
                    className="mt-auto inline-flex items-center justify-center rounded-xl border-2 border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    View Property →
                  </MotionLink>
                </div>
              </motion.article>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-14 rounded-2xl bg-secondary/40 px-6 py-8 text-center"
      >
        <p className="font-semibold">Not sure which one is right for you?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Answer a 2-minute form and we&apos;ll recommend the best property based on your income and budget.
        </p>
        <MotionLink
          href="/qualify"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={SPRING}
          className="mt-5 inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground h-12 px-8 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Find Out Which One Is For Me →
        </MotionLink>
      </motion.div>
    </>
  );
}
