import type { AnomalySegment, RiskLevel } from "@/types/anomaly";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${minutes.toString().padStart(2, "0")}:${rest.toString().padStart(2, "0")}`;
}

export function formatConfidence(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function getRiskColor(risk: RiskLevel): string {
  const classes: Record<RiskLevel, string> = {
    Low: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
    Medium: "border-amber-400/30 bg-amber-400/10 text-amber-200",
    High: "border-rose-400/30 bg-rose-400/10 text-rose-200"
  };

  return classes[risk];
}

export function getScoreLevel(score: number): "Normal" | "Suspicious" | "Anomalous" {
  if (score < 0.4) return "Normal";
  if (score <= 0.7) return "Suspicious";
  return "Anomalous";
}

export function averageScore(segments: AnomalySegment[]): number {
  if (!segments.length) return 0;
  return segments.reduce((sum, segment) => sum + segment.score, 0) / segments.length;
}

export function scoreTone(score: number): string {
  const level = getScoreLevel(score);
  if (level === "Anomalous") return "text-rose-300";
  if (level === "Suspicious") return "text-amber-300";
  return "text-emerald-300";
}

export const formatPercent = formatConfidence;
export const riskClass = getRiskColor;
