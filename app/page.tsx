import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  Clock3,
  Eye,
  FileVideo,
  Gauge,
  Layers3,
  LocateFixed,
  Play,
  Radar,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  Target,
  Upload,
  Video
} from "lucide-react";

const problemCards = [
  {
    title: "Detect anomalies",
    description: "Identify unusual activities from long surveillance streams without continuous manual watching.",
    icon: ShieldAlert
  },
  {
    title: "Locate suspicious timeframes",
    description: "Surface the exact temporal segment where abnormal behavior begins and ends.",
    icon: Clock3
  },
  {
    title: "Explain model confidence",
    description: "Present class prediction, confidence score, and segment evidence in a clear project interface.",
    icon: Gauge
  }
];

const pipelineSteps = ["Video Input", "Preprocessing", "I3D", "TCN", "MIL", "Localization", "Classification", "Dashboard"];

const features = [
  { title: "Video upload and playback", icon: Upload },
  { title: "Segment-wise anomaly graph", icon: BarChart3 },
  { title: "Highlighted anomaly regions", icon: LocateFixed },
  { title: "Final anomaly classification", icon: BadgeCheck },
  { title: "Confidence score", icon: Gauge },
  { title: "Multi-video evaluation", icon: Layers3 }
];

const techStack = ["Next.js", "FastAPI", "PyTorch", "OpenCV", "I3D", "TCN", "MIL"];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#02040d] text-slate-100">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:46px_46px]" />
        <div className="absolute left-[-12rem] top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-cyan-500/18 blur-3xl" />
        <div className="absolute right-[-10rem] top-24 h-[30rem] w-[30rem] rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-rose-600/14 blur-3xl" />
      </div>

      <section className="relative mx-auto grid min-h-screen w-full max-w-7xl items-center gap-12 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:px-10">
        <div className="pt-12 lg:pt-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-100 shadow-glow backdrop-blur-md">
            <BrainCircuit className="h-3.5 w-3.5" />
            Deep Learning-Based Video Anomaly Detection System
          </div>

          <h1 className="mt-7 max-w-4xl text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
            AI-Powered Surveillance Video Anomaly Detection
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Detect, localize, and visualize abnormal activities in surveillance videos using deep learning.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/analyze"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-cyan-200/40 bg-cyan-300 px-5 text-sm font-bold text-slate-950 shadow-[0_0_34px_rgba(34,211,238,0.32)] transition hover:-translate-y-0.5 hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-200/70"
            >
              Analyze Video
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pipeline"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-violet-300/25 bg-white/5 px-5 text-sm font-bold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-violet-200/50 hover:bg-violet-400/15 focus:outline-none focus:ring-2 focus:ring-violet-300/50"
            >
              View Pipeline
              <Radar className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {["Time-consuming", "Human error", "Missed abnormal events"].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
                <p className="text-sm font-semibold text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <HeroPreview />
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-rose-200">Problem Focus</p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">Manual monitoring does not scale.</h2>
          <p className="mt-5 text-base leading-8 text-slate-300">
            Surveillance footage is often reviewed across long hours, crowded scenes, and multiple camera feeds. The
            system reduces monitoring load by converting video into segment-level evidence for anomaly detection,
            localization, and confidence-aware reporting.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {problemCards.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="group rounded-lg border border-white/10 bg-white/[0.055] p-6 shadow-danger backdrop-blur-xl transition hover:-translate-y-1 hover:border-rose-300/35 hover:bg-white/[0.075]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-rose-300/25 bg-rose-400/10 text-rose-100">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative border-y border-white/10 bg-white/[0.025] px-5 py-20 backdrop-blur-sm sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-200">Model Pipeline</p>
              <h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">From raw video to visual decision.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-300">
              A clean academic workflow for feature extraction, temporal modeling, weak supervision, localization, and
              final dashboard presentation.
            </p>
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-4 xl:grid-cols-8">
            {pipelineSteps.map((step, index) => (
              <div key={step} className="relative">
                <div className="flex min-h-28 flex-col justify-between rounded-lg border border-cyan-200/15 bg-slate-950/65 p-4 shadow-glow backdrop-blur-xl">
                  <span className="text-xs font-black text-cyan-200">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm font-bold text-white">{step}</span>
                </div>
                {index < pipelineSteps.length - 1 ? (
                  <div className="pointer-events-none absolute -right-3 top-1/2 hidden h-px w-6 bg-gradient-to-r from-cyan-300 to-rose-300 xl:block" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-violet-200">Core Features</p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">Built for a polished minor-project demo.</h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, icon: Icon }) => (
            <article
              key={title}
              className="rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.075] to-white/[0.025] p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-200/30"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-violet-300/25 bg-violet-400/10 text-violet-100">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">{title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="relative border-t border-white/10 px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-slate-300">Deep Learning-Based Video Anomaly Detection System</p>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}

function HeroPreview() {
  return (
    <aside className="relative mx-auto w-full max-w-xl lg:mx-0">
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyan-300/35 via-violet-500/25 to-rose-500/35 blur-2xl" />
      <div className="relative rounded-2xl border border-white/12 bg-slate-950/78 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Live Analysis</p>
            <h2 className="mt-1 text-lg font-black text-white">Surveillance Feed 04</h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-rose-300/25 bg-rose-500/10 px-3 py-1 text-xs font-bold text-rose-100">
            <span className="h-2 w-2 rounded-full bg-rose-300 shadow-[0_0_14px_rgba(251,113,133,0.95)]" />
            Robbery · 87% confidence
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.78fr]">
          <div className="overflow-hidden rounded-lg border border-cyan-200/15 bg-slate-900">
            <div className="relative aspect-video bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,0.2),transparent_28%),linear-gradient(135deg,#0f172a,#030712)]">
              <div className="absolute inset-x-5 top-5 h-px bg-cyan-200/25" />
              <div className="absolute inset-y-5 left-5 w-px bg-cyan-200/25" />
              <div className="absolute bottom-6 left-7 right-7 h-16 rounded bg-slate-700/40" />
              <div className="absolute bottom-9 left-12 h-12 w-8 rounded-t-full bg-cyan-200/25" />
              <div className="absolute bottom-9 right-16 h-12 w-8 rounded-t-full bg-rose-300/35" />
              <div className="absolute bottom-16 right-12 h-16 w-20 rounded border-2 border-rose-300 shadow-[0_0_22px_rgba(244,63,94,0.45)]" />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded bg-black/45 px-2 py-1 text-[10px] font-bold text-cyan-100">
                <Video className="h-3 w-3" />
                00:20
              </div>
              <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur">
                <Play className="h-4 w-4 fill-current" />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.045] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Anomaly Score</span>
              <Activity className="h-4 w-4 text-rose-200" />
            </div>
            <div className="mt-5 flex h-28 items-end gap-1.5">
              {[18, 24, 20, 30, 28, 36, 82, 48, 34, 26, 22, 20].map((height, index) => (
                <div
                  key={`${height}-${index}`}
                  className={`w-full rounded-t ${index === 6 ? "bg-rose-400 shadow-[0_0_18px_rgba(244,63,94,0.72)]" : "bg-cyan-300/45"}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-4 rounded-lg border border-rose-300/20 bg-rose-400/10 p-3">
              <p className="text-xs font-semibold text-rose-100">Detected: 00:18 → 00:22</p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { label: "Frames", value: "96", icon: FileVideo },
            { label: "Model", value: "I3D + TCN", icon: BrainCircuit },
            { label: "Region", value: "Localized", icon: Target }
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
              <div className="flex items-center gap-2 text-slate-400">
                <Icon className="h-3.5 w-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">{label}</span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border border-cyan-200/15 bg-cyan-300/10 px-3 py-3 text-sm text-cyan-50">
          <Eye className="h-4 w-4 shrink-0" />
          <span>Abnormal activity localized and ready for dashboard review.</span>
          <Sparkles className="ml-auto h-4 w-4 shrink-0 text-violet-100" />
        </div>
      </div>
    </aside>
  );
}
