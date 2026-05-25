import type { AnomalySegment } from "@/types/anomaly";
import { formatTime } from "@/lib/utils";

type SegmentVisualizerProps = {
  segments: AnomalySegment[];
  onSelect?: (segment: AnomalySegment) => void;
};

function getSegmentColor(score: number) {
  if (score < 0.4) {
    return "border-emerald-300/30 bg-emerald-400 text-emerald-950 shadow-emerald-400/15";
  }

  if (score <= 0.7) {
    return "border-amber-200/40 bg-amber-300 text-amber-950 shadow-amber-300/15";
  }

  return "border-rose-300/40 bg-rose-500 text-rose-950 shadow-rose-500/20";
}

const legendItems = [
  { label: "Normal", className: "bg-emerald-400" },
  { label: "Suspicious", className: "bg-amber-300" },
  { label: "Anomalous", className: "bg-rose-500" }
];

export function SegmentVisualizer({ segments, onSelect }: SegmentVisualizerProps) {
  return (
    <div className="glass-panel rounded-xl p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="muted-label">Segment Visualizer</p>
          <h2 className="mt-1 text-lg font-bold text-white">Anomaly intensity by segment</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Scan the sequence to spot where segment scores rise from normal activity into suspicious or anomalous ranges.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-slate-400">
          {legendItems.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-2">
              <i className={`h-2.5 w-2.5 rounded-full ${item.className}`} />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-lg border border-line bg-slate-950/80 p-3">
        {segments.length ? (
          <div className="flex min-w-max gap-2">
            {segments.map((segment, index) => {
              const score = segment.score.toFixed(2);
              const timeRange = `${formatTime(segment.start)} - ${formatTime(segment.end)}`;
              const handleClick = () => {
                if (onSelect) onSelect(segment);
              };

              return (
                <div
                  key={`${segment.start}-${segment.end}-${index}`}
                  title={`${timeRange} | Score ${score}`}
                  aria-label={`Segment ${index + 1}, ${timeRange}, score ${score}`}
                  className={`flex h-12 w-16 shrink-0 items-center justify-center rounded-md border text-xs font-bold shadow-lg transition duration-150 hover:-translate-y-0.5 hover:ring-2 hover:ring-white/35 cursor-pointer ${getSegmentColor(segment.score)}`}
                  onClick={handleClick}
                >
                  {score}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-12 items-center justify-center rounded-md border border-dashed border-slate-700 bg-slate-900/60 px-4 text-sm text-slate-500">
            No scored segments available.
          </div>
        )}
      </div>
    </div>
  );
}
