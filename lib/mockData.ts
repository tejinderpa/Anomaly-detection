import type {
  AnomalyAnalysisResult,
  ClassWiseMetric,
  EvaluationMetric,
  EvaluationMetrics,
  PipelineStage
} from "@/types/anomaly";

export const mockAnalysisResult: AnomalyAnalysisResult = {
  video_id: "cam-12-20260522-184500",
  video_name: "Metro_Platform_Robbery_Cam12_18-45.mp4",
  duration: 128,
  segments: [
    { start: 0, end: 8, score: 0.08 },
    { start: 8, end: 16, score: 0.11 },
    { start: 16, end: 24, score: 0.16 },
    { start: 24, end: 32, score: 0.22 },
    { start: 32, end: 40, score: 0.31 },
    { start: 40, end: 48, score: 0.46 },
    { start: 48, end: 56, score: 0.74 },
    { start: 56, end: 64, score: 0.91 },
    { start: 64, end: 72, score: 0.88 },
    { start: 72, end: 80, score: 0.63 },
    { start: 80, end: 88, score: 0.37 },
    { start: 88, end: 96, score: 0.19 },
    { start: 96, end: 104, score: 0.24 },
    { start: 104, end: 112, score: 0.43 },
    { start: 112, end: 120, score: 0.69 },
    { start: 120, end: 128, score: 0.57 }
  ],
  anomalous_regions: [
    { start: 48, end: 73, max_score: 0.91 },
    { start: 112, end: 124, max_score: 0.69 }
  ],
  predicted_class: "Robbery",
  confidence: 0.87,
  risk_level: "High",
  status: "complete",
  created_at: "2026-05-22T18:47:12+05:30",
  processing_time: 18.6
};

export const mockHistory: AnomalyAnalysisResult[] = [
  mockAnalysisResult,
  {
    video_id: "cam-03-20260522-091500",
    video_name: "Office_Lobby_Normal_Cam03_09-15.mp4",
    duration: 180,
    segments: [
      { start: 0, end: 30, score: 0.06 },
      { start: 30, end: 60, score: 0.09 },
      { start: 60, end: 90, score: 0.12 },
      { start: 90, end: 120, score: 0.1 },
      { start: 120, end: 150, score: 0.14 },
      { start: 150, end: 180, score: 0.11 }
    ],
    anomalous_regions: [],
    predicted_class: "Normal",
    confidence: 0.96,
    risk_level: "Low",
    status: "complete",
    created_at: "2026-05-22T09:18:02+05:30",
    processing_time: 12.9
  },
  {
    video_id: "cam-08-20260521-223200",
    video_name: "Parking_Lot_Assault_Cam08_22-32.mp4",
    duration: 96,
    segments: [
      { start: 0, end: 12, score: 0.18 },
      { start: 12, end: 24, score: 0.25 },
      { start: 24, end: 36, score: 0.52 },
      { start: 36, end: 48, score: 0.83 },
      { start: 48, end: 60, score: 0.89 },
      { start: 60, end: 72, score: 0.58 },
      { start: 72, end: 84, score: 0.29 },
      { start: 84, end: 96, score: 0.14 }
    ],
    anomalous_regions: [{ start: 34, end: 62, max_score: 0.89 }],
    predicted_class: "Assault",
    confidence: 0.84,
    risk_level: "High",
    status: "complete",
    created_at: "2026-05-21T22:34:31+05:30",
    processing_time: 15.4
  },
  {
    video_id: "cam-21-20260521-164000",
    video_name: "Highway_Ramp_Accident_Cam21_16-40.mp4",
    duration: 142,
    segments: [
      { start: 0, end: 20, score: 0.13 },
      { start: 20, end: 40, score: 0.21 },
      { start: 40, end: 60, score: 0.39 },
      { start: 60, end: 80, score: 0.78 },
      { start: 80, end: 100, score: 0.86 },
      { start: 100, end: 120, score: 0.49 },
      { start: 120, end: 142, score: 0.25 }
    ],
    anomalous_regions: [{ start: 61, end: 98, max_score: 0.86 }],
    predicted_class: "Accident",
    confidence: 0.9,
    risk_level: "High",
    status: "complete",
    created_at: "2026-05-21T16:43:18+05:30",
    processing_time: 21.1
  },
  {
    video_id: "cam-15-20260520-201800",
    video_name: "Warehouse_Fighting_Cam15_20-18.mp4",
    duration: 110,
    segments: [
      { start: 0, end: 10, score: 0.12 },
      { start: 10, end: 20, score: 0.17 },
      { start: 20, end: 30, score: 0.35 },
      { start: 30, end: 40, score: 0.68 },
      { start: 40, end: 50, score: 0.79 },
      { start: 50, end: 60, score: 0.81 },
      { start: 60, end: 70, score: 0.72 },
      { start: 70, end: 80, score: 0.42 },
      { start: 80, end: 110, score: 0.2 }
    ],
    anomalous_regions: [{ start: 32, end: 69, max_score: 0.81 }],
    predicted_class: "Fighting",
    confidence: 0.82,
    risk_level: "High",
    status: "complete",
    created_at: "2026-05-20T20:21:07+05:30",
    processing_time: 17.8
  },
  {
    video_id: "cam-06-20260520-133500",
    video_name: "Market_Entrance_Suspicious_Bag_Cam06_13-35.mp4",
    duration: 155,
    segments: [
      { start: 0, end: 25, score: 0.1 },
      { start: 25, end: 50, score: 0.18 },
      { start: 50, end: 75, score: 0.41 },
      { start: 75, end: 100, score: 0.58 },
      { start: 100, end: 125, score: 0.66 },
      { start: 125, end: 155, score: 0.38 }
    ],
    anomalous_regions: [{ start: 72, end: 123, max_score: 0.66 }],
    predicted_class: "Normal",
    confidence: 0.71,
    risk_level: "Medium",
    status: "complete",
    created_at: "2026-05-20T13:38:45+05:30",
    processing_time: 16.2
  },
  {
    video_id: "cam-19-20260519-234500",
    video_name: "Industrial_Yard_Explosion_Cam19_23-45.mp4",
    duration: 74,
    segments: [
      { start: 0, end: 10, score: 0.09 },
      { start: 10, end: 20, score: 0.16 },
      { start: 20, end: 30, score: 0.47 },
      { start: 30, end: 40, score: 0.94 },
      { start: 40, end: 50, score: 0.9 },
      { start: 50, end: 60, score: 0.56 },
      { start: 60, end: 74, score: 0.31 }
    ],
    anomalous_regions: [{ start: 28, end: 48, max_score: 0.94 }],
    predicted_class: "Explosion",
    confidence: 0.92,
    risk_level: "High",
    status: "complete",
    created_at: "2026-05-19T23:46:36+05:30",
    processing_time: 13.7
  },
  {
    video_id: "cam-11-20260519-071000",
    video_name: "School_Gate_Normal_Cam11_07-10.mp4",
    duration: 210,
    segments: [
      { start: 0, end: 35, score: 0.07 },
      { start: 35, end: 70, score: 0.1 },
      { start: 70, end: 105, score: 0.13 },
      { start: 105, end: 140, score: 0.09 },
      { start: 140, end: 175, score: 0.16 },
      { start: 175, end: 210, score: 0.12 }
    ],
    anomalous_regions: [],
    predicted_class: "Normal",
    confidence: 0.94,
    risk_level: "Low",
    status: "complete",
    created_at: "2026-05-19T07:13:21+05:30",
    processing_time: 19.5
  }
];

