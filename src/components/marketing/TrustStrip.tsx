import { ShieldCheck, Home, Landmark, Users } from "lucide-react";
import { TRUST_SIGNALS } from "@/content/copy";

const ICON_MAP = {
  shield: ShieldCheck,
  home: Home,
  "piggy-bank": Landmark,
  users: Users,
} as const;

export function TrustStrip() {
  return (
    <section className="border-b border-border bg-secondary/40 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_SIGNALS.map((signal) => {
            const Icon = ICON_MAP[signal.icon as keyof typeof ICON_MAP] ?? ShieldCheck;
            return (
              <div key={signal.title} className="flex gap-3">
                <div className="shrink-0">
                  <Icon className="h-6 w-6 text-accent" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{signal.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{signal.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
