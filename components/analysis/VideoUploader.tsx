"use client";

import type { ChangeEvent, DragEvent } from "react";
import { FileVideo2, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";

type VideoUploaderProps = {
  selectedFile: File | null;
  previewUrl: string | null;
  disabled?: boolean;
  onFileSelect: (file: File) => void;
  onRemove: () => void;
  onStart: () => void;
};

function formatFileSize(size: number) {
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export function VideoUploader({ selectedFile, previewUrl, disabled, onFileSelect, onRemove, onStart }: VideoUploaderProps) {
  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) onFileSelect(file);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) onFileSelect(file);
  }

  if (selectedFile) {
    return (
      <div className="glass-panel overflow-hidden rounded-xl">
        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-72 border-b border-line bg-slate-950/70 lg:border-b-0 lg:border-r">
            {previewUrl ? (
              <video src={previewUrl} controls className="h-full max-h-[32rem] min-h-72 w-full bg-black object-contain" />
            ) : (
              <div className="flex h-full min-h-72 items-center justify-center text-slate-500">Preview unavailable</div>
            )}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/80 to-transparent" />
            <div className="absolute left-4 top-4 rounded-lg border border-cyan-300/20 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-cyan-100 backdrop-blur">
              Local preview
            </div>
          </div>

          <div className="flex flex-col justify-between p-6">
            <div>
              <p className="muted-label">Selected Video</p>
              <div className="mt-4 flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-100">
                  <FileVideo2 className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h2 className="break-words text-lg font-bold text-white">{selectedFile.name}</h2>
                  <p className="mt-1 text-sm text-slate-400">Ready for simulated anomaly analysis</p>
                </div>
              </div>

              <dl className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                <div className="rounded-lg border border-line bg-slate-950/45 p-3">
                  <dt className="text-xs text-slate-500">File name</dt>
                  <dd className="mt-1 break-words text-sm font-medium text-slate-100">{selectedFile.name}</dd>
                </div>
                <div className="rounded-lg border border-line bg-slate-950/45 p-3">
                  <dt className="text-xs text-slate-500">File size</dt>
                  <dd className="mt-1 text-sm font-medium text-slate-100">{formatFileSize(selectedFile.size)}</dd>
                </div>
                <div className="rounded-lg border border-line bg-slate-950/45 p-3">
                  <dt className="text-xs text-slate-500">File type</dt>
                  <dd className="mt-1 break-words text-sm font-medium text-slate-100">{selectedFile.type || "Unknown video type"}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button type="button" onClick={onStart} disabled={disabled} className="w-full">
                <UploadCloud className="h-4 w-4" />
                Start Analysis
              </Button>
              <Button type="button" variant="secondary" onClick={onRemove} disabled={disabled} className="w-full">
                <X className="h-4 w-4" />
                Remove Video
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <label
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className={cn(
        "glass-panel group flex min-h-[28rem] cursor-pointer flex-col items-center justify-center rounded-xl border-dashed p-8 text-center transition",
        "hover:border-cyan-300/40 hover:bg-slate-900/80 hover:shadow-glow"
      )}
    >
      <input
        type="file"
        accept="video/mp4,video/x-msvideo,video/quicktime,.mp4,.avi,.mov"
        className="sr-only"
        onChange={handleInputChange}
      />
      <div className="relative">
        <div className="absolute inset-0 rounded-3xl bg-cyan-300/20 blur-2xl transition group-hover:bg-cyan-300/30" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-100">
          <UploadCloud className="h-10 w-10" />
        </div>
      </div>
      <h2 className="mt-6 text-2xl font-bold text-white">Drop your surveillance video here</h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
        Upload a camera feed clip for local pipeline simulation. The video stays in this browser session.
      </p>
      <div className="mt-7">
        <span className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-cyan-300/30 bg-cyan-400/15 px-4 text-sm font-semibold text-cyan-100 transition group-hover:bg-cyan-400/25">
          <UploadCloud className="h-4 w-4" />
          Browse Video
        </span>
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-wider text-slate-500">Supported formats: MP4, AVI, MOV</p>
    </label>
  );
}
