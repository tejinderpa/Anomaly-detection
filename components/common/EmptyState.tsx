import type { ReactNode } from "react";
import { Button } from "@/components/common/Button";

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
};

export function EmptyState({ icon, title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="glass-panel flex min-h-52 flex-col items-center justify-center rounded-xl p-8 text-center">
      <div className="mb-4 text-cyan-200">{icon}</div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-400">{description}</p>
      {actionLabel && actionHref ? (
        <Button href={actionHref} className="mt-5">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
