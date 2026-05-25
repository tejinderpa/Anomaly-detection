import React from "react";
import { Play, RadioTower } from "lucide-react";
import type { ModelOutput, AnomalySegment } from "@/types/anomaly";
import { formatTime } from "@/lib/utils";

export function VideoPreviewCard({ output, selectedSegment }: { output: ModelOutput; selectedSegment?: AnomalySegment }) {

  const videoSrc = `/api/videos/${output.video_id}`; // Adjust endpoint as needed
  const videoRef = React.useRef<HTMLVideoElement>(null);

  // Clip playback to selected segment if provided
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (selectedSegment) {
      video.currentTime = selectedSegment.start;
      const handleTimeUpdate = () => {
        if (video.currentTime >= selectedSegment.end) {
          video.pause();
        }
      };
      video.addEventListener('timeupdate', handleTimeUpdate);
      return () => video.removeEventListener('timeupdate', handleTimeUpdate);
    }
  }, [selectedSegment]);

  const statusLabel = output.status.charAt(0).toUpperCase() + output.status.slice(1);
  const currentTimestamp = selectedSegment ? selectedSegment.start : 0;

  return (
    <div className="glass-panel overflow-hidden rounded-xl">
      <div className="border-b border-line p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="muted-label">Video Preview</p>
            <h2 className="mt-2 max-w-xl truncate text-lg font-bold text-white">{output.video_name}</h2>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
            {statusLabel}
          </span>
        </div>
      </div>
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          src={videoSrc}
          className="absolute inset-0 h-full w-full object-cover"
          controls
          muted
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:36px_36px]" />
        {output.anomalous_regions.map((region) => (
          <div
            key={`${region.start}-${region.end}`}
            className="absolute top-0 h-full border-x border-rose-300/60 bg-rose-500/15"
            style={{
              left: `${(region.start / output.duration) * 100}%`,
              width: `${((region.end - region.start) / output.duration) * 100}%`
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-400/15 text-cyan-100 backdrop-blur">
            <Play className="ml-1 h-7 w-7" />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-line bg-slate-950/80 px-3 py-2 text-xs text-slate-300">
          <span className="inline-flex items-center gap-2">
            <RadioTower className="h-3.5 w-3.5 text-cyan-200" />
            Inference playback
          </span>
          <span>Current timestamp {formatTime(currentTimestamp)}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="relative h-3 rounded-full bg-slate-950">
          {output.anomalous_regions.map((region) => (
            <span
              key={`${region.start}-${region.end}-marker`}
              className="absolute top-1/2 h-5 -translate-y-1/2 rounded-full bg-rose-500 shadow-[0_0_18px_rgba(244,63,94,0.65)]"
              style={{
                left: `${(region.start / output.duration) * 100}%`,
                width: `${((region.end - region.start) / output.duration) * 100}%`
              }}
              title={`${formatTime(region.start)}-${formatTime(region.end)}`}
            />
          ))}
        </div>
        <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
          <span><span className="text-slate-500">Name:</span> {output.video_name}</span>
          <span><span className="text-slate-500">Duration:</span> {formatTime(output.duration)}</span>
          <span><span className="text-slate-500">Status:</span> {statusLabel}</span>
        </div>
      </div>
    </div>
  );
}
