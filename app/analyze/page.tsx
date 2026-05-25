'use client';
import React from "react";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeVideo } from "@/lib/api";
import type { AnomalyAnalysisResult } from "@/types/anomaly";
import { AlertTriangle, CheckCircle2, FileVideo2, RotateCcw, Loader2 } from "lucide-react";

import { VideoUploader } from "@/components/analysis/VideoUploader";
import { Button } from "@/components/common/Button";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { DashboardShell } from "@/components/layout/DashboardShell";

type AnalysisState = "idle" | "ready" | "processing" | "complete" | "error";

export default function AnalyzePage() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnomalyAnalysisResult | null>(null);
  const [resultId, setResultId] = useState<string>("");
  const [analysisState, setAnalysisState] = useState<AnalysisState>("idle");
  const [simulateError, setSimulateError] = useState(false);

  const isProcessing = analysisState === "processing";

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const statusCopy = useMemo(() => {
    if (analysisState === "complete") return "Model run complete. Review the generated sample result set.";
    if (analysisState === "error") return "A simulated pipeline interruption occurred during feature extraction.";
    if (analysisState === "processing") return "Local processing simulation is running across the anomaly detection pipeline.";
    if (analysisState === "ready") return "Preview the selected file, then start a local analysis simulation.";
    return "Choose a surveillance clip to begin.";
  }, [analysisState]);

  function handleFileSelect(file: File) {
    setSelectedFile(file);
    setAnalysisState("ready");
  }

  function handleRemoveVideo() {
    setSelectedFile(null);
    setAnalysisState("idle");
    setSimulateError(false);
  }

  function handleStartAnalysis() {
    if (!selectedFile) return;
    if (simulateError) {
      console.warn('Simulated pipeline interruption triggered.');
      setAnalysisState('error');
      return;
    }
    setAnalysisState('processing');
    analyzeVideo(selectedFile)
      .then((res) => {
        setAnalysisResult(res);
        setResultId(res.video_id);
        setAnalysisState('complete');
        // Navigate to results page
        router.push(`/results/${res.video_id}`);
      })
      .catch((err) => {
        console.error('Analysis failed', err);
        setAnalysisState('error');
      });
  }

  function handleRetry() {
    setAnalysisState("processing");
    handleStartAnalysis();
  }

  return (
    <DashboardShell title="Analyze Surveillance Video">
      <div className="space-y-6">
        <PageHeader
          title="Analyze Surveillance Video"
          description="Upload a surveillance video and run a local mock inference flow through frame extraction, I3D features, TCN modeling, MIL scoring, and anomaly localization."
        />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(22rem,0.65fr)]">
          <div className="space-y-6">
            <VideoUploader
              selectedFile={selectedFile}
              previewUrl={previewUrl}
              disabled={isProcessing}
              onFileSelect={handleFileSelect}
              onRemove={handleRemoveVideo}
              onStart={handleStartAnalysis}
            />

            {analysisState === "processing" ? (
              <div className="glass-panel rounded-xl border-amber-400/30 bg-amber-400/10 p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-400/15 text-amber-200">
                      <Loader2 className="h-6 w-6 animate-spin" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">Analyzing...</h2>
                      <p className="mt-1 text-sm leading-6 text-amber-100/80">{statusCopy}</p>
                    </div>
                  </div>
                  <Button className="shrink-0" disabled>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </Button>
                </div>
              </div>
            ) : null}

            {analysisState === "error" ? (
              <div className="glass-panel rounded-xl border-rose-400/40 bg-rose-500/10 p-6 shadow-danger">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-rose-300/30 bg-rose-500/15 text-rose-100">
                      <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">Processing interrupted</h2>
                      <p className="mt-1 text-sm leading-6 text-rose-100/80">{statusCopy}</p>
                    </div>
                  </div>
                  <Button type="button" variant="danger" onClick={handleRetry} className="shrink-0">
                    <RotateCcw className="h-4 w-4" />
                    Retry
                  </Button>
                </div>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6">
            <div className="glass-panel rounded-xl p-5">
              <p className="muted-label">Analysis Mode</p>
              <h2 className="mt-2 text-lg font-bold text-white">Local simulation</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{statusCopy}</p>
              <label className="mt-5 flex items-center justify-between gap-4 rounded-lg border border-line bg-slate-950/45 p-3">
                <span>
                  <span className="block text-sm font-semibold text-slate-100">Simulate error</span>
                  <span className="mt-1 block text-xs text-slate-500">Stops during I3D feature extraction.</span>
                </span>
                <input
                  type="checkbox"
                  checked={simulateError}
                  onChange={(event) => setSimulateError(event.target.checked)}
                  disabled={isProcessing}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-300 focus:ring-cyan-300/40"
                />
              </label>
            </div>

            {!isProcessing && analysisState === "idle" && (
              <EmptyState
                icon={<FileVideo2 className="h-10 w-10" />}
                title="No video queued"
                description="Drop a surveillance video into the upload card to preview it and run the processing pipeline."
              />
            )}
          </aside>
        </div>
      </div>
    </DashboardShell>
  );
}
