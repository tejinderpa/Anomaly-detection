export type AnomalySegment = {
  start: number;
  end: number;
  score: number;
};

export type AnomalousRegion = {
  start: number;
  end: number;
  max_score: number;
};

export type AnalysisStatus = "idle" | "uploaded" | "processing" | "complete" | "error";

export type RiskLevel = "Low" | "Medium" | "High";

export type AnomalyAnalysisResult = {
  video_id: string;
  video_name: string;
  duration: number;
  segments: AnomalySegment[];
  anomalous_regions: AnomalousRegion[];
  predicted_class: string;
  confidence: number;
  risk_level: RiskLevel;
  status: AnalysisStatus;
  created_at?: string;
  processing_time?: number;
};

export type ClassWiseMetric = {
  class_name: string;
  precision: number;
  recall: number;
  f1_score: number;
  support: number;
};

export type EvaluationMetrics = {
  accuracy: number;
  precision: number;
  recall: number;
  f1_score: number;
  auc: number;
  false_alarm_rate: number;
};

export type PipelineStage = {
  id: string;
  label: string;
  description: string;
  status: "complete" | "active" | "pending";
};

export type EvaluationMetric = {
  name: string;
  value: number;
  target: number;
};

export type SegmentScore = AnomalySegment;
export type ModelOutput = AnomalyAnalysisResult;
export type AnalysisItem = AnomalyAnalysisResult;
