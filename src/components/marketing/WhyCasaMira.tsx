import { WHY_CASA_MIRA } from "@/content/copy";
import { AnimatedStat } from "./AnimatedStat";

export function WhyCasaMira() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">{WHY_CASA_MIRA.headline}</h2>
          <p className="mt-3 text-muted-foreground">{WHY_CASA_MIRA.subheadline}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {WHY_CASA_MIRA.valueProps.map((vp) => (
            <div
              key={vp.stat}
              className="rounded-2xl border border-border bg-card p-6 text-center"
            >
              <AnimatedStat stat={vp.stat} className="text-4xl font-bold text-accent" />
              <p className="mt-1 text-sm font-semibold text-foreground">{vp.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{vp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
