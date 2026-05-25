"use client";

import { useMemo, useState, useEffect } from "react";
import { Download, Eye, FileJson, FileText, ShieldAlert, Sparkles, RefreshCw } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { PageHeader } from "@/components/common/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { mockAnalysisResult } from "@/lib/mockData";
import { cn, formatPercent, formatTime, riskClass } from "@/lib/utils";
import type { AnomalyAnalysisResult } from "@/types/anomaly";
import { getAnalysisHistory } from "@/lib/api";

function formatDate(value?: string) {
  if (!value) return "Not recorded";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function maxSegmentScore(report: AnomalyAnalysisResult) {
  if (!report.segments.length) return 0;
  return Math.max(...report.segments.map((segment) => segment.score));
}

function anomalousRegionSummary(report: AnomalyAnalysisResult) {
  if (!report.anomalous_regions.length) return "No anomalous regions";

  return report.anomalous_regions
    .map((region) => `${formatTime(region.start)}-${formatTime(region.end)} (${formatPercent(region.max_score)})`)
    .join(", ");
}

function exportReportJson(report: AnomalyAnalysisResult) {
  const payload = {
    ...report,
    report_type: "analysis-report",
    model_pipeline: "I3D -> TCN -> MIL",
    segment_wise_max_score: maxSegmentScore(report)
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `${report.video_id}-analysis-report.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const [reports, setReports] = useState<AnomalyAnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReportId, setSelectedReportId] = useState("");
  const [activeTab, setActiveTab] = useState<"ai" | "specs">("ai");
  const [aiReport, setAiReport] = useState<{
    summary: string;
    description: string;
    recommendations: string;
    full_report: string;
  } | null>(null);
  const [generatingReport, setGeneratingReport] = useState(false);
  const [showFullAudit, setShowFullAudit] = useState(false);

  // Load history from Supabase
  useEffect(() => {
    async function loadHistory() {
      setLoading(true);
      try {
        const history = await getAnalysisHistory();
        setReports(history);
        if (history.length > 0) {
          setSelectedReportId(history[0].video_id);
        }
      } catch (err) {
        console.error("Failed to load report history:", err);
      } finally {
        setLoading(false);
      }
    }
    loadHistory();
  }, []);

  const selectedReport = useMemo(() => {
    return reports.find((report) => report.video_id === selectedReportId) || reports[0] || mockAnalysisResult;
  }, [reports, selectedReportId]);

  // Fetch AI Report whenever the selected report changes
  useEffect(() => {
    if (!selectedReportId) return;

    async function fetchAIReport() {
      setGeneratingReport(true);
      setAiReport(null);
      setShowFullAudit(false);
      try {
        const response = await fetch("/api/generate-report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ video_id: selectedReportId })
        });
        if (response.ok) {
          const data = await response.json();
          setAiReport(data);
        } else {
          console.error("Failed to fetch AI report");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setGeneratingReport(false);
      }
    }

    fetchAIReport();
  }, [selectedReportId]);

  const handleRegenerateReport = async () => {
    if (!selectedReportId) return;
    setGeneratingReport(true);
    setAiReport(null);
    try {
      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ video_id: selectedReportId, force: true })
      });
      if (response.ok) {
        const data = await response.json();
        setAiReport(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingReport(false);
    }
  };

  const stats = useMemo(() => {
    const highRiskReports = reports.filter((report) => report.risk_level === "High").length;

    return {
      generated: reports.length,
      jsonExports: reports.length,
      pdfReports: 0,
      highRiskReports
    };
  }, [reports]);

  return (
    <DashboardShell title="Analysis Reports">
      <div className="space-y-6">
        <PageHeader
          title="Analysis Reports"
          description="Export-ready report summaries and AI Security Audits for analyzed surveillance videos."
          action={
            <Button type="button" disabled>
              <FileText className="h-4 w-4" />
              PDF export coming soon
            </Button>
          }
        />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Reports Generated" value={String(stats.generated)} icon={<FileText className="h-5 w-5" />} tone="cyan" />
          <StatCard label="JSON Exports" value={String(stats.jsonExports)} icon={<FileJson className="h-5 w-5" />} tone="green" />
          <StatCard label="PDF Reports" value={String(stats.pdfReports)} icon={<Download className="h-5 w-5" />} tone="slate" helper="Coming soon" />
          <StatCard label="High Risk Reports" value={String(stats.highRiskReports)} icon={<ShieldAlert className="h-5 w-5" />} tone="red" />
        </section>

        {loading ? (
          <section className="glass-panel flex min-h-64 items-center justify-center rounded-xl p-8 text-center">
            <div className="space-y-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-300 mx-auto"></div>
              <p className="text-sm font-medium text-slate-300">Loading analysis reports from database...</p>
            </div>
          </section>
        ) : reports.length ? (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
            <section className="space-y-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="muted-label">Report List</p>
                  <h2 className="mt-1 text-xl font-bold text-white">Analyzed videos</h2>
                </div>
                <p className="text-sm text-slate-500">{reports.length} available</p>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {reports.map((report) => {
                  const isSelected = report.video_id === selectedReport.video_id;

                  return (
                    <article
                      key={report.video_id}
                      className={cn(
                        "rounded-xl border bg-slate-950/70 p-5 shadow-lg shadow-slate-950/20 transition",
                        isSelected ? "border-cyan-300/40 ring-1 ring-cyan-300/20" : "border-line hover:border-slate-600/60"
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="truncate text-base font-semibold text-white" title={report.video_name}>
                            {report.video_name}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">{report.video_id}</p>
                        </div>
                        <Badge className={riskClass(report.risk_level)}>{report.risk_level}</Badge>
                      </div>

                      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <dt className="muted-label">Predicted Class</dt>
                          <dd className="mt-1 font-semibold text-slate-100">{report.predicted_class}</dd>
                        </div>
                        <div>
                          <dt className="muted-label">Confidence</dt>
                          <dd className="mt-1 font-semibold text-cyan-100">{formatPercent(report.confidence)}</dd>
                        </div>
                        <div>
                          <dt className="muted-label">Regions</dt>
                          <dd className="mt-1 text-slate-200">{report.anomalous_regions.length}</dd>
                        </div>
                        <div>
                          <dt className="muted-label">Created</dt>
                          <dd className="mt-1 text-slate-300">{formatDate(report.created_at)}</dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <Button type="button" variant="secondary" onClick={() => exportReportJson(report)}>
                          <FileJson className="h-4 w-4" />
                          JSON
                        </Button>
                        <Button type="button" onClick={() => setSelectedReportId(report.video_id)}>
                          <Eye className="h-4 w-4" />
                          Preview
                        </Button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <aside className="glass-panel h-fit rounded-xl p-5 xl:sticky xl:top-24">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="muted-label">Report Preview</p>
                  <h2 className="mt-1 truncate text-xl font-bold text-white" title={selectedReport.video_name}>
                    {selectedReport.video_name}
                  </h2>
                </div>
                <Badge className={riskClass(selectedReport.risk_level)}>{selectedReport.risk_level}</Badge>
              </div>

              {/* Tab Selector */}
              <div className="mt-6 flex border-b border-line">
                <button
                  type="button"
                  onClick={() => setActiveTab("ai")}
                  className={cn(
                    "flex-1 pb-3 text-sm font-bold transition border-b-2 outline-none",
                    activeTab === "ai"
                      ? "border-violet-400 text-violet-200"
                      : "border-transparent text-slate-400 hover:text-white"
                  )}
                >
                  AI Security Audit
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("specs")}
                  className={cn(
                    "flex-1 pb-3 text-sm font-bold transition border-b-2 outline-none",
                    activeTab === "specs"
                      ? "border-cyan-300 text-cyan-200"
                      : "border-transparent text-slate-400 hover:text-white"
                  )}
                >
                  Metadata Specs
                </button>
              </div>

              {activeTab === "ai" ? (
                generatingReport ? (
                  <div className="mt-6 space-y-4 animate-pulse">
                    <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                    <div className="space-y-2">
                      <div className="h-3 bg-slate-800 rounded"></div>
                      <div className="h-3 bg-slate-800 rounded w-5/6"></div>
                      <div className="h-3 bg-slate-800 rounded w-4/5"></div>
                    </div>
                    <div className="h-20 bg-slate-800/50 rounded-lg"></div>
                    <div className="h-8 bg-slate-800 rounded w-1/2"></div>
                  </div>
                ) : aiReport ? (
                  <div className="mt-6 space-y-5">
                    <div className="rounded-lg border border-violet-400/20 bg-violet-400/5 p-4 animate-fadeIn">
                      <div className="flex items-center gap-2 text-violet-300">
                        <Sparkles className="h-4 w-4" />
                        <span className="text-xs font-bold uppercase tracking-[0.16em]">AI Executive Summary</span>
                      </div>
                      <p className="mt-2.5 text-sm leading-6 text-slate-200">{aiReport.summary}</p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Incident Assessment</h3>
                      <p className="text-sm leading-6 text-slate-300">{aiReport.description}</p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Response recommendations</h3>
                      <div className="text-sm leading-6 text-slate-300 space-y-2">
                        {aiReport.recommendations.split("\n").map((line, idx) => {
                          const cleaned = line.replace(/^\s*\*\s*/, "").trim();
                          if (!cleaned) return null;
                          return (
                            <div key={idx} className="flex gap-2">
                              <span className="text-violet-400 font-bold">•</span>
                              <span>{cleaned}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {showFullAudit ? (
                      <div className="rounded-lg border border-line bg-slate-950/40 p-4 space-y-2 animate-fadeIn">
                        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Full Audit Narrative</h3>
                        <div className="text-xs leading-5 text-slate-400 whitespace-pre-line font-mono">
                          {aiReport.full_report}
                        </div>
                      </div>
                    ) : null}

                    <div className="flex gap-2 pt-2">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => setShowFullAudit(!showFullAudit)}
                        className="flex-1 text-xs"
                      >
                        {showFullAudit ? "Hide Full Narrative" : "View Full Narrative"}
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={handleRegenerateReport}
                        className="px-3 hover:text-violet-300"
                        title="Regenerate AI Report"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 space-y-3">
                    <p className="text-sm text-slate-400">No report generated for this video yet.</p>
                    <Button type="button" onClick={handleRegenerateReport}>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate AI Report
                    </Button>
                  </div>
                )
              ) : (
                <div className="mt-6 space-y-4">
                  <dl className="space-y-4 text-sm">
                    <div className="rounded-lg border border-line bg-slate-950/60 p-4">
                      <dt className="muted-label">Video ID</dt>
                      <dd className="mt-2 break-all font-mono text-xs text-slate-200">{selectedReport.video_id}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg border border-line bg-slate-950/60 p-4">
                        <dt className="muted-label">Predicted Class</dt>
                        <dd className="mt-2 font-semibold text-white">{selectedReport.predicted_class}</dd>
                      </div>
                      <div className="rounded-lg border border-line bg-slate-950/60 p-4">
                        <dt className="muted-label">Confidence</dt>
                        <dd className="mt-2 font-semibold text-cyan-100">{formatPercent(selectedReport.confidence)}</dd>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg border border-line bg-slate-950/60 p-4">
                        <dt className="muted-label">Risk Level</dt>
                        <dd className="mt-2">
                          <Badge className={riskClass(selectedReport.risk_level)}>{selectedReport.risk_level}</Badge>
                        </dd>
                      </div>
                      <div className="rounded-lg border border-line bg-slate-950/60 p-4">
                        <dt className="muted-label">Anomalous Regions</dt>
                        <dd className="mt-2 font-semibold text-white">{selectedReport.anomalous_regions.length}</dd>
                      </div>
                    </div>
                    <div className="rounded-lg border border-line bg-slate-950/60 p-4">
                      <dt className="muted-label">Region Details</dt>
                      <dd className="mt-2 text-slate-300">{anomalousRegionSummary(selectedReport)}</dd>
                    </div>
                    <div className="rounded-lg border border-line bg-slate-950/60 p-4">
                      <dt className="muted-label">Segment-wise Max Score</dt>
                      <dd className="mt-2 text-2xl font-bold text-white">{formatPercent(maxSegmentScore(selectedReport))}</dd>
                    </div>
                    <div className="rounded-lg border border-cyan-300/20 bg-cyan-400/5 p-4">
                      <dt className="muted-label">Model Pipeline</dt>
                      <dd className="mt-2 font-semibold text-cyan-100">I3D -&gt; TCN -&gt; MIL</dd>
                    </div>
                  </dl>

                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                    <Button type="button" onClick={() => exportReportJson(selectedReport)} className="w-full">
                      <Download className="h-4 w-4" />
                      Download JSON
                    </Button>
                  </div>
                </div>
              )}
            </aside>
          </div>
        ) : (
          <section className="glass-panel flex min-h-64 items-center justify-center rounded-xl p-8 text-center">
            <p className="max-w-md text-sm font-medium text-slate-300">
              No reports generated yet. Analyze a video to create your first report.
            </p>
          </section>
        )}
      </div>
    </DashboardShell>
  );
}
