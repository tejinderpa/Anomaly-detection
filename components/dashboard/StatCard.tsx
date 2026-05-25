import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: string;
  icon: ReactNode;
  tone?: "cyan" | "green" | "red" | "slate";
  helper?: string;
};

const tones = {
  cyan: "text-cyan-200 bg-cyan-400/10 border-cyan-300/30",
  green: "text-emerald-200 bg-emerald-400/10 border-emerald-300/30",
  red: "text-rose-200 bg-rose-500/10 border-rose-400/30",
  slate: "text-slate-200 bg-slate-800/60 border-slate-600/30"
};

export function StatCard({ label, value, icon, tone = "cyan", helper }: StatCardProps) {
  return (
    <div className="glass-panel rounded-xl p-5">
      <div className="flex items-center justify-between">
        <p className="muted-label">{label}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg border ${tones[tone]}`}>{icon}</div>
      </div>
      <p className="mt-5 text-3xl font-bold text-white">{value}</p>
      {helper ? <p className="mt-2 text-sm text-slate-400">{helper}</p> : null}
    </div>
  );
}
