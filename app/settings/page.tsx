"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import {
  BarChart3,
  BrainCircuit,
  Download,
  Info,
  MonitorCog,
  PlaySquare
} from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { PageHeader } from "@/components/common/PageHeader";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { cn } from "@/lib/utils";

type ToggleRowProps = {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

type SliderRowProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (value: number) => void;
};

type SectionCardProps = {
  icon: ReactNode;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
};

const modelStack = [
  { label: "Backend", value: "FastAPI" },
  { label: "Feature Extractor", value: "I3D" },
  { label: "Temporal Model", value: "TCN" },
  { label: "Scoring Method", value: "MIL" }
];

const segmentDurations = ["8 seconds", "16 seconds", "32 seconds", "64 seconds"];
const samplingRates = ["1 fps", "2 fps", "5 fps", "10 fps", "15 fps", "24 fps"];
const supportedFormats = ["MP4", "AVI", "MOV"];

const systemInfo = [
  { label: "Frontend", value: "Next.js" },
  { label: "Backend", value: "FastAPI" },
  { label: "ML Framework", value: "PyTorch" },
  { label: "Computer Vision", value: "OpenCV" }
];

function SectionCard({ icon, label, title, children, className }: SectionCardProps) {
  return (
    <section className={cn("glass-panel rounded-xl p-5", className)}>
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-300/25 bg-cyan-400/10 text-cyan-100">
          {icon}
        </div>
        <div>
          <p className="muted-label">{label}</p>
          <h2 className="mt-1 text-lg font-bold text-white">{title}</h2>
        </div>
      </div>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function ToggleRow({ label, description, checked, onChange }: ToggleRowProps) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-lg border border-line bg-slate-950/55 p-4">
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-100">{label}</span>
        <span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-5 w-5 shrink-0 rounded border-slate-600 bg-slate-900 text-cyan-300 focus:ring-cyan-300/40"
      />
    </label>
  );
}

