import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import type { PipelineStage } from "@/types/anomaly";

export function PipelineProgress({ stages }: { stages: PipelineStage[] }) {
  return (
    <div className="glass-panel rounded-xl p-5">
      <p className="muted-label">Processing Pipeline</p>
      <div className="mt-5 space-y-4">
        {stages.map((stage) => {
          const Icon = stage.status === "complete" ? CheckCircle2 : stage.status === "active" ? Loader2 : Circle;

          return (
            <div key={stage.id} className="flex gap-3">
              <Icon
                className={`mt-0.5 h-5 w-5 ${
                  stage.status === "complete"
                    ? "text-emerald-300"
                    : stage.status === "active"
                      ? "text-cyan-200"
                      : "text-slate-600"
                }`}
              />
              <div>
                <p className="text-sm font-semibold text-white">{stage.label}</p>
                <p className="text-xs text-slate-500">{stage.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
