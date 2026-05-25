import { CheckCircle2, Circle, Loader2, ServerCog } from "lucide-react";
import { cn } from "@/lib/utils";

export type ProcessingStep = {
  label: string;
  detail: string;
};

type ProcessingStepperProps = {
  steps: ProcessingStep[];
  currentStep: number;
  isProcessing: boolean;
  isComplete: boolean;
  hasError?: boolean;
};

export function ProcessingStepper({ steps, currentStep, isProcessing, isComplete, hasError }: ProcessingStepperProps) {
  const completedSteps = isComplete ? steps.length : Math.max(0, currentStep);
  const progress = Math.round((completedSteps / steps.length) * 100);

  return (
    <div className="glass-panel overflow-hidden rounded-xl">
      <div className="border-b border-line bg-slate-950/50 p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="muted-label">Inference Pipeline</p>
            <h2 className="mt-2 text-lg font-bold text-white">Temporal anomaly analysis</h2>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-100">
            {isProcessing ? <Loader2 className="h-6 w-6 animate-spin" /> : <ServerCog className="h-6 w-6" />}
          </div>
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              hasError ? "bg-rose-400" : "bg-gradient-to-r from-cyan-300 via-emerald-300 to-rose-300"
            )}
            style={{ width: `${hasError ? Math.max(progress, 24) : progress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-500">
          <span>{hasError ? "Interrupted" : isComplete ? "Complete" : isProcessing ? "Processing" : "Queued"}</span>
          <span>{hasError ? "Error" : `${progress}%`}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="space-y-4">
          {steps.map((step, index) => {
            const state = hasError && index === currentStep ? "error" : isComplete || index < currentStep ? "done" : index === currentStep && isProcessing ? "active" : "queued";
            const Icon = state === "done" ? CheckCircle2 : state === "active" ? Loader2 : Circle;

            return (
              <div key={step.label} className="relative flex gap-4">
                {index < steps.length - 1 ? (
                  <span
                    className={cn(
                      "absolute left-[0.6rem] top-7 h-[calc(100%+0.25rem)] w-px",
                      state === "done" ? "bg-cyan-300/50" : "bg-slate-700/70"
                    )}
                  />
                ) : null}
                <div
                  className={cn(
                    "relative z-10 mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-950",
                    state === "done" && "text-emerald-300",
                    state === "active" && "text-cyan-200",
                    state === "queued" && "text-slate-600",
                    state === "error" && "text-rose-300"
                  )}
                >
                  <Icon className={cn("h-5 w-5", state === "active" && "animate-spin")} />
                </div>
                <div className="min-w-0 pb-2">
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      state === "queued" ? "text-slate-500" : state === "error" ? "text-rose-100" : "text-white"
                    )}
                  >
                    {step.label}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{state === "active" ? step.detail : state === "done" ? "Completed" : step.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
