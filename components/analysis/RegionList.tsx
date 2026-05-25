"use client";

import type { AnomalousRegion } from "@/types/anomaly";
import { formatTime } from "@/lib/utils";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";

type RegionListProps = {
  regions: AnomalousRegion[];
  onJump?: (start: number) => void;
};

function getRisk(score: number) {
  if (score > 0.8) {
    return { label: "High", variant: "danger" as const };
  }

  if (score > 0.7) {
    return { label: "Medium", variant: "warning" as const };
  }

  return { label: "Low", variant: "success" as const };
}

export function RegionList({ regions, onJump }: RegionListProps) {
  return (
    <div className="glass-panel rounded-xl p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="muted-label">Detected Regions</p>
          <h2 className="mt-1 text-lg font-bold text-white">Temporal localization output</h2>
        </div>
        <span className="rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-200">
          {regions.length} regions
        </span>
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-line">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-line text-left text-sm">
            <thead className="bg-slate-950/70 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Region</th>
                <th className="px-4 py-3 font-semibold">Start Time</th>
                <th className="px-4 py-3 font-semibold">End Time</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Max Score</th>
                <th className="px-4 py-3 font-semibold">Risk</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-slate-950/30">
              {regions.length ? (
                regions.map((region, index) => {
                  const risk = getRisk(region.max_score);

                  return (
                    <tr key={`${region.start}-${region.end}-${index}`} className="transition hover:bg-slate-900/70">
                      <td className="px-4 py-4 font-semibold text-white">Region {index + 1}</td>
                      <td className="px-4 py-4 text-slate-300">{formatTime(region.start)}</td>
                      <td className="px-4 py-4 text-slate-300">{formatTime(region.end)}</td>
                      <td className="px-4 py-4 text-slate-300">{formatTime(region.end - region.start)}</td>
                      <td className="px-4 py-4 font-semibold text-rose-200">{region.max_score.toFixed(2)}</td>
                      <td className="px-4 py-4">
                        <Badge variant={risk.variant}>{risk.label}</Badge>
                      </td>
                      <td className="px-4 py-4">
                        <Button
                          type="button"
                          variant="secondary"
                          disabled={!onJump}
                          onClick={() => onJump?.(region.start)}
                          className="h-9 whitespace-nowrap px-3"
                        >
                          Jump to Segment
                        </Button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-sm text-slate-500">
                    No anomalous regions detected.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
