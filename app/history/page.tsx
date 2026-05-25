"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Activity, AlertTriangle, ArrowUpRight, FileVideo, Search, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { PageHeader } from "@/components/common/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { getAnalysisHistory } from "@/lib/api";
import { mockHistory } from "@/lib/mockData";
import { cn, formatPercent, formatTime, riskClass } from "@/lib/utils";
import type { AnalysisItem, AnalysisStatus, RiskLevel } from "@/types/anomaly";

const classFilters = ["All", "Normal", "Robbery", "Fighting", "Accident", "Explosion", "Assault"] as const;
const riskFilters = ["All", "Low", "Medium", "High"] as const;

type ClassFilter = (typeof classFilters)[number];
type RiskFilter = (typeof riskFilters)[number];

function formatDate(value?: string) {
  if (!value) return "Not recorded";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function statusVariant(status: AnalysisStatus): "default" | "success" | "warning" | "danger" | "info" {
  if (status === "complete") return "success";
  if (status === "processing") return "info";
  if (status === "error") return "danger";
  if (status === "uploaded") return "warning";
  return "default";
}

function formatStatus(status: AnalysisStatus) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function regionSummary(regions: typeof mockHistory[number]["anomalous_regions"]) {
  if (!regions.length) return "None";

  return regions.map((region) => `${formatTime(region.start)}-${formatTime(region.end)}`).join(", ");
}

export default function HistoryPage() {
  const [history, setHistory] = useState<AnalysisItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState<ClassFilter>("All");
  const [riskFilter, setRiskFilter] = useState<RiskFilter>("All");

  useEffect(() => {
    getAnalysisHistory().then(setHistory);
  }, []);

  const stats = useMemo(() => {
    const total = history.length;
    const anomalous = history.filter((item) => item.predicted_class !== "Normal").length;
    const normal = history.filter((item) => item.predicted_class === "Normal").length;
    const averageConfidence = total
      ? history.reduce((sum, item) => sum + item.confidence, 0) / total
      : 0;

    return { total, anomalous, normal, averageConfidence };
  }, [history]);

  const filteredHistory = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return history.filter((item) => {
      const matchesSearch =
        !normalizedSearch ||
        item.video_name.toLowerCase().includes(normalizedSearch) ||
        item.video_id.toLowerCase().includes(normalizedSearch);
      const matchesClass = classFilter === "All" || item.predicted_class === classFilter;
      const matchesRisk = riskFilter === "All" || item.risk_level === riskFilter;

      return matchesSearch && matchesClass && matchesRisk;
    });
  }, [history, classFilter, riskFilter, searchQuery]);

  return (
    <DashboardShell title="Analysis History">
      <div className="space-y-6">
        <PageHeader
          title="Previous Video Analyses"
          description="Review previously analyzed surveillance videos."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total Videos Analyzed" value={String(stats.total)} icon={<FileVideo className="h-5 w-5" />} tone="cyan" />
          <StatCard label="Anomalous Videos" value={String(stats.anomalous)} icon={<AlertTriangle className="h-5 w-5" />} tone="red" />
          <StatCard label="Normal Videos" value={String(stats.normal)} icon={<ShieldCheck className="h-5 w-5" />} tone="green" />
          <StatCard label="Average Confidence" value={formatPercent(stats.averageConfidence)} icon={<Activity className="h-5 w-5" />} tone="slate" />
        </div>

        <section className="glass-panel rounded-xl p-4 sm:p-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_220px_180px]">
            <label className="space-y-2">
              <span className="muted-label">Search</span>
              <div className="flex items-center gap-3 rounded-lg border border-line bg-slate-950/70 px-3 py-2.5 text-slate-200 focus-within:border-cyan-300/50">
                <Search className="h-4 w-4 shrink-0 text-slate-500" />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search video name or ID"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-600"
                />
              </div>
            </label>

            <label className="space-y-2">
              <span className="muted-label">Class</span>
              <select
                value={classFilter}
                onChange={(event) => setClassFilter(event.target.value as ClassFilter)}
                className="h-[42px] w-full rounded-lg border border-line bg-slate-950/70 px-3 text-sm text-slate-200 outline-none focus:border-cyan-300/50"
              >
                {classFilters.map((filter) => (
                  <option key={filter} value={filter}>{filter}</option>
                ))}
              </select>
            </label>

            <label className="space-y-2">
              <span className="muted-label">Risk</span>
              <select
                value={riskFilter}
                onChange={(event) => setRiskFilter(event.target.value as RiskFilter)}
                className="h-[42px] w-full rounded-lg border border-line bg-slate-950/70 px-3 text-sm text-slate-200 outline-none focus:border-cyan-300/50"
              >
                {riskFilters.map((filter) => (
                  <option key={filter} value={filter}>{filter}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {filteredHistory.length ? (
          <>
            <section className="hidden overflow-hidden rounded-xl border border-line bg-slate-950/60 lg:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1100px] text-left text-sm">
                  <thead className="border-b border-line bg-slate-900/70 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Video Name</th>
                      <th className="px-5 py-4">Predicted Class</th>
                      <th className="px-5 py-4">Confidence</th>
                      <th className="px-5 py-4">Risk Level</th>
                      <th className="px-5 py-4">Anomalous Regions</th>
                      <th className="px-5 py-4">Analysis Date</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filteredHistory.map((output) => (
                      <tr key={output.video_id} className="hover:bg-slate-900/50">
                        <td className="px-5 py-4">
                          <p className="max-w-[280px] truncate font-medium text-white">{output.video_name}</p>
                          <p className="mt-1 text-xs text-slate-500">{output.video_id}</p>
                        </td>
                        <td className="px-5 py-4 text-slate-300">{output.predicted_class}</td>
                        <td className="px-5 py-4 text-cyan-100">{formatPercent(output.confidence)}</td>
                        <td className="px-5 py-4">
                          <Badge className={riskClass(output.risk_level as RiskLevel)}>{output.risk_level}</Badge>
                        </td>
                        <td className="px-5 py-4 text-slate-300">{regionSummary(output.anomalous_regions)}</td>
                        <td className="px-5 py-4 text-slate-400">{formatDate(output.created_at)}</td>
                        <td className="px-5 py-4">
                          <Badge variant={statusVariant(output.status)}>{formatStatus(output.status)}</Badge>
                        </td>
                        <td className="px-5 py-4">
                          <Link className="inline-flex items-center gap-2 text-cyan-200 hover:text-cyan-100" href={`/results/${output.video_id}`}>
                            Results
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="grid gap-4 lg:hidden">
              {filteredHistory.map((output) => (
                <article key={output.video_id} className="glass-panel rounded-xl p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-semibold text-white">{output.video_name}</h2>
                      <p className="mt-1 text-xs text-slate-500">{output.video_id}</p>
                    </div>
                    <Badge className={riskClass(output.risk_level as RiskLevel)}>{output.risk_level}</Badge>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="muted-label">Predicted Class</dt>
                      <dd className="mt-1 text-slate-200">{output.predicted_class}</dd>
                    </div>
                    <div>
                      <dt className="muted-label">Confidence</dt>
                      <dd className="mt-1 text-cyan-100">{formatPercent(output.confidence)}</dd>
                    </div>
                    <div>
                      <dt className="muted-label">Anomalous Regions</dt>
                      <dd className={cn("mt-1", output.anomalous_regions.length ? "text-slate-200" : "text-slate-500")}>
                        {regionSummary(output.anomalous_regions)}
                      </dd>
                    </div>
                    <div>
                      <dt className="muted-label">Status</dt>
                      <dd className="mt-1">
                        <Badge variant={statusVariant(output.status)}>{formatStatus(output.status)}</Badge>
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="muted-label">Analysis Date</dt>
                      <dd className="mt-1 text-slate-300">{formatDate(output.created_at)}</dd>
                    </div>
                  </dl>

                  <Link className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-cyan-100" href={`/results/${output.video_id}`}>
                    View results
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </section>
          </>
        ) : (
          <div className="glass-panel flex min-h-52 items-center justify-center rounded-xl p-8 text-center">
            <p className="text-sm font-medium text-slate-300">No matching analysis found.</p>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