function SliderRow({ label, value, min, max, step, suffix = "", onChange }: SliderRowProps) {
  return (
    <div className="rounded-lg border border-line bg-slate-950/55 p-4">
      <div className="flex items-center justify-between gap-4">
        <label className="text-sm font-semibold text-slate-100">{label}</label>
        <span className="rounded-md border border-cyan-300/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-100">
          {value.toFixed(2)}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-4 h-2 w-full cursor-pointer accent-cyan-300"
      />
      <div className="mt-2 flex justify-between text-xs text-slate-500">
        <span>
          {min}
          {suffix}
        </span>
        <span>
          {max}
          {suffix}
        </span>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.72);
  const [anomalyThreshold, setAnomalyThreshold] = useState(0.65);
  const [segmentDuration, setSegmentDuration] = useState(segmentDurations[1]);
  const [samplingRate, setSamplingRate] = useState(samplingRates[2]);
  const [maxVideoDuration, setMaxVideoDuration] = useState(30);
  const [showAnomalyGraph, setShowAnomalyGraph] = useState(true);
  const [showTimelineMarkers, setShowTimelineMarkers] = useState(true);
  const [showConfidencePanel, setShowConfidencePanel] = useState(true);
  const [enableHeatmapOverlay, setEnableHeatmapOverlay] = useState(false);
  const [exportJson, setExportJson] = useState(true);
  const [exportPdf, setExportPdf] = useState(false);
  const [includeSegmentScores, setIncludeSegmentScores] = useState(true);
  const [includePipelineDetails, setIncludePipelineDetails] = useState(true);

  const [health, setHealth] = useState({
    supabase: "Checking...",
    gemini: "Checking...",
    groq: "Checking..."
  });

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch("/api/health");
        if (res.ok) {
          const data = await res.json();
          setHealth(data);
        } else {
          throw new Error();
        }
      } catch (e) {
        setHealth({
          supabase: "Disconnected",
          gemini: "Not Configured",
          groq: "Not Configured"
        });
      }
    }
    checkHealth();
  }, []);

  return (
    <DashboardShell title="Settings">
      <div className="space-y-6">
        <PageHeader
          title="Settings"
          description="Configure local dashboard preferences for model display, video processing, visualization, and exports."
        />

        <div className="grid gap-6 xl:grid-cols-2">
          <SectionCard icon={<BrainCircuit className="h-5 w-5" />} label="Model Configuration" title="Inference pipeline">
            <div className="grid gap-3 sm:grid-cols-2">
              {modelStack.map((item) => (
                <div key={item.label} className="rounded-lg border border-line bg-slate-950/55 p-4">
                  <p className="muted-label">{item.label}</p>
                  <p className="mt-2 text-base font-bold text-white">{item.value}</p>
                </div>
              ))}
            </div>
            <SliderRow label="Confidence threshold" value={confidenceThreshold} min={0} max={1} step={0.01} onChange={setConfidenceThreshold} />
            <SliderRow label="Anomaly threshold" value={anomalyThreshold} min={0} max={1} step={0.01} onChange={setAnomalyThreshold} />
          </SectionCard>

          <SectionCard icon={<PlaySquare className="h-5 w-5" />} label="Video Processing Settings" title="Input preparation">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-100">Segment duration</span>
                <select
                  value={segmentDuration}
                  onChange={(event) => setSegmentDuration(event.target.value)}
                  className="h-11 w-full rounded-lg border border-line bg-slate-950/70 px-3 text-sm font-medium text-slate-100 outline-none focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20"
                >
                  {segmentDurations.map((duration) => (
                    <option key={duration}>{duration}</option>
                  ))}
                </select>
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-100">Frame sampling rate</span>
                <select
                  value={samplingRate}
                  onChange={(event) => setSamplingRate(event.target.value)}
                  className="h-11 w-full rounded-lg border border-line bg-slate-950/70 px-3 text-sm font-medium text-slate-100 outline-none focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20"
                >
                  {samplingRates.map((rate) => (
                    <option key={rate}>{rate}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-100">Max video duration</span>
              <div className="flex overflow-hidden rounded-lg border border-line bg-slate-950/70 focus-within:border-cyan-300/50 focus-within:ring-2 focus-within:ring-cyan-300/20">
                <input
                  type="number"
                  min={1}
                  max={240}
                  value={maxVideoDuration}
                  onChange={(event) => setMaxVideoDuration(Number(event.target.value))}
                  className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm font-medium text-slate-100 outline-none"
                />
                <span className="flex h-11 items-center border-l border-line px-3 text-sm text-slate-400">minutes</span>
              </div>
            </label>

            <div className="rounded-lg border border-line bg-slate-950/55 p-4">
              <p className="muted-label">Supported formats</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {supportedFormats.map((format) => (
                  <Badge key={format} variant="info">
                    {format}
                  </Badge>
                ))}
              </div>
            </div>
          </SectionCard>

          <SectionCard icon={<BarChart3 className="h-5 w-5" />} label="Visualization Settings" title="Result display">
            <ToggleRow
              label="Show anomaly graph"
              description="Display score trends across processed video segments."
              checked={showAnomalyGraph}
              onChange={setShowAnomalyGraph}
            />
            <ToggleRow
              label="Show timeline markers"
              description="Highlight detected anomalous intervals on the playback timeline."
              checked={showTimelineMarkers}
              onChange={setShowTimelineMarkers}
            />
            <ToggleRow
              label="Show confidence panel"
              description="Keep class confidence and risk details visible in result views."
              checked={showConfidencePanel}
              onChange={setShowConfidencePanel}
            />
            <ToggleRow
              label="Enable heatmap overlay"
              description="Overlay visual attention cues on supported video previews."
              checked={enableHeatmapOverlay}
              onChange={setEnableHeatmapOverlay}
            />
          </SectionCard>

          <SectionCard icon={<Download className="h-5 w-5" />} label="Export Settings" title="Report output">
            <ToggleRow label="Export JSON" description="Enable structured machine-readable report output." checked={exportJson} onChange={setExportJson} />
            <ToggleRow label="Export PDF" description="Prepare human-readable report export controls." checked={exportPdf} onChange={setExportPdf} />
            <ToggleRow
              label="Include segment scores"
              description="Attach per-segment anomaly scores to exported reports."
              checked={includeSegmentScores}
              onChange={setIncludeSegmentScores}
            />
            <ToggleRow
              label="Include model pipeline details"
              description="Add FastAPI, I3D, TCN, and MIL pipeline metadata to exports."
              checked={includePipelineDetails}
              onChange={setIncludePipelineDetails}
            />
          </SectionCard>
        </div>

        <SectionCard icon={<MonitorCog className="h-5 w-5" />} label="System Information" title="Runtime stack">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {systemInfo.map((item) => (
              <div key={item.label} className="rounded-lg border border-line bg-slate-950/55 p-4">
                <p className="muted-label">{item.label}</p>
                <p className="mt-2 text-base font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-line pt-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400 mb-4">Integrations & API Status</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-line bg-slate-950/55 p-4 flex flex-col justify-between">
                <div>
                  <p className="muted-label text-xs">Database Connection</p>
                  <p className="mt-1 text-sm font-bold text-white">Supabase Cloud</p>
                </div>
                <div className="mt-3">
                  <span className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border",
                    health.supabase === "Connected"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : health.supabase === "Checking..."
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                  )}>
                    <span className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      health.supabase === "Connected" ? "bg-emerald-400 animate-pulse" : "bg-rose-400"
                    )} />
                    {health.supabase}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-slate-950/55 p-4 flex flex-col justify-between">
                <div>
                  <p className="muted-label text-xs">Primary AI Engine</p>
                  <p className="mt-1 text-sm font-bold text-white">Gemini API</p>
                </div>
                <div className="mt-3">
                  <span className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border",
                    health.gemini === "Configured"
                      ? "border-violet-500/30 bg-violet-500/10 text-violet-300"
                      : health.gemini === "Checking..."
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                  )}>
                    <span className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      health.gemini === "Configured" ? "bg-violet-400" : "bg-rose-400"
                    )} />
                    {health.gemini}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-slate-950/55 p-4 flex flex-col justify-between">
                <div>
                  <p className="muted-label text-xs">Fallback AI Engine</p>
                  <p className="mt-1 text-sm font-bold text-white">Groq API</p>
                </div>
                <div className="mt-3">
                  <span className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border",
                    health.groq === "Configured"
                      ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                      : health.groq === "Checking..."
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                  )}>
                    <span className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      health.groq === "Configured" ? "bg-cyan-400" : "bg-rose-400"
                    )} />
                    {health.groq}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-cyan-300/20 bg-cyan-400/5 p-4 text-sm leading-6 text-cyan-100/80 mt-6 animate-fadeIn">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200" />
            <p>Runtime system settings are stored locally, while connection adapters check active backend and AI engine integrations live.</p>
          </div>
        </SectionCard>
      </div>
    </DashboardShell>
  );
}
