import type { ModelOutput, AnomalySegment } from "@/types/anomaly";
import { VideoPreviewCard } from "@/components/dashboard/VideoPreviewCard";
import { formatTime } from "@/lib/utils";

export function VideoPlayerPanel({ output, selectedSegment }: { output: ModelOutput; selectedSegment?: AnomalySegment | null }) {
  return (
    <div className="flex flex-col">
      <VideoPreviewCard output={output} selectedSegment={selectedSegment} />
      <div className="p-5">
        {selectedSegment && (
          <p className="mt-2 text-sm text-slate-300">
            Selected segment: {formatTime(selectedSegment.start)} - {formatTime(selectedSegment.end)} (Score {selectedSegment.score.toFixed(2)})
          </p>
        )}
      </div>
    </div>
  );
}
