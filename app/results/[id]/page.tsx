"use client";

import { Download, FileText, RotateCcw } from "lucide-react";
import { AnomalyGraph } from "@/components/analysis/AnomalyGraph";
import { ClassificationCard } from "@/components/analysis/ClassificationCard";
import { RegionList } from "@/components/analysis/RegionList";
import { SegmentVisualizer } from "@/components/analysis/SegmentVisualizer";
import type { AnomalySegment } from "@/types/anomaly";
import { VideoPlayerPanel } from "@/components/analysis/VideoPlayerPanel";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { PageHeader } from "@/components/common/PageHeader";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { getAnalysisResult } from "@/lib/api";
import { type AnomalyAnalysisResult } from "@/types/anomaly";
import { useEffect, useState } from "react";
import { formatPercent, formatTime, riskClass } from "@/lib/utils";

export default function ResultsPage({ params }: { params: { id: string } }) {
  const [output, setOutput] = useState<AnomalyAnalysisResult | null>(null);
  const [selectedSegment, setSelectedSegment] = useState<AnomalySegment | null>(null);

  useEffect(() => {
    async function fetchResult() {
      const result = await getAnalysisResult(params.id);
      setOutput(result);
    }
    fetchResult();
  }, [params.id]);




  const handleDownloadJson = () => {
    if (!output) {
      console.error("No analysis result to download.");
      return;
    }
    const json = JSON.stringify(output, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    // Ensure a valid filename; fallback to generic name if video_id missing.
    const filename = output.video_id ? `${output.video_id}.json` : "analysis_result.json";
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };


  if (!output) {
    return (
      <DashboardShell title="Analysis Results">
        <div className="space-y-6">
          <p className="muted-label">Loading analysis result...</p>
        </div>
      </DashboardShell>
    );
  }
  const statusLabel = output.status.charAt(0).toUpperCase() + output.status.slice(1);
  const summaryItems = [
    { label: "Video ID", value: output.video_id },
    { label: "Video Name", value: output.video_name },
    { label: "Analysis Status", value: statusLabel },
    { label: "Predicted Class", value: output.predicted_class },
    { label: "Confidence", value: formatPercent(output.confidence) },
    { label: "Risk Level", value: output.risk_level },
    { label: "Processing Time", value: `${output.processing_time?.toFixed(1) ?? "0.0"}s` },
  ];

  return (
    <DashboardShell title="Analysis Results">
      <div className="space-y-6">
        <PageHeader
          title="Analysis Results"
          description={`Analysis results for ${output.video_name}.`}
        />
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {summaryItems.map((item) => (
            <div key={item.label} className="glass-panel min-w-0 rounded-xl p-4">
              <p className="muted-label">{item.label}</p>
              {item.label === "Risk Level" ? (
                <Badge className={riskClass(output.risk_level)}>{item.value}</Badge>
              ) : (
                <p className="mt-2 truncate text-sm font-semibold text-white" title={item.value}>
                  {item.value}
                </p>
              )}
            </div>
          ))}
        </section>
        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-6">
            <VideoPlayerPanel output={output} selectedSegment={selectedSegment} />
          </div>
          <div className="space-y-6">
            <ClassificationCard output={output} />
          </div>
        </div>
        <AnomalyGraph segments={output.segments} />
        <RegionList regions={output.anomalous_regions} />
        <SegmentVisualizer segments={output.segments} onSelect={setSelectedSegment} />
        <section className="glass-panel rounded-xl p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="muted-label">Export</p>
              <h2 className="mt-1 text-lg font-bold text-white">Analysis artifacts</h2>
              <p className="mt-2 text-sm text-slate-400">Duration {formatTime(output.duration)} with {output.segments.length} scored segments.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="button" onClick={handleDownloadJson}>
                <Download className="h-4 w-4" />
                Download JSON
              </Button>
              <Button type="button" variant="secondary">
                <FileText className="h-4 w-4" />
                Export Report
              </Button>
              <Button href="/analyze" variant="secondary">
                <RotateCcw className="h-4 w-4" />
                Analyze Another Video
              </Button>
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
