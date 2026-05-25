import { Activity, AlertTriangle, MapPin, ShieldAlert } from "lucide-react";
import { AnomalyGraph } from "@/components/analysis/AnomalyGraph";
import { RegionList } from "@/components/analysis/RegionList";
import { SegmentVisualizer } from "@/components/analysis/SegmentVisualizer";
import { Button } from "@/components/common/Button";
import { PageHeader } from "@/components/common/PageHeader";
import { ModelSummaryCard } from "@/components/dashboard/ModelSummaryCard";
import { PipelineProgress } from "@/components/dashboard/PipelineProgress";
import { StatCard } from "@/components/dashboard/StatCard";
import { VideoPreviewCard } from "@/components/dashboard/VideoPreviewCard";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { mockAnalysisResult } from "@/lib/mockData";
import type { PipelineStage } from "@/types/anomaly";
import { formatPercent } from "@/lib/utils";

const dashboardPipelineStages: PipelineStage[] = [
  { id: "uploaded", label: "Video Uploaded", description: "Source footage accepted for inference", status: "complete" },
  { id: "preprocessing", label: "Preprocessing", description: "Frame sampling, resizing, and normalization", status: "complete" },
  { id: "i3d", label: "I3D Feature Extraction", description: "Spatiotemporal visual embeddings generated", status: "complete" },
  { id: "tcn", label: "TCN Temporal Aggregation", description: "Long-range sequence context aggregated", status: "complete" },
  { id: "mil", label: "MIL Anomaly Scoring", description: "Segment-level anomaly probabilities scored", status: "complete" },
  { id: "localization", label: "Temporal Localization", description: "High-score intervals merged into regions", status: "complete" },
  { id: "classification", label: "Final Classification", description: "Risk and class prediction finalized", status: "complete" }
];

export default function DashboardPage() {
  const result = mockAnalysisResult;

  return (
    <DashboardShell title="Video Anomaly Detection Dashboard">
      <div className="space-y-6">
        <PageHeader
          title="Video Anomaly Detection Dashboard"
          description="Monitor model output, anomaly score trends, localized regions, and final classification in one analyst-focused inference view."
          action={<Button>Generate report</Button>}
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Predicted Class" value={result.predicted_class} icon={<ShieldAlert className="h-5 w-5" />} tone="red" helper="Final classification" />
          <StatCard label="Confidence" value={formatPercent(result.confidence)} icon={<Activity className="h-5 w-5" />} tone="cyan" helper="Model certainty" />
          <StatCard label="Risk Level" value={result.risk_level} icon={<AlertTriangle className="h-5 w-5" />} tone="red" helper="Operational priority" />
          <StatCard label="Anomalous Regions" value={String(result.anomalous_regions.length)} icon={<MapPin className="h-5 w-5" />} tone="green" helper="Localized intervals" />
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <VideoPreviewCard output={result} />
          <ModelSummaryCard output={result} />
        </div>
        <AnomalyGraph segments={result.segments} />
        <RegionList regions={result.anomalous_regions} />
        <PipelineProgress stages={dashboardPipelineStages} />
        <SegmentVisualizer segments={result.segments} />
      </div>
    </DashboardShell>
  );
}
