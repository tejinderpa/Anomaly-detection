"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine
} from "recharts";
import type { AnomalySegment } from "@/types/anomaly";
import { formatTime, getScoreLevel } from "@/lib/utils";

type AnomalyGraphProps = {
  segments: AnomalySegment[];
  threshold?: number;
  height?: number;
};

type GraphDatum = {
  start: number;
  end: number;
  score: number;
};

type AnomalyTooltipProps = {
  active?: boolean;
  payload?: Array<{
    payload: GraphDatum;
  }>;
};

function AnomalyTooltip({ active, payload }: AnomalyTooltipProps) {
  const segment = payload?.[0]?.payload;

  if (!active || !segment) {
    return null;
  }

  const status = getScoreLevel(segment.score);

  return (
    <div className="rounded-lg border border-slate-700/80 bg-slate-950/95 px-3 py-2 text-sm text-slate-100 shadow-xl shadow-slate-950/30">
      <div className="space-y-1">
        <p>
          <span className="text-slate-400">Start time: </span>
          <span className="font-medium text-white">{formatTime(segment.start)}</span>
        </p>
        <p>
          <span className="text-slate-400">End time: </span>
          <span className="font-medium text-white">{formatTime(segment.end)}</span>
        </p>
        <p>
          <span className="text-slate-400">Score: </span>
          <span className="font-medium text-rose-200">{segment.score.toFixed(2)}</span>
        </p>
        <p>
          <span className="text-slate-400">Status: </span>
          <span className="font-medium text-white">{status}</span>
        </p>
      </div>
    </div>
  );
}

export function AnomalyGraph({ segments, threshold = 0.7, height = 288 }: AnomalyGraphProps) {
  const data = segments.map((segment) => ({
    start: segment.start,
    end: segment.end,
    score: Number(segment.score.toFixed(2))
  }));

  return (
    <div className="glass-panel rounded-xl p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="muted-label">MIL Anomaly Score</p>
          <h2 className="mt-1 text-lg font-bold text-white">Temporal score curve</h2>
        </div>
        <span className="rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-200">
          threshold {threshold.toFixed(2)}
        </span>
      </div>
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
            <CartesianGrid stroke="rgba(148, 163, 184, 0.16)" vertical={false} />
            <XAxis
              dataKey="start"
              tickFormatter={formatTime}
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              domain={[0, 1]}
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              width={32}
              tickFormatter={(value) => Number(value).toFixed(1)}
            />
            <Tooltip cursor={{ stroke: "rgba(244, 63, 94, 0.35)" }} content={<AnomalyTooltip />} />
            <ReferenceLine y={threshold} stroke="#fb7185" strokeDasharray="4 4" />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#ef4444"
              strokeWidth={3}
              dot={{ r: 3, fill: "#0f172a", stroke: "#fecdd3", strokeWidth: 2 }}
              activeDot={{ r: 6, fill: "#ef4444", stroke: "#fecdd3", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
