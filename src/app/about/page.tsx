import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE, ABOUT_PAGE } from "@/content/copy";

export const metadata: Metadata = {
  title: "About Us",
  description: `${SITE.brokerageName} — authorized Cebu Landmasters broker. Licensed real estate broker Rosana Rebayla helps first-time buyers, OFWs, and families find affordable homes in Cebu.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">

      {/* ── Broker Hero ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
        {/* Photo */}
        <div
          className="flex flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl p-10"
          style={{
            background:
              "linear-gradient(145deg, oklch(0.30 0.14 255) 0%, oklch(0.18 0.08 255) 100%)",
          }}
        >
          <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white/20 shadow-lg sm:h-72 sm:w-72">
            <Image
              src="/images/agent/rose-prof-pic-edited.png"
              alt={SITE.agentName}
              fill
              className="object-cover object-top"
              sizes="288px"
              priority
            />
          </div>
          <div className="text-center text-white">
            <p className="text-xl font-bold">{ABOUT_PAGE.hero.name}</p>
            <p className="mt-0.5 text-sm text-white/70">{SITE.brokerageName}</p>
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            {ABOUT_PAGE.hero.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{ABOUT_PAGE.hero.name}</h1>
          <p className="mt-1 font-medium text-accent">{ABOUT_PAGE.hero.specialty}</p>

          <div className="mt-3 space-y-0.5 text-xs text-muted-foreground">
            <p>{ABOUT_PAGE.hero.title} · LICENSE#: {SITE.licenseNumber}</p>
            <p>DHSUD COR No: {SITE.dhsudCorNo}</p>
          </div>

          <p className="mt-5 leading-relaxed text-muted-foreground">{ABOUT_PAGE.hero.bio}</p>

          {/* Contact */}
          <div className="mt-6 space-y-2 text-sm">
            <a
              href={`tel:${SITE.phone}`}
              className="flex items-center gap-3 font-medium text-foreground transition-colors hover:text-accent"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-base">📞</span>
              {SITE.phone}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-base">✉</span>
              {SITE.email}
            </a>
            <div className="flex items-start gap-3 text-muted-foreground">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-base">📍</span>
              <span className="leading-relaxed">{SITE.brokerageAddress}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={SITE.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Chat on Messenger
            </Link>
            <Link
              href="/qualify"
              className="inline-flex items-center justify-center rounded-xl border-2 border-accent/30 bg-accent/10 px-6 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent/20"
            >
              Get Qualified
            </Link>
          </div>
        </div>
      </div>

      {/* ── Brokerage Info ────────────────────────────────────────── */}
      <div className="mt-16 rounded-2xl border border-border bg-card p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">The Company</p>
        <h2 className="mt-2 text-2xl font-bold">{ABOUT_PAGE.brokerage.headline}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{ABOUT_PAGE.brokerage.description}</p>
      </div>

      {/* ── Mission ───────────────────────────────────────────────── */}
      <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-8">
        <h2 className="text-xl font-bold text-accent">{ABOUT_PAGE.mission.headline}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{ABOUT_PAGE.mission.body}</p>
      </div>

      {/* ── Why Choose Us ─────────────────────────────────────────── */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold">{ABOUT_PAGE.whyUs.headline}</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {ABOUT_PAGE.whyUs.items.map((item) => (
            <div key={item.stat} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-2xl font-bold text-accent">{item.stat}</p>
              <p className="mt-1 text-sm font-semibold">{item.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Services ──────────────────────────────────────────────── */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold">{ABOUT_PAGE.services.headline}</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_PAGE.services.items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-bold text-foreground">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Final CTA ─────────────────────────────────────────────── */}
      <div className="mt-16 rounded-3xl border border-border bg-card p-10 text-center">
        <h2 className="text-2xl font-bold">Ready to find your home?</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Free consultation — no pressure. We&apos;ll walk you through everything, wherever you are.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/qualify"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Check If You Qualify →
          </Link>
          <Link
            href={SITE.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border-2 border-accent/30 bg-accent/10 px-8 py-3 text-sm font-semibold text-accent transition-colors hover:bg-accent/20"
          >
            Chat on Messenger
          </Link>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Or call{" "}
          <a href={`tel:${SITE.phone}`} className="font-medium text-foreground hover:underline">
            {SITE.phone}
          </a>{" "}
          · Monday–Saturday, 8am–6pm
        </p>
      </div>

    </div>
  );
}
