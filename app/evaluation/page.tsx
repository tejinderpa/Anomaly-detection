"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { PageHeader } from "@/components/common/PageHeader";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { classWiseMetrics, mockEvaluationMetrics } from "@/lib/mockData";
import { cn, formatPercent } from "@/lib/utils";

const metricCards = [
  { label: "Accuracy", value: mockEvaluationMetrics.accuracy, helper: "Overall correct predictions" },
  { label: "Precision", value: mockEvaluationMetrics.precision, helper: "Positive prediction quality" },
  { label: "Recall", value: mockEvaluationMetrics.recall, helper: "Anomaly capture rate" },
  { label: "F1-Score", value: mockEvaluationMetrics.f1_score, helper: "Precision-recall balance" },
  { label: "AUC", value: mockEvaluationMetrics.auc, helper: "ROC separability" },
  { label: "False Alarm Rate", value: mockEvaluationMetrics.false_alarm_rate, helper: "Normal clips flagged" }
];

const performanceData = [
  { metric: "Accuracy", score: mockEvaluationMetrics.accuracy },
  { metric: "Precision", score: mockEvaluationMetrics.precision },
  { metric: "Recall", score: mockEvaluationMetrics.recall },
  { metric: "F1-Score", score: mockEvaluationMetrics.f1_score }
];

const rocData = [
  { fpr: 0, tpr: 0 },
  { fpr: 0.02, tpr: 0.36 },
  { fpr: 0.05, tpr: 0.62 },
  { fpr: 0.1, tpr: 0.78 },
  { fpr: 0.18, tpr: 0.88 },
  { fpr: 0.32, tpr: 0.94 },
  { fpr: 0.56, tpr: 0.98 },
  { fpr: 1, tpr: 1 }
];

const confusionClasses = ["Normal", "Robbery", "Fighting", "Accident", "Explosion"];

const confusionMatrix = [
  [392, 8, 9, 7, 4],
  [11, 99, 5, 2, 1],
  [13, 6, 108, 4, 1],
  [7, 2, 3, 82, 2],
  [2, 1, 1, 0, 40]
];

const evaluationNotes = [
  "The system evaluates segment-wise anomaly scoring.",
  "Temporal localization is based on high-score video regions.",
  "MIL is useful when exact frame-level labels are limited.",
  "Reducing false alarms improves practical surveillance usability."
];

const tooltipStyle = {
  background: "rgba(2, 6, 23, 0.96)",
  border: "1px solid rgba(148, 163, 184, 0.24)",
  borderRadius: "10px",
  color: "#e2e8f0"
};

