import {
  Activity,
  ArrowDown,
  BarChart3,
  BrainCircuit,
  Clock3,
  Database,
  FileJson,
  Gauge,
  Layers3,
  MonitorPlay,
  Network,
  PlaySquare,
  ScanSearch,
  Server,
  ShieldCheck,
  Upload,
  Video
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { DashboardShell } from "@/components/layout/DashboardShell";

const pipelineStages = [
  {
    title: "Video Input",
    description: "User uploads surveillance video for analysis.",
    output: "Raw video file",
    icon: Upload
  },
  {
    title: "Video Preprocessing",
    description: "Video is divided into temporal segments and frames are prepared.",
    output: "Processed clips / segments",
    icon: Video
  },
  {
    title: "Feature Extraction using I3D",
    description: "Spatiotemporal features are extracted from video segments.",
    output: "Feature vectors",
    icon: BrainCircuit
  },
  {
    title: "Temporal Aggregation using TCN",
    description: "Temporal Convolutional Network models how events evolve across time.",
    output: "Temporal representation",
    icon: Network
  },
  {
    title: "MIL Anomaly Scoring",
    description: "Multiple Instance Learning assigns anomaly scores to video segments.",
    output: "Segment-wise anomaly scores",
    icon: Gauge
  },
  {
    title: "Temporal Localization",
    description: "High-score segments are grouped into anomalous time regions.",
    output: "Start and end timestamps",
    icon: Clock3
  },
  {
    title: "Final Classification",
    description: "The system predicts anomaly category and confidence.",
    output: "Predicted class and confidence score",
    icon: ShieldCheck
  },
  {
    title: "Visual Dashboard",
    description: "Results are shown through video playback, graph, timeline, and summary cards.",
    output: "Interpretable analysis report",
    icon: MonitorPlay
  }
];

const stackGroups = [
  { label: "Frontend", value: "Next.js, Tailwind CSS, Recharts", icon: Layers3 },
  { label: "Backend", value: "FastAPI, Python", icon: Server },
  { label: "ML", value: "PyTorch, I3D, TCN, MIL", icon: BrainCircuit },
  { label: "CV", value: "OpenCV", icon: ScanSearch },
  { label: "Dataset direction", value: "UCF-Crime", icon: Database }
];

const sampleOutput = `{
  "video_id": "sample_video_001",
  "predicted_class": "Robbery",
  "confidence": 0.87,
  "anomalous_regions": [
    { "start": 18, "end": 22 }
  ]
}`;

export default function PipelinePage() {
  return (
    <DashboardShell title="Deep Learning Inference Pipeline">
      <div className="space-y-6">
        <PageHeader
          title="Deep Learning Inference Pipeline"
          description="A technical architecture view of how surveillance footage moves from raw video input to localized anomaly predictions and an analyst-ready dashboard."
        />

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-4">
            <div className="glass-panel rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="muted-label">Inference flow</p>
                  <h2 className="mt-1 text-lg font-bold text-white">End-to-end anomaly detection pipeline</h2>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-sm font-semibold text-cyan-100">
                  <Activity className="h-4 w-4" />
                  8-stage architecture
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-8 top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-cyan-400/40 via-slate-600/60 to-emerald-400/40 sm:block" />

              {pipelineStages.map((stage, index) => {
                const Icon = stage.icon;

                return (
                  <div key={stage.title} className="relative">
                    <article className="glass-panel rounded-xl p-5 transition duration-200 hover:border-cyan-300/40 hover:bg-slate-900/95">
                      <div className="grid gap-4 sm:grid-cols-[4rem_1fr]">
                        <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-xl border border-cyan-300/30 bg-slate-950 text-cyan-100 shadow-glow">
                          <Icon className="h-6 w-6" />
                          <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-400 text-xs font-black text-slate-950">
                            {index + 1}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="muted-label">Stage {index + 1}</p>
                              <h3 className="mt-1 text-lg font-bold text-white">{stage.title}</h3>
                            </div>
                            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-100">
                              Output ready
                            </span>
                          </div>

                          <p className="mt-3 text-sm leading-6 text-slate-400">{stage.description}</p>

                          <div className="mt-4 rounded-lg border border-slate-700/70 bg-slate-950/70 px-4 py-3">
                            <div className="flex items-center gap-2 text-sm">
                              <PlaySquare className="h-4 w-4 shrink-0 text-cyan-300" />
                              <span className="font-semibold text-slate-200">Output:</span>
                              <span className="text-slate-400">{stage.output}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>

                    {index < pipelineStages.length - 1 ? (
                      <div className="flex justify-center py-3 text-cyan-200">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/25 bg-slate-950">
                          <ArrowDown className="h-4 w-4" />
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
            <div className="glass-panel rounded-xl p-5">
              <div className="mb-5 flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-100">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="muted-label">Technical stack</p>
                  <h2 className="mt-1 text-lg font-bold text-white">System components</h2>
                </div>
              </div>

              <div className="space-y-3">
                {stackGroups.map((group) => {
                  const Icon = group.icon;

                  return (
                    <div key={group.label} className="rounded-lg border border-slate-700/70 bg-slate-950/70 p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-cyan-200">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{group.label}</p>
                          <p className="mt-1 text-sm font-medium leading-6 text-slate-200">{group.value}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="glass-panel rounded-xl p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/30 bg-emerald-400/10 text-emerald-100">
                  <FileJson className="h-5 w-5" />
                </div>
                <div>
                  <p className="muted-label">Model response</p>
                  <h2 className="mt-1 text-lg font-bold text-white">JSON output</h2>
                </div>
              </div>

              <pre className="overflow-x-auto rounded-lg border border-slate-700/70 bg-slate-950 p-4 text-xs leading-6 text-cyan-100"><code>{sampleOutput}</code></pre>
            </div>
          </aside>
        </section>
      </div>
    </DashboardShell>
  );
}
