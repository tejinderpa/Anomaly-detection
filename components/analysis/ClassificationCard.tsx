import { ShieldAlert } from "lucide-react";
import type { ModelOutput } from "@/types/anomaly";
import { Badge } from "@/components/common/Badge";
import { formatPercent, riskClass } from "@/lib/utils";

export function ClassificationCard({ output }: { output: ModelOutput }) {
  return (
    <div className="glass-panel rounded-xl p-5 shadow-danger">
      <div className="flex items-start justify-between">
        <div>
          <p className="muted-label">Final Classification</p>
          <h2 className="mt-2 text-3xl font-bold text-white">{output.predicted_class}</h2>
        </div>
        <ShieldAlert className="h-8 w-8 text-rose-200" />
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-rose-400" style={{ width: `${output.confidence * 100}%` }} />
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-slate-400">Confidence</p>
        <p className="text-sm font-semibold text-white">{formatPercent(output.confidence)}</p>
      </div>
      <div className="mt-5">
        <Badge className={riskClass(output.risk_level)}>{output.risk_level} risk</Badge>
      </div>
      <div className="mt-5 rounded-lg border border-line bg-slate-950/60 p-4">
        <p className="muted-label">Explanation</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          The model detected high anomaly scores in multiple temporal segments, indicating suspicious activity during the highlighted time windows.
        </p>
      </div>
    </div>
  );
}
