import { FUNNEL } from "@/content/copy";

interface FunnelProgressProps {
  currentStep: number;
  totalSteps: number;
}

export function FunnelProgress({ currentStep, totalSteps }: FunnelProgressProps) {
  const progressPercent = totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0;
  const step = FUNNEL.steps[currentStep];

  return (
    <div className="mb-6">
      {/* Bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-accent transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Label */}
      <div className="mt-2 flex items-center justify-between">
        <p className="text-xs font-medium text-accent">{step?.title}</p>
        <p className="text-xs text-muted-foreground">
          {currentStep + 1} / {totalSteps}
        </p>
      </div>
    </div>
  );
}
