"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  FileText,
  History,
  LayoutDashboard,
  Settings,
  Upload,
  Workflow
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analyze", label: "Analyze Video", icon: Upload },
  { href: "/history", label: "History", icon: History },
  { href: "/evaluation", label: "Evaluation", icon: BarChart3 },
  { href: "/pipeline", label: "Model Pipeline", icon: Workflow },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <aside className="glass-panel fixed inset-y-0 left-0 z-30 hidden w-72 border-y-0 border-l-0 bg-slate-950/75 p-5 lg:flex lg:flex-col">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-cyan-300 text-slate-950 shadow-glow">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">AnomaVision</p>
            <p className="text-xs text-slate-500">Video Anomaly AI</p>
          </div>
        </Link>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "border-cyan-300/30 bg-gradient-to-r from-rose-500/15 to-cyan-400/15 text-white"
                    : "border-transparent text-slate-400 hover:border-slate-600/40 hover:bg-slate-900/60 hover:text-white"
                )}
              >
                <span
                  className={cn(
                    "absolute left-0 h-6 w-1 rounded-r-full bg-gradient-to-b from-rose-400 to-cyan-300 opacity-0 transition",
                    active && "opacity-100"
                  )}
                />
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <p className="mt-auto border-t border-line pt-5 text-xs text-slate-500">Minor Project · UCF Crime Pipeline</p>
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-slate-950/90 px-2 py-2 backdrop-blur-xl lg:hidden">
        <nav className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-lg border transition",
                  active
                    ? "border-cyan-300/30 bg-cyan-400/15 text-cyan-100"
                    : "border-transparent text-slate-500 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