export default function EvaluationPage() {
  return (
    <DashboardShell title="Model Evaluation">
      <div className="space-y-6">
        <PageHeader
          title="Model Evaluation"
          description="Academic evaluation summary for anomaly detection performance, class behavior, and deployment-facing false alarm risk."
        />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          {metricCards.map((metric) => (
            <div key={metric.label} className="glass-panel rounded-xl p-4">
              <p className="muted-label">{metric.label}</p>
              <p className="mt-3 text-2xl font-bold text-white">{formatPercent(metric.value)}</p>
              <p className="mt-2 text-xs text-slate-400">{metric.helper}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <div className="glass-panel rounded-xl p-5">
            <div className="mb-5">
              <p className="muted-label">Aggregate Performance</p>
              <h2 className="mt-1 text-lg font-bold text-white">Metric comparison</h2>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.14)" vertical={false} />
                  <XAxis dataKey="metric" stroke="#64748b" tickLine={false} axisLine={false} />
                  <YAxis
                    domain={[0, 1]}
                    stroke="#64748b"
                    tickFormatter={(value) => `${Number(value) * 100}%`}
                    tickLine={false}
                    axisLine={false}
                    width={42}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value) => [formatPercent(Number(value)), "Score"]}
                  />
                  <Bar dataKey="score" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel rounded-xl p-5">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="muted-label">Threshold Analysis</p>
                <h2 className="mt-1 text-lg font-bold text-white">ROC Curve</h2>
              </div>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-100">
                AUC 0.93
              </span>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rocData} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.14)" vertical={false} />
                  <XAxis
                    dataKey="fpr"
                    type="number"
                    domain={[0, 1]}
                    stroke="#64748b"
                    tickFormatter={(value) => Number(value).toFixed(1)}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    dataKey="tpr"
                    type="number"
                    domain={[0, 1]}
                    stroke="#64748b"
                    tickFormatter={(value) => Number(value).toFixed(1)}
                    tickLine={false}
                    axisLine={false}
                    width={32}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value, name) => [Number(value).toFixed(2), name === "tpr" ? "TPR" : "FPR"]}
                    labelFormatter={(label) => `FPR ${Number(label).toFixed(2)}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="tpr"
                    stroke="#34d399"
                    strokeWidth={3}
                    dot={{ r: 3, fill: "#020617", stroke: "#22d3ee", strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: "#22d3ee", stroke: "#34d399", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-panel rounded-xl p-5">
            <div className="mb-5">
              <p className="muted-label">Confusion Matrix</p>
              <h2 className="mt-1 text-lg font-bold text-white">Predicted vs actual class counts</h2>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[620px]">
                <div className="grid grid-cols-6 gap-2 text-center text-xs font-semibold text-slate-400">
                  <div />
                  {confusionClasses.map((label) => (
                    <div key={label} className="rounded-lg bg-slate-900/70 px-2 py-2">
                      {label}
                    </div>
                  ))}
                </div>
                <div className="mt-2 space-y-2">
                  {confusionMatrix.map((row, rowIndex) => (
                    <div key={confusionClasses[rowIndex]} className="grid grid-cols-6 gap-2 text-center text-sm">
                      <div className="flex items-center justify-center rounded-lg bg-slate-900/70 px-2 py-3 text-xs font-semibold text-slate-400">
                        {confusionClasses[rowIndex]}
                      </div>
                      {row.map((value, columnIndex) => {
                        const isDiagonal = rowIndex === columnIndex;
                        return (
                          <div
                            key={`${confusionClasses[rowIndex]}-${confusionClasses[columnIndex]}`}
                            className={cn(
                              "rounded-lg border px-2 py-3 font-semibold",
                              isDiagonal
                                ? "border-cyan-300/40 bg-cyan-300/20 text-cyan-50 shadow-[0_0_24px_rgba(34,211,238,0.12)]"
                                : "border-slate-700/60 bg-slate-900/60 text-slate-300"
                            )}
                          >
                            {value}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between text-xs text-slate-500">
                  <span>Rows: actual class</span>
                  <span>Columns: predicted class</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-xl p-5">
            <div className="mb-5">
              <p className="muted-label">Per-Class Metrics</p>
              <h2 className="mt-1 text-lg font-bold text-white">Class-wise performance table</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4 font-semibold">Class</th>
                    <th className="py-3 pr-4 font-semibold">Precision</th>
                    <th className="py-3 pr-4 font-semibold">Recall</th>
                    <th className="py-3 pr-4 font-semibold">F1-score</th>
                    <th className="py-3 font-semibold">Support</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {classWiseMetrics.map((metric) => (
                    <tr key={metric.class_name} className="text-slate-300">
                      <td className="py-3 pr-4 font-semibold text-white">{metric.class_name}</td>
                      <td className="py-3 pr-4">{formatPercent(metric.precision)}</td>
                      <td className="py-3 pr-4">{formatPercent(metric.recall)}</td>
                      <td className="py-3 pr-4">{formatPercent(metric.f1_score)}</td>
                      <td className="py-3 text-slate-400">{metric.support}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-xl p-5">
          <div className="mb-5">
            <p className="muted-label">Evaluation Notes</p>
            <h2 className="mt-1 text-lg font-bold text-white">Methodology and deployment context</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {evaluationNotes.map((note) => (
              <div key={note} className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-300">
                {note}
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
