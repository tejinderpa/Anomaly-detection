import { BrainCircuit } from "lucide-react";
import type { ModelOutput } from "@/types/anomaly";
import { Badge } from "@/components/common/Badge";
import { formatPercent, riskClass } from "@/lib/utils";

export function ModelSummaryCard({ output }: { output: ModelOutput }) {
  const highestScore = Math.max(...output.segments.map((segment) => segment.score));
  const statusLabel = output.status.charAt(0).toUpperCase() + output.status.slice(1);

  return (
    <div className="glass-panel rounded-xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="muted-label">Model Summary</p>
          <h2 className="mt-2 text-xl font-bold text-white">I3D + TCN + MIL pipeline</h2>
        </div>
        <BrainCircuit className="h-8 w-8 text-cyan-200" />
      </div>
      <div className="mt-6 grid gap-4">
        <div className="rounded-lg border border-line bg-slate-950/50 p-4">
          <p className="text-xs text-slate-500">Predicted class</p>
          <p className="mt-2 text-lg font-semibold text-white">{output.predicted_class}</p>
        </div>
        <div className="rounded-lg border border-line bg-slate-950/50 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-slate-500">Confidence</p>
            <p className="text-sm font-semibold text-cyan-100">{formatPercent(output.confidence)}</p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
            <span className="block h-full rounded-full bg-cyan-300" style={{ width: formatPercent(output.confidence) }} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-slate-950/50 p-4">
            <p className="text-xs text-slate-500">Highest anomaly score</p>
            <p className="mt-2 text-lg font-semibold text-rose-200">{highestScore.toFixed(2)}</p>
          </div>
          <div className="rounded-lg border border-line bg-slate-950/50 p-4">
            <p className="text-xs text-slate-500">Status</p>
            <p className="mt-2 text-lg font-semibold text-emerald-200">{statusLabel}</p>
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge className={riskClass(output.risk_level)}>{output.risk_level} risk</Badge>
        <Badge className="border-emerald-400/30 bg-emerald-400/10 text-emerald-200">Status: {statusLabel}</Badge>
      </div>
    </div>
  );
}