export const mockEvaluationMetrics: EvaluationMetrics = {
  accuracy: 0.93,
  precision: 0.89,
  recall: 0.86,
  f1_score: 0.875,
  auc: 0.94,
  false_alarm_rate: 0.047
};

export const classWiseMetrics: ClassWiseMetric[] = [
  { class_name: "Normal", precision: 0.96, recall: 0.94, f1_score: 0.95, support: 420 },
  { class_name: "Robbery", precision: 0.88, recall: 0.84, f1_score: 0.86, support: 118 },
  { class_name: "Fighting", precision: 0.85, recall: 0.82, f1_score: 0.83, support: 132 },
  { class_name: "Accident", precision: 0.91, recall: 0.87, f1_score: 0.89, support: 96 },
  { class_name: "Explosion", precision: 0.93, recall: 0.9, f1_score: 0.91, support: 44 },
  { class_name: "Assault", precision: 0.84, recall: 0.8, f1_score: 0.82, support: 104 }
];

export const pipelineStages: PipelineStage[] = [
  { id: "input", label: "Video Input", description: "Load surveillance footage", status: "complete" },
  { id: "preprocess", label: "Video Preprocessing", description: "Resize, sample, normalize frames", status: "complete" },
  { id: "features", label: "Feature Extraction", description: "Spatiotemporal feature vectors", status: "complete" },
  { id: "temporal", label: "Temporal Aggregation", description: "Long-range sequence context", status: "complete" },
  { id: "scoring", label: "Anomaly Scoring", description: "Frame-window anomaly probabilities", status: "complete" },
  { id: "localize", label: "Temporal Localization", description: "Merge high-scoring intervals", status: "complete" },
  { id: "classify", label: "Final Classification", description: "Assign anomaly class and risk", status: "complete" },
  { id: "dashboard", label: "Visual Output Dashboard", description: "Render analyst view", status: "active" }
];

export const evaluationMetrics: EvaluationMetric[] = [
  { name: "Accuracy", value: mockEvaluationMetrics.accuracy, target: 0.9 },
  { name: "Precision", value: mockEvaluationMetrics.precision, target: 0.85 },
  { name: "Recall", value: mockEvaluationMetrics.recall, target: 0.84 },
  { name: "F1 Score", value: mockEvaluationMetrics.f1_score, target: 0.85 },
  { name: "AUC", value: mockEvaluationMetrics.auc, target: 0.9 },
  { name: "False Alarm Rate", value: mockEvaluationMetrics.false_alarm_rate, target: 0.06 }
];

export const classDistribution = classWiseMetrics.map((metric) => ({
  name: metric.class_name,
  value: metric.support
}));

export const modelOutput = mockAnalysisResult;
export const historyOutputs = mockHistory;
