import type { LeadScore } from "@/types";
import { getScoreLabel, getScoreColor } from "@/lib/scoring";
import { cn } from "@/lib/utils";

const SCORE_ICON: Record<LeadScore, string> = {
  hot: "✓",
  warm: "~",
  cold: "→",
};

interface ScoreBadgeProps {
  score: LeadScore;
  scoreValue: number;
}

export function ScoreBadge({ score, scoreValue }: ScoreBadgeProps) {
  const barColor =
    score === "hot" ? "bg-green-500" : score === "warm" ? "bg-yellow-400" : "bg-slate-400";

  return (
    <div className="flex flex-col items-center gap-3">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-5 py-1.5 text-sm font-semibold",
          getScoreColor(score)
        )}
      >
        <span aria-hidden>{SCORE_ICON[score]}</span>
        {getScoreLabel(score)}
      </span>

      {/* Score bar */}
      <div className="flex items-center gap-2.5" aria-label={`Score: ${scoreValue} out of 100`}>
        <div className="h-2 w-36 overflow-hidden rounded-full bg-border">
          <div
            className={cn("h-full rounded-full transition-all duration-700", barColor)}
            style={{ width: `${scoreValue}%` }}
          />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">{scoreValue}/100</span>
      </div>
    </div>
  );
}
