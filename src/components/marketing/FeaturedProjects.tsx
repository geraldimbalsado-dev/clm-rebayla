"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { ProjectStatus } from "@/types";
import { FEATURED_PROJECTS } from "@/content/projects";
import { formatPeso, formatPesoCompact } from "@/lib/utils";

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

const STATUS_LABELS: Record<ProjectStatus, { label: string; color: string }> = {
  selling_fast: { label: "Selling Fast", color: "bg-orange-100 text-orange-700" },
  available: { label: "Available", color: "bg-green-100 text-green-700" },
  few_units_left: { label: "Few Units Left", color: "bg-red-100 text-red-700" },
  sold_out: { label: "Sold Out", color: "bg-gray-100 text-gray-500" },
};

export function FeaturedProjects() {
  return (
    <section className="bg-secondary/30 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold sm:text-3xl">Available Properties</h2>
          <p className="mt-3 text-muted-foreground">
            Find the one that best fits your budget and location.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FEATURED_PROJECTS.map((project, i) => {
            const status = STATUS_LABELS[project.status];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, ease: "easeOut", delay: i * 0.1 }}
              >
                <motion.div
                  variants={cardVariants}
                  initial="visible"
                  whileHover="hover"
                  animate="visible"
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden rounded-2xl border border-border bg-card h-full"
                >
                  <div className="relative h-44 w-full overflow-hidden">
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
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </motion.div>
                  </div>

                  <div className="p-5">
                    {/* Status badge */}
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.color}`}
                    >
                      {status.label}
                    </span>

                    <h3 className="mt-2 text-lg font-bold">{project.name}</h3>
                    <p className="text-sm text-muted-foreground">{project.location}</p>

                    {/* Payment — monthly first */}
                    <div className="mt-4 rounded-xl bg-secondary/60 px-4 py-3">
                      <p className="text-xs text-muted-foreground">Monthly starting at</p>
                      <p className="text-2xl font-bold text-accent">
                        {formatPeso(project.monthlyFrom)}
                        <span className="text-sm font-normal text-muted-foreground">/month</span>
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Total price: {formatPesoCompact(project.priceFrom)} –{" "}
                        {formatPesoCompact(project.priceTo)}
                      </p>
                    </div>

                    {/* Highlights (first 2) */}
                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.slice(0, 2).map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-0.5 shrink-0 font-bold text-accent">✓</span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <MotionLink
                      href={`/properties/${project.id}`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING}
                      className="mt-5 inline-flex w-full items-center justify-center rounded-xl border-2 border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent/20"
                    >
                      View Property →
                    </MotionLink>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <Link
            href="/properties"
            className="text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            View all properties →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
